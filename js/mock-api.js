/* ============================================================
   TinHocPortal — mock-api.js
   Tầng kết nối Cloud REST API (MockAPI.io — kiến trúc 2-Resource:
   /users và /records) tương thích 100% gói miễn phí MockAPI.io.
   Hỗ trợ Optimistic Write-Through, Offline Retry Queue & Fallback localStorage.
   ============================================================ */
(function () {
  "use strict";

  var URL_KEY = "thp_mock_api_url_v1";
  var META_KEY = "thp_mock_api_meta_v1";
  var QUEUE_KEY = "thp_mock_api_queue_v1";
  // Đồng bộ đám mây mặc định TẮT: chỉ bật khi có cấu hình rõ ràng
  // (biến window.THP_MOCK_API_URL hoặc Base URL đã lưu từ trang Cài đặt).
  // Endpoint dưới đây chỉ được điền sẵn trong Cài đặt khi người dùng bấm chọn, không tự dùng.
  var SUGGESTED_BASE_URL = "https://6b2b5627087af5a3abc9f85c.mockapi.io/api/v1";
  var DISABLED_VALUE = "__disabled__";
  var REQUEST_TIMEOUT_MS = 8500;
  var DEBOUNCE_MS = 400;

  var SYNCABLE_COLLECTIONS = [
    "settings",
    "notifications",
    "feedbacks",
    "chapters",
    "software",
    "assignments",
    "completedLessons",
    "practiceSteps",
    "submissions",
    "questions",
    "quizAttempts",
    "activities",
    "classTeacherMap",
    "classes"
  ];

  var _debounceTimers = {};
  var _syncPromise = null;
  var _flushing = false;

  function normalizeBaseUrl(raw) {
    if (!raw || typeof raw !== "string") return "";
    var s = raw.trim().replace(/\/+$/, "");
    if (!/^https?:\/\/.+/i.test(s)) return "";
    return s;
  }

  function loadMeta() {
    try {
      var raw = localStorage.getItem(META_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          parsed.userIdMap = parsed.userIdMap || {};
          parsed.recordIdMap = parsed.recordIdMap || {};
          parsed.localUpdatedAt = parsed.localUpdatedAt || {};
          return parsed;
        }
      }
    } catch (_) {}
    return {
      status: "local",
      lastSyncAt: 0,
      lastError: "",
      userIdMap: {},
      recordIdMap: {},
      localUpdatedAt: {}
    };
  }

  function saveMeta(meta) {
    try {
      localStorage.setItem(META_KEY, JSON.stringify(meta));
    } catch (_) {}
  }

  function loadQueue() {
    try {
      var raw = localStorage.getItem(QUEUE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveQueue(q) {
    try {
      localStorage.setItem(QUEUE_KEY, JSON.stringify(Array.isArray(q) ? q : []));
    } catch (_) {}
  }

  function enqueueOp(op) {
    var q = loadQueue();
    // Deduplicate same collection or same user op so queue stays compact
    q = q.filter(function (item) {
      if (op.type === "pushCollection" && item.type === "pushCollection") {
        return item.name !== op.name;
      }
      if ((op.type === "upsertUser" || op.type === "deleteUser") && (item.type === "upsertUser" || item.type === "deleteUser")) {
        var idA = op.appId || (op.account && op.account.id);
        var idB = item.appId || (item.account && item.account.id);
        return idA !== idB;
      }
      return true;
    });
    q.push(op);
    saveQueue(q);
  }

  function getBaseUrl() {
    try {
      if (typeof window.THP_MOCK_API_URL === "string" && window.THP_MOCK_API_URL.trim()) {
        return normalizeBaseUrl(window.THP_MOCK_API_URL);
      }
      var stored = localStorage.getItem(URL_KEY);
      if (stored === DISABLED_VALUE) return "";
      if (stored && stored.trim()) return normalizeBaseUrl(stored);
    } catch (_) {}
    return "";
  }

  function getSuggestedBaseUrl() {
    return SUGGESTED_BASE_URL;
  }

  function setBaseUrl(rawUrl) {
    var clean = normalizeBaseUrl(rawUrl);
    if (!clean) return "";
    try {
      var prev = getBaseUrl();
      localStorage.setItem(URL_KEY, clean);
      if (prev !== clean) {
        saveMeta({
          status: "configured",
          lastSyncAt: 0,
          lastError: "",
          userIdMap: {},
          recordIdMap: {},
          localUpdatedAt: {}
        });
      }
    } catch (_) {}
    return clean;
  }

  function clearBaseUrl() {
    try {
      localStorage.setItem(URL_KEY, DISABLED_VALUE);
      localStorage.removeItem(QUEUE_KEY);
      saveMeta({
        status: "local",
        lastSyncAt: 0,
        lastError: "",
        userIdMap: {},
        recordIdMap: {},
        localUpdatedAt: {}
      });
    } catch (_) {}
  }

  function isEnabled() {
    return Boolean(getBaseUrl());
  }

  // Optional query-param bootstrap: ?mockapi=https://xxx.mockapi.io/api/v1
  (function bootstrapFromQuery() {
    try {
      var params = new URLSearchParams(window.location.search || "");
      var qUrl = params.get("mockapi");
      if (qUrl && normalizeBaseUrl(qUrl)) {
        setBaseUrl(qUrl);
      }
    } catch (_) {}
  })();

  function apiFetch(path, options, overrideBaseUrl) {
    var base = normalizeBaseUrl(overrideBaseUrl || getBaseUrl());
    if (!base) {
      return Promise.reject(new Error("Chưa cấu hình Mock API Base URL."));
    }
    if (typeof fetch !== "function") {
      return Promise.reject(new Error("Trình duyệt không hỗ trợ fetch."));
    }

    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = ctrl
      ? setTimeout(function () {
          try {
            ctrl.abort();
          } catch (_) {}
        }, REQUEST_TIMEOUT_MS)
      : null;

    var opts = Object.assign(
      {
        method: "GET",
        headers: { "Content-Type": "application/json" }
      },
      options || {}
    );
    if (ctrl) opts.signal = ctrl.signal;

    return fetch(base + path, opts)
      .then(function (res) {
        if (timer) clearTimeout(timer);
        if (res.status === 429) {
          return new Promise(function (resolve) {
            setTimeout(resolve, 900);
          }).then(function () {
            return apiFetch(path, options, overrideBaseUrl);
          });
        }
        if (!res.ok) {
          throw new Error("HTTP " + res.status + " (" + path + ")");
        }
        if (res.status === 204) return null;
        return res.json();
      })
      .catch(function (err) {
        if (timer) clearTimeout(timer);
        if (err && err.name === "AbortError") {
          throw new Error("Quá thời gian phản hồi (" + REQUEST_TIMEOUT_MS + "ms)");
        }
        throw err;
      });
  }

  function testConnection(rawUrl) {
    var clean = normalizeBaseUrl(rawUrl || getBaseUrl());
    if (!clean) {
      return Promise.resolve({ ok: false, error: "URL không hợp lệ (cần bắt đầu bằng http:// hoặc https://)." });
    }
    var started = Date.now();
    return Promise.all([
      apiFetch("/users", { method: "GET" }, clean),
      apiFetch("/records", { method: "GET" }, clean)
    ])
      .then(function (results) {
        var users = Array.isArray(results[0]) ? results[0] : [];
        var records = Array.isArray(results[1]) ? results[1] : [];
        var meta = loadMeta();
        meta.status = "connected";
        meta.lastError = "";
        saveMeta(meta);
        return {
          ok: true,
          usersCount: users.length,
          recordsCount: records.length,
          latencyMs: Date.now() - started
        };
      })
      .catch(function (err) {
        var meta = loadMeta();
        meta.status = "error";
        meta.lastError = String(err && err.message ? err.message : err);
        saveMeta(meta);
        return {
          ok: false,
          error: meta.lastError
        };
      });
  }

  function serializeAccount(acc) {
    var statusVal = acc.status || "active";
    return {
      appId: acc.id,
      appID: acc.id,
      code: acc.code || "",
      name: acc.name || "",
      email: acc.email || "",
      password: acc.password || "",
      role: acc.role || "student",
      unit: acc.unit || "",
      phone: acc.phone || "",
      status: statusVal,
      startus: statusVal,
      fullAccess: Boolean(acc.fullAccess),
      mustChangePassword: Boolean(acc.mustChangePassword),
      gpa: acc.gpa != null ? Number(acc.gpa) : 0,
      progress: acc.progress != null ? Number(acc.progress) : 0,
      completedLessons: acc.completedLessons != null ? Number(acc.completedLessons) : 0,
      tracking: acc.tracking || "",
      trackingType: acc.trackingType || "normal",
      actionLabel: acc.actionLabel || "",
      actionHref: acc.actionHref || "",
      lastLoginAt: acc.lastLoginAt != null ? Number(acc.lastLoginAt) : 0,
      lastActiveAt: acc.lastActiveAt != null ? Number(acc.lastActiveAt) : 0,
      activeMinutes: acc.activeMinutes != null ? Number(acc.activeMinutes) : 0,
      loginCount: acc.loginCount != null ? Number(acc.loginCount) : 0,
      updatedAt: Date.now()
    };
  }

  function isValidRemoteAccount(remote) {
    if (!remote || typeof remote !== "object") return false;
    var r = String(remote.role || "");
    if (r !== "student" && r !== "teacher" && r !== "admin") return false;
    return Boolean(remote.appId || remote.email);
  }

  function deserializeAccount(remote) {
    var appId = remote.appId || remote.appID || remote.id;
    return {
      id: String(appId),
      code: remote.code || "",
      name: remote.name || "",
      email: remote.email || "",
      password: remote.password || "12345678",
      role: remote.role || "student",
      unit: remote.unit || "",
      phone: remote.phone || "",
      status: remote.status || remote.startus || "active",
      fullAccess: Boolean(remote.fullAccess),
      mustChangePassword: Boolean(remote.mustChangePassword),
      gpa: remote.gpa != null ? Number(remote.gpa) : 0,
      progress: remote.progress != null ? Number(remote.progress) : 0,
      completedLessons: remote.completedLessons != null ? Number(remote.completedLessons) : 0,
      tracking: remote.tracking || "",
      trackingType: remote.trackingType || "normal",
      actionLabel: remote.actionLabel || "",
      actionHref: remote.actionHref || "",
      lastLoginAt: remote.lastLoginAt != null ? Number(remote.lastLoginAt) : 0,
      lastActiveAt: remote.lastActiveAt != null ? Number(remote.lastActiveAt) : 0,
      activeMinutes: remote.activeMinutes != null ? Number(remote.activeMinutes) : 0,
      loginCount: remote.loginCount != null ? Number(remote.loginCount) : 0
    };
  }

  function resolveUserMockId(appId, email) {
    var meta = loadMeta();
    if (meta.userIdMap[appId]) return Promise.resolve(meta.userIdMap[appId]);
    return apiFetch("/users", { method: "GET" }).then(function (list) {
      if (!Array.isArray(list)) return null;
      var emailLow = String(email || "").toLowerCase();
      var found = list.find(function (u) {
        if (!isValidRemoteAccount(u)) return false;
        return String(u.appId || u.appID || u.id) === String(appId) || (emailLow && String(u.email || "").toLowerCase() === emailLow);
      });
      if (found) {
        meta.userIdMap[appId] = String(found.id);
        saveMeta(meta);
        return String(found.id);
      }
      return null;
    });
  }

  function upsertUserImmediate(account) {
    if (!isEnabled() || !account || !account.id) return Promise.resolve(null);
    var body = serializeAccount(account);
    return resolveUserMockId(account.id, account.email).then(function (mockId) {
      if (mockId) {
        return apiFetch("/users/" + encodeURIComponent(mockId), {
          method: "PUT",
          body: JSON.stringify(body)
        });
      }
      return apiFetch("/users", {
        method: "POST",
        body: JSON.stringify(body)
      }).then(function (created) {
        if (created && created.id) {
          var meta = loadMeta();
          meta.userIdMap[account.id] = String(created.id);
          saveMeta(meta);
        }
        return created;
      });
    });
  }

  function upsertUser(account) {
    if (!isEnabled() || !account || !account.id) return Promise.resolve(null);
    return upsertUserImmediate(account).catch(function (err) {
      enqueueOp({ type: "upsertUser", account: account });
      var meta = loadMeta();
      meta.status = "error";
      meta.lastError = String(err && err.message ? err.message : err);
      saveMeta(meta);
      return null;
    });
  }

  function deleteUserImmediate(appId) {
    if (!isEnabled() || !appId) return Promise.resolve(null);
    return resolveUserMockId(appId, "").then(function (mockId) {
      if (!mockId) return null;
      return apiFetch("/users/" + encodeURIComponent(mockId), { method: "DELETE" }).then(function (res) {
        var meta = loadMeta();
        delete meta.userIdMap[appId];
        saveMeta(meta);
        return res;
      });
    });
  }

  function deleteUserByAppId(appId) {
    if (!isEnabled() || !appId) return Promise.resolve(null);
    return deleteUserImmediate(appId).catch(function (err) {
      enqueueOp({ type: "deleteUser", appId: appId });
      var meta = loadMeta();
      meta.status = "error";
      meta.lastError = String(err && err.message ? err.message : err);
      saveMeta(meta);
      return null;
    });
  }

  function resolveRecordMockId(collectionName) {
    var meta = loadMeta();
    if (meta.recordIdMap[collectionName]) {
      return Promise.resolve(meta.recordIdMap[collectionName]);
    }
    return apiFetch("/records", { method: "GET" }).then(function (list) {
      if (!Array.isArray(list)) return null;
      var found = list.find(function (r) {
        return r && r.collection === collectionName;
      });
      if (found) {
        meta.recordIdMap[collectionName] = String(found.id);
        saveMeta(meta);
        return String(found.id);
      }
      return null;
    });
  }

  function pushCollectionImmediate(name, value) {
    if (!isEnabled() || SYNCABLE_COLLECTIONS.indexOf(name) === -1) {
      return Promise.resolve(null);
    }
    var ts = Date.now();
    var body = {
      collection: name,
      updatedAt: ts,
      payload: value
    };
    return resolveRecordMockId(name).then(function (mockId) {
      if (mockId) {
        return apiFetch("/records/" + encodeURIComponent(mockId), {
          method: "PUT",
          body: JSON.stringify(body)
        });
      }
      return apiFetch("/records", {
        method: "POST",
        body: JSON.stringify(body)
      }).then(function (created) {
        if (created && created.id) {
          var meta = loadMeta();
          meta.recordIdMap[name] = String(created.id);
          saveMeta(meta);
        }
        return created;
      });
    });
  }

  function pushCollection(name, value) {
    if (!isEnabled() || SYNCABLE_COLLECTIONS.indexOf(name) === -1) return;
    var meta = loadMeta();
    meta.localUpdatedAt[name] = Date.now();
    saveMeta(meta);

    if (_debounceTimers[name]) {
      clearTimeout(_debounceTimers[name]);
    }
    _debounceTimers[name] = setTimeout(function () {
      delete _debounceTimers[name];
      pushCollectionImmediate(name, value).catch(function (err) {
        enqueueOp({ type: "pushCollection", name: name, value: value });
        var m = loadMeta();
        m.status = "error";
        m.lastError = String(err && err.message ? err.message : err);
        saveMeta(m);
      });
    }, DEBOUNCE_MS);
  }

  function flushQueue() {
    if (!isEnabled() || _flushing) return Promise.resolve({ flushed: 0 });
    var q = loadQueue();
    if (!q.length) return Promise.resolve({ flushed: 0 });
    _flushing = true;
    var remaining = [];
    var flushed = 0;

    return q
      .reduce(function (chain, op) {
        return chain.then(function () {
          var p;
          if (op.type === "upsertUser") p = upsertUserImmediate(op.account);
          else if (op.type === "deleteUser") p = deleteUserImmediate(op.appId);
          else if (op.type === "pushCollection") p = pushCollectionImmediate(op.name, op.value);
          else p = Promise.resolve();
          return p
            .then(function () {
              flushed += 1;
            })
            .catch(function () {
              remaining.push(op);
            });
        });
      }, Promise.resolve())
      .then(function () {
        saveQueue(remaining);
        _flushing = false;
        return { flushed: flushed, remaining: remaining.length };
      });
  }

  function syncFromCloud() {
    if (!isEnabled()) {
      return Promise.resolve({ skipped: true, reason: "disabled" });
    }
    if (_syncPromise) return _syncPromise;

    _syncPromise = flushQueue()
      .then(function () {
        return Promise.all([
          apiFetch("/users", { method: "GET" }),
          apiFetch("/records", { method: "GET" })
        ]);
      })
      .then(function (results) {
        var remoteUsers = Array.isArray(results[0]) ? results[0] : [];
        var remoteRecords = Array.isArray(results[1]) ? results[1] : [];
        var meta = loadMeta();

        var prevSnap = "";
        try {
          prevSnap = localStorage.getItem("thp_accounts_v2") || "";
        } catch (_) {}

        // Map and apply remote users if Cloud has valid TinHocPortal accounts
        var changed = false;
        var validRemoteUsers = remoteUsers.filter(isValidRemoteAccount);
        if (validRemoteUsers.length > 0) {
          var mappedUsers = validRemoteUsers.map(function (u) {
            var acc = deserializeAccount(u);
            meta.userIdMap[acc.id] = String(u.id);
            return acc;
          });
          if (window.THPAuth && typeof window.THPAuth.applyCloudAccounts === "function") {
            window.THPAuth.applyCloudAccounts(mappedUsers);
            try {
              if ((localStorage.getItem("thp_accounts_v2") || "") !== prevSnap) {
                changed = true;
              }
            } catch (_) {}
          }
        }

        // Map and apply remote store collections
        var appliedCount = 0;
        remoteRecords.forEach(function (rec) {
          if (!rec || !rec.collection) return;
          meta.recordIdMap[rec.collection] = String(rec.id);
          if (SYNCABLE_COLLECTIONS.indexOf(rec.collection) !== -1 && rec.payload !== undefined) {
            if (window.THPStore && typeof window.THPStore.applyCloudRecord === "function") {
              var oldJson = "";
              try {
                oldJson = JSON.stringify(window.THPStore.load(rec.collection));
              } catch (_) {}
              window.THPStore.applyCloudRecord(rec.collection, rec.payload);
              appliedCount += 1;
              try {
                if (JSON.stringify(rec.payload) !== oldJson) {
                  changed = true;
                }
              } catch (_) {}
            }
          }
        });

        meta.status = "connected";
        meta.lastSyncAt = Date.now();
        meta.lastError = "";
        saveMeta(meta);

        if (window.THPStore && typeof window.THPStore.syncUnreadBadges === "function") {
          window.THPStore.syncUnreadBadges();
        }

        var detail = {
          usersCount: validRemoteUsers.length,
          recordsCount: appliedCount,
          changed: changed,
          syncedAt: meta.lastSyncAt
        };
        try {
          window.dispatchEvent(new CustomEvent("thp:apisynced", { detail: detail }));
        } catch (_) {}

        // Auto-refresh read/dashboard views once if Cloud data updated localStorage after initial render
        if (changed) {
          try {
            var p = String((window.location && window.location.pathname) || "").toLowerCase();
            var skipReload = /(settings|login|register|forgot-password|reset-password|student-practice-do|student-quiz)\.html$/.test(p);
            if (!skipReload) {
              var guardKey = "thp_api_reload_" + p;
              var lastAt = Number(sessionStorage.getItem(guardKey) || "0");
              if (Date.now() - lastAt > 4000) {
                sessionStorage.setItem(guardKey, String(Date.now()));
                window.location.reload();
              }
            }
          } catch (_) {}
        }

        _syncPromise = null;
        return Object.assign({ ok: true }, detail);
      })
      .catch(function (err) {
        var meta = loadMeta();
        meta.status = "error";
        meta.lastError = String(err && err.message ? err.message : err);
        saveMeta(meta);
        _syncPromise = null;
        return { ok: false, error: meta.lastError };
      });

    return _syncPromise;
  }

  function runInChunks(items, chunkSize, worker) {
    var index = 0;
    function next() {
      if (index >= items.length) return Promise.resolve();
      var slice = items.slice(index, index + chunkSize);
      index += chunkSize;
      return Promise.all(slice.map(worker)).then(next);
    }
    return next();
  }

  function seedToCloud() {
    if (!isEnabled()) {
      return Promise.reject(new Error("Chưa cấu hình Mock API Base URL."));
    }
    return Promise.all([
      apiFetch("/users", { method: "GET" }),
      apiFetch("/records", { method: "GET" })
    ]).then(function (results) {
      var remoteUsers = Array.isArray(results[0]) ? results[0] : [];
      var remoteRecords = Array.isArray(results[1]) ? results[1] : [];
      var meta = loadMeta();

      remoteUsers.forEach(function (u) {
        var appId = String(u.appId || u.id);
        meta.userIdMap[appId] = String(u.id);
      });
      remoteRecords.forEach(function (r) {
        if (r && r.collection) {
          meta.recordIdMap[r.collection] = String(r.id);
        }
      });
      saveMeta(meta);

      var accounts =
        window.THPAuth && typeof window.THPAuth.getAccounts === "function"
          ? window.THPAuth.getAccounts()
          : [];
      var collections = SYNCABLE_COLLECTIONS.filter(function (c) {
        return window.THPStore && typeof window.THPStore.load === "function";
      });

      var usersSeeded = 0;
      var recordsSeeded = 0;

      return runInChunks(accounts, 1, function (acc) {
        return upsertUserImmediate(acc).then(function () {
          usersSeeded += 1;
        });
      })
        .then(function () {
          return runInChunks(collections, 1, function (colName) {
            var val = window.THPStore.load(colName);
            return pushCollectionImmediate(colName, val).then(function () {
              recordsSeeded += 1;
            });
          });
        })
        .then(function () {
          var m = loadMeta();
          m.status = "connected";
          m.lastSyncAt = Date.now();
          m.lastError = "";
          saveMeta(m);
          return { ok: true, usersSeeded: usersSeeded, recordsSeeded: recordsSeeded };
        });
    });
  }

  function getStatus() {
    var meta = loadMeta();
    var url = getBaseUrl();
    return {
      enabled: Boolean(url),
      baseUrl: url,
      status: url ? meta.status || "configured" : "local",
      lastSyncAt: meta.lastSyncAt || 0,
      lastError: meta.lastError || "",
      pendingQueue: loadQueue().length
    };
  }

  window.addEventListener("online", function () {
    if (isEnabled()) {
      flushQueue().then(function () {
        syncFromCloud();
      });
    }
  });

  window.THPMockApi = {
    SYNCABLE_COLLECTIONS: SYNCABLE_COLLECTIONS.slice(),
    getBaseUrl: getBaseUrl,
    getSuggestedBaseUrl: getSuggestedBaseUrl,
    setBaseUrl: setBaseUrl,
    clearBaseUrl: clearBaseUrl,
    isEnabled: isEnabled,
    getStatus: getStatus,
    testConnection: testConnection,
    upsertUser: upsertUser,
    deleteUserByAppId: deleteUserByAppId,
    pushCollection: pushCollection,
    syncFromCloud: syncFromCloud,
    seedToCloud: seedToCloud,
    flushQueue: flushQueue
  };
})();

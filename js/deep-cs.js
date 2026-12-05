/* ============================================================
   TinHocPortal — deep-cs.js
   Động cơ phương pháp học tập DEEP-CS v2.0 (Pure Vanilla JS)
   - Gated DAG & Custom Route Builder (Topological Sort + Reorder)
   - 3-Minute Exemption Check (Miễn trừ có xác thực ≥ 80%)
   - Dual-Axis Metacognitive Calibration (4 trạng thái chống ảo giác hiểu bài)
   - Dive Log / Learning Journal & Spaced Recall (1–3–7–21 ngày, R(t) = e^(-t/S))
   - 4-Beat Lesson Progress (touch, predict, do, anchor)
   ============================================================ */
(function (global) {
  "use strict";

  var STORAGE_KEY = "thp-deepcs-state-v2";
  var RECALL_INTERVALS = [1, 3, 7, 21];
  var EXTENDED_INTERVALS = [1, 3, 7, 21, 45];
  var HAZE_THRESHOLD = 0.75;
  var VALID_BEATS = ["touch", "predict", "do", "anchor"];
  var EXEMPTION_BADGE = "⚡ Miễn trừ có xác thực";
  var MS_PER_DAY = 86400000;

  var DEFAULT_DAG = {
    ch1: {
      id: "ch1",
      order: 1,
      title: "Chương 1 • Tin học văn phòng",
      mins: 90,
      hard: [],
      soft: []
    },
    ch2: {
      id: "ch2",
      order: 2,
      title: "Chương 2 • Hệ điều hành & Máy tính",
      mins: 75,
      hard: ["ch1"],
      soft: []
    },
    ch3: {
      id: "ch3",
      order: 3,
      title: "Chương 3 • Mạng máy tính & Internet",
      mins: 75,
      hard: ["ch2"],
      soft: ["ch1"]
    },
    ch4: {
      id: "ch4",
      order: 4,
      title: "Chương 4 • An toàn & Bảo mật",
      mins: 65,
      hard: ["ch3"],
      soft: ["ch2"]
    },
    ch5: {
      id: "ch5",
      order: 5,
      title: "Chương 5 • Tư duy thuật toán",
      mins: 80,
      hard: ["ch4"],
      soft: ["ch2"]
    }
  };

  var _curriculumDeepCs = null;
  var _curriculumChapters = null;
  var _curriculumLessons = null;

  function nowIso() {
    return new Date().toISOString();
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getCurrentMode() {
    if (global.THPTheme && typeof global.THPTheme.getLearningMode === "function") {
      return global.THPTheme.getLearningMode();
    }
    try {
      var attr = global.document && global.document.documentElement
        ? global.document.documentElement.getAttribute("data-learning-mode")
        : null;
      if (attr === "ocean" || attr === "standard") return attr;
    } catch (e) {}
    return "standard";
  }

  function emitChange(type, detail) {
    if (typeof global.dispatchEvent !== "function" || typeof global.CustomEvent !== "function") {
      return;
    }
    try {
      global.dispatchEvent(
        new global.CustomEvent("thp:deepcschange", {
          detail: Object.assign({ type: type }, detail || {})
        })
      );
    } catch (e) {}
  }

  function createEmptyState() {
    return {
      version: 2,
      completedChapters: [],
      exemptedChapters: {},
      customRoute: {
        targets: [],
        order: [],
        updatedAt: null
      },
      lessonBeats: {},
      calibrations: [],
      mismatches: [],
      unlockedBreakpoints: {},
      recallQueue: {},
      exemptionHistory: []
    };
  }

  function normalizeState(raw) {
    var base = createEmptyState();
    if (!raw || typeof raw !== "object") return base;
    base.completedChapters = Array.isArray(raw.completedChapters) ? raw.completedChapters.slice() : [];
    base.exemptedChapters = raw.exemptedChapters && typeof raw.exemptedChapters === "object"
      ? Object.assign({}, raw.exemptedChapters)
      : {};
    if (raw.customRoute && typeof raw.customRoute === "object") {
      base.customRoute = {
        targets: Array.isArray(raw.customRoute.targets) ? raw.customRoute.targets.slice() : [],
        order: Array.isArray(raw.customRoute.order) ? raw.customRoute.order.slice() : [],
        updatedAt: raw.customRoute.updatedAt || null
      };
    }
    base.lessonBeats = raw.lessonBeats && typeof raw.lessonBeats === "object" ? Object.assign({}, raw.lessonBeats) : {};
    base.calibrations = Array.isArray(raw.calibrations) ? raw.calibrations.slice(0, 200) : [];
    base.mismatches = Array.isArray(raw.mismatches) ? raw.mismatches.slice(0, 120) : [];
    base.unlockedBreakpoints = raw.unlockedBreakpoints && typeof raw.unlockedBreakpoints === "object"
      ? Object.assign({}, raw.unlockedBreakpoints)
      : {};
    base.recallQueue = raw.recallQueue && typeof raw.recallQueue === "object"
      ? Object.assign({}, raw.recallQueue)
      : {};
    base.exemptionHistory = Array.isArray(raw.exemptionHistory) ? raw.exemptionHistory.slice(0, 60) : [];
    return base;
  }

  function getState() {
    try {
      if (global.localStorage) {
        var raw = global.localStorage.getItem(STORAGE_KEY);
        if (raw) return normalizeState(JSON.parse(raw));
      }
    } catch (e) {}
    return createEmptyState();
  }

  function saveState(state) {
    var normalized = normalizeState(state);
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      }
    } catch (e) {}
    return normalized;
  }

  function resetState() {
    var fresh = createEmptyState();
    saveState(fresh);
    emitChange("reset", {});
    return fresh;
  }

  function toIdSet(input) {
    var set = {};
    if (!input) return set;
    if (typeof Set !== "undefined" && input instanceof Set) {
      input.forEach(function (v) { if (v) set[String(v)] = true; });
      return set;
    }
    if (Array.isArray(input)) {
      input.forEach(function (v) {
        if (typeof v === "string" && v) set[v] = true;
        else if (v && v.id) set[String(v.id)] = true;
      });
      return set;
    }
    if (typeof input === "object") {
      Object.keys(input).forEach(function (k) {
        if (input[k]) set[k] = true;
      });
    }
    return set;
  }

  /* ---------- 1. Curriculum & DAG Normalization ---------- */

  function setCurriculumData(payload) {
    if (!payload || typeof payload !== "object") return;
    if (payload.deepCs) {
      _curriculumDeepCs = payload.deepCs;
    } else if (payload.dag || payload.exemptionChecks || payload.methodology) {
      _curriculumDeepCs = payload;
    }
    if (Array.isArray(payload.chapters)) {
      _curriculumChapters = payload.chapters;
    }
    if (Array.isArray(payload.lessons)) {
      _curriculumLessons = payload.lessons;
    }
  }

  function normalizeDag(dagConfig) {
    var dag = {};
    // Bắt đầu từ bản đồ mặc định nếu không truyền dagConfig tùy chỉnh hoàn toàn
    var source = dagConfig || (_curriculumDeepCs && _curriculumDeepCs.dag) || null;

    if (!source) {
      Object.keys(DEFAULT_DAG).forEach(function (k) {
        dag[k] = clone(DEFAULT_DAG[k]);
      });
    } else if (Array.isArray(source.nodes)) {
      source.nodes.forEach(function (node, idx) {
        var id = node.id || node.chapterId;
        if (!id) return;
        dag[id] = {
          id: id,
          order: typeof node.order === "number" ? node.order : idx + 1,
          title: node.title || (DEFAULT_DAG[id] ? DEFAULT_DAG[id].title : id),
          mins: Number(node.estimatedMinutes || node.mins) || (DEFAULT_DAG[id] ? DEFAULT_DAG[id].mins : 60),
          hard: Array.isArray(node.hardGates)
            ? node.hardGates.slice()
            : Array.isArray(node.hard)
              ? node.hard.slice()
              : Array.isArray(node.prerequisites)
                ? node.prerequisites.slice()
                : [],
          soft: Array.isArray(node.softLinks)
            ? node.softLinks.slice()
            : Array.isArray(node.soft)
              ? node.soft.slice()
              : []
        };
      });
    } else if (source.hardGates && typeof source.hardGates === "object") {
      var ids = Object.keys(DEFAULT_DAG);
      Object.keys(source.hardGates).forEach(function (k) {
        if (ids.indexOf(k) === -1) ids.push(k);
      });
      ids.forEach(function (id, idx) {
        var def = DEFAULT_DAG[id] || { id: id, order: idx + 1, title: id, mins: 60, hard: [], soft: [] };
        var hardVal = source.hardGates[id];
        var softVal = source.softLinks && source.softLinks[id];
        dag[id] = {
          id: id,
          order: def.order,
          title: def.title,
          mins: def.mins,
          hard: Array.isArray(hardVal) ? hardVal.slice() : def.hard.slice(),
          soft: Array.isArray(softVal) ? softVal.slice() : def.soft.slice()
        };
      });
    } else if (typeof source === "object") {
      // Bản đồ trực tiếp { ch1: { hard: [], mins: ... }, ... }
      var keys = Object.keys(source);
      var idxCount = 0;
      keys.forEach(function (id) {
        var item = source[id];
        if (!item || typeof item !== "object") return;
        if (id === "recommendedRoutes" || id === "methodology" || id === "maxFanIn") return;
        idxCount += 1;
        var def = DEFAULT_DAG[id] || {};
        dag[id] = {
          id: item.id || id,
          order: typeof item.order === "number" ? item.order : (def.order || idxCount),
          title: item.title || def.title || id,
          mins: Number(item.estimatedMinutes || item.mins) || def.mins || 60,
          hard: Array.isArray(item.hardGates)
            ? item.hardGates.slice()
            : Array.isArray(item.hard)
              ? item.hard.slice()
              : Array.isArray(item.prerequisites)
                ? item.prerequisites.slice()
                : (def.hard ? def.hard.slice() : []),
          soft: Array.isArray(item.softLinks)
            ? item.softLinks.slice()
            : Array.isArray(item.soft)
              ? item.soft.slice()
              : (def.soft ? def.soft.slice() : [])
        };
      });
    }

    if (Object.keys(dag).length === 0) {
      Object.keys(DEFAULT_DAG).forEach(function (k) {
        dag[k] = clone(DEFAULT_DAG[k]);
      });
    }

    // Bổ sung tiêu đề từ danh sách chapters đã tải nếu có
    if (Array.isArray(_curriculumChapters)) {
      _curriculumChapters.forEach(function (ch) {
        if (ch && ch.id && dag[ch.id]) {
          if (ch.title) dag[ch.id].title = ch.title;
          if (typeof ch.order === "number") dag[ch.id].order = ch.order;
        }
      });
    }

    return dag;
  }

  function getCompletedChapterSet(explicitCompleted) {
    if (explicitCompleted !== undefined && explicitCompleted !== null) {
      return toIdSet(explicitCompleted);
    }
    var state = getState();
    var set = toIdSet(state.completedChapters);
    // Đồng bộ tự động với bài kiểm tra đã đạt trong THPStore
    try {
      if (global.THPStore && typeof global.THPStore.load === "function") {
        var attempts = global.THPStore.load("quizAttempts") || [];
        attempts.forEach(function (a) {
          if (a && a.chapterId && a.passed) {
            set[a.chapterId] = true;
          }
        });
      }
    } catch (e) {}
    return set;
  }

  function getExemptedChapterSet(explicitExempted) {
    if (explicitExempted !== undefined && explicitExempted !== null) {
      return toIdSet(explicitExempted);
    }
    var state = getState();
    return toIdSet(state.exemptedChapters);
  }

  function getCompletedChapters() {
    return Object.keys(getCompletedChapterSet());
  }

  function getExemptedChapters() {
    return getState().exemptedChapters;
  }

  function markChapterCompleted(chapterId) {
    if (!chapterId) return false;
    var state = getState();
    if (state.completedChapters.indexOf(chapterId) === -1) {
      state.completedChapters.push(chapterId);
      saveState(state);
      emitChange("chapter-completed", { chapterId: chapterId });
    }
    return true;
  }

  function markChapterExempted(chapterId, detail) {
    if (!chapterId) return false;
    var state = getState();
    state.exemptedChapters[chapterId] = Object.assign(
      {
        chapterId: chapterId,
        exemptedAt: nowIso(),
        passedByExemption: true,
        label: EXEMPTION_BADGE
      },
      detail || {}
    );
    saveState(state);
    emitChange("chapter-exempted", { chapterId: chapterId, detail: state.exemptedChapters[chapterId] });
    return state.exemptedChapters[chapterId];
  }

  function hickHymanBits(choiceCount) {
    var n = Math.max(0, Number(choiceCount) || 0);
    return Number((Math.log(n + 1) / Math.LN2).toFixed(2));
  }

  function hasFullLessonAccess() {
    try {
      if (global.THPAuth && typeof global.THPAuth.getSession === "function") {
        var s = global.THPAuth.getSession();
        if (s && s.fullAccess) return true;
      }
      var raw = (global.sessionStorage && global.sessionStorage.getItem("thp_session_v2")) ||
                (global.localStorage && global.localStorage.getItem("thp_session_v2"));
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.fullAccess) return true;
      }
    } catch (e) {}
    return false;
  }

  function getChapterStatus(chapterId, dagConfig, completedSetInput, exemptedSetInput) {
    var dag = normalizeDag(dagConfig);
    var node = dag[chapterId];
    var completed = getCompletedChapterSet(completedSetInput);
    var exempted = getExemptedChapterSet(exemptedSetInput);

    if (!node) {
      return {
        chapterId: chapterId,
        status: "locked",
        unlocked: false,
        missingPrereqs: [],
        label: "Chưa xác định"
      };
    }

    if (completed[chapterId]) {
      return {
        chapterId: chapterId,
        status: "completed",
        unlocked: true,
        missingPrereqs: [],
        label: "Đã hoàn thành"
      };
    }

    if (exempted[chapterId]) {
      return {
        chapterId: chapterId,
        status: "exempted",
        unlocked: true,
        missingPrereqs: [],
        label: EXEMPTION_BADGE
      };
    }

    if (hasFullLessonAccess()) {
      return {
        chapterId: chapterId,
        status: "ready",
        unlocked: true,
        missingPrereqs: [],
        label: "Đã mở toàn bộ"
      };
    }

    var missing = (node.hard || []).filter(function (prereqId) {
      return !completed[prereqId] && !exempted[prereqId];
    });

    if (missing.length === 0) {
      return {
        chapterId: chapterId,
        status: "ready",
        unlocked: true,
        missingPrereqs: [],
        label: "Sẵn sàng học"
      };
    }

    return {
      chapterId: chapterId,
      status: "locked",
      unlocked: false,
      missingPrereqs: missing,
      label: "Đang khóa (cần " + missing.join(", ") + ")"
    };
  }

  function isChapterUnlocked(chapterId, dagConfig) {
    return getChapterStatus(chapterId, dagConfig).unlocked;
  }

  function getActiveFrontier(completedSetInput, exemptedSetInput, dagConfig) {
    var dag = normalizeDag(dagConfig);
    var completed = getCompletedChapterSet(completedSetInput);
    var exempted = getExemptedChapterSet(exemptedSetInput);

    var fullAccess = hasFullLessonAccess();
    var ready = Object.keys(dag)
      .filter(function (id) {
        if (completed[id] || exempted[id]) return false;
        if (fullAccess) return true;
        return (dag[id].hard || []).every(function (p) {
          return !!completed[p] || !!exempted[p];
        });
      })
      .sort(function (a, b) {
        return (dag[a].order - dag[b].order) || a.localeCompare(b);
      });

    return {
      frontier: ready,
      choiceCount: ready.length,
      hickHymanBits: hickHymanBits(ready.length)
    };
  }

  /* ---------- 2. Gated DAG & Custom Route Builder ---------- */

  function buildCustomRoute(targetChapterIds, completedSetInput, exemptedSetInput, dagConfig) {
    var dag = normalizeDag(dagConfig);
    var targets = Array.isArray(targetChapterIds)
      ? targetChapterIds.slice()
      : (targetChapterIds ? [String(targetChapterIds)] : []);
    targets = targets.filter(function (id, idx, arr) {
      return !!dag[id] && arr.indexOf(id) === idx;
    });

    var completed = getCompletedChapterSet(completedSetInput);
    var exempted = getExemptedChapterSet(exemptedSetInput);
    var satisfied = {};
    Object.keys(completed).forEach(function (k) { satisfied[k] = "completed"; });
    Object.keys(exempted).forEach(function (k) {
      if (!satisfied[k]) satisfied[k] = "exempted";
    });

    var targetSet = toIdSet(targets);
    var needed = {};
    var satisfiedPrereqs = [];

    // Truy ngược toàn bộ tiền đề cứng (Minimum Prerequisite Closure)
    function collect(nodeId, visiting) {
      if (!dag[nodeId] || needed[nodeId]) return;
      if (visiting[nodeId]) return; // chống vòng lặp nếu cấu hình DAG có chu trình
      // Nếu node đã hoàn thành hoặc miễn trừ và không phải đích được chọn lại thì bỏ qua
      if (satisfied[nodeId] && !targetSet[nodeId]) {
        if (satisfiedPrereqs.indexOf(nodeId) === -1) satisfiedPrereqs.push(nodeId);
        return;
      }
      // Nếu node là đích nhưng chính nó đã đạt/miễn trừ, vẫn giữ trong satisfiedPrereqs nhưng không ép học lại tiền đề
      if (satisfied[nodeId] && targetSet[nodeId]) {
        if (satisfiedPrereqs.indexOf(nodeId) === -1) satisfiedPrereqs.push(nodeId);
        return;
      }
      visiting[nodeId] = true;
      needed[nodeId] = true;
      (dag[nodeId].hard || []).forEach(function (prereq) {
        collect(prereq, visiting);
      });
      visiting[nodeId] = false;
    }

    targets.forEach(function (t) {
      collect(t, {});
    });

    // Kahn's Topological Sort bảo đảm thứ tự tiên quyết 100% hợp lệ
    var neededIds = Object.keys(needed);
    var inDegree = {};
    var adj = {};
    neededIds.forEach(function (id) {
      inDegree[id] = 0;
      adj[id] = [];
    });

    neededIds.forEach(function (id) {
      (dag[id].hard || []).forEach(function (prereq) {
        if (needed[prereq]) {
          adj[prereq].push(id);
          inDegree[id] += 1;
        }
      });
    });

    function sortByOrder(a, b) {
      return (dag[a].order - dag[b].order) || a.localeCompare(b);
    }

    var queue = neededIds.filter(function (id) { return inDegree[id] === 0; }).sort(sortByOrder);
    var route = [];

    while (queue.length > 0) {
      var curr = queue.shift();
      route.push(curr);
      adj[curr].forEach(function (next) {
        inDegree[next] -= 1;
        if (inDegree[next] === 0) {
          queue.push(next);
          queue.sort(sortByOrder);
        }
      });
    }

    var valid = route.length === neededIds.length;
    var estimatedMinutes = route.reduce(function (sum, id) {
      return sum + (dag[id] ? dag[id].mins : 0);
    }, 0);

    var missingPrereqs = route.filter(function (id) { return !targetSet[id]; });
    var steps = route.map(function (id, index) {
      var st = getChapterStatus(id, dag, completed, exempted);
      return {
        index: index + 1,
        chapterId: id,
        title: dag[id].title,
        mins: dag[id].mins,
        isTarget: !!targetSet[id],
        hardGates: (dag[id].hard || []).slice(),
        softLinks: (dag[id].soft || []).slice(),
        status: st.status,
        unlocked: st.unlocked,
        missingPrereqs: st.missingPrereqs
      };
    });

    var frontierInfo = getActiveFrontier(completed, exempted, dag);

    return {
      targets: targets,
      route: route,
      steps: steps,
      missingPrereqs: missingPrereqs,
      satisfiedPrereqs: satisfiedPrereqs,
      estimatedMinutes: estimatedMinutes,
      hickHymanBits: frontierInfo.hickHymanBits,
      activeFrontier: frontierInfo.frontier,
      valid: valid,
      error: valid ? null : "Đồ thị phụ thuộc chứa chu trình không hợp lệ."
    };
  }

  function validateRouteOrder(proposedOrder, completedSetInput, exemptedSetInput, dagConfig) {
    var dag = normalizeDag(dagConfig);
    var order = Array.isArray(proposedOrder) ? proposedOrder.slice() : [];
    var seen = {};
    var completed = getCompletedChapterSet(completedSetInput);
    var exempted = getExemptedChapterSet(exemptedSetInput);

    Object.keys(completed).forEach(function (k) { seen[k] = true; });
    Object.keys(exempted).forEach(function (k) { seen[k] = true; });

    for (var i = 0; i < order.length; i++) {
      var id = order[i];
      var node = dag[id];
      if (!node) continue;
      var hard = node.hard || [];
      for (var j = 0; j < hard.length; j++) {
        var prereq = hard[j];
        if (!seen[prereq]) {
          var prereqTitle = dag[prereq] ? dag[prereq].title : prereq;
          return {
            valid: false,
            order: order,
            violation: {
              chapterId: id,
              missingPrereq: prereq,
              message: "Cần hoàn thành " + prereqTitle + " trước khi mở " + node.title + " — hoặc làm Kiểm tra Miễn trừ 3 phút."
            }
          };
        }
      }
      seen[id] = true;
    }

    return {
      valid: true,
      order: order,
      violation: null
    };
  }

  function saveCustomRoute(targetChapterIds, orderInput, dagConfig) {
    var targets = Array.isArray(targetChapterIds) ? targetChapterIds.slice() : [];
    var built = buildCustomRoute(targets, undefined, undefined, dagConfig);
    var finalOrder = Array.isArray(orderInput) && orderInput.length ? orderInput.slice() : built.route;

    var check = validateRouteOrder(finalOrder, undefined, undefined, dagConfig);
    if (!check.valid) {
      return {
        saved: false,
        valid: false,
        violation: check.violation,
        route: built.route
      };
    }

    var state = getState();
    state.customRoute = {
      targets: targets,
      order: finalOrder,
      updatedAt: nowIso()
    };
    saveState(state);
    emitChange("custom-route", { customRoute: state.customRoute });

    return {
      saved: true,
      valid: true,
      customRoute: state.customRoute,
      built: built
    };
  }

  function reorderCustomRoute(fromIndex, toIndex, dagConfig) {
    var state = getState();
    var current = (state.customRoute && state.customRoute.order) ? state.customRoute.order.slice() : [];
    if (
      fromIndex < 0 || fromIndex >= current.length ||
      toIndex < 0 || toIndex >= current.length ||
      fromIndex === toIndex
    ) {
      return { valid: true, saved: false, order: current, violation: null };
    }

    var moved = current.splice(fromIndex, 1)[0];
    current.splice(toIndex, 0, moved);

    var check = validateRouteOrder(current, undefined, undefined, dagConfig);
    if (!check.valid) {
      return {
        valid: false,
        saved: false,
        order: state.customRoute.order.slice(),
        violation: check.violation
      };
    }

    state.customRoute.order = current;
    state.customRoute.updatedAt = nowIso();
    saveState(state);
    emitChange("custom-route-reordered", { order: current });

    return {
      valid: true,
      saved: true,
      order: current,
      violation: null
    };
  }

  function getCustomRoute() {
    var state = getState();
    return clone(state.customRoute);
  }

  /* ---------- 3. 3-Minute Exemption Check ---------- */

  function getExemptionCheck(chapterId) {
    if (!_curriculumDeepCs || !_curriculumDeepCs.exemptionChecks) return null;
    var checks = _curriculumDeepCs.exemptionChecks;
    if (Array.isArray(checks)) {
      for (var i = 0; i < checks.length; i++) {
        if (checks[i] && checks[i].chapterId === chapterId) return checks[i];
      }
      return null;
    }
    return checks[chapterId] || null;
  }

  function evaluateExemption(chapterId, answers, examData) {
    var source = examData || getExemptionCheck(chapterId);
    var questions = [];
    var passPercent = 80;
    var explicitPassCount = null;

    if (Array.isArray(source)) {
      questions = source;
    } else if (source && typeof source === "object") {
      questions = Array.isArray(source.questions) ? source.questions : [];
      if (typeof source.passPercent === "number" && source.passPercent > 0) {
        passPercent = source.passPercent;
      }
      if (typeof source.passCount === "number" && source.passCount > 0) {
        explicitPassCount = source.passCount;
      }
    }

    var total = questions.length;
    if (total === 0) {
      return {
        chapterId: chapterId,
        passed: false,
        score: 0,
        total: 0,
        percent: 0,
        passPercent: passPercent,
        requiredScore: 0,
        badgeLabel: EXEMPTION_BADGE,
        gaps: [],
        details: [],
        unlockedChapters: [],
        error: "Không tìm thấy bộ câu hỏi kiểm tra miễn trừ cho chương " + chapterId
      };
    }

    var answerMap = {};
    if (Array.isArray(answers)) {
      answers.forEach(function (val, idx) {
        if (val && typeof val === "object" && (val.questionId || val.id)) {
          answerMap[val.questionId || val.id] = val.answer || val.selected || "";
        } else {
          answerMap[String(idx)] = val;
        }
      });
    } else if (answers && typeof answers === "object") {
      Object.keys(answers).forEach(function (k) {
        answerMap[k] = answers[k];
      });
    }

    var score = 0;
    var gaps = [];
    var details = [];

    questions.forEach(function (q, idx) {
      var qId = q.id || ("q-" + (idx + 1));
      var rawUser = answerMap[qId] !== undefined ? answerMap[qId] : answerMap[String(idx)];
      var userAns = String(rawUser || "").trim().toUpperCase();
      var correctAns = String(q.correct || q.answer || "").trim().toUpperCase();
      var isCorrect = userAns !== "" && userAns === correctAns;

      if (isCorrect) score += 1;

      var detailItem = {
        index: idx + 1,
        questionId: qId,
        type: q.type || (idx < 2 ? "predict" : "quick-fix"),
        topic: q.topic || q.concept || "",
        lessonId: q.lessonId || "",
        question: q.question || "",
        userAnswer: userAns || null,
        correctAnswer: correctAns,
        isCorrect: isCorrect,
        explanation: q.explanation || q.explain || ""
      };
      details.push(detailItem);

      if (!isCorrect) {
        gaps.push({
          index: idx + 1,
          questionId: qId,
          type: detailItem.type,
          topic: detailItem.topic || ("Câu " + (idx + 1)),
          lessonId: detailItem.lessonId,
          userAnswer: detailItem.userAnswer,
          correctAnswer: detailItem.correctAnswer,
          explanation: detailItem.explanation,
          recommendation: detailItem.lessonId
            ? "Ôn nhanh bài " + detailItem.lessonId + " rồi thử lại — không phạt điểm."
            : "Xem lại phần kiến thức tiền đề tương ứng rồi thử lại — không phạt điểm."
        });
      }
    });

    var percent = Math.round((score / total) * 100);
    var requiredScore = explicitPassCount !== null
      ? Math.min(total, explicitPassCount)
      : Math.ceil((total * passPercent) / 100);
    var passed = explicitPassCount !== null
      ? score >= requiredScore
      : (percent >= passPercent && score >= requiredScore);

    var state = getState();
    var unlockedChapters = [];

    if (passed) {
      state.exemptedChapters[chapterId] = {
        chapterId: chapterId,
        exemptedAt: nowIso(),
        score: score,
        total: total,
        percent: percent,
        passPercent: passPercent,
        passedByExemption: true,
        label: EXEMPTION_BADGE
      };
      unlockedChapters.push(chapterId);
    }

    state.exemptionHistory.unshift({
      id: "ex-" + Date.now(),
      chapterId: chapterId,
      score: score,
      total: total,
      percent: percent,
      passed: passed,
      gapsCount: gaps.length,
      timestamp: nowIso()
    });
    state.exemptionHistory = state.exemptionHistory.slice(0, 60);
    saveState(state);

    emitChange("exemption-evaluated", {
      chapterId: chapterId,
      passed: passed,
      score: score,
      total: total,
      percent: percent
    });

    return {
      chapterId: chapterId,
      passed: passed,
      score: score,
      total: total,
      percent: percent,
      passPercent: passPercent,
      requiredScore: requiredScore,
      badgeLabel: EXEMPTION_BADGE,
      status: passed ? "exempted" : "not-passed",
      penalty: false,
      message: passed
        ? "Đạt " + score + "/" + total + " (" + percent + "%)! Đã gắn nhãn " + EXEMPTION_BADGE + " và mở khóa ngay chương mục tiêu."
        : "Đạt " + score + "/" + total + " (" + percent + "%, cần ≥ " + requiredScore + "/" + total + "). Không phạt điểm — xem " + gaps.length + " lỗ hổng cụ thể bên dưới để ôn nhanh.",
      gaps: gaps,
      details: details,
      unlockedChapters: unlockedChapters
    };
  }

  /* ---------- 4. Spaced Recall (1–3–7–21 ngày) & Retention R(t) = e^(-t/S) ---------- */

  function computeRetention(itemOrLastReviewedAt, stabilityS, nowMs) {
    var now = typeof nowMs === "number" ? nowMs : Date.now();
    var lastIso = null;
    var nextIso = null;
    var S = Number(stabilityS) || 1;

    if (itemOrLastReviewedAt && typeof itemOrLastReviewedAt === "object") {
      lastIso = itemOrLastReviewedAt.lastReviewedAt || itemOrLastReviewedAt.createdAt || null;
      nextIso = itemOrLastReviewedAt.nextReviewAt || null;
      S = Number(itemOrLastReviewedAt.stabilityS || itemOrLastReviewedAt.intervalDays) || 1;
    } else {
      lastIso = itemOrLastReviewedAt;
    }

    S = Math.max(0.5, S);
    var lastMs = lastIso ? Date.parse(lastIso) : now;
    if (isNaN(lastMs)) lastMs = now;

    var elapsedDays = Math.max(0, (now - lastMs) / MS_PER_DAY);
    var retention = Math.exp(-elapsedDays / S);
    var retentionRounded = Number(retention.toFixed(3));
    var nextMs = nextIso ? Date.parse(nextIso) : (lastMs + S * MS_PER_DAY);
    var hazeActive = retention < HAZE_THRESHOLD;
    var isDue = hazeActive || (!isNaN(nextMs) && now >= nextMs);

    return {
      retention: retentionRounded,
      retentionPct: Math.round(retention * 100),
      elapsedDays: Number(elapsedDays.toFixed(2)),
      stabilityS: Number(S.toFixed(2)),
      hazeActive: hazeActive,
      isDue: isDue,
      hazeLabel: hazeActive
        ? (getCurrentMode() === "ocean" ? "Sương Mù Phù Sa • Cần ôn nhanh" : "Đến hạn ôn tập")
        : "Trí nhớ ổn định"
    };
  }

  function updateRecallEntryInState(state, lessonId, calibrationState, meta) {
    var info = meta || {};
    var nowMs = Date.now();
    var existing = state.recallQueue[lessonId] || {
      lessonId: lessonId,
      chapterId: info.chapterId || (String(lessonId).split("-")[0] || ""),
      lessonTitle: info.lessonTitle || lessonId,
      stageIndex: 0,
      intervalDays: RECALL_INTERVALS[0],
      stabilityS: RECALL_INTERVALS[0],
      lastReviewedAt: new Date(nowMs).toISOString(),
      nextReviewAt: new Date(nowMs + RECALL_INTERVALS[0] * MS_PER_DAY).toISOString(),
      reviewCount: 0,
      priority: "normal",
      transferPrompt: info.transferPrompt || ""
    };

    if (info.chapterId) existing.chapterId = info.chapterId;
    if (info.lessonTitle) existing.lessonTitle = info.lessonTitle;
    if (info.transferPrompt) existing.transferPrompt = info.transferPrompt;

    var nextStage = existing.stageIndex || 0;
    var nextS = Number(existing.stabilityS) || 1;
    var priority = existing.priority || "normal";

    if (calibrationState === "illusion-of-competence") {
      // Ảo giác hiểu bài: ưu tiên cao nhất & reset ôn tập về mốc T+1d
      nextStage = 0;
      nextS = 1;
      priority = "high";
    } else if (calibrationState === "calibrated-mastery") {
      nextStage = Math.min(EXTENDED_INTERVALS.length - 1, (existing.reviewCount > 0 ? nextStage + 1 : 0));
      nextS = EXTENDED_INTERVALS[nextStage];
      priority = "normal";
    } else if (calibrationState === "fragile-competence") {
      nextS = Number((Math.max(1, nextS) * 1.2).toFixed(2));
      priority = "normal";
    } else if (calibrationState === "calibrated-gap") {
      nextStage = Math.max(0, nextStage - 1);
      nextS = EXTENDED_INTERVALS[nextStage];
      priority = "normal";
    }

    var intervalDays = EXTENDED_INTERVALS[nextStage] || Math.max(1, Math.round(nextS));
    existing.stageIndex = nextStage;
    existing.intervalDays = intervalDays;
    existing.stabilityS = nextS;
    existing.lastReviewedAt = new Date(nowMs).toISOString();
    existing.nextReviewAt = new Date(nowMs + intervalDays * MS_PER_DAY).toISOString();
    existing.reviewCount = (existing.reviewCount || 0) + 1;
    existing.priority = priority;
    existing.lastCalibrationState = calibrationState;

    state.recallQueue[lessonId] = existing;
    return existing;
  }

  function scheduleRecall(lessonId, meta) {
    if (!lessonId) return null;
    var state = getState();
    var info = meta || {};
    var nowMs = Date.now();
    var intervalDays = Number(info.intervalDays) || RECALL_INTERVALS[0];
    var existing = state.recallQueue[lessonId];

    if (!existing) {
      existing = {
        lessonId: lessonId,
        chapterId: info.chapterId || (String(lessonId).split("-")[0] || ""),
        lessonTitle: info.lessonTitle || lessonId,
        stageIndex: 0,
        intervalDays: intervalDays,
        stabilityS: intervalDays,
        lastReviewedAt: info.lastReviewedAt || new Date(nowMs).toISOString(),
        nextReviewAt: new Date(nowMs + intervalDays * MS_PER_DAY).toISOString(),
        reviewCount: 0,
        priority: info.priority || "normal",
        transferPrompt: info.transferPrompt || ""
      };
      state.recallQueue[lessonId] = existing;
    } else {
      if (info.lessonTitle) existing.lessonTitle = info.lessonTitle;
      if (info.chapterId) existing.chapterId = info.chapterId;
      if (info.transferPrompt) existing.transferPrompt = info.transferPrompt;
      if (info.priority) existing.priority = info.priority;
    }

    saveState(state);
    emitChange("recall-scheduled", { lessonId: lessonId, item: existing });
    return Object.assign({}, existing, computeRetention(existing));
  }

  /* ---------- 5. Dual-Axis Metacognitive Calibration ---------- */

  var CALIBRATION_CATALOG = {
    "calibrated-mastery": {
      label: "Thành thạo đã hiệu chuẩn",
      shortLabel: "Hiểu chắc",
      badgeVariant: "success",
      standardMessage: "Bạn dự đoán chính xác với độ tự tin cao — mô hình tư duy đã khớp cơ chế thực thi.",
      oceanMessage: "Ánh sáng hiệu chuẩn rực rõ! Bạn dự đoán chính xác với độ tự tin cao và sẵn sàng lặn sâu hơn.",
      actionSuggestion: "Chuyển sang bài tiếp theo hoặc tăng khoảng ôn tập."
    },
    "illusion-of-competence": {
      label: "Ảo giác hiểu bài",
      shortLabel: "Ảo giác hiểu bài",
      badgeVariant: "error",
      standardMessage: "Cảnh báo Ảo giác hiểu bài (Tự tin cao nhưng dự đoán sai)! Đã lưu vào Nhật ký học tập và đặt lịch ôn lại mốc T+1 ngày.",
      oceanMessage: "Tín hiệu Hiệu chuẩn Vàng — Ảo giác hiểu bài! Đã ghim vào Nhật ký Lặn và kích hoạt phao ôn tập T+1 ngày.",
      actionSuggestion: "Đọc kỹ giải thích & đối chiếu thẻ Điểm gãy Ẩn dụ → Notional Machine để sửa mô hình tâm trí."
    },
    "fragile-competence": {
      label: "Thành thạo còn mong manh",
      shortLabel: "Đúng nhưng chưa chắc",
      badgeVariant: "info",
      standardMessage: "Bạn trả lời đúng dù còn phân vân — hãy xem nhanh giải thích để củng cố sự tự tin.",
      oceanMessage: "Bạn đã bắt trúng tín hiệu nhưng còn do dự — củng cố nhanh điểm chốt để vững tay lái trước khi lặn tiếp.",
      actionSuggestion: "Củng cố bằng 1 ví dụ chuyển giao gần để biến đoán đúng thành hiểu chắc."
    },
    "calibrated-gap": {
      label: "Khoảng trống đã nhận diện",
      shortLabel: "Cần ôn thêm",
      badgeVariant: "warning",
      standardMessage: "Bạn nhận thức đúng phần mình chưa vững — hãy bật Gợi ý Socratic hoặc xem lại phần lý thuyết cốt lõi.",
      oceanMessage: "La bàn nhận diện chuẩn xác khoảng trống! Hãy bật Phao Hỗ trợ Socratic hoặc lướt lại dòng hải lưu nền.",
      actionSuggestion: "Mở Phao Hỗ trợ Socratic và thử lại không bị trừ điểm."
    }
  };

  function classifyCalibration(confidence1to5, isCorrect) {
    var conf = Math.max(1, Math.min(5, Math.round(Number(confidence1to5) || 3)));
    var correct = !!isCorrect;
    if (conf >= 4 && correct) return "calibrated-mastery";
    if (conf >= 4 && !correct) return "illusion-of-competence";
    if (conf <= 3 && correct) return "fragile-competence";
    return "calibrated-gap";
  }

  function recordCalibration(lessonId, confidence1to5, isCorrect, meta) {
    var conf = Math.max(1, Math.min(5, Math.round(Number(confidence1to5) || 3)));
    var correct = !!isCorrect;
    var calState = classifyCalibration(conf, correct);
    var spec = CALIBRATION_CATALOG[calState];
    var info = meta || {};
    var ts = nowIso();
    var chapterId = info.chapterId || (String(lessonId || "").split("-")[0] || "");
    var mode = getCurrentMode();

    var state = getState();
    var entry = {
      id: "cal-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      lessonId: lessonId || "general",
      chapterId: chapterId,
      lessonTitle: info.lessonTitle || lessonId || "",
      confidence: conf,
      isCorrect: correct,
      state: calState,
      label: spec.label,
      predicted: info.predicted !== undefined ? info.predicted : null,
      actual: info.actual !== undefined ? info.actual : null,
      prompt: info.prompt || "",
      explain: info.explain || info.explanation || "",
      schulteLevel: info.schulteLevel || "",
      source: info.source || "lesson-predict",
      timestamp: ts
    };

    state.calibrations.unshift(entry);
    state.calibrations = state.calibrations.slice(0, 200);

    // Lưu mọi dự đoán sai vào Nhật ký (ưu tiên nổi bật Ảo giác hiểu bài)
    var mismatchRecord = null;
    if (!correct) {
      mismatchRecord = {
        id: "mis-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
        lessonId: entry.lessonId,
        chapterId: chapterId,
        lessonTitle: entry.lessonTitle,
        confidence: conf,
        isHighConfidenceError: calState === "illusion-of-competence",
        calibrationState: calState,
        predicted: entry.predicted,
        actual: entry.actual,
        prompt: entry.prompt,
        explain: entry.explain,
        schulteLevel: entry.schulteLevel,
        selfExplanation: info.selfExplanation || "",
        resolved: false,
        timestamp: ts
      };
      state.mismatches.unshift(mismatchRecord);
      state.mismatches = state.mismatches.slice(0, 120);
    }

    // Cập nhật hàng đợi ôn tập 1–3–7–21 ngày (illusion-of-competence reset T+1d!)
    var recallEntry = lessonId
      ? updateRecallEntryInState(state, lessonId, calState, info)
      : null;

    saveState(state);
    emitChange("calibration", {
      lessonId: entry.lessonId,
      calibrationState: calState,
      entry: entry
    });

    return {
      id: entry.id,
      lessonId: entry.lessonId,
      confidence: conf,
      isCorrect: correct,
      state: calState,
      label: spec.label,
      shortLabel: spec.shortLabel,
      badgeVariant: spec.badgeVariant,
      isIllusion: calState === "illusion-of-competence",
      message: mode === "ocean" ? spec.oceanMessage : spec.standardMessage,
      standardMessage: spec.standardMessage,
      oceanMessage: spec.oceanMessage,
      actionSuggestion: spec.actionSuggestion,
      mismatch: mismatchRecord,
      recall: recallEntry ? Object.assign({}, recallEntry, computeRetention(recallEntry)) : null
    };
  }

  function getCalibrationStats() {
    var state = getState();
    var list = state.calibrations || [];
    var counts = {
      "calibrated-mastery": 0,
      "illusion-of-competence": 0,
      "fragile-competence": 0,
      "calibrated-gap": 0
    };
    var correctCount = 0;
    var confSum = 0;

    list.forEach(function (c) {
      if (counts[c.state] !== undefined) counts[c.state] += 1;
      if (c.isCorrect) correctCount += 1;
      confSum += Number(c.confidence) || 3;
    });

    var total = list.length;
    var wellCalibrated = counts["calibrated-mastery"] + counts["calibrated-gap"];

    return {
      total: total,
      counts: counts,
      accuracyPct: total ? Math.round((correctCount / total) * 100) : 0,
      illusionCount: counts["illusion-of-competence"],
      illusionRatePct: total ? Math.round((counts["illusion-of-competence"] / total) * 100) : 0,
      avgConfidence: total ? Number((confSum / total).toFixed(1)) : 0,
      calibrationScorePct: total ? Math.round((wellCalibrated / total) * 100) : 0
    };
  }

  /* ---------- 6. Dive Log / Learning Journal Subsystems ---------- */

  function completeRecallReview(lessonId, confidence1to5, isCorrect, meta) {
    var res = recordCalibration(
      lessonId,
      confidence1to5,
      isCorrect,
      Object.assign({ source: "spaced-recall" }, meta || {})
    );
    emitChange("recall-reviewed", { lessonId: lessonId, result: res });
    return res;
  }

  function getRecallQueue(options) {
    var opts = options || {};
    var nowMs = typeof opts.nowMs === "number" ? opts.nowMs : Date.now();
    var state = getState();
    var items = Object.keys(state.recallQueue).map(function (lessonId) {
      var raw = state.recallQueue[lessonId];
      var ret = computeRetention(raw, raw.stabilityS, nowMs);
      return Object.assign({}, raw, ret);
    });

    if (opts.chapterId) {
      items = items.filter(function (i) { return i.chapterId === opts.chapterId; });
    }
    if (opts.onlyDue) {
      items = items.filter(function (i) { return i.isDue || i.hazeActive; });
    }

    // Sắp xếp: ưu tiên cao (ảo giác hiểu bài) -> đang đến hạn/sương mù -> độ tươi mới thấp nhất
    items.sort(function (a, b) {
      var pA = a.priority === "high" ? 0 : 1;
      var pB = b.priority === "high" ? 0 : 1;
      if (pA !== pB) return pA - pB;
      if (a.isDue !== b.isDue) return a.isDue ? -1 : 1;
      return a.retention - b.retention;
    });

    return items;
  }

  function getHazeLessons(nowMs) {
    return getRecallQueue({ nowMs: nowMs }).filter(function (item) {
      return item.hazeActive;
    });
  }

  function getChapterHaze(chapterId, nowMs) {
    var items = getRecallQueue({ chapterId: chapterId, nowMs: nowMs });
    var hazeItems = items.filter(function (i) { return i.hazeActive; });
    var minRetention = items.length
      ? Math.min.apply(null, items.map(function (i) { return i.retention; }))
      : 1;
    return {
      chapterId: chapterId,
      hasHaze: hazeItems.length > 0,
      hazeCount: hazeItems.length,
      trackedCount: items.length,
      minRetention: minRetention,
      minRetentionPct: Math.round(minRetention * 100),
      hazeItems: hazeItems
    };
  }

  function getMismatches() {
    var state = getState();
    return state.mismatches.slice().sort(function (a, b) {
      if (a.isHighConfidenceError !== b.isHighConfidenceError) {
        return a.isHighConfidenceError ? -1 : 1;
      }
      return String(b.timestamp || "").localeCompare(String(a.timestamp || ""));
    });
  }

  function updateMismatchReflection(mismatchId, selfExplanation) {
    var state = getState();
    for (var i = 0; i < state.mismatches.length; i++) {
      if (state.mismatches[i].id === mismatchId) {
        state.mismatches[i].selfExplanation = String(selfExplanation || "").trim();
        state.mismatches[i].updatedAt = nowIso();
        saveState(state);
        emitChange("mismatch-updated", { mismatchId: mismatchId });
        return state.mismatches[i];
      }
    }
    return null;
  }

  function resolveMismatch(mismatchId, resolved) {
    var state = getState();
    for (var i = 0; i < state.mismatches.length; i++) {
      if (state.mismatches[i].id === mismatchId) {
        state.mismatches[i].resolved = resolved !== false;
        state.mismatches[i].updatedAt = nowIso();
        saveState(state);
        emitChange("mismatch-resolved", { mismatchId: mismatchId });
        return state.mismatches[i];
      }
    }
    return null;
  }

  function unlockBreakpoint(lessonId, breakpointData) {
    if (!lessonId) return null;
    var state = getState();
    var data = breakpointData || {};
    var existing = state.unlockedBreakpoints[lessonId];
    var ts = nowIso();

    var record = {
      lessonId: lessonId,
      chapterId: data.chapterId || (existing && existing.chapterId) || (String(lessonId).split("-")[0] || ""),
      lessonTitle: data.lessonTitle || (existing && existing.lessonTitle) || lessonId,
      surfaceMetaphor: data.surfaceMetaphor || (existing && existing.surfaceMetaphor) || "",
      breakpointScenario: data.breakpointScenario || (existing && existing.breakpointScenario) || "",
      notionalMachine: data.notionalMachine || (existing && existing.notionalMachine) || "",
      status: data.status || (existing && existing.status === "mastered" ? "mastered" : "exposed"),
      unlockedAt: (existing && existing.unlockedAt) || ts,
      updatedAt: ts
    };

    state.unlockedBreakpoints[lessonId] = record;
    saveState(state);
    emitChange("breakpoint-unlocked", { lessonId: lessonId, record: record });
    return record;
  }

  function masterBreakpoint(lessonId) {
    var state = getState();
    if (!state.unlockedBreakpoints[lessonId]) return null;
    state.unlockedBreakpoints[lessonId].status = "mastered";
    state.unlockedBreakpoints[lessonId].updatedAt = nowIso();
    saveState(state);
    emitChange("breakpoint-mastered", { lessonId: lessonId });
    return state.unlockedBreakpoints[lessonId];
  }

  function getUnlockedBreakpoints() {
    var state = getState();
    return Object.keys(state.unlockedBreakpoints)
      .map(function (k) { return state.unlockedBreakpoints[k]; })
      .sort(function (a, b) {
        return String(b.updatedAt || b.unlockedAt || "").localeCompare(String(a.updatedAt || a.unlockedAt || ""));
      });
  }

  /* ---------- 7. 4-Beat Lesson Progress (touch, predict, do, anchor) ---------- */

  function formatBeats(lessonId, entry) {
    var raw = entry || {};
    var beats = {
      touch: !!raw.touch,
      predict: !!raw.predict,
      do: !!raw.do,
      anchor: !!raw.anchor
    };
    var count = VALID_BEATS.filter(function (k) { return beats[k]; }).length;
    return {
      lessonId: lessonId,
      beats: beats,
      touch: beats.touch,
      predict: beats.predict,
      do: beats.do,
      anchor: beats.anchor,
      completedCount: count,
      totalBeats: 4,
      pct: Math.round((count / 4) * 100),
      isComplete: count === 4,
      updatedAt: raw.updatedAt || null
    };
  }

  function markBeat(lessonId, beatKey, value, meta) {
    if (!lessonId || VALID_BEATS.indexOf(beatKey) === -1) {
      return getLessonBeats(lessonId);
    }
    var state = getState();
    if (!state.lessonBeats[lessonId]) {
      state.lessonBeats[lessonId] = { touch: false, predict: false, do: false, anchor: false };
    }
    var flag = value !== false;
    state.lessonBeats[lessonId][beatKey] = flag;
    state.lessonBeats[lessonId].updatedAt = nowIso();

    // Khi hoàn thành nhịp ④ Neo (anchor), tự động lên lịch ôn tập 1–3–7–21 ngày nếu chưa có
    if (beatKey === "anchor" && flag && !state.recallQueue[lessonId]) {
      var info = meta || {};
      var nowMs = Date.now();
      state.recallQueue[lessonId] = {
        lessonId: lessonId,
        chapterId: info.chapterId || (String(lessonId).split("-")[0] || ""),
        lessonTitle: info.lessonTitle || lessonId,
        stageIndex: 0,
        intervalDays: RECALL_INTERVALS[0],
        stabilityS: RECALL_INTERVALS[0],
        lastReviewedAt: new Date(nowMs).toISOString(),
        nextReviewAt: new Date(nowMs + RECALL_INTERVALS[0] * MS_PER_DAY).toISOString(),
        reviewCount: 0,
        priority: "normal",
        transferPrompt: info.transferPrompt || ""
      };
    }

    saveState(state);
    var formatted = formatBeats(lessonId, state.lessonBeats[lessonId]);
    emitChange("beat-updated", { lessonId: lessonId, beatKey: beatKey, progress: formatted });
    return formatted;
  }

  function getLessonBeats(lessonId) {
    var state = getState();
    return formatBeats(lessonId, state.lessonBeats[lessonId]);
  }

  function getAllLessonBeats() {
    var state = getState();
    var out = {};
    Object.keys(state.lessonBeats).forEach(function (id) {
      out[id] = formatBeats(id, state.lessonBeats[id]);
    });
    return out;
  }

  function getDiveLogSummary(nowMs) {
    var calibrationStats = getCalibrationStats();
    var mismatches = getMismatches();
    var breakpoints = getUnlockedBreakpoints();
    var recallQueue = getRecallQueue({ nowMs: nowMs });
    var dueItems = recallQueue.filter(function (i) { return i.isDue; });
    var hazeItems = recallQueue.filter(function (i) { return i.hazeActive; });
    var beatsMap = getAllLessonBeats();
    var beatKeys = Object.keys(beatsMap);
    var completedBeatsLessons = beatKeys.filter(function (k) { return beatsMap[k].isComplete; }).length;

    return {
      calibrationStats: calibrationStats,
      mismatches: mismatches,
      highConfidenceErrors: mismatches.filter(function (m) { return m.isHighConfidenceError; }),
      breakpoints: breakpoints,
      recallQueue: recallQueue,
      dueCount: dueItems.length,
      hazeCount: hazeItems.length,
      beatsSummary: {
        startedLessons: beatKeys.length,
        completedLessons: completedBeatsLessons
      },
      completedChapters: getCompletedChapters(),
      exemptedChapters: getExemptedChapters()
    };
  }

  var api = {
    STORAGE_KEY: STORAGE_KEY,
    RECALL_INTERVALS: RECALL_INTERVALS,
    HAZE_THRESHOLD: HAZE_THRESHOLD,
    VALID_BEATS: VALID_BEATS,
    EXEMPTION_BADGE: EXEMPTION_BADGE,
    DEFAULT_DAG: DEFAULT_DAG,

    // State & Curriculum
    getState: getState,
    saveState: saveState,
    resetState: resetState,
    setCurriculumData: setCurriculumData,
    normalizeDag: normalizeDag,

    // Chapters & DAG
    getCompletedChapters: getCompletedChapters,
    getExemptedChapters: getExemptedChapters,
    markChapterCompleted: markChapterCompleted,
    markChapterExempted: markChapterExempted,
    getChapterStatus: getChapterStatus,
    isChapterUnlocked: isChapterUnlocked,
    getActiveFrontier: getActiveFrontier,
    hickHymanBits: hickHymanBits,

    // Custom Route Builder
    buildCustomRoute: buildCustomRoute,
    validateRouteOrder: validateRouteOrder,
    saveCustomRoute: saveCustomRoute,
    reorderCustomRoute: reorderCustomRoute,
    getCustomRoute: getCustomRoute,

    // 3-Minute Exemption Check
    getExemptionCheck: getExemptionCheck,
    evaluateExemption: evaluateExemption,

    // Dual-Axis Metacognitive Calibration
    classifyCalibration: classifyCalibration,
    recordCalibration: recordCalibration,
    getCalibrationStats: getCalibrationStats,

    // Dive Log & Spaced Recall (1–3–7–21 ngày)
    computeRetention: computeRetention,
    scheduleRecall: scheduleRecall,
    completeRecallReview: completeRecallReview,
    getRecallQueue: getRecallQueue,
    getHazeLessons: getHazeLessons,
    getChapterHaze: getChapterHaze,
    getMismatches: getMismatches,
    updateMismatchReflection: updateMismatchReflection,
    resolveMismatch: resolveMismatch,
    unlockBreakpoint: unlockBreakpoint,
    masterBreakpoint: masterBreakpoint,
    getUnlockedBreakpoints: getUnlockedBreakpoints,
    getDiveLogSummary: getDiveLogSummary,

    // 4-Beat Lesson Progress
    markBeat: markBeat,
    getLessonBeats: getLessonBeats,
    getAllLessonBeats: getAllLessonBeats
  };

  global.THPDeepCS = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);

/* ============================================================
   TinHocPortal — app-portal.js
   Tương tác toàn dự án: Chuyển đổi 2 chế độ học (Standard ↔ Ocean),
   Trang Khách (index, visitor-*), Cài đặt, Thông báo,
   Tài khoản hub (*-account.html) và Quản trị viên (admin-*).
   ============================================================ */
(function () {
  "use strict";

  var OCEAN_CHAPTER_META = {
    ch1: {
      badge: "TẦNG 1 • 0–200M",
      zone: "Tầng Mặt Trời",
      range: "0–200m",
      accent: "sky"
    },
    ch2: {
      badge: "TẦNG 2 • 200–1.000M",
      zone: "Tầng Ánh Sáng Yếu",
      range: "200–1.000m",
      accent: "blue"
    },
    ch3: {
      badge: "TẦNG 3 • 1.000–4.000M",
      zone: "Tầng Vực Tối",
      range: "1.000–4.000m",
      accent: "cyan"
    },
    ch4: {
      badge: "TẦNG 4 • 4.000–6.000M",
      zone: "Tầng Vực Sâu",
      range: "4.000–6.000m",
      accent: "teal"
    },
    ch5: {
      badge: "TẦNG 5 • 6.000–11.000M",
      zone: "Rãnh Mariana",
      range: "6.000–11.000m",
      accent: "purple"
    }
  };

  var STANDARD_CHAPTER_META = {
    ch1: { badge: "CHƯƠNG 01", desc: "Soạn thảo văn bản chuẩn, Mail Merge, hàm Excel và trình chiếu chuyên nghiệp." },
    ch2: { badge: "CHƯƠNG 02", desc: "Kiến trúc máy tính, biểu diễn nhị phân, hệ điều hành và dòng lệnh cơ bản." },
    ch3: { badge: "CHƯƠNG 03", desc: "Mô hình mạng TCP/IP, địa chỉ IP, tên miền DNS, HTTP/HTTPS và điện toán đám mây." },
    ch4: { badge: "CHƯƠNG 04", desc: "Nhận diện lừa đảo Phishing, xác thực đa yếu tố, mã hóa dữ liệu và sao lưu an toàn." },
    ch5: { badge: "CHƯƠNG 05", desc: "Tư duy máy tính, lưu đồ thuật toán, cấu trúc điều khiển và tìm kiếm nhị phân." }
  };

  function cleanChapterTitle(title) {
    return String(title || "").replace(/^Chương\s*\d+\s*[•:\-–—]\s*/i, "").trim() || String(title || "");
  }

  function fileName() {
    var p = window.location.pathname.replace(/\\/g, "/");
    if (p.length > 1 && p.charAt(p.length - 1) === "/") {
      var trimmed = p.replace(/\/+$/, "");
      var seg = trimmed.split("/").pop() || "";
      if (/\/pages\/[^/]+$/i.test(trimmed) && seg.indexOf(".") === -1) {
        return seg + ".html";
      }
      return "index.html";
    }
    var name = p.split("/").pop() || "index.html";
    if (name.indexOf(".") === -1) name += ".html";
    return name;
  }

  function getMode() {
    if (window.THPTheme && typeof window.THPTheme.getLearningMode === "function") {
      return window.THPTheme.getLearningMode();
    }
    var attr = document.documentElement.getAttribute("data-learning-mode");
    return attr === "ocean" ? "ocean" : "standard";
  }

  function esc(str) {
    if (window.THPStore && typeof window.THPStore.esc === "function") {
      return window.THPStore.esc(str);
    }
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- 0. Đồng bộ toàn cục 2 chế độ học tập (Chuyển đổi trong Cài đặt) ---------- */
  function syncSharedModeLabels(mode) {
    var current = mode === "ocean" ? "ocean" : "standard";
    var isOcean = current === "ocean";

    if (window.THPTheme && typeof window.THPTheme.syncLearningModeControls === "function") {
      window.THPTheme.syncLearningModeControls(current);
    }

    var footerNote = document.querySelector(".site-footer__note");
    if (footerNote) {
      footerNote.textContent = isOcean
        ? "© 2026 TinHocPortal (Nhóm hoihongdau) • CSE122 • Hành trình 5 tầng biển sâu (0–11.000m)"
        : "© 2026 TinHocPortal (Nhóm hoihongdau) • Học phần Tin học đại cương CSE122 • Lộ trình 5 chương học";
    }
  }

  function initLearningModeGlobal() {
    syncSharedModeLabels(getMode());

    window.addEventListener("thp:modechange", function (e) {
      var nextMode = (e && e.detail && e.detail.mode) ? e.detail.mode : getMode();
      syncSharedModeLabels(nextMode);

      if (window.THPStore) {
        var st = window.THPStore.load("settings") || {};
        if (st.learningMode !== nextMode) {
          st.learningMode = nextMode;
          window.THPStore.save("settings", st);
        }
        if (e && e.detail && e.detail.previousMode && e.detail.previousMode !== nextMode) {
          window.THPStore.toast(
            nextMode === "ocean" ? "Đã chuyển sang Chủ đề Biển sâu" : "Đã chuyển sang Học thông thường",
            nextMode === "ocean"
              ? "Hành trình 5 tầng biển sâu (0–11.000m) đã được áp dụng."
              : "Giao diện học thuật tinh gọn với lộ trình 5 chương học.",
            "info"
          );
        }
      }
    });
  }

  /* ---------- 1. Khách: Xem chương trình (visitor-course-overview.html) ---------- */
  function initVisitorCourse() {
    var gridWrap = document.getElementById("visitor-chapter-grid")
      || document.getElementById("visitor-tier-list")
      || document.querySelector(".udacity-grid")
      || document.querySelector(".tier-list");
    if (!gridWrap) return;

    function renderFromCurriculum(payload) {
      var mode = (payload && payload.mode) || getMode();
      var isOcean = mode === "ocean";
      var chapters = (payload && Array.isArray(payload.chapters) && payload.chapters.length)
        ? payload.chapters
        : (window.THPStore ? window.THPStore.load("chapters") : []);
      var allLessons = (payload && Array.isArray(payload.lessons)) ? payload.lessons : [];

      if (!chapters.length) return;

      gridWrap.className = "udacity-grid";
      gridWrap.innerHTML = chapters.map(function (ch, idx) {
        var chId = ch.id || ("ch" + (idx + 1));
        var num = idx + 1;
        var oceanMeta = OCEAN_CHAPTER_META[chId] || OCEAN_CHAPTER_META.ch1;
        var stdMeta = STANDARD_CHAPTER_META[chId] || { badge: "CHƯƠNG 0" + num, desc: "" };

        var chLessons = allLessons.filter(function (l) {
          return l && l.chapterId === chId;
        });
        var lessonCount = chLessons.length || ch.lessonCount || 6;
        var practiceCount = ch.practiceCount || (idx === 0 ? 7 : 3);

        var coverCls = isOcean ? ("udacity-card__cover--ocean-" + num) : ("udacity-card__cover--std-" + num);
        var coverBadge = isOcean ? oceanMeta.badge : stdMeta.badge;
        var titleText = cleanChapterTitle(ch.shortTitle || ch.title);
        var descText = isOcean
          ? (ch.pedagogicalBridge || ch.pedagogicalGoal || stdMeta.desc)
          : (ch.pedagogicalGoal || stdMeta.desc);
        var statusText = idx === 0
          ? (isOcean ? oceanMeta.zone + " • Mở học thử" : "Mở học thử miễn phí")
          : (isOcean ? oceanMeta.zone + " • Mở khi đăng ký" : "Mở sau khi đăng ký");
        var statusDotCls = idx === 0 ? "udacity-card__dot--active" : "udacity-card__dot--muted";
        var href = idx === 0 ? "visitor-practice-preview.html" : "register.html";
        var actionLabel = idx === 0 ? "Học thử" : "Đăng ký học";

        var chIconMap = { ch1: "file-text", ch2: "cpu", ch3: "globe", ch4: "shield-check", ch5: "git-branch" };
        var coverIconHtml = (window.THPIcons && typeof window.THPIcons.svg === "function")
          ? '<span class="udacity-card__icon" aria-hidden="true">' + window.THPIcons.svg(chIconMap[chId] || "book-open", { size: 20, strokeWidth: 1.5, className: "thp-icon--cover" }) + "</span>"
          : "";
        var previewLessons = chLessons.slice(0, 3).map(function (l) {
          return "<li>" + esc(cleanChapterTitle(l.shortTitle || l.title || "")) + "</li>";
        }).join("");
        var topicsHtml = previewLessons
          ? '<ul class="udacity-card__topics" aria-label="Nội dung tiêu biểu">' + previewLessons + "</ul>"
          : "";

        return (
          '<a class="udacity-card" id="' + esc(chId) + '" href="' + href + '" data-chapter-id="' + esc(chId) + '">' +
            '<div class="udacity-card__cover ' + coverCls + '">' +
              '<span class="udacity-card__badge">' + esc(coverBadge) + "</span>" +
              coverIconHtml +
            "</div>" +
            '<div class="udacity-card__body">' +
              '<h2 class="udacity-card__title">' + esc(titleText) + "</h2>" +
              '<p class="udacity-card__desc">' + esc(descText) + "</p>" +
              topicsHtml +
              '<p class="udacity-card__status">' +
                '<span class="udacity-card__dot ' + statusDotCls + '" aria-hidden="true"></span>' +
                "<span>" + esc(statusText) + "</span>" +
              "</p>" +
            "</div>" +
            '<div class="udacity-card__foot">' +
              "<span>" + lessonCount + " bài · " + practiceCount + " thực hành</span>" +
              '<span class="udacity-card__action">' + esc(actionLabel) + " →</span>" +
            "</div>" +
          "</a>"
        );
      }).join("");
    }

    function loadAndRender(mode) {
      if (window.THPStore && typeof window.THPStore.loadCurriculumForMode === "function") {
        window.THPStore.loadCurriculumForMode(mode || getMode())
          .then(renderFromCurriculum)
          .catch(function () {
            renderFromCurriculum({ mode: mode || getMode(), chapters: [], lessons: [] });
          });
      }
    }

    loadAndRender(getMode());
    window.addEventListener("thp:modechange", function (e) {
      loadAndRender((e && e.detail && e.detail.mode) || getMode());
    });
  }

  /* ---------- 2. Khách: Học thử tương tác (visitor-practice-preview.html) ---------- */
  function initVisitorPracticePreview() {
    var office = document.querySelector(".office--word");
    var panel = document.querySelector(".practice-panel");
    if (!office || !panel) return;

    var steps = panel.querySelectorAll(".pstep");
    var tabs = office.querySelectorAll(".office__tabs span");
    var chips = office.querySelectorAll(".office__chip");
    var docEl = office.querySelector(".office__doc");
    var badge = panel.querySelector(".badge");
    var completed = [false, false];

    function updateUI() {
      var doneCount = completed.filter(Boolean).length;
      if (badge) badge.textContent = "XEM THỬ • " + doneCount + "/2 BƯỚC MỞ";
      steps.forEach(function (st, idx) {
        if (idx > 1) return;
        st.classList.toggle("pstep--done", completed[idx]);
        st.classList.toggle("pstep--current", !completed[idx] && (idx === 0 || completed[idx - 1]));
        var marker = st.querySelector(".pstep__marker");
        if (marker) marker.textContent = completed[idx] ? "✓" : "0" + (idx + 1);
      });
    }

    tabs.forEach(function (tab) {
      tab.style.cursor = "pointer";
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.classList.remove("is-active"); });
        tab.classList.add("is-active");
        if (tab.textContent.indexOf("Thư") !== -1) {
          completed[0] = true;
          updateUI();
          window.THPStore.toast("Hoàn thành bước 1!", "Bạn đã mở thẻ Thư (Mailings) và khởi tạo Start Mail Merge.");
        }
      });
    });

    chips.forEach(function (chip) {
      chip.style.cursor = "pointer";
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("is-active"); });
        chip.classList.add("is-active");
        if (!completed[0]) {
          completed[0] = true;
        } else {
          completed[1] = true;
          if (docEl) {
            docEl.style.boxShadow = "0 0 0 2px #0ea5e9";
          }
          window.THPStore.toast("Hoàn thành phần học thử!", "Đăng ký tài khoản miễn phí để mở khóa 3 bước còn lại và nộp bài.");
        }
        updateUI();
      });
    });

    steps.forEach(function (st, idx) {
      if (idx > 1) return;
      st.style.cursor = "pointer";
      st.addEventListener("click", function () {
        completed[idx] = true;
        if (idx === 1) completed[0] = true;
        updateUI();
        window.THPStore.toast("Đã thử bước 0" + (idx + 1), idx === 1 ? "Bạn đã hoàn thành 2 bước học thử!" : "Nhấp bước 02 hoặc công cụ trên thanh Ribbon để thử tiếp.");
      });
    });

    updateUI();
  }

  /* ---------- 3. Khách: Góp ý chủ đề (visitor-topic-feedback.html) ---------- */
  function initVisitorFeedback() {
    var form = document.querySelector(".feedback-layout form");
    var listWrap = document.querySelector('.feedback-layout aside .stack[style*="gap: var(--sp-3)"]');
    if (!form || !listWrap) return;

    var S = window.THPStore;
    var alertBox = form.querySelector(".alert--success");
    var nameInput = document.getElementById("fb-name");
    var emailInput = document.getElementById("fb-email");
    var topicInput = document.getElementById("fb-topic");
    var reasonInput = document.getElementById("fb-reason");

    var session = window.THPAuth ? window.THPAuth.getSession() : null;
    if (session) {
      if (nameInput) nameInput.value = session.name;
      if (emailInput) emailInput.value = session.email;
    } else {
      if (topicInput) topicInput.value = "";
      if (reasonInput) reasonInput.value = "";
    }
    if (alertBox) alertBox.hidden = true;

    function badgeCls(st) {
      if (st === "reviewing") return "badge--warning";
      if (st === "noted") return "badge--teal";
      return "badge--info";
    }

    function renderList() {
      var list = S.load("feedbacks");
      listWrap.innerHTML = list.map(function (fb) {
        return (
          '<div class="suggest-item">' +
            '<span class="suggest-item__title">' + S.esc(fb.topic) + '</span>' +
            '<span class="badge ' + badgeCls(fb.status) + '">' + S.esc(fb.statusLabel || "Đã gửi") + '</span>' +
          '</div>'
        );
      }).join("");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = nameInput ? nameInput.value.trim() : "";
      var email = emailInput ? emailInput.value.trim() : "";
      var topic = topicInput ? topicInput.value.trim() : "";
      var reason = reasonInput ? reasonInput.value.trim() : "";
      if (!name || !email || !topic || !reason) {
        S.toast("Thiếu thông tin", "Vui lòng điền đầy đủ các trường góp ý.", "error");
        return;
      }
      var list = S.load("feedbacks");
      list.unshift({
        id: "fb-" + Date.now(),
        name: name,
        email: email,
        topic: topic,
        reason: reason,
        status: "sent",
        statusLabel: "Vừa gửi"
      });
      S.save("feedbacks", list);
      S.pushActivity(name + " gửi góp ý chủ đề: " + topic);
      renderList();

      if (alertBox) {
        alertBox.querySelector(".alert__title").textContent = "Đã gửi góp ý thành công";
        alertBox.querySelector(".alert__desc").textContent = 'Cảm ơn bạn! Chủ đề “' + topic + '” đã được ghi nhận.';
        alertBox.hidden = false;
      }
      if (topicInput) topicInput.value = "";
      if (reasonInput) reasonInput.value = "";
      S.toast("Đã gửi góp ý", 'Chủ đề “' + topic + '” đã được lưu.');
    });

    renderList();
  }

  /* ---------- 4. Cài đặt trải nghiệm (settings.html) ---------- */
  function initSettingsPage() {
    var form = document.querySelector("main form");
    if (!form) return;
    var S = window.THPStore;
    var st = S.load("settings");

    var fDark = form.querySelector('input[name="darkMode"]');
    var fLarge = form.querySelector('input[name="largeFont"]');
    var fGrades = form.querySelector('input[name="notifyGrades"]');
    var fLessons = form.querySelector('input[name="notifyLessons"]');
    var fDeadlines = form.querySelector('input[name="notifyDeadlines"]');
    var modeInputs = form.querySelectorAll('input[name="learningMode"]');

    function getSelectedLearningMode() {
      var checked = form.querySelector('input[name="learningMode"]:checked');
      if (checked) return checked.value === "ocean" ? "ocean" : "standard";
      return getMode();
    }

    function syncModeRadios(modeVal) {
      var current = modeVal === "ocean" ? "ocean" : "standard";
      modeInputs.forEach(function (inp) {
        inp.checked = inp.value === current;
        var card = inp.closest(".mode-choice-card");
        if (card) card.classList.toggle("is-active", inp.checked);
      });
    }

    function applyToInputs(cfg, applyMode) {
      if (fDark) fDark.checked = !!cfg.darkMode;
      if (fLarge) fLarge.checked = !!cfg.largeFont;
      if (fGrades) fGrades.checked = !!cfg.notifyGrades;
      if (fLessons) fLessons.checked = !!cfg.notifyLessons;
      if (fDeadlines) fDeadlines.checked = !!cfg.notifyDeadlines;

      var lm = cfg.learningMode === "ocean" ? "ocean" : "standard";
      syncModeRadios(lm);

      if (window.THPTheme) {
        window.THPTheme.applyTheme(cfg.darkMode ? "dark" : "light", true);
        window.THPTheme.applyLargeFont(cfg.largeFont, true);
        if (applyMode && typeof window.THPTheme.applyLearningMode === "function") {
          window.THPTheme.applyLearningMode(lm, true);
        }
      }
    }

    if (window.THPTheme) {
      st.darkMode = window.THPTheme.getSavedTheme() !== "light";
      st.largeFont = window.THPTheme.getSavedLargeFont();
      st.learningMode = window.THPTheme.getLearningMode();
    } else {
      st.learningMode = st.learningMode === "ocean" ? "ocean" : "standard";
    }
    applyToInputs(st, false);

    window.addEventListener("thp:modechange", function (e) {
      var nextMode = (e && e.detail && e.detail.mode) ? e.detail.mode : getMode();
      syncModeRadios(nextMode);
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var next = {
        darkMode: fDark ? fDark.checked : true,
        largeFont: fLarge ? fLarge.checked : false,
        learningMode: getSelectedLearningMode(),
        notifyGrades: fGrades ? fGrades.checked : true,
        notifyLessons: fLessons ? fLessons.checked : true,
        notifyDeadlines: fDeadlines ? fDeadlines.checked : false
      };
      S.save("settings", next);
      applyToInputs(next, true);
      S.toast(
        "Đã lưu cài đặt trải nghiệm",
        "Chế độ học: " + (next.learningMode === "ocean" ? "Chủ đề Biển sâu" : "Học thông thường") + "."
      );
    });

    form.addEventListener("reset", function (e) {
      e.preventDefault();
      var def = Object.assign({ learningMode: "standard" }, S.defaults.settings);
      S.save("settings", def);
      applyToInputs(def, true);
      S.toast("Đã đặt lại mặc định", "Tất cả tùy chọn đã trở về trạng thái ban đầu (Học thông thường).", "info");
    });

    // Quyền riêng tư & Dữ liệu cá nhân (Luật 91/2025/QH15 & NĐ 356/2025/NĐ-CP)
    var summaryEl = document.getElementById("privacy-data-summary");
    var exportBtn = document.getElementById("btn-export-my-data");
    var confirmClearBtn = document.getElementById("btn-confirm-clear-data");
    var clearModalEl = document.getElementById("modal-clear-data-confirm");

    function updatePrivacySummary() {
      if (!summaryEl || typeof S.exportUserData !== "function") return;
      var payload = S.exportUserData();
      summaryEl.textContent = "Đang lưu " + payload.totalKeys + " nhóm dữ liệu cục bộ trên trình duyệt này (hồ sơ mô phỏng, tiến độ bài học, bài tập, nhật ký ôn tập và tùy chọn giao diện).";
    }
    updatePrivacySummary();

    // Kết nối Mock API (MockAPI.io — kiến trúc 2-Resource /users & /records)
    var apiUrlInput = document.getElementById("mock-api-url-input");
    var apiBadgeEl = document.getElementById("mock-api-status-badge");
    var apiMetaEl = document.getElementById("mock-api-status-meta");
    var apiTestBtn = document.getElementById("btn-mock-api-test");
    var apiPullBtn = document.getElementById("btn-mock-api-pull");
    var apiSeedBtn = document.getElementById("btn-mock-api-seed");
    var apiDisconnectBtn = document.getElementById("btn-mock-api-disconnect");
    var Api = window.THPMockApi;

    function renderApiStatus(customMsg) {
      if (!Api || !apiBadgeEl || !apiMetaEl) return;
      var stApi = Api.getStatus();
      if (apiUrlInput && !apiUrlInput.value && stApi.baseUrl) {
        apiUrlInput.value = stApi.baseUrl;
      }
      if (!stApi.enabled) {
        apiBadgeEl.className = "badge badge--neutral";
        apiBadgeEl.textContent = "Chưa cấu hình (Local)";
        apiMetaEl.textContent = customMsg || "Đang dùng bộ nhớ cục bộ localStorage (đồng bộ đám mây mặc định tắt). Dán Base URL của MockAPI.io để bật — khi bật, tài khoản kèm mật khẩu và dữ liệu học tập sẽ được gửi lên dịch vụ đó.";
      } else if (stApi.status === "connected") {
        apiBadgeEl.className = "badge badge--success";
        apiBadgeEl.textContent = "Đã kết nối Cloud";
        var syncStr = stApi.lastSyncAt ? new Date(stApi.lastSyncAt).toLocaleTimeString("vi-VN") : "vừa xong";
        apiMetaEl.textContent = customMsg || ("Đồng bộ gần nhất lúc " + syncStr + (stApi.pendingQueue ? (" • Hàng đợi chờ: " + stApi.pendingQueue) : "") + ".");
      } else if (stApi.status === "error") {
        apiBadgeEl.className = "badge badge--warning";
        apiBadgeEl.textContent = "Lỗi kết nối (Fallback Local)";
        apiMetaEl.textContent = customMsg || ("Chi tiết: " + (stApi.lastError || "Không thể kết nối MockAPI.io") + ". Dữ liệu vẫn được lưu an toàn cục bộ.");
      } else {
        apiBadgeEl.className = "badge badge--info";
        apiBadgeEl.textContent = "Đã lưu URL";
        apiMetaEl.textContent = customMsg || "Nhấn 'Lưu & Kiểm tra' để xác nhận kết nối tới /users và /records.";
      }
      if (apiPullBtn) apiPullBtn.disabled = !stApi.enabled;
      if (apiSeedBtn) apiSeedBtn.disabled = !stApi.enabled;
      if (apiDisconnectBtn) apiDisconnectBtn.disabled = !stApi.enabled;
    }

    if (Api && apiUrlInput) {
      apiUrlInput.value = Api.getBaseUrl();
      renderApiStatus();

      window.addEventListener("thp:apisynced", function () {
        renderApiStatus();
        updatePrivacySummary();
      });

      apiTestBtn?.addEventListener("click", function () {
        var raw = (apiUrlInput.value || "").trim();
        var clean = Api.setBaseUrl(raw);
        if (!clean) {
          S.toast("URL chưa hợp lệ", "Vui lòng nhập đầy đủ Base URL bắt đầu bằng https:// (vd: https://xxxx.mockapi.io/api/v1).", "error");
          return;
        }
        apiUrlInput.value = clean;
        apiTestBtn.disabled = true;
        apiBadgeEl.className = "badge badge--info";
        apiBadgeEl.textContent = "Đang kiểm tra...";
        Api.testConnection(clean).then(function (res) {
          apiTestBtn.disabled = false;
          if (res.ok) {
            renderApiStatus("Kết nối thành công (" + res.latencyMs + "ms) • /users: " + res.usersCount + " bản ghi • /records: " + res.recordsCount + " bản ghi.");
            S.toast("Đã kết nối MockAPI.io", "/users (" + res.usersCount + ") & /records (" + res.recordsCount + ") phản hồi trong " + res.latencyMs + "ms.", "success");
          } else {
            renderApiStatus("Không kết nối được: " + res.error + ". Hãy kiểm tra đã tạo đủ 2 resource 'users' và 'records' trên MockAPI.io.");
            S.toast("Kiểm tra kết nối thất bại", res.error, "error");
          }
        });
      });

      apiPullBtn?.addEventListener("click", function () {
        apiPullBtn.disabled = true;
        Api.syncFromCloud().then(function (res) {
          apiPullBtn.disabled = false;
          if (res && res.ok) {
            renderApiStatus("Đã kéo dữ liệu từ Cloud • " + res.usersCount + " tài khoản • " + res.recordsCount + " nhóm dữ liệu.");
            updatePrivacySummary();
            S.toast("Đồng bộ từ Cloud thành công", "Đã cập nhật " + res.usersCount + " tài khoản và " + res.recordsCount + " nhóm dữ liệu.", "success");
          } else {
            renderApiStatus("Lỗi đồng bộ: " + (res && res.error ? res.error : "Không xác định"));
            S.toast("Đồng bộ thất bại", (res && res.error) || "Vui lòng kiểm tra kết nối mạng.", "error");
          }
        });
      });

      apiSeedBtn?.addEventListener("click", function () {
        apiSeedBtn.disabled = true;
        apiMetaEl.textContent = "Đang đẩy dữ liệu mẫu lên /users và /records...";
        Api.seedToCloud()
          .then(function (res) {
            apiSeedBtn.disabled = false;
            renderApiStatus("Đã đẩy dữ liệu mẫu lên Cloud: " + res.usersSeeded + " tài khoản và " + res.recordsSeeded + " nhóm dữ liệu.");
            S.toast("Seed dữ liệu thành công", "Đã đẩy " + res.usersSeeded + " tài khoản & " + res.recordsSeeded + " nhóm dữ liệu lên MockAPI.io.", "success");
          })
          .catch(function (err) {
            apiSeedBtn.disabled = false;
            var msg = String(err && err.message ? err.message : err);
            renderApiStatus("Lỗi đẩy dữ liệu: " + msg);
            S.toast("Không thể đẩy dữ liệu mẫu", msg, "error");
          });
      });

      apiDisconnectBtn?.addEventListener("click", function () {
        Api.clearBaseUrl();
        apiUrlInput.value = "";
        renderApiStatus("Đã ngắt kết nối MockAPI.io. Hệ thống quay về chế độ cục bộ localStorage.");
        S.toast("Đã ngắt kết nối Mock API", "Mọi thao tác hiện lưu trên trình duyệt (localStorage).", "info");
      });

      // Điền sẵn endpoint của nhóm — vẫn phải bấm "Lưu & Kiểm tra kết nối" mới bật đồng bộ
      var apiUseSuggestedBtn = document.getElementById("btn-mock-api-use-suggested");
      if (apiUseSuggestedBtn && typeof Api.getSuggestedBaseUrl === "function") {
        apiUseSuggestedBtn.addEventListener("click", function () {
          apiUrlInput.value = Api.getSuggestedBaseUrl();
          apiUrlInput.focus();
          if (apiMetaEl) {
            apiMetaEl.textContent = "Đã điền endpoint mặc định của nhóm (đồng bộ vẫn đang tắt). Nhấn 'Lưu & Kiểm tra kết nối' để bật — tài khoản kèm mật khẩu và dữ liệu học tập sẽ được gửi lên dịch vụ này.";
          }
        });
      }
    }

    if (exportBtn && typeof S.exportUserData === "function") {
      exportBtn.addEventListener("click", function () {
        var payload = S.exportUserData();
        var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "tinhocportal-du-lieu-ca-nhan.json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        S.toast("Đã xuất dữ liệu cá nhân", "Tệp JSON đã được tải về thiết bị (không bao gồm mật khẩu).", "info");
      });
    }

    if (confirmClearBtn && typeof S.clearLocalUserData === "function") {
      confirmClearBtn.addEventListener("click", function () {
        var removed = S.clearLocalUserData();
        var BsModal = window.bootstrap && window.bootstrap.Modal;
        if (clearModalEl && BsModal) {
          var inst = BsModal.getInstance(clearModalEl);
          if (inst) inst.hide();
        }
        updatePrivacySummary();
        S.toast("Đã xóa dữ liệu cục bộ", "Đã xóa " + removed + " nhóm dữ liệu trên trình duyệt. Đang đặt lại trạng thái mặc định...", "info");
        setTimeout(function () { window.location.reload(); }, 900);
      });
    }
  }

  /* ---------- 5. Trung tâm thông báo (notifications.html) ---------- */
  function initNotificationsPage() {
    var main = document.querySelector("#main .page-default") || document.getElementById("state-unread");
    if (!main) return;
    var S = window.THPStore;

    document.querySelectorAll("#state-read, #state-all-read").forEach(function (el) {
      el.remove();
    });
    if (main.id === "state-unread") {
      main.classList.remove("state");
      main.classList.add("page-default");
      main.removeAttribute("id");
    }

    var filter = "all";
    var listWrap = main.querySelector(".notif-list");
    var filterWrap = main.querySelector(".filter-badges");
    var markAllBtn = main.querySelector(".page-head__actions a");

    function render() {
      var session = window.THPAuth ? window.THPAuth.getSession() : null;
      var all = typeof S.getNotificationsForSession === "function"
        ? S.getNotificationsForSession(session)
        : (S.load("notifications") || []);
      var isRead = function (n) {
        return typeof S.isNotificationRead === "function" ? S.isNotificationRead(n, session) : !!n.read;
      };
      var unread = all.filter(function (n) { return !isRead(n); });
      var read = all.filter(function (n) { return isRead(n); });
      var shown = filter === "unread" ? unread : filter === "read" ? read : all;

      if (filterWrap) {
        filterWrap.innerHTML =
          '<button type="button" class="badge badge-button ' + (filter === "all" ? "badge-info" : "badge-neutral") + '" data-nf="all">Tất cả • ' + all.length + '</button>' +
          '<button type="button" class="badge badge-button ' + (filter === "unread" ? "badge-info" : "badge-neutral") + '" data-nf="unread">Chưa đọc • ' + unread.length + '</button>' +
          '<button type="button" class="badge badge-button ' + (filter === "read" ? "badge-info" : "badge-neutral") + '" data-nf="read">Đã đọc • ' + read.length + '</button>';
      }

      if (!listWrap) return;
      if (shown.length === 0) {
        listWrap.innerHTML = '<div class="empty-state"><p class="empty-state__title">Không có thông báo nào trong mục này</p><p class="empty-state__desc">Mọi cập nhật mới sẽ tự động xuất hiện tại đây.</p></div>';
      } else {
        listWrap.innerHTML = shown.map(function (n) {
          var r = isRead(n);
          var scopeTag = n.target && n.target.label
            ? '<span class="badge badge--neutral" style="margin-right: 6px;">' + S.esc(n.target.label) + '</span>'
            : "";
          return (
            '<article class="notif-item ' + (r ? "" : "notif-item--unread") + '" data-nid="' + S.esc(n.id) + '" style="cursor:pointer;">' +
              '<span class="notif-item__dot" aria-hidden="true"></span>' +
              '<div class="notif-item__copy">' +
                '<h2 class="notif-item__title">' + S.esc(n.title) + '</h2>' +
                '<p class="notif-item__meta">' + scopeTag + S.esc(n.meta) + '</p>' +
              '</div>' +
              '<span class="badge ' + (r ? "badge--neutral" : "badge--info") + '">' + (r ? "Đã đọc" : "Chưa đọc") + '</span>' +
            '</article>'
          );
        }).join("");
      }

      S.syncUnreadBadges();
    }

    if (filterWrap) {
      filterWrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-nf]");
        if (!btn) return;
        filter = btn.getAttribute("data-nf");
        render();
    window.addEventListener("thp:apisynced", render);
      });
    }

    if (listWrap) {
      listWrap.addEventListener("click", function (e) {
        var card = e.target.closest("[data-nid]");
        if (!card) return;
        var nid = card.getAttribute("data-nid");
        var session = window.THPAuth ? window.THPAuth.getSession() : null;
        if (typeof S.toggleNotificationRead === "function") {
          S.toggleNotificationRead(nid, session);
        }
        render();
      });
    }

    if (markAllBtn) {
      markAllBtn.addEventListener("click", function (e) {
        e.preventDefault();
        var session = window.THPAuth ? window.THPAuth.getSession() : null;
        if (typeof S.markAllNotificationsRead === "function") {
          S.markAllNotificationsRead(session);
        }
        render();
        S.toast("Đã đánh dấu tất cả là đã đọc", "Hộp thư thông báo của bạn đã gọn gàng.");
      });
    }

    render();
    window.addEventListener("thp:apisynced", render);
  }

  /* ---------- 6. Hub tài khoản (*-account.html) ---------- */
  function initRoleAccountHub() {
    var form = document.querySelector("form.hub-card");
    if (!form || !window.THPAuth) return;
    var session = window.THPAuth.getSession();
    if (!session) return;

    var nameInput = form.querySelector('input[name="fullName"]');
    var emailInput = form.querySelector('input[name="email"]');
    if (nameInput) nameInput.value = session.name;
    if (emailInput) emailInput.value = session.email;

    var metaPs = form.querySelectorAll(".hub-meta p");
    if (metaPs[0]) metaPs[0].textContent = (session.role === "teacher" ? "Giảng viên" : session.role === "admin" ? "Quản trị viên" : "Sinh viên") + " • " + (session.unit || "CSE122");
    if (metaPs[1]) metaPs[1].textContent = "Mã: " + (session.code || "—") + " • Số điện thoại: " + (session.phone || "Chưa cập nhật");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nextName = nameInput ? nameInput.value.trim() : session.name;
      if (nextName.length < 2) return;
      var res = window.THPAuth.updateAccount(session.id, { name: nextName });
      if (res.ok) {
        document.querySelectorAll(".topbar__name, .account-menu__name").forEach(function (el) { el.textContent = nextName; });
        window.THPStore.toast("Đã lưu thông tin tài khoản", "Tên hiển thị đã được cập nhật trên toàn hệ thống.");
      }
    });
  }

  /* ---------- 7. Admin: Tổng quan (admin-dashboard.html) ---------- */
  function initAdminDashboard() {
    if (!window.THPAuth) return;
    var S = window.THPStore;
    var stats = document.querySelectorAll("#admin-stats-grid .stat-card, .grid--4 .stat-card");
    var chapters = S.load("chapters") || [];
    var practices = S.load("practices") || [];
    var openPractices = practices.filter(function (p) { return p.status !== "archived"; }).length;

    // Các bộ dữ liệu đưa vào bản sao lưu (mọi bộ sưu tập của THPStore trừ settings giao diện)
    var BACKUP_COLLECTIONS = [
      "chapters", "software", "lessons", "practices", "practiceSteps", "assignments",
      "classes", "classTeacherMap", "completedLessons", "submissions", "questions",
      "quizAttempts", "feedbacks", "notifications", "activities"
    ];
    var BACKUP_OBJECT_KEYS = ["classTeacherMap", "practiceSteps"];

    function renderStats() {
      var accounts = window.THPAuth.getAccounts();
      var svCount = accounts.filter(function (a) { return a.role === "student"; }).length;
      var gvCount = accounts.filter(function (a) { return a.role === "teacher"; }).length;
      var admCount = accounts.filter(function (a) { return a.role === "admin"; }).length;
      if (stats[0]) {
        stats[0].querySelector(".stat-card__value").textContent = String(accounts.length);
        stats[0].querySelector(".stat-card__meta").textContent = svCount + " SV • " + gvCount + " GV • " + admCount + " Admin";
      }
      if (stats[1]) {
        var inUse = chapters.filter(function (c) { return c.status === "active"; }).length;
        var drafts = chapters.filter(function (c) { return c.status === "draft"; }).length;
        var archived = chapters.length - inUse - drafts;
        stats[1].querySelector(".stat-card__value").textContent = String(chapters.length).padStart(2, "0");
        stats[1].querySelector(".stat-card__meta").textContent =
          inUse + " đang dùng" + (drafts ? " • " + drafts + " bản nháp" : "") + (archived ? " • " + archived + " lưu trữ" : "");
      }
      if (stats[2]) {
        stats[2].querySelector(".stat-card__value").textContent = String(practices.length).padStart(2, "0");
        stats[2].querySelector(".stat-card__meta").textContent = openPractices + " đang mở • " + (practices.length - openPractices) + " lưu trữ";
      }
    }
    renderStats();

    function updateActivityList() {
      var actList = document.querySelector(".activity-list");
      if (!actList) return;
      var acts = S.load("activities") || [];
      if (!acts.length) {
        actList.innerHTML = '<li class="activity-item"><span class="activity-item__text text-muted">Chưa có hoạt động nào được ghi nhận.</span></li>';
        return;
      }
      actList.innerHTML = acts.slice(0, 6).map(function (a) {
        // Mục cũ chỉ có giờ; mục mới có thêm ngày (dd/mm/yyyy) — hiển thị gọn "dd/mm • hh:mm"
        var when = a.date ? String(a.date).slice(0, 5) + " • " + a.time : a.time;
        return (
          '<li class="activity-item">' +
            '<span class="badge badge-neutral"' + (a.date ? ' title="' + S.esc(a.date + " " + a.time) + '"' : "") + ' style="white-space:nowrap;">' + S.esc(when) + '</span>' +
            '<span class="activity-item__text">' + S.esc(a.text) + '</span>' +
          '</li>'
        );
      }).join("");
    }

    var fbTbody = document.getElementById("admin-feedback-tbody");
    var fbBadge = document.getElementById("admin-feedback-badge");

    function renderFeedbacks() {
      var fbs = S.load("feedbacks") || [];
      var pendingCount = fbs.filter(function (f) { return f.status !== "resolved"; }).length;
      if (stats[3]) {
        stats[3].querySelector(".stat-card__value").textContent = String(pendingCount).padStart(2, "0");
        stats[3].querySelector(".stat-card__meta").textContent = fbs.length + " góp ý • " + (fbs.length - pendingCount) + " đã xử lý";
      }
      if (fbBadge) fbBadge.textContent = fbs.length + " góp ý";
      if (!fbTbody) return;

      if (!fbs.length) {
        fbTbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px; color: #64748b;">Chưa có góp ý nào từ người dùng.</td></tr>';
        return;
      }

      fbTbody.innerHTML = fbs.map(function (fb, idx) {
        var isResolved = fb.status === "resolved";
        var badgeClass = isResolved ? "badge--success" : fb.status === "reviewing" ? "badge--warning" : "badge--info";
        var statusText = fb.statusLabel || (isResolved ? "Đã xử lý" : "Đang xem xét");
        var nextLabel = isResolved ? "Mở lại" : "Đánh dấu đã xử lý";
        return (
          '<tr>' +
            '<td data-label="Người gửi"><strong>' + S.esc(fb.name || "Ẩn danh") + '</strong>' + (fb.email ? '<br><span class="text-muted" style="font-size:0.85em;">' + S.esc(fb.email) + '</span>' : "") + '</td>' +
            '<td data-label="Chủ đề &amp; Nội dung"><strong>' + S.esc(fb.topic) + '</strong><br><span class="text-muted" style="font-size:0.9em;">' + S.esc(fb.reason) + '</span></td>' +
            '<td data-label="Trạng thái"><span class="badge ' + badgeClass + '">' + S.esc(statusText) + '</span></td>' +
            '<td data-label="Thao tác"><span class="table-actions">' +
              '<button type="button" class="table-action-link" data-fb-toggle="' + idx + '">' + nextLabel + '</button>' +
              '<span aria-hidden="true">•</span>' +
              '<button type="button" class="table-action-link" style="color: var(--danger, #ef4444);" data-fb-del="' + idx + '">Xóa</button>' +
            '</span></td>' +
          '</tr>'
        );
      }).join("");
    }

    if (fbTbody) {
      fbTbody.addEventListener("click", function (e) {
        var tg = e.target.closest("[data-fb-toggle]");
        if (tg) {
          var idx = Number(tg.getAttribute("data-fb-toggle"));
          var fbs = S.load("feedbacks") || [];
          if (!fbs[idx]) return;
          if (fbs[idx].status === "resolved") {
            fbs[idx].status = "reviewing";
            fbs[idx].statusLabel = "Đang xem xét";
          } else {
            fbs[idx].status = "resolved";
            fbs[idx].statusLabel = "Đã xử lý";
          }
          S.save("feedbacks", fbs);
          S.pushActivity("Admin cập nhật góp ý \"" + fbs[idx].topic + "\" → " + fbs[idx].statusLabel);
          if (fbs[idx].email) {
            S.pushNotification(
              "Góp ý của bạn đã được cập nhật: " + fbs[idx].topic,
              "Trạng thái mới: " + fbs[idx].statusLabel + " • " + S.nowDateTime(),
              "notifications.html",
              { type: "user", email: fbs[idx].email, label: "Cá nhân: " + (fbs[idx].name || fbs[idx].email) },
              "admin-action"
            );
          }
          renderFeedbacks();
          renderSentNotifs();
          updateActivityList();
          S.toast("Đã cập nhật góp ý", fbs[idx].topic + " → " + fbs[idx].statusLabel);
          return;
        }
        var del = e.target.closest("[data-fb-del]");
        if (del) {
          var dIdx = Number(del.getAttribute("data-fb-del"));
          var list = S.load("feedbacks") || [];
          var target = list[dIdx];
          if (!target || !window.confirm('Xóa góp ý "' + target.topic + '"?')) return;
          list.splice(dIdx, 1);
          S.save("feedbacks", list);
          S.pushActivity("Admin xóa góp ý: " + target.topic);
          renderFeedbacks();
          updateActivityList();
          S.toast("Đã xóa góp ý", target.topic, "warning");
        }
      });
    }

    var exportBtn = document.getElementById("admin-export-btn");
    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        var accs = window.THPAuth.getAccounts();
        var ok = window.confirm(
          "Tệp sao lưu chứa mật khẩu đăng nhập dạng văn bản thuần của " + accs.length + " tài khoản, cùng toàn bộ dữ liệu học tập (bài nộp, điểm, quiz, góp ý, thông báo).\n\n" +
          "Hãy lưu tệp ở nơi an toàn và không chia sẻ. Tiếp tục tải về?"
        );
        if (!ok) return;
        var snapshot = { app: "TinHocPortal", schema: 2, exportedAt: new Date().toISOString(), accounts: accs };
        BACKUP_COLLECTIONS.forEach(function (k) {
          snapshot[k] = S.load(k);
        });
        var blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "tinhocportal-backup-" + new Date().toISOString().slice(0, 10) + ".json";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        S.pushActivity("Admin xuất bản sao lưu dữ liệu hệ thống (JSON)");
        updateActivityList();
        S.toast("Đã xuất bản sao lưu", "Tệp JSON đã được tải về máy — chứa mật khẩu dạng văn bản thuần, hãy bảo quản cẩn thận.");
      });
    }

    var importBtn = document.getElementById("admin-import-btn");
    var importInput = document.getElementById("admin-import-input");
    if (importBtn && importInput) {
      importBtn.addEventListener("click", function () {
        importInput.value = "";
        importInput.click();
      });
      importInput.addEventListener("change", function () {
        var file = importInput.files && importInput.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var data = JSON.parse(String(reader.result || ""));
            if (!data || typeof data !== "object" || Array.isArray(data)) {
              throw new Error("Cấu trúc JSON không hợp lệ.");
            }
            var when = data.exportedAt ? " (xuất lúc " + data.exportedAt + ")" : "";
            if (!window.confirm(
              "Khôi phục sẽ GHI ĐÈ dữ liệu hiện tại bằng nội dung tệp \"" + file.name + "\"" + when + ".\n\n" +
              "Hành động này không thể hoàn tác. Tiếp tục?"
            )) return;

            var restoredKeys = [];
            var warnings = [];

            if (Array.isArray(data.accounts)) {
              if (!window.THPAuth) throw new Error("Không có module tài khoản.");
              var seenEmail = {};
              var valid = data.accounts.filter(function (u) {
                if (!u || typeof u !== "object" || !u.id || !u.name || !u.email) return false;
                var key = String(u.email).toLowerCase();
                if (seenEmail[key]) return false;
                seenEmail[key] = true;
                return true;
              }).map(function (u) {
                return Object.assign({}, u, {
                  id: String(u.id),
                  name: String(u.name),
                  email: String(u.email).toLowerCase(),
                  role: ["student", "teacher", "admin"].indexOf(u.role) !== -1 ? u.role : "student",
                  status: u.status === "disabled" ? "disabled" : "active",
                  password: u.password ? String(u.password) : "12345678"
                });
              });
              if (valid.length !== data.accounts.length) {
                warnings.push((data.accounts.length - valid.length) + " tài khoản thiếu id/họ tên/email hoặc trùng email bị bỏ qua");
              }
              // Không khoá mình ra ngoài: giữ tài khoản đang đăng nhập và luôn còn ≥ 1 admin hoạt động
              var session = window.THPAuth.getSession();
              var currentAcc = session ? window.THPAuth.findById(session.id) : null;
              if (currentAcc && !valid.some(function (u) { return u.id === currentAcc.id; })) {
                valid.push(Object.assign({}, currentAcc));
                warnings.push("đã giữ lại tài khoản quản trị đang đăng nhập");
              }
              var hasActiveAdmin = valid.some(function (u) { return u.role === "admin" && u.status !== "disabled"; });
              if (!hasActiveAdmin) {
                if (!currentAcc) throw new Error("Tệp không chứa quản trị viên đang hoạt động.");
                var adminFix = valid.filter(function (u) { return u.id === currentAcc.id; })[0];
                adminFix.role = "admin";
                adminFix.status = "active";
                warnings.push("đã kích hoạt lại tài khoản quản trị đang đăng nhập");
              }
              if (!valid.length) throw new Error("Tệp không chứa tài khoản hợp lệ.");
              window.THPAuth.saveAccounts(valid);
              restoredKeys.push(valid.length + " tài khoản");
            }

            BACKUP_COLLECTIONS.forEach(function (k) {
              if (data[k] === undefined || data[k] === null) return;
              var isObjectKey = BACKUP_OBJECT_KEYS.indexOf(k) !== -1;
              var shapeOk = isObjectKey
                ? (typeof data[k] === "object" && data[k] !== null && !Array.isArray(data[k]))
                : Array.isArray(data[k]);
              if (!shapeOk) {
                warnings.push(k + " sai định dạng nên bị bỏ qua");
                return;
              }
              S.save(k, data[k]);
              restoredKeys.push(k);
            });

            if (!restoredKeys.length) {
              throw new Error("Tệp JSON không chứa trường dữ liệu sao lưu của TinHocPortal.");
            }
            S.pushActivity("Admin khôi phục dữ liệu từ tệp sao lưu " + file.name);
            renderStats();
            renderFeedbacks();
            renderClassChart();
            populateBroadcastTargets();
            updateActivityList();
            S.toast(
              "Khôi phục sao lưu thành công",
              "Đã nạp: " + restoredKeys.join(", ") + "." + (warnings.length ? (" Lưu ý: " + warnings.join("; ") + ".") : ""),
              "success"
            );
          } catch (err) {
            S.toast("Không thể khôi phục từ tệp sao lưu", String(err && err.message ? err.message : err), "error");
          }
        };
        reader.readAsText(file, "utf-8");
      });
    }

    var classChartHost = document.getElementById("admin-class-chart");
    var classChartBadge = document.getElementById("admin-class-chart-badge");
    function renderClassChart() {
      if (!classChartHost) return;
      var allAccs = window.THPAuth ? window.THPAuth.getAccounts() : [];
      var students = allAccs.filter(function (a) { return a.role === "student"; });
      var clsList = S.load("classes") || [];

      // Điểm & tiến độ thật của từng sinh viên: dùng hàm dùng chung THPAuth.computeLearningMetrics
      // (tính từ bài nộp đã chấm — cùng định nghĩa với trang giảng viên và tệp CSV).
      var metricsApi = window.THPAuth && typeof window.THPAuth.computeLearningMetrics === "function"
        ? window.THPAuth.computeLearningMetrics
        : function () { return { gpa: 0, progress: 0, gradedCount: 0 }; };
      function metricsFor(sv) {
        var m = metricsApi(sv.id) || { gpa: 0, progress: 0, gradedCount: 0 };
        return { avg: m.gradedCount ? m.gpa : null, progress: m.progress };
      }

      var map = {};
      clsList.forEach(function (c) {
        if (c && c.code) {
          map[c.code] = { code: c.code, status: c.status || "active", students: [] };
        }
      });
      students.forEach(function (sv) {
        var code = sv.unit || "Chưa phân lớp";
        if (!map[code]) map[code] = { code: code, status: "active", students: [] };
        map[code].students.push(sv);
      });
      var rows = Object.keys(map).map(function (code) {
        var g = map[code];
        var cnt = g.students.length;
        var ms = g.students.map(metricsFor);
        var graded = ms.filter(function (m) { return m.avg !== null; });
        var sumProg = ms.reduce(function (acc, m) { return acc + m.progress; }, 0);
        var sumGpa = graded.reduce(function (acc, m) { return acc + m.avg; }, 0);
        var supportCnt = g.students.filter(function (s, i) {
          return s.trackingType === "support" || (ms[i].avg !== null && ms[i].avg < 6.0);
        }).length;
        return {
          code: code,
          status: g.status,
          count: cnt,
          gradedCount: graded.length,
          avgProg: cnt ? Math.round(sumProg / cnt) : 0,
          avgGpa: graded.length ? (sumGpa / graded.length).toFixed(1) : null,
          supportCnt: supportCnt
        };
      }).filter(function (r) { return r.count > 0 || r.status !== "archived"; });

      var gradedTotal = rows.reduce(function (acc, r) { return acc + r.gradedCount; }, 0);
      if (classChartBadge) {
        classChartBadge.textContent = rows.length + " lớp • " + students.length + " sinh viên • " + gradedTotal + " SV có bài đã chấm";
      }
      if (!rows.length) {
        classChartHost.innerHTML = '<p class="text-body-secondary small mb-0">Chưa có dữ liệu sinh viên theo lớp.</p>';
        return;
      }
      classChartHost.innerHTML = rows.map(function (r) {
        var avgNum = r.avgGpa === null ? 0 : Number(r.avgGpa);
        var gpaPct = Math.min(100, Math.round((avgNum / 10) * 100));
        var supportBadge = r.supportCnt > 0
          ? '<span class="badge badge--warning">' + r.supportCnt + ' cần hỗ trợ</span>'
          : (r.gradedCount ? '<span class="badge badge--success">Ổn định</span>' : '<span class="badge badge-neutral">Chưa có bài chấm</span>');
        return (
          '<div class="p-3 rounded-3" style="background:var(--c-surface);border:1px solid var(--c-border);">' +
            '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">' +
              '<div class="d-flex align-items-center gap-2">' +
                '<strong class="font-monospace">' + S.esc(r.code) + '</strong>' +
                '<span class="text-body-secondary small">' + r.count + ' sinh viên</span>' +
              '</div>' +
              supportBadge +
            '</div>' +
            '<div class="d-flex flex-column gap-2">' +
              '<div class="d-flex align-items-center gap-2">' +
                '<span class="small" style="width:118px;flex-shrink:0;">Tiến độ <strong>' + r.avgProg + '%</strong></span>' +
                '<div style="flex:1;height:10px;border-radius:999px;background:var(--c-panel-2);overflow:hidden;">' +
                  '<div style="width:' + r.avgProg + '%;height:100%;background:var(--c-primary,#0b6e99);border-radius:999px;"></div>' +
                '</div>' +
              '</div>' +
              '<div class="d-flex align-items-center gap-2">' +
                '<span class="small" style="width:118px;flex-shrink:0;">Điểm TB <strong>' + (r.avgGpa === null ? '—' : r.avgGpa + '/10') + '</strong></span>' +
                '<div style="flex:1;height:10px;border-radius:999px;background:var(--c-panel-2);overflow:hidden;">' +
                  '<div style="width:' + gpaPct + '%;height:100%;background:#10b981;border-radius:999px;"></div>' +
                '</div>' +
              '</div>' +
              '<span class="small text-body-secondary">' + r.gradedCount + '/' + r.count + ' sinh viên có bài đã chấm</span>' +
            '</div>' +
          '</div>'
        );
      }).join("");
    }
    renderClassChart();

    var resetBtn = document.getElementById("admin-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (!window.confirm("Khôi phục toàn bộ dữ liệu quản trị (chương, phần mềm, lớp học, phân công, góp ý) về trạng thái mặc định?")) return;
        ["chapters", "software", "classes", "classTeacherMap", "feedbacks", "activities"].forEach(function (k) {
          if (S.defaults && S.defaults[k] !== undefined) {
            S.save(k, JSON.parse(JSON.stringify(S.defaults[k])));
          }
        });
        S.pushActivity("Admin khôi phục dữ liệu quản trị về mặc định");
        renderStats();
        renderFeedbacks();
        renderClassChart();
        populateBroadcastTargets();
        updateActivityList();
        S.toast("Đã khôi phục dữ liệu mẫu", "Các số liệu trên trang đã được cập nhật theo dữ liệu mẫu.", "info");
      });
    }

    var broadcastForm = document.getElementById("admin-broadcast-form");
    var broadcastError = document.getElementById("admin-broadcast-error");
    var broadcastType = document.getElementById("broadcast-target-type");
    var broadcastClassWrap = document.getElementById("broadcast-class-wrap");
    var broadcastClassSelect = document.getElementById("broadcast-class-select");
    var broadcastUserWrap = document.getElementById("broadcast-user-wrap");
    var broadcastUserSelect = document.getElementById("broadcast-user-select");
    var broadcastTitle = document.getElementById("broadcast-title");
    var broadcastBody = document.getElementById("broadcast-body");
    var sentNotifsList = document.getElementById("admin-sent-notifs");

    function populateBroadcastTargets() {
      if (broadcastClassSelect) {
        var clsList = S.load("classes") || [];
        broadcastClassSelect.innerHTML = clsList.map(function (c) {
          return '<option value="' + S.esc(c.code) + '">' + S.esc(c.code + (c.schedule ? " • " + c.schedule : "")) + '</option>';
        }).join("");
      }
      if (broadcastUserSelect) {
        var accs = window.THPAuth.getAccounts().filter(function (a) { return a.role !== "admin"; });
        broadcastUserSelect.innerHTML = accs.map(function (a) {
          var rl = a.role === "teacher" ? "GV" : "SV";
          return '<option value="' + S.esc(a.id) + '" data-email="' + S.esc(a.email) + '" data-name="' + S.esc(a.name) + '">' +
            S.esc("[" + rl + "] " + a.name + (a.code ? " (" + a.code + ")" : "") + (a.unit ? " • " + a.unit : "")) +
          '</option>';
        }).join("");
      }
    }

    function syncBroadcastTargetUI() {
      var t = broadcastType ? broadcastType.value : "all";
      if (broadcastClassWrap) broadcastClassWrap.hidden = t !== "class";
      if (broadcastUserWrap) broadcastUserWrap.hidden = t !== "user";
    }

    function renderSentNotifs() {
      if (!sentNotifsList) return;
      var sent = (S.load("notifications") || []).filter(function (n) {
        return n.source === "admin" || n.source === "admin-action";
      });
      if (!sent.length) {
        sentNotifsList.innerHTML = '<li class="activity-item"><span class="activity-item__text text-muted">Chưa có thông báo nào do Quản trị viên phát đi.</span></li>';
        return;
      }
      sentNotifsList.innerHTML = sent.slice(0, 8).map(function (n) {
        var scope = n.target && n.target.label ? n.target.label : "Toàn hệ thống";
        return (
          '<li class="activity-item" style="justify-content: space-between; gap: var(--sp-3); flex-wrap: wrap;">' +
            '<div class="d-flex align-items-center flex-wrap gap-2">' +
              '<span class="badge badge--info">' + S.esc(scope) + '</span>' +
              '<span class="activity-item__text"><strong>' + S.esc(n.title) + '</strong> — ' + S.esc(n.meta) + '</span>' +
            '</div>' +
            '<button type="button" class="table-action-link" style="color: var(--danger, #ef4444);" data-del-notif="' + S.esc(n.id) + '">Xóa</button>' +
          '</li>'
        );
      }).join("");
    }

    if (broadcastType) {
      broadcastType.addEventListener("change", syncBroadcastTargetUI);
    }

    if (broadcastForm) {
      broadcastForm.addEventListener("reset", function () {
        setTimeout(syncBroadcastTargetUI, 0);
        if (broadcastError) broadcastError.hidden = true;
      });
      broadcastForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (broadcastError) broadcastError.hidden = true;
        var title = (broadcastTitle ? broadcastTitle.value : "").trim();
        var body = (broadcastBody ? broadcastBody.value : "").trim();
        if (!title || !body) {
          if (broadcastError) {
            broadcastError.querySelector(".alert__desc").textContent = "Vui lòng nhập đầy đủ tiêu đề và nội dung thông báo.";
            broadcastError.hidden = false;
          }
          return;
        }
        var t = broadcastType ? broadcastType.value : "all";
        var target = { type: "all", label: "Toàn hệ thống" };
        if (t === "student") {
          target = { type: "role", value: "student", label: "Tất cả Sinh viên" };
        } else if (t === "teacher") {
          target = { type: "role", value: "teacher", label: "Tất cả Giảng viên" };
        } else if (t === "class") {
          var clsCode = broadcastClassSelect ? broadcastClassSelect.value : "";
          if (!clsCode) return;
          target = { type: "class", value: clsCode, label: "Lớp " + clsCode };
        } else if (t === "user") {
          var opt = broadcastUserSelect && broadcastUserSelect.options[broadcastUserSelect.selectedIndex];
          if (!opt || !opt.value) return;
          target = {
            type: "user",
            value: opt.value,
            email: opt.getAttribute("data-email") || "",
            label: "Cá nhân: " + (opt.getAttribute("data-name") || opt.text)
          };
        }

        S.pushNotification(title, body + " • " + S.nowDateTime(), "notifications.html", target, "admin");
        S.pushActivity("Admin phát thông báo tới " + target.label + ": " + title);
        broadcastForm.reset();
        syncBroadcastTargetUI();
        renderSentNotifs();
        updateActivityList();
        S.toast("Đã phát thông báo", "Đã gửi tới " + target.label + ".");
      });
    }

    if (sentNotifsList) {
      sentNotifsList.addEventListener("click", function (e) {
        var del = e.target.closest("[data-del-notif]");
        if (!del) return;
        var nid = del.getAttribute("data-del-notif");
        var list = (S.load("notifications") || []).filter(function (n) { return n.id !== nid; });
        S.save("notifications", list);
        S.syncUnreadBadges();
        renderSentNotifs();
        S.toast("Đã xóa thông báo", "Thông báo đã được thu hồi khỏi hộp thư.", "warning");
      });
    }

    populateBroadcastTargets();
    syncBroadcastTargetUI();
    renderSentNotifs();
    updateActivityList();
    renderFeedbacks();
  }

  /* ---------- 8. Admin: Cấu hình chương trình (admin-curriculum-config.html) ---------- */
  function initAdminCurriculum() {
    var chapWrap = document.querySelector(".chapter-list");
    var swWrap = document.querySelector(".software-list");
    if (!chapWrap || !swWrap) return;
    var S = window.THPStore;
    // Tên hiển thị của chương: bỏ tiền tố "Chương N •" vì số thứ tự đã ở cột bên trái
    function chapterLabel(ch) {
      return String(ch.shortTitle || ch.title || "").replace(/^Chương\s*\d+\s*[•\-–:]\s*/, "").trim() || String(ch.title || "");
    }
    function renderChapters() {
      var chapters = S.load("chapters");
      var items = chapWrap.querySelector(".chapter-list__items");
      if (items) {
        items.innerHTML = chapters.map(function (ch, idx) {
          var isDraft = ch.status === "draft";
          return (
            '<div class="list-group-item d-flex flex-wrap align-items-center gap-3 py-3">' +
              '<span class="text-body-tertiary font-monospace">' + String(idx + 1).padStart(2, "0") + '</span>' +
              '<span class="flex-grow-1">' + S.esc(chapterLabel(ch)) + '</span>' +
              '<button type="button" class="badge badge-button ' + (isDraft ? "badge-warning" : "badge-success") + '" data-ch-toggle="' + idx + '" title="Nhấp để đổi trạng thái">' + (isDraft ? "Bản nháp" : "Đang dùng") + '</button>' +
              '<span class="d-flex gap-1">' +
                '<button class="btn btn-sm btn-secondary" type="button" data-ch-up="' + idx + '" aria-label="Đưa chương lên">↑</button>' +
                '<button class="btn btn-sm btn-secondary" type="button" data-ch-down="' + idx + '" aria-label="Đưa chương xuống">↓</button>' +
                '<button class="btn btn-sm btn-secondary" type="button" data-ch-del="' + idx + '" aria-label="Xóa chương" title="Xóa chương" style="color: var(--c-error, #ef4444);">×</button>' +
              '</span>' +
            '</div>'
          );
        }).join("");
        return;
      }
      var head = chapWrap.querySelector(".section-heading");
      chapWrap.innerHTML = "";
      if (head) chapWrap.appendChild(head);

      chapters.forEach(function (ch, idx) {
        var row = document.createElement("div");
        row.className = "chapter-item";
        var isDraft = ch.status === "draft";
        row.innerHTML =
          '<span class="chapter-item__num">' + String(idx + 1).padStart(2, "0") + '</span>' +
          '<span class="chapter-item__title">' + S.esc(chapterLabel(ch)) + '</span>' +
          '<button type="button" class="badge ' + (isDraft ? "badge--warning" : "badge--success") + '" data-ch-toggle="' + idx + '" title="Nhấp để đổi trạng thái">' + (isDraft ? "Bản nháp" : "Đang dùng") + '</button>' +
          '<span class="chapter-item__order">' +
            '<button class="order-btn" type="button" data-ch-up="' + idx + '" aria-label="Đưa chương lên">↑</button>' +
            '<button class="order-btn" type="button" data-ch-down="' + idx + '" aria-label="Đưa chương xuống">↓</button>' +
            '<button class="order-btn" type="button" data-ch-del="' + idx + '" aria-label="Xóa chương" title="Xóa chương" style="color: var(--danger, #ef4444);">×</button>' +
          '</span>';
        chapWrap.appendChild(row);
      });
    }

    function renderSoftware() {
      var list = S.load("software");
      var items = swWrap.querySelector(".software-list__items");
      if (items) {
        items.innerHTML = list.map(function (sw, idx) {
          var isArchived = sw.status === "archived";
          return (
            '<div class="list-group-item py-3">' +
              '<div class="d-flex align-items-center justify-content-between gap-3">' +
                '<span class="fw-medium">' + S.esc(sw.name) + '</span>' +
                '<span class="d-flex align-items-center gap-2">' +
                  '<button type="button" class="badge badge-button ' + (isArchived ? "badge-neutral" : "badge-success") + '" data-sw-toggle="' + idx + '" title="Nhấp để đổi trạng thái">' + (isArchived ? "Lưu trữ" : "Đang dùng") + '</button>' +
                  '<button type="button" class="btn btn-sm btn-secondary" data-sw-del="' + idx + '" aria-label="Xóa phần mềm" title="Xóa phần mềm" style="color: var(--c-error, #ef4444);">×</button>' +
                '</span>' +
              '</div>' +
              '<p class="text-body-tertiary small mt-1 mb-0">Slug: ' + S.esc(sw.slug) + '</p>' +
            '</div>'
          );
        }).join("");
        return;
      }
      var head = swWrap.querySelector(".section-heading");
      swWrap.innerHTML = "";
      if (head) swWrap.appendChild(head);

      list.forEach(function (sw, idx) {
        var item = document.createElement("div");
        item.className = "software-item";
        var isArchived = sw.status === "archived";
        item.innerHTML =
          '<div class="software-item__head">' +
            '<span class="software-item__name">' + S.esc(sw.name) + '</span>' +
            '<span class="row" style="gap: var(--sp-2);">' +
              '<button type="button" class="badge ' + (isArchived ? "badge--neutral" : "badge--success") + '" data-sw-toggle="' + idx + '" title="Nhấp để đổi trạng thái">' + (isArchived ? "Lưu trữ" : "Đang dùng") + '</button>' +
              '<button type="button" class="order-btn" data-sw-del="' + idx + '" aria-label="Xóa phần mềm" title="Xóa phần mềm" style="color: var(--danger, #ef4444);">×</button>' +
            '</span>' +
          '</div>' +
          '<p class="software-item__slug">Slug: ' + S.esc(sw.slug) + '</p>';
        swWrap.appendChild(item);
      });

      var addBtn = document.createElement("button");
      addBtn.className = "btn btn--secondary btn--bordered w-full";
      addBtn.type = "button";
      addBtn.textContent = "+ Thêm phần mềm";
      addBtn.addEventListener("click", addSoftwareFromPrompt);
      swWrap.appendChild(addBtn);
    }

    function addSoftwareFromPrompt() {
      var name = window.prompt("Nhập tên phần mềm mới (ví dụ: Canva, Python):");
      if (!name || !name.trim()) return;
      var slug = name.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");
      var sws = S.load("software");
      sws.push({ id: "sw-" + Date.now(), name: name.trim(), slug: slug || "phan-mem", status: "active" });
      S.save("software", sws);
      S.pushActivity("Admin thêm phần mềm mới: " + name.trim());
      renderSoftware();
      S.toast("Đã thêm phần mềm", name.trim() + " đã có mặt trong danh mục dùng chung.");
    }

    var addSoftwareBtn = document.getElementById("btn-add-software");
    if (addSoftwareBtn) {
      addSoftwareBtn.addEventListener("click", addSoftwareFromPrompt);
    }

    chapWrap.addEventListener("click", function (e) {
      var up = e.target.closest("[data-ch-up]");
      var dn = e.target.closest("[data-ch-down]");
      var tg = e.target.closest("[data-ch-toggle]");
      var del = e.target.closest("[data-ch-del]");
      var chapters = S.load("chapters");

      if (up) {
        var i = Number(up.getAttribute("data-ch-up"));
        if (i > 0) {
          var tmp = chapters[i - 1];
          chapters[i - 1] = chapters[i];
          chapters[i] = tmp;
          S.save("chapters", chapters);
          S.pushActivity("Admin thay đổi thứ tự chương học");
          renderChapters();
          S.toast("Đã cập nhật thứ tự chương", "Thứ tự hiển thị mới đã được lưu.");
        }
      } else if (dn) {
        var j = Number(dn.getAttribute("data-ch-down"));
        if (j < chapters.length - 1) {
          var tmp2 = chapters[j + 1];
          chapters[j + 1] = chapters[j];
          chapters[j] = tmp2;
          S.save("chapters", chapters);
          S.pushActivity("Admin thay đổi thứ tự chương học");
          renderChapters();
          S.toast("Đã cập nhật thứ tự chương", "Thứ tự hiển thị mới đã được lưu.");
        }
      } else if (tg) {
        var k = Number(tg.getAttribute("data-ch-toggle"));
        chapters[k].status = chapters[k].status === "draft" ? "active" : "draft";
        S.save("chapters", chapters);
        S.pushActivity("Admin đổi trạng thái " + chapters[k].title);
        renderChapters();
      } else if (del) {
        var dIdx = Number(del.getAttribute("data-ch-del"));
        if (chapters.length <= 1) {
          S.toast("Không thể xóa", "Chương trình cần có tối thiểu 1 chương học.", "warning");
          return;
        }
        var targetCh = chapters[dIdx];
        if (!targetCh || !window.confirm('Xóa "' + targetCh.title + '" khỏi cấu hình chương trình?')) return;
        chapters.splice(dIdx, 1);
        S.save("chapters", chapters);
        S.pushActivity("Admin xóa chương: " + targetCh.title);
        renderChapters();
        S.toast("Đã xóa chương", targetCh.title + " đã được gỡ khỏi danh sách.", "warning");
      }
    });

    swWrap.addEventListener("click", function (e) {
      var tg = e.target.closest("[data-sw-toggle]");
      if (tg) {
        var i = Number(tg.getAttribute("data-sw-toggle"));
        var sws = S.load("software");
        sws[i].status = sws[i].status === "archived" ? "active" : "archived";
        S.save("software", sws);
        S.pushActivity("Admin đổi trạng thái phần mềm " + sws[i].name);
        renderSoftware();
        S.toast("Đã cập nhật danh mục phần mềm", sws[i].name + " → " + (sws[i].status === "archived" ? "Lưu trữ" : "Đang dùng"));
        return;
      }
      var delSw = e.target.closest("[data-sw-del]");
      if (delSw) {
        var sIdx = Number(delSw.getAttribute("data-sw-del"));
        var swList = S.load("software");
        var swTarget = swList[sIdx];
        if (!swTarget || !window.confirm('Xóa phần mềm "' + swTarget.name + '" khỏi danh mục?')) return;
        swList.splice(sIdx, 1);
        S.save("software", swList);
        S.pushActivity("Admin xóa phần mềm: " + swTarget.name);
        renderSoftware();
        S.toast("Đã xóa phần mềm", swTarget.name + " đã được gỡ khỏi danh mục.", "warning");
      }
    });

    var historyBtn = document.getElementById("btn-curriculum-history");
    var historyPanel = document.getElementById("curriculum-history");
    var historyList = document.getElementById("curriculum-history-list");
    if (historyBtn && historyPanel && historyList) {
      historyBtn.addEventListener("click", function () {
        var willShow = historyPanel.hidden;
        if (willShow) {
          var acts = (S.load("activities") || []).slice(0, 5);
          historyList.innerHTML = acts.length
            ? acts.map(function (a) {
                return '<li>' + S.esc((a.date ? a.date.slice(0, 5) + " • " : "") + a.time) + ' — ' + S.esc(a.text) + '</li>';
              }).join("")
            : '<li>Chưa có hoạt động nào được ghi nhận.</li>';
        }
        historyPanel.hidden = !willShow;
        historyBtn.setAttribute("aria-expanded", willShow ? "true" : "false");
      });
    }
    var addChapterBtn = document.getElementById("btn-add-chapter");
    if (addChapterBtn) {
      addChapterBtn.addEventListener("click", function () {
        var title = window.prompt("Nhập tên chương mới (ví dụ: Chương 6 • Trí tuệ nhân tạo cơ bản):");
        if (!title || !title.trim()) return;
        var chapters = S.load("chapters");
        chapters.push({
          id: "ch-" + Date.now(),
          num: String(chapters.length + 1).padStart(2, "0"),
          title: title.trim(),
          shortTitle: title.trim(),
          status: "active",
          lessonCount: 4,
          practiceCount: 2
        });
        S.save("chapters", chapters);
        S.pushActivity("Admin thêm " + title.trim());
        renderChapters();
        S.toast("Đã thêm chương mới", title.trim() + " đã được lưu vào chương trình CSE122.");
      });
    }

    var newClassForm = document.getElementById("admin-class-form");
    var newClassError = document.getElementById("admin-class-error");
    var newClassCode = document.getElementById("new-class-code");
    var newClassName = document.getElementById("new-class-name");
    var newClassTeacher = document.getElementById("new-class-teacher");
    var newClassSchedule = document.getElementById("new-class-schedule");
    var newClassRoom = document.getElementById("new-class-room");
    var newClassTerm = document.getElementById("new-class-term");
    var assignTbody = document.getElementById("admin-assignments-tbody");

    function classKeyFromCode(code) {
      return String(code || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
    }

    function getActiveTeachers() {
      if (window.THPAuth && typeof window.THPAuth.getAccounts === "function") {
        return window.THPAuth.getAccounts().filter(function (a) {
          return a.role === "teacher" && a.status !== "disabled";
        });
      }
      return [];
    }

    function populateAssignControls() {
      var teachers = getActiveTeachers();
      if (newClassTeacher) {
        var prevNewTeacher = newClassTeacher.value;
        var teacherOpts = teachers.map(function (t) {
          return '<option value="' + S.esc(t.id) + '" data-email="' + S.esc(t.email) + '" data-name="' + S.esc(t.name) + '">' + S.esc(t.name + " • " + t.email) + '</option>';
        }).join("");
        newClassTeacher.innerHTML = '<option value="">— Chưa phân quyền —</option>' + teacherOpts;
        if (prevNewTeacher && newClassTeacher.querySelector('option[value="' + prevNewTeacher + '"]')) {
          newClassTeacher.value = prevNewTeacher;
        }
      }
    }

    function renderAssignmentsTable() {
      if (!assignTbody) return;
      var classes = S.load("classes") || [];
      var map = S.load("classTeacherMap") || {};
      var teachers = getActiveTeachers();
      if (!classes.length) {
        assignTbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 16px;">Chưa có lớp học phần nào.</td></tr>';
        return;
      }
      assignTbody.innerHTML = classes.map(function (c, idx) {
        var key = classKeyFromCode(c.code);
        var assigned = map[key];
        var selectedId = "";
        if (assigned) {
          var matched = teachers.find(function (t) {
            return (assigned.teacherId && t.id === assigned.teacherId) ||
              (assigned.teacherEmail && t.email.toLowerCase() === String(assigned.teacherEmail).toLowerCase()) ||
              (assigned.teacherName && t.name === assigned.teacherName);
          });
          if (matched) selectedId = matched.id;
        }
        var selectHtml =
          '<select class="field__input" style="min-width: 200px; padding: 6px 10px; font-size: 0.9em;" data-cls-teacher-select="' + S.esc(key) + '" data-cls-code="' + S.esc(c.code) + '" aria-label="Chọn giảng viên phụ trách lớp ' + S.esc(c.code) + '">' +
            '<option value="">— Chưa phân quyền —</option>' +
            teachers.map(function (t) {
              var sel = t.id === selectedId ? " selected" : "";
              return '<option value="' + S.esc(t.id) + '"' + sel + '>' + S.esc(t.name) + '</option>';
            }).join("") +
          '</select>';
        var isArchived = c.status === "archived";
        var statusHtml = isArchived
          ? '<span class="badge badge--neutral">Lưu trữ</span>'
          : '<span class="badge badge--success">Đang mở</span>';
        var displayName = String(c.name || "Tin học đại cương").replace(/\s*[—–-]\s*Nhóm\s*\d+/i, "").trim();
        return (
          '<tr>' +
            '<td data-label="Mã lớp"><span class="mono">' + S.esc(c.code) + '</span></td>' +
            '<td data-label="Thông tin lớp"><strong>' + S.esc(displayName) + '</strong><br><span class="text-muted" style="font-size:0.85em;">' + S.esc((c.schedule || "") + (c.room ? " • " + c.room : "") + (c.term ? " • " + c.term : "")) + '</span></td>' +
            '<td data-label="Giảng viên phụ trách">' + selectHtml + '</td>' +
            '<td data-label="Trạng thái">' + statusHtml + '</td>' +
            '<td data-label="Thao tác"><span class="table-actions">' +
              '<button type="button" class="table-action-link" data-cls-toggle="' + idx + '">' + (isArchived ? "Mở lại" : "Lưu trữ") + '</button>' +
              '<span aria-hidden="true">•</span>' +
              '<button type="button" class="table-action-link" style="color: var(--danger, #ef4444);" data-cls-del="' + idx + '">Xóa</button>' +
            '</span></td>' +
          '</tr>'
        );
      }).join("");
    }

    if (newClassForm) {
      newClassForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (newClassError) newClassError.hidden = true;
        var code = (newClassCode ? newClassCode.value : "").trim().toUpperCase();
        if (!code) {
          if (newClassError) {
            newClassError.querySelector(".alert__desc").textContent = "Vui lòng nhập mã lớp học phần (ví dụ: CSE122.05).";
            newClassError.hidden = false;
          }
          return;
        }
        var classes = S.load("classes") || [];
        if (classes.some(function (c) { return String(c.code || "").toUpperCase() === code; })) {
          if (newClassError) {
            newClassError.querySelector(".alert__desc").textContent = "Mã lớp " + code + " đã tồn tại. Vui lòng chọn mã lớp khác.";
            newClassError.hidden = false;
          }
          return;
        }
        var name = (newClassName ? newClassName.value : "").trim() || ("Tin học đại cương — " + code);
        var schedule = (newClassSchedule ? newClassSchedule.value : "").trim() || "Chưa xếp lịch";
        var room = (newClassRoom ? newClassRoom.value : "").trim() || "Chưa xếp phòng";
        var term = (newClassTerm ? newClassTerm.value : "").trim() || "Chưa cập nhật";

        classes.push({
          id: "cls-" + Date.now(),
          code: code,
          name: name,
          schedule: schedule,
          room: room,
          term: term,
          status: "active"
        });
        S.save("classes", classes);

        var assignedTeacherMsg = "";
        var gvOpt = newClassTeacher && newClassTeacher.value ? newClassTeacher.options[newClassTeacher.selectedIndex] : null;
        if (gvOpt && gvOpt.value) {
          var clsKey = classKeyFromCode(code);
          var gvName = gvOpt.getAttribute("data-name") || gvOpt.text.split("•")[0].trim();
          var gvEmail = gvOpt.getAttribute("data-email") || (gvOpt.text.split("•")[1] || "").trim();
          var map = S.load("classTeacherMap") || {};
          map[clsKey] = { className: code, teacherId: gvOpt.value, teacherName: gvName, teacherEmail: gvEmail };
          S.save("classTeacherMap", map);
          S.pushNotification(
            "Bạn được phân quyền quản lý lớp " + code,
            "Lịch học: " + schedule + " • Phòng: " + room + " • " + S.nowDateTime(),
            "teacher-my-classes.html",
            { type: "user", value: gvOpt.value, email: gvEmail, label: "Cá nhân: " + gvName },
            "admin-action"
          );
          assignedTeacherMsg = " và phân quyền cho " + gvName;
        }

        S.pushActivity("Admin thêm lớp " + code + assignedTeacherMsg);
        newClassForm.reset();
        populateAssignControls();
        renderAssignmentsTable();
        S.toast("Đã tạo lớp học phần mới", code + assignedTeacherMsg + ".");
      });
    }

    if (assignTbody) {
      assignTbody.addEventListener("change", function (e) {
        var sel = e.target.closest("[data-cls-teacher-select]");
        if (!sel) return;
        var clsKey = sel.getAttribute("data-cls-teacher-select");
        var clsCode = sel.getAttribute("data-cls-code") || clsKey.toUpperCase();
        var teacherId = sel.value;
        var map = S.load("classTeacherMap") || {};
        var prevAssigned = map[clsKey];
        if (!teacherId) {
          delete map[clsKey];
          S.save("classTeacherMap", map);
          S.pushActivity("Admin gỡ quyền quản lý lớp " + clsCode);
          if (prevAssigned) {
            S.pushNotification(
              "Quản trị viên đã gỡ quyền quản lý lớp " + clsCode,
              "Tài khoản của bạn không còn phụ trách lớp " + clsCode + " • " + S.nowDateTime(),
              "teacher-my-classes.html",
              { type: "user", value: prevAssigned.teacherId || "", email: prevAssigned.teacherEmail || "", label: "Cá nhân: " + prevAssigned.teacherName },
              "admin-action"
            );
          }
          S.toast("Đã gỡ phân quyền", clsCode + " hiện chưa có giảng viên phụ trách (Đã gửi thông báo).", "warning");
          return;
        }
        var teacher = getActiveTeachers().find(function (t) { return t.id === teacherId; });
        if (!teacher) return;
        map[clsKey] = {
          className: clsCode,
          teacherId: teacher.id,
          teacherName: teacher.name,
          teacherEmail: teacher.email
        };
        S.save("classTeacherMap", map);
        S.pushActivity("Admin phân quyền " + teacher.name + " quản lý lớp " + clsCode);
        S.pushNotification(
          "Bạn được phân quyền quản lý lớp " + clsCode,
          "Quản trị viên đã cấp quyền giảng dạy, giao bài và chấm bài cho lớp " + clsCode + " • " + S.nowDateTime(),
          "teacher-my-classes.html",
          { type: "user", value: teacher.id, email: teacher.email, label: "Cá nhân: " + teacher.name },
          "admin-action"
        );
        if (prevAssigned && prevAssigned.teacherId !== teacher.id && prevAssigned.teacherEmail !== teacher.email) {
          S.pushNotification(
            "Quyền quản lý lớp " + clsCode + " đã được chuyển giao",
            "Quản trị viên đã phân công giảng viên mới phụ trách lớp " + clsCode + " • " + S.nowDateTime(),
            "teacher-my-classes.html",
            { type: "user", value: prevAssigned.teacherId || "", email: prevAssigned.teacherEmail || "", label: "Cá nhân: " + prevAssigned.teacherName },
            "admin-action"
          );
        }
        S.toast("Đã cập nhật phân quyền", teacher.name + " phụ trách lớp " + clsCode + " (Đã gửi thông báo).");
      });

      assignTbody.addEventListener("click", function (e) {
        var toggleBtn = e.target.closest("[data-cls-toggle]");
        if (toggleBtn) {
          var tIdx = Number(toggleBtn.getAttribute("data-cls-toggle"));
          var classes = S.load("classes") || [];
          if (!classes[tIdx]) return;
          classes[tIdx].status = classes[tIdx].status === "archived" ? "active" : "archived";
          S.save("classes", classes);
          var stText = classes[tIdx].status === "archived" ? "Lưu trữ" : "Đang mở";
          S.pushActivity("Admin đổi trạng thái lớp " + classes[tIdx].code + " → " + stText);
          S.pushNotification(
            "Trạng thái lớp " + classes[tIdx].code + " đã thay đổi",
            "Quản trị viên đã chuyển lớp " + classes[tIdx].code + " sang trạng thái: " + stText + " • " + S.nowDateTime(),
            "notifications.html",
            { type: "class", value: classes[tIdx].code, label: "Lớp " + classes[tIdx].code },
            "admin-action"
          );
          renderAssignmentsTable();
          S.toast("Đã cập nhật trạng thái lớp", classes[tIdx].code + " (Đã gửi thông báo tới lớp)");
          return;
        }

        var delBtn = e.target.closest("[data-cls-del]");
        if (delBtn) {
          var dIdx = Number(delBtn.getAttribute("data-cls-del"));
          var clsList = S.load("classes") || [];
          var target = clsList[dIdx];
          if (!target || !window.confirm('Xóa lớp học phần "' + target.code + '"?\nSinh viên của lớp sẽ chuyển về "Chưa phân lớp"; giảng viên phụ trách được gỡ khỏi lớp.')) return;
          clsList.splice(dIdx, 1);
          S.save("classes", clsList);
          var mapDel = S.load("classTeacherMap") || {};
          delete mapDel[classKeyFromCode(target.code)];
          S.save("classTeacherMap", mapDel);
          // Sinh viên của lớp về "Chưa phân lớp" (cùng quy tắc với trang lớp học của giảng viên)
          var movedCount = 0;
          if (window.THPAuth && typeof window.THPAuth.updateAccount === "function") {
            window.THPAuth.getAccounts().forEach(function (u) {
              if (u.role === "student" && u.unit === target.code && window.THPAuth.updateAccount(u.id, { unit: "Chưa phân lớp" }).ok) {
                movedCount += 1;
              }
            });
          }
          S.pushActivity("Admin xóa lớp học phần " + target.code + (movedCount ? " (" + movedCount + " sinh viên chuyển về Chưa phân lớp)" : ""));
          renderAssignmentsTable();
          S.toast("Đã xóa lớp học phần", target.code + " đã bị xóa." + (movedCount ? " " + movedCount + " sinh viên chuyển về Chưa phân lớp." : ""), "warning");
        }
      });
    }

    renderChapters();
    renderSoftware();
    populateAssignControls();
    renderAssignmentsTable();
  }

  /* ---------- 9. Thông báo lưu trữ cục bộ (position: fixed, CLS = 0) ---------- */
  function initStorageNotice() {
    var ACK_KEY = "thp_storage_notice_ack";
    try {
      if (localStorage.getItem(ACK_KEY) === "1") return;
    } catch (_e) {
      return;
    }
    var f = fileName();
    if (f === "privacy.html" || f === "terms.html") return;

    var inPages = window.location.pathname.indexOf("/pages/") !== -1;
    var privacyHref = inPages ? "privacy.html" : "pages/privacy.html";

    // Đồng bộ đám mây đang bật → phải nói rõ dữ liệu (gồm tài khoản) được gửi ra khỏi trình duyệt
    var syncEnabled = false;
    try {
      syncEnabled = !!(window.THPMockApi && typeof window.THPMockApi.isEnabled === "function" && window.THPMockApi.isEnabled());
    } catch (_syncErr) {}
    var storageText = syncEnabled
      ? 'TinHocPortal lưu tiến độ học và tùy chọn giao diện trong bộ nhớ cục bộ của trình duyệt (<code>localStorage</code>) và <strong>đang đồng bộ dữ liệu học tập — bao gồm tài khoản và mật khẩu — lên dịch vụ đám mây MockAPI.io</strong> theo cấu hình hiện tại. Không dùng cookie theo dõi bên thứ ba.'
      : 'TinHocPortal chỉ dùng bộ nhớ cục bộ thiết yếu (<code>localStorage</code>) để lưu tiến độ học và tùy chọn giao diện, không dùng cookie theo dõi bên thứ ba.';

    var box = document.createElement("aside");
    box.className = "storage-notice";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "Thông báo lưu trữ dữ liệu cục bộ");
    box.innerHTML =
      '<p class="storage-notice__title">Lưu trữ dữ liệu trên trình duyệt</p>' +
      '<p style="margin:0; line-height:1.45;">' + storageText + '</p>' +
      '<div class="storage-notice__actions">' +
        '<a class="storage-notice__link" href="' + privacyHref + '">Chính sách bảo mật</a>' +
        '<button type="button" class="storage-notice__btn" id="thp-storage-ack-btn">Đã hiểu</button>' +
      '</div>';
    document.body.appendChild(box);

    var btn = document.getElementById("thp-storage-ack-btn");
    if (btn) {
      btn.addEventListener("click", function () {
        try { localStorage.setItem(ACK_KEY, "1"); } catch (_e2) {}
        box.remove();
      });
    }
  }

  /* ---------- Bộ lọc tìm kiếm trực tiếp cho tất cả các danh sách dài ---------- */
  function normalizeVi(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/đ/g, "d")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function attachListSearch(cfg) {
    var container = document.querySelector(cfg.container);
    if (!container || container.getAttribute("data-thp-search-ready") === "1") return;
    container.setAttribute("data-thp-search-ready", "1");

    var anchor = cfg.insertBefore ? container.closest(cfg.insertBefore) || document.querySelector(cfg.insertBefore) || container : container;
    if (!anchor || !anchor.parentNode) return;

    var bar = document.createElement("div");
    bar.className = "thp-list-search-bar";
    bar.innerHTML =
      '<input type="search" class="thp-list-search-input" placeholder="' + cfg.placeholder + '" aria-label="' + cfg.placeholder + '" autocomplete="off">' +
      '<span class="thp-list-search-count" aria-live="polite"></span>';
    anchor.parentNode.insertBefore(bar, anchor);

    var input = bar.querySelector("input");
    var countEl = bar.querySelector(".thp-list-search-count");

    function applyFilter() {
      var q = normalizeVi(input.value);
      var items = Array.prototype.slice.call(container.querySelectorAll(cfg.itemSelector));
      if (!items.length) {
        countEl.textContent = "";
        return;
      }
      var shown = 0;
      items.forEach(function (item) {
        var matched = !q || normalizeVi(item.textContent).indexOf(q) !== -1;
        item.hidden = !matched;
        item.style.display = matched ? "" : "none";
        if (matched) shown += 1;
      });
      countEl.textContent = q ? (shown + "/" + items.length + " kết quả") : "";
    }

    input.addEventListener("input", applyFilter);
    if (typeof MutationObserver === "function") {
      var obs = new MutationObserver(function () {
        if (input.value.trim()) applyFilter();
      });
      obs.observe(container, { childList: true, subtree: false });
    }
  }

  function initGlobalListEnhancers(f) {
    var map = {
      "notifications.html": [
        { container: ".notif-list", itemSelector: ".notif-item", placeholder: "Tìm thông báo theo tiêu đề, nội dung..." }
      ],
      "admin-curriculum-config.html": [
        { container: "#admin-assignments-tbody", itemSelector: "tr", insertBefore: ".table-wrap", placeholder: "Tìm lớp học hoặc giảng viên phụ trách..." }
      ],
      "teacher-dashboard.html": [
        { container: "#teacher-grading-tbody", itemSelector: "tr", insertBefore: ".table-responsive", placeholder: "Tìm bài nộp theo tên sinh viên, mã bài..." },
        { container: "#teacher-support-list", itemSelector: "li, .list-group-item, .support-item", placeholder: "Tìm sinh viên cần hỗ trợ..." }
      ],
      "teacher-grading.html": [
        { container: ".plist", itemSelector: ".pitem, button, a, article", placeholder: "Tìm bài nộp theo sinh viên, mã bài..." }
      ],
      "teacher-question-bank.html": [
        { container: "#qbank-list", itemSelector: ".qbank-item, [role='option'], button, article", placeholder: "Tìm câu hỏi theo nội dung, đáp án..." }
      ],
      "teacher-practice-manage.html": [
        { container: ".plist", itemSelector: ".pitem, button, a, article", placeholder: "Tìm bài thực hành theo mã, tên, phần mềm..." }
      ],
      "teacher-lesson-manage.html": [
        { container: ".plist", itemSelector: ".pitem, button, a, article", placeholder: "Tìm bài giảng theo chương, tiêu đề..." }
      ],
      "teacher-my-classes.html": [
        { container: "#pick-sv-list", itemSelector: "label, .list-group-item, .pick-sv-row", placeholder: "Tìm sinh viên theo tên, mã SV để thêm vào lớp..." }
      ],
      "student-my-assignments.html": [
        { container: "#assign-chapter-list", itemSelector: ".assign-chapter-box, .assign-chapter-card, details, article", placeholder: "Tìm bài tập theo mã bài, chủ đề (vd: TH-E01, Word, Excel)..." }
      ]
    };

    var list = map[f];
    if (Array.isArray(list)) {
      list.forEach(attachListSearch);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLearningModeGlobal();
    initStorageNotice();
    var f = fileName();
    if (f === "visitor-course-overview.html") initVisitorCourse();
    else if (f === "visitor-practice-preview.html") initVisitorPracticePreview();
    else if (f === "visitor-topic-feedback.html") initVisitorFeedback();
    else if (f === "settings.html") initSettingsPage();
    else if (f === "notifications.html") initNotificationsPage();
    else if (f === "student-account.html" || f === "teacher-account.html") initRoleAccountHub();
    else if (f === "admin-dashboard.html") initAdminDashboard();
    else if (f === "admin-curriculum-config.html") initAdminCurriculum();
    initGlobalListEnhancers(f);
  });
})();

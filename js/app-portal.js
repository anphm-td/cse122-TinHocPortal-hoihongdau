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
    var form = document.getElementById("fb-topic") && document.getElementById("fb-topic").form;
    var listWrap = document.querySelector('aside[aria-labelledby="sent-title"] .stack');
    if (!form || !listWrap) return;

    var S = window.THPStore;
    var alertBox = form.querySelector(".alert-success, .alert--success");
    var nameInput = document.getElementById("fb-name");
    var emailInput = document.getElementById("fb-email");
    var topicInput = document.getElementById("fb-topic");
    var reasonInput = document.getElementById("fb-reason");

    var session = window.THPAuth ? window.THPAuth.getSession() : null;
    nameInput.value = session ? session.name : "";
    emailInput.value = session ? session.email : "";
    emailInput.readOnly = !!session;
    topicInput.value = "";
    reasonInput.value = "";
    var guestIds = new Set();
    try {
      guestIds = new Set(JSON.parse(sessionStorage.getItem("thp-guest-feedback") || "[]"));
    } catch (error) {}
    if (alertBox) alertBox.hidden = true;

    function badgeCls(st) {
      if (st === "reviewing") return "badge--warning";
      if (st === "noted") return "badge--teal";
      if (st === "resolved") return "badge--success";
      return "badge--info";
    }

    function renderList() {
      var list = S.load("feedbacks").filter(function (fb) {
        if (!session) return guestIds.has(fb.id);
        if (fb.authorId) return fb.authorId === session.id;
        return !fb.guest && String(fb.email || "").toLowerCase() === session.email.toLowerCase();
      });
      listWrap.innerHTML = list.map(function (fb) {
        return (
          '<div class="suggest-item">' +
            '<span class="suggest-item__title">' + S.esc(fb.topic) + (fb.reply ? "<br>Phản hồi: " + S.esc(fb.reply) : "") + '</span>'  +
            '<span class="badge ' + badgeCls(fb.status) + '">' + S.esc(fb.statusLabel || "Đã gửi") + '</span>' +
          '</div>'
        );
      }).join("") || '<p>Chưa có góp ý trong phiên này.</p>';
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
      var id = "fb-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
      list.unshift({
        id: id,
        authorId: session ? session.id : null,
        guest: !session,
        name: name,
        email: email,
        topic: topic,
        reason: reason,
        status: "sent",
        statusLabel: "Vừa gửi"
      });
      if (!S.save("feedbacks", list)) return S.toast("Không lưu được góp ý", "Kiểm tra bộ nhớ trình duyệt.", "error");
      if (!session) {
        guestIds.add(id);
        try { sessionStorage.setItem("thp-guest-feedback", JSON.stringify(Array.from(guestIds))); } catch (error) {}
      }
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
      var pageSub = main.querySelector(".page-sub");
      if (pageSub && session) {
        pageSub.textContent = session.role === "admin"
          ? "Theo dõi góp ý người dùng, duyệt bài giảng và cập nhật quản trị hệ thống."
          : session.role === "teacher"
            ? "Theo dõi phân công lớp học, bài nộp mới và thông báo từ quản trị viên."
            : "Theo dõi điểm, nhận xét và nội dung mới.";
      }
      var all = typeof S.getNotificationsForSession === "function"
        ? S.getNotificationsForSession(session)
        : (S.load("notifications") || []);
      if (typeof S.syncUnreadBadges === "function") S.syncUnreadBadges();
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

  /* ---------- Helper xác nhận thao tác quản trị (THPGuard) ---------- */
  function guardConfirm(opts) {
    if (window.THPGuard && typeof window.THPGuard.confirm === "function") {
      return window.THPGuard.confirm(opts);
    }
    var o = typeof opts === "string" ? { message: opts } : (opts || {});
    var parts = [];
    if (o.title) parts.push(o.title);
    if (o.message) parts.push(o.message);
    if (Array.isArray(o.warnings) && o.warnings.length) {
      parts.push(o.warnings.map(function (w) { return "• " + w; }).join("\n"));
    }
    return Promise.resolve(window.confirm(parts.join("\n\n") || "Xác nhận thực hiện thao tác này?"));
  }

  /* ---------- 7. Admin: Tổng quan (admin-dashboard.html) ---------- */
  function adminDialog(title, fields, action, commit, confirmOpts) {
    var dialog = document.createElement("dialog");
    dialog.className = "admin-dialog";
    dialog.setAttribute("aria-label", title);
    dialog.innerHTML = '<form data-guard-manual="true"><h2>' + window.THPStore.esc(title) +
      '</h2>' + fields + '<p role="alert"></p><footer><button type="button" class="btn btn--secondary" data-no-confirm>Hủy</button>' +
      '<button type="submit" class="btn btn--primary" data-guard-manual="true">' + action + '</button></footer></form>';
    document.body.appendChild(dialog);
    var keepAlive = false;
    dialog.onclose = function () {
      if (!keepAlive) dialog.remove();
    };
    dialog.querySelector("button").onclick = function () {
      keepAlive = false;
      dialog.close();
    };
    dialog.querySelector("form").onsubmit = function (event) {
      event.preventDefault();
      var formEl = event.target;
      if (typeof formEl.reportValidity === "function" && !formEl.reportValidity()) return;
      var formData = new FormData(formEl);
      var opts = typeof confirmOpts === "function"
        ? confirmOpts(formData)
        : Object.assign({
            title: "Xác nhận " + String(action || "lưu thay đổi").toLowerCase(),
            message: 'Áp dụng thay đổi cho "' + title + '"?',
            confirmLabel: action || "Xác nhận"
          }, confirmOpts || {});

      // Tạm đóng <dialog> (giữ nguyên dữ liệu) để hộp thoại #thp-confirm-modal hiện phía trên top-layer
      keepAlive = true;
      dialog.close();
      guardConfirm(opts).then(function (ok) {
        if (!ok) {
          keepAlive = false;
          dialog.showModal();
          return;
        }
        var session = window.THPAuth.getSession();
        var error = session && session.role === "admin" ? commit(formData) : "Phiên quản trị đã hết hạn.";
        if (error) {
          keepAlive = false;
          dialog.querySelector("[role=alert]").textContent = error;
          dialog.showModal();
        } else {
          dialog.remove();
        }
      });
    };
    dialog.showModal();
  }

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
      "quizAttempts", "feedbacks", "notifications", "activities", "classActivities", "reviews"
    ];
    var BACKUP_OBJECT_KEYS = ["classTeacherMap", "practiceSteps", "reviews"];

    function prepareBackup(data) {
      function object(item) { return item && typeof item === "object" && !Array.isArray(item); }
      function required(value) { return typeof value === "string" && value.trim().length > 0; }
      function requireValid(valid, key) {
        if (!valid) throw new Error("Dữ liệu không hợp lệ: " + key);
      }
      requireValid(object(data) && data.app === "TinHocPortal" && [2, 3].includes(data.schema), "phiên bản sao lưu");
      requireValid(Array.isArray(data.accounts) && data.accounts.length, "tài khoản");
      var collections = {};
      BACKUP_COLLECTIONS.forEach(function (name) {
        var items = data[name];
        if (name === "reviews" && data.schema === 2 && items === undefined) items = {};
        if (name === "classActivities" && items === undefined) items = [];
        if (BACKUP_OBJECT_KEYS.includes(name)) {
          requireValid(object(items), name);
        } else {
          requireValid(Array.isArray(items) && items.every(name === "completedLessons" ? required : object), name);
        }
        collections[name] = items;
      });
      var recordFields = {
        chapters: ["id", "title"], software: ["id", "name"], lessons: ["id", "title"],
        practices: ["id", "title"], assignments: ["id", "classCode", "practiceId"],
        submissions: ["id", "practiceId", "status"], questions: ["id", "question"],
        feedbacks: ["id", "topic"], notifications: ["id", "title"], activities: ["text"],
        classActivities: ["text"]
      };
      Object.keys(recordFields).forEach(function (name) {
        requireValid(collections[name].every(function (item) {
          return recordFields[name].every(function (key) { return required(item[key]); });
        }), name);
      });
      var codes = new Set();
      collections.classes.forEach(function (cls) {
        requireValid(required(cls.code) && !codes.has(cls.code.toUpperCase()) &&
          (!cls.maxStudents || Number.isInteger(cls.maxStudents) && cls.maxStudents > 0), "lớp học");
        codes.add(cls.code.toUpperCase());
      });
      Object.values(collections.classTeacherMap).forEach(function (item) {
        requireValid(object(item) && required(item.className), "phân công");
      });
      Object.entries(collections.reviews).forEach(function (pair) {
        var item = pair[1];
        requireValid(/^ch\d+-\d+$/.test(pair[0]) && object(item) && Number.isInteger(item.version) &&
          (!item.pending || item.draft), "duyệt bài");
        [item.live, item.draft].forEach(function (entry) {
          if (entry !== undefined) requireValid(object(entry) && required(entry.title) &&
            required(entry.description) && required(entry.authorId) &&
            (entry.content === undefined || typeof entry.content === "string"), "nội dung bài");
        });
      });
      var ids = new Set();
      var emails = new Set();
      var local = window.THPAuth.getAccounts();
      var actor = window.THPAuth.getSession();
      requireValid(actor && actor.role === "admin", "phiên quản trị");
      var accounts = data.accounts.map(function (item) {
        requireValid(object(item) && required(item.id) && required(item.name) && required(item.email) &&
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.email) &&
          ["student", "teacher", "admin"].includes(item.role) && ["active", "disabled"].includes(item.status), "tài khoản");
        var email = item.email.toLowerCase();
        requireValid(!ids.has(item.id) && !emails.has(email), "trùng mã hoặc email");
        ids.add(item.id);
        emails.add(email);
        var prior = local.find(function (u) { return u.id === item.id && u.email.toLowerCase() === email; });
        if (item.id === actor.id) requireValid(prior && item.role === "admin" && item.status === "active", "quản trị viên hiện tại");
        return Object.assign({}, item, { email: email, password: prior ? prior.password : "12345678",
          mustChangePassword: prior ? !!prior.mustChangePassword : true });
      });
      if (!ids.has(actor.id)) {
        requireValid(!emails.has(actor.email.toLowerCase()), "email quản trị viên");
        accounts.push(window.THPAuth.findById(actor.id));
      }
      return { collections: collections, accounts: accounts };
    }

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
    if (stats.length) S.loadCurriculumForMode("standard").then(function (data) {
      chapters = data.chapters;
      practices = data.practices;
      openPractices = practices.filter(function (p) { return p.status !== "archived"; }).length;
      renderStats();
      var records = Object.values(S.load("reviews"));
      stats[1].querySelector(".stat-card__meta").textContent = data.lessons.length + " bài · " +
        records.filter(function (r) { return r.pending; }).length + " chờ duyệt";
    });

    function renderActivityItems(targetEl, acts, limit) {
      if (!targetEl) return;
      if (!acts.length) {
        targetEl.innerHTML = '<li class="activity-item"><span class="activity-item__text text-muted">Chưa có hoạt động nào được ghi nhận.</span></li>';
        return;
      }
      targetEl.innerHTML = acts.slice(0, limit).map(function (a) {
        var when = a.date ? String(a.date).slice(0, 5) + " • " + a.time : a.time;
        return (
          '<li class="activity-item">' +
            '<span class="badge badge-neutral"' + (a.date ? ' title="' + S.esc(a.date + " " + a.time) + '"' : "") + ' style="white-space:nowrap;">' + S.esc(when) + '</span>' +
            '<span class="activity-item__text">' + S.esc(a.text) + '</span>' +
          '</li>'
        );
      }).join("");
    }

    // Bảng Nhật ký hệ thống chi tiết (admin-system.html)
    var sysLogTbody = document.getElementById("sys-log-tbody");
    var sysLogCountBadge = document.getElementById("sys-log-count-badge");
    var sysLogForm = document.getElementById("sys-log-filter-form");
    var sysLogSearch = document.getElementById("sys-log-search");
    var sysLogFrom = document.getElementById("sys-log-from");
    var sysLogTo = document.getElementById("sys-log-to");
    var sysLogRole = document.getElementById("sys-log-role");
    var sysLogActor = document.getElementById("sys-log-actor");
    var sysLogModule = document.getElementById("sys-log-module");
    var sysLogResetBtn = document.getElementById("sys-log-reset");
    var sysLogBulkDelBtn = document.getElementById("sys-log-bulk-del-btn");
    var sysLogExportBtn = document.getElementById("sys-log-export-btn");
    var sysLogCheckAll = document.getElementById("sys-log-check-all");
    var sysLogPageSize = document.getElementById("sys-log-page-size");
    var sysLogRange = document.getElementById("sys-log-range");
    var sysLogPages = document.getElementById("sys-log-pages");

    var logState = {
      sortBy: "ts",
      sortDir: "desc",
      page: 1,
      pageSize: 10,
      selected: {},
      lastFiltered: []
    };

    function logNormText(str) {
      return String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d");
    }

    function logRoleBadge(role) {
      if (role === "admin") return '<span class="badge badge--warning">admin</span>';
      if (role === "teacher") return '<span class="badge badge--info">teacher</span>';
      if (role === "student") return '<span class="badge badge--success">student</span>';
      return '<span class="badge badge--neutral">system</span>';
    }

    function getNormalizedLogs() {
      var raw = S.load("activities") || [];
      return raw.map(function (entry, idx) {
        var norm = typeof S.normalizeActivity === "function"
          ? S.normalizeActivity(entry, idx)
          : {
              id: entry.id || ("act-legacy-" + idx),
              role: entry.role || "system",
              module: entry.module || "Hệ thống",
              event: entry.event || entry.text || "",
              note: entry.note || entry.text || "",
              actor: entry.actor || "Hệ thống",
              date: entry.date || "",
              time: entry.time || "",
              ts: entry.at ? new Date(entry.at).getTime() : 0,
              text: entry.text || ""
            };
        norm._rawIdx = idx;
        return norm;
      }).filter(function (item) {
        // Nhật ký hệ thống của Admin không hiển thị sự kiện học tập/nộp bài hằng ngày trong lớp
        return item.module !== "Học tập";
      });
    }

    function syncLogActorOptions(logs) {
      if (!sysLogActor) return;
      var current = sysLogActor.value || "all";
      var seen = {};
      var actors = [];
      logs.forEach(function (item) {
        var name = item.actor || "Hệ thống";
        if (!seen[name]) {
          seen[name] = true;
          actors.push(name);
        }
      });
      actors.sort(function (a, b) { return a.localeCompare(b, "vi"); });
      sysLogActor.innerHTML = '<option value="all">-- Lọc theo người thực hiện --</option>' +
        actors.map(function (name) {
          return '<option value="' + S.esc(name) + '">' + S.esc(name) + '</option>';
        }).join("");
      if (current !== "all" && seen[current]) {
        sysLogActor.value = current;
      }
    }

    function syncBulkDelBtn() {
      if (!sysLogBulkDelBtn) return;
      var count = Object.keys(logState.selected).length;
      sysLogBulkDelBtn.textContent = "Xóa đã chọn (" + count + ")";
      sysLogBulkDelBtn.disabled = count === 0;
    }

    function renderSystemLogs() {
      if (!sysLogTbody) return;
      var allLogs = getNormalizedLogs();
      syncLogActorOptions(allLogs);

      // Dọn các ID đã chọn không còn tồn tại
      var validIds = {};
      allLogs.forEach(function (l) { validIds[l.id] = true; });
      Object.keys(logState.selected).forEach(function (id) {
        if (!validIds[id]) delete logState.selected[id];
      });

      var q = logNormText(sysLogSearch ? sysLogSearch.value.trim() : "");
      var fromStr = sysLogFrom ? sysLogFrom.value : "";
      var toStr = sysLogTo ? sysLogTo.value : "";
      var fromTs = fromStr ? new Date(fromStr + "T00:00:00").getTime() : 0;
      var toTs = toStr ? new Date(toStr + "T23:59:59.999").getTime() : 0;
      var roleVal = sysLogRole ? sysLogRole.value : "all";
      var actorVal = sysLogActor ? sysLogActor.value : "all";
      var modVal = sysLogModule ? sysLogModule.value : "all";

      var filtered = allLogs.filter(function (item) {
        if (roleVal !== "all" && item.role !== roleVal) return false;
        if (actorVal !== "all" && item.actor !== actorVal) return false;
        if (modVal !== "all" && item.module !== modVal) return false;
        if (fromTs && (!item.ts || item.ts < fromTs)) return false;
        if (toTs && (!item.ts || item.ts > toTs)) return false;
        if (q) {
          var hay = logNormText([item.role, item.module, item.event, item.note, item.actor, item.date, item.time].join(" "));
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      var dir = logState.sortDir === "asc" ? 1 : -1;
      filtered.sort(function (a, b) {
        if (logState.sortBy === "ts") {
          return ((a.ts || 0) - (b.ts || 0)) * dir;
        }
        var va = String(a[logState.sortBy] || "");
        var vb = String(b[logState.sortBy] || "");
        return va.localeCompare(vb, "vi") * dir;
      });

      logState.lastFiltered = filtered;

      if (sysLogCountBadge) {
        sysLogCountBadge.textContent = filtered.length === allLogs.length
          ? (allLogs.length + " bản ghi")
          : (filtered.length + " / " + allLogs.length + " bản ghi");
      }

      // Cập nhật mũi tên sắp xếp trên tiêu đề cột
      document.querySelectorAll("[data-log-sort]").forEach(function (btn) {
        var ind = btn.querySelector(".thp-log-sort-ind");
        if (!ind) return;
        var col = btn.getAttribute("data-log-sort");
        if (col === logState.sortBy) {
          ind.textContent = logState.sortDir === "asc" ? "↑" : "↓";
        } else {
          ind.textContent = "↕";
        }
      });

      var pageSize = logState.pageSize;
      var totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
      if (logState.page > totalPages) logState.page = totalPages;
      if (logState.page < 1) logState.page = 1;
      var start = (logState.page - 1) * pageSize;
      var pageItems = filtered.slice(start, start + pageSize);

      if (!pageItems.length) {
        sysLogTbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 24px;" class="text-body-secondary">Không tìm thấy nhật ký nào khớp điều kiện lọc.</td></tr>';
      } else {
        sysLogTbody.innerHTML = pageItems.map(function (item, idx) {
          var checked = logState.selected[item.id] ? " checked" : "";
          var whenStr = (item.date ? item.date + " " : "") + (item.time || "—");
          var menuId = "syslog-menu-" + idx;
          return (
            '<tr>' +
              '<td style="text-align:center;"><input type="checkbox" data-log-check="' + S.esc(item.id) + '" aria-label="Chọn nhật ký ' + S.esc(item.event) + '"' + checked + '></td>' +
              '<td data-label="Vai trò">' + logRoleBadge(item.role) + '</td>' +
              '<td data-label="Tên Module"><span class="badge badge--neutral">' + S.esc(item.module) + '</span></td>' +
              '<td data-label="Tên sự kiện"><strong>' + S.esc(item.event) + '</strong></td>' +
              '<td data-label="Ghi chú"><span class="text-muted">' + S.esc(item.note) + '</span></td>' +
              '<td data-label="N.Thực hiện">' + S.esc(item.actor) + '</td>' +
              '<td data-label="Thời gian" class="mono text-nowrap">' + S.esc(whenStr) + '</td>' +
              '<td data-label="Thao tác" style="text-align:right;">' +
                '<div class="thp-row-menu" data-row-menu>' +
                  '<button type="button" class="thp-row-menu__trigger" data-row-menu-trigger aria-haspopup="menu" aria-expanded="false" aria-controls="' + menuId + '" aria-label="Chức năng cho nhật ký ' + S.esc(item.event) + '" title="Chức năng"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>' +
                  '<div class="thp-row-menu__dropdown" role="menu" id="' + menuId + '" data-row-menu-dropdown hidden>' +
                    '<button type="button" class="thp-row-menu__item thp-row-menu__item--danger" role="menuitem" data-log-del="' + S.esc(item.id) + '" data-guard-manual="true">Xóa nhật ký</button>' +
                  '</div>' +
                '</div>' +
              '</td>' +
            '</tr>'
          );
        }).join("");
      }

      if (sysLogCheckAll) {
        var allChecked = pageItems.length > 0 && pageItems.every(function (it) { return !!logState.selected[it.id]; });
        sysLogCheckAll.checked = allChecked;
        sysLogCheckAll.disabled = pageItems.length === 0;
      }
      syncBulkDelBtn();

      if (sysLogRange) {
        sysLogRange.textContent = filtered.length
          ? ("Hiển thị " + (start + 1) + "–" + Math.min(start + pageSize, filtered.length) + " trên " + filtered.length + " nhật ký")
          : "0 nhật ký";
      }

      if (sysLogPages) {
        if (totalPages <= 1) {
          sysLogPages.innerHTML = "";
        } else {
          var btns = [];
          btns.push('<button type="button" class="thp-log-page-btn" data-log-page="' + (logState.page - 1) + '" data-no-confirm="true"' + (logState.page <= 1 ? " disabled" : "") + '>‹</button>');
          for (var p = 1; p <= totalPages; p++) {
            btns.push('<button type="button" class="thp-log-page-btn' + (p === logState.page ? " is-active" : "") + '" data-log-page="' + p + '" data-no-confirm="true">' + p + '</button>');
          }
          btns.push('<button type="button" class="thp-log-page-btn" data-log-page="' + (logState.page + 1) + '" data-no-confirm="true"' + (logState.page >= totalPages ? " disabled" : "") + '>›</button>');
          sysLogPages.innerHTML = btns.join("");
        }
      }
    }

    if (sysLogTbody) {
      // Hỗ trợ tiền lọc qua tham số URL (?module=Lớp học&role=admin&q=...)
      try {
        var logParams = new URLSearchParams(window.location.search || "");
        var paramMod = logParams.get("module");
        var paramRole = logParams.get("role");
        var paramQ = logParams.get("q");
        if (paramMod && sysLogModule && sysLogModule.querySelector('option[value="' + paramMod.replace(/"/g, '\\"') + '"]')) {
          sysLogModule.value = paramMod;
        }
        if (paramRole && sysLogRole && sysLogRole.querySelector('option[value="' + paramRole.replace(/"/g, '\\"') + '"]')) {
          sysLogRole.value = paramRole;
        }
        if (paramQ && sysLogSearch) {
          sysLogSearch.value = paramQ;
        }
      } catch (_e) {}

      if (sysLogForm) {
        sysLogForm.addEventListener("submit", function (e) {
          e.preventDefault();
          logState.page = 1;
          renderSystemLogs();
        });
      }
      [sysLogSearch, sysLogFrom, sysLogTo, sysLogRole, sysLogActor, sysLogModule].forEach(function (ctrl) {
        if (!ctrl) return;
        ctrl.addEventListener(ctrl.tagName === "INPUT" && ctrl.type === "search" ? "input" : "change", function () {
          logState.page = 1;
          renderSystemLogs();
        });
      });
      if (sysLogResetBtn) {
        sysLogResetBtn.addEventListener("click", function () {
          if (sysLogSearch) sysLogSearch.value = "";
          if (sysLogFrom) sysLogFrom.value = "";
          if (sysLogTo) sysLogTo.value = "";
          if (sysLogRole) sysLogRole.value = "all";
          if (sysLogActor) sysLogActor.value = "all";
          if (sysLogModule) sysLogModule.value = "all";
          logState.selected = {};
          logState.page = 1;
          renderSystemLogs();
        });
      }
      if (sysLogPageSize) {
        sysLogPageSize.addEventListener("change", function () {
          logState.pageSize = Number(sysLogPageSize.value) || 10;
          logState.page = 1;
          renderSystemLogs();
        });
      }
      if (sysLogPages) {
        sysLogPages.addEventListener("click", function (e) {
          var pBtn = e.target.closest("[data-log-page]");
          if (!pBtn || pBtn.disabled) return;
          logState.page = Number(pBtn.getAttribute("data-log-page")) || 1;
          renderSystemLogs();
        });
      }
      document.querySelectorAll("[data-log-sort]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var col = btn.getAttribute("data-log-sort");
          if (logState.sortBy === col) {
            logState.sortDir = logState.sortDir === "asc" ? "desc" : "asc";
          } else {
            logState.sortBy = col;
            logState.sortDir = col === "ts" ? "desc" : "asc";
          }
          renderSystemLogs();
        });
      });
      if (sysLogCheckAll) {
        sysLogCheckAll.addEventListener("change", function () {
          var checks = sysLogTbody.querySelectorAll("[data-log-check]");
          checks.forEach(function (cb) {
            var id = cb.getAttribute("data-log-check");
            cb.checked = sysLogCheckAll.checked;
            if (sysLogCheckAll.checked) logState.selected[id] = true;
            else delete logState.selected[id];
          });
          syncBulkDelBtn();
        });
      }
      sysLogTbody.addEventListener("change", function (e) {
        var cb = e.target.closest("[data-log-check]");
        if (!cb) return;
        var id = cb.getAttribute("data-log-check");
        if (cb.checked) logState.selected[id] = true;
        else delete logState.selected[id];
        syncBulkDelBtn();
      });
      sysLogTbody.addEventListener("click", function (e) {
        var delBtn = e.target.closest("[data-log-del]");
        if (!delBtn) return;
        var targetId = delBtn.getAttribute("data-log-del");
        var logs = getNormalizedLogs();
        var item = logs.find(function (l) { return l.id === targetId; });
        if (!item) return;
        guardConfirm({
          title: "Xác nhận xóa nhật ký hệ thống",
          message: 'Xóa bản ghi nhật ký "' + item.event + '" (' + (item.date ? item.date + " " : "") + (item.time || "") + ")?",
          warnings: ["Bản ghi nhật ký đã xóa sẽ không thể khôi phục."],
          danger: true,
          confirmLabel: "Xóa nhật ký"
        }).then(function (ok) {
          if (!ok) return;
          var raw = S.load("activities") || [];
          var freshNorm = getNormalizedLogs();
          var targetEntry = freshNorm.find(function (l) { return l.id === targetId; });
          if (!targetEntry) return;
          raw.splice(targetEntry._rawIdx, 1);
          S.save("activities", raw);
          delete logState.selected[targetId];
          updateActivityList();
          S.toast("Đã xóa nhật ký", item.event, "warning");
        });
      });
      if (sysLogBulkDelBtn) {
        sysLogBulkDelBtn.addEventListener("click", function () {
          var ids = Object.keys(logState.selected);
          if (!ids.length) return;
          guardConfirm({
            title: "Xác nhận xóa hàng loạt nhật ký",
            message: "Xóa vĩnh viễn " + ids.length + " bản ghi nhật ký đã chọn khỏi hệ thống?",
            warnings: ["Hành động này không thể hoàn tác."],
            danger: true,
            confirmLabel: "Xóa " + ids.length + " bản ghi"
          }).then(function (ok) {
            if (!ok) return;
            var idMap = {};
            ids.forEach(function (id) { idMap[id] = true; });
            var raw = S.load("activities") || [];
            var freshNorm = getNormalizedLogs();
            var kept = [];
            freshNorm.forEach(function (item) {
              if (!idMap[item.id]) kept.push(raw[item._rawIdx]);
            });
            S.save("activities", kept);
            logState.selected = {};
            updateActivityList();
            S.toast("Đã xóa nhật ký", "Đã xóa " + ids.length + " bản ghi nhật ký đã chọn.", "warning");
          });
        });
      }
      if (sysLogExportBtn) {
        sysLogExportBtn.addEventListener("click", function () {
          var list = logState.lastFiltered || [];
          function csvCell(v) {
            var s = String(v == null ? "" : v);
            return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
          }
          var rows = [["VaiTro", "TenModule", "TenSuKien", "GhiChu", "NguoiThucHien", "ThoiGian"].join(",")];
          list.forEach(function (it) {
            rows.push([
              it.role,
              it.module,
              it.event,
              it.note,
              it.actor,
              (it.date ? it.date + " " : "") + (it.time || "")
            ].map(csvCell).join(","));
          });
          var blob = new Blob(["\uFEFF" + rows.join("\r\n")], { type: "text/csv;charset=utf-8;" });
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = "tinhocportal-nhat-ky-he-thong-" + new Date().toISOString().slice(0, 10) + ".csv";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          S.toast("Đã xuất nhật ký (CSV)", "Tải xuống thành công " + list.length + " bản ghi nhật ký.");
        });
      }
    }

    function updateActivityList() {
      if (sysLogTbody) renderSystemLogs();
    }

    var sysSyncBadge = document.getElementById("admin-sys-sync-badge");
    var sysSyncMeta = document.getElementById("admin-sys-sync-meta");
    function renderSystemSyncStatus() {
      if (!sysSyncBadge || !sysSyncMeta) return;
      var Api = window.THPMockApi;
      if (!Api || typeof Api.getStatus !== "function") {
        sysSyncBadge.className = "badge badge--neutral";
        sysSyncBadge.textContent = "Cục bộ (Local)";
        sysSyncMeta.textContent = "Dữ liệu hiện được lưu cục bộ trên trình duyệt.";
        return;
      }
      var st = Api.getStatus();
      if (!st.enabled) {
        sysSyncBadge.className = "badge badge--neutral";
        sysSyncBadge.textContent = "Chưa bật (Local)";
        sysSyncMeta.textContent = "Đồng bộ đám mây đang tắt mặc định. Mở Cài đặt trải nghiệm để kết nối MockAPI.io nếu cần chia sẻ dữ liệu giữa nhiều máy.";
      } else if (st.status === "connected") {
        sysSyncBadge.className = "badge badge--success";
        sysSyncBadge.textContent = "Đã kết nối Cloud";
        var t = st.lastSyncAt ? new Date(st.lastSyncAt).toLocaleTimeString("vi-VN") : "vừa xong";
        sysSyncMeta.textContent = "Endpoint: " + st.baseUrl + " • Đồng bộ gần nhất lúc " + t + ".";
      } else {
        sysSyncBadge.className = "badge badge--warning";
        sysSyncBadge.textContent = "Lỗi kết nối (Fallback Local)";
        sysSyncMeta.textContent = (st.lastError || "Không kết nối được tới MockAPI.io") + ". Dữ liệu vẫn đang lưu an toàn trên trình duyệt.";
      }
    }
    renderSystemSyncStatus();
    window.addEventListener("thp:apisynced", renderSystemSyncStatus);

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
        var nextLabel = isResolved ? "Mở lại góp ý" : "Đánh dấu đã xử lý";
        var menuId = "fb-menu-" + idx;
        var feedbackId = S.esc(fb.id);
        return (
          '<tr>' +
            '<td data-label="Người gửi"><strong>' + S.esc(fb.name || "Ẩn danh") + '</strong>' + (fb.email ? '<br><span class="text-muted" style="font-size:0.85em;">' + S.esc(fb.email) + '</span>' : "") + '</td>' +
            '<td data-label="Chủ đề &amp; Nội dung"><strong>' + S.esc(fb.topic) + '</strong><br><span class="text-muted" style="font-size:0.9em;">' + S.esc(fb.reason) + (fb.reply ? "<br>Phản hồi: " + S.esc(fb.reply) : "") + '</span></td>'  +
            '<td data-label="Trạng thái"><span class="badge ' + badgeClass + '">' + S.esc(statusText) + '</span></td>' +
            '<td data-label="Thao tác" style="text-align:right;">' +
              '<div class="thp-row-menu" data-row-menu>' +
                '<button type="button" class="thp-row-menu__trigger" data-row-menu-trigger aria-haspopup="menu" aria-expanded="false" aria-controls="' + menuId + '" aria-label="Chức năng cho góp ý ' + S.esc(fb.topic) + '" title="Chức năng"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>' +
                '<div class="thp-row-menu__dropdown" role="menu" id="' + menuId + '" data-row-menu-dropdown hidden>' +
                  '<button type="button" class="thp-row-menu__item" role="menuitem" data-no-confirm data-reply="' + S.esc(fb.id) + '">Trả lời góp ý</button>' +
                  '<button type="button" class="thp-row-menu__item" role="menuitem" data-fb-toggle="' + feedbackId + '" data-guard-manual="true">' + nextLabel + '</button>' +
                  '<div class="thp-row-menu__sep" role="separator"></div>' +
                  '<button type="button" class="thp-row-menu__item thp-row-menu__item--danger" role="menuitem" data-fb-del="' + feedbackId + '" data-guard-manual="true">Xóa góp ý</button>' +
                '</div>' +
              '</div>' +
            '</td>' +
          '</tr>'
        );
      }).join("");
    }

    if (fbTbody) {
      fbTbody.addEventListener("click", function (e) {
        var reply = e.target.closest("[data-reply]");
        if (reply) {
          var id = reply.dataset.reply;
          var original = S.load("feedbacks").find(function (fb) { return fb.id === id; });
          if (!original) return;
          adminDialog("Trả lời · " + original.topic,
            '<label>Phản hồi<textarea name="reply" required maxlength="2000">' + S.esc(original.reply || "") + '</textarea></label>' +
            '<p>Phản hồi hiển thị cùng chủ đề trên trang góp ý.</p>', "Lưu phản hồi", function (form) {
              var items = S.load("feedbacks");
              var item = items.find(function (fb) { return fb.id === id; });
              if (!item || item.reply !== original.reply) return "Góp ý đã thay đổi. Hãy tải lại.";
              item.reply = form.get("reply").trim();
              if (!item.reply) return "Nhập phản hồi.";
              item.status = "resolved";
              item.statusLabel = "Đã xử lý";
              if (!S.save("feedbacks", items)) return "Không lưu được phản hồi.";
              var recipient = item.authorId ? window.THPAuth.findById(item.authorId)
                : !item.guest && window.THPAuth.findByEmail(item.email);
              if (recipient) S.pushNotification("Phản hồi · " + item.topic, item.reply, "visitor-topic-feedback.html", { type: "user", value: recipient.id });
              S.pushActivity("Trả lời góp ý " + item.topic);
              renderFeedbacks();
            });
          return;
        }
        var tg = e.target.closest("[data-fb-toggle]");
        if (tg) {
          var fbId = tg.dataset.fbToggle;
          var fbItem = S.load("feedbacks").find(function (item) { return item.id === fbId; });
          if (!fbItem) return;
          var nextStatus = fbItem.status === "resolved" ? "reviewing" : "resolved";
          var nextStatusLabel = nextStatus === "resolved" ? "Đã xử lý" : "Đang xem xét";
          var fbWarnings = [];
          if (fbItem.email && !fbItem.guest) {
            fbWarnings.push("Hệ thống sẽ gửi thông báo cập nhật trạng thái tới người gửi (" + (fbItem.name || fbItem.email) + ").");
          }
          guardConfirm({
            title: "Xác nhận cập nhật trạng thái góp ý",
            message: 'Chuyển góp ý "' + fbItem.topic + '" sang trạng thái "' + nextStatusLabel + '"?',
            warnings: fbWarnings,
            confirmLabel: nextStatus === "resolved" ? "Đánh dấu đã xử lý" : "Mở lại góp ý"
          }).then(function (ok) {
            if (!ok) return;
            var freshFbs = S.load("feedbacks");
            var idx = freshFbs.findIndex(function (item) { return item.id === fbId; });
            if (idx < 0) return;
            if (freshFbs[idx].status !== fbItem.status) return S.toast("Góp ý đã thay đổi", "Tải lại danh sách rồi thử lại.", "warning");
            freshFbs[idx].status = nextStatus;
            freshFbs[idx].statusLabel = nextStatusLabel;
            S.save("feedbacks", freshFbs);
            S.pushActivity("Admin cập nhật góp ý \"" + freshFbs[idx].topic + "\" → " + freshFbs[idx].statusLabel);
            if (freshFbs[idx].email && !freshFbs[idx].guest) {
              S.pushNotification(
                "Góp ý của bạn đã được cập nhật: " + freshFbs[idx].topic,
                "Trạng thái mới: " + freshFbs[idx].statusLabel + " • " + S.nowDateTime(),
                "notifications.html",
                { type: "user", value: freshFbs[idx].authorId, email: freshFbs[idx].email, label: "Cá nhân: " + (freshFbs[idx].name || freshFbs[idx].email) },
                "admin-action"
              );
            }
            renderFeedbacks();
            renderSentNotifs();
            updateActivityList();
            S.toast("Đã cập nhật góp ý", freshFbs[idx].topic + " → " + freshFbs[idx].statusLabel);
          });
          return;
        }
        var del = e.target.closest("[data-fb-del]");
        if (del) {
          var deleteId = del.dataset.fbDel;
          var target = S.load("feedbacks").find(function (item) { return item.id === deleteId; });
          if (!target) return;
          guardConfirm({
            title: "Xác nhận xóa góp ý",
            message: 'Bạn có chắc muốn xóa góp ý "' + target.topic + '"' + (target.name ? " của " + target.name : "") + "?\nHành động này không thể hoàn tác.",
            danger: true,
            confirmLabel: "Xóa góp ý"
          }).then(function (ok) {
            if (!ok) return;
            var freshList = S.load("feedbacks") || [];
            var dIdx = freshList.findIndex(function (item) { return item.id === deleteId; });
            if (dIdx < 0) return;
            freshList.splice(dIdx, 1);
            S.save("feedbacks", freshList);
            S.pushActivity("Admin xóa góp ý: " + target.topic);
            renderFeedbacks();
            updateActivityList();
            S.toast("Đã xóa góp ý", target.topic, "warning");
          });
        }
      });
    }

    var exportBtn = document.getElementById("admin-export-btn");
    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        var accs = window.THPAuth.getAccounts();
        guardConfirm({
          title: "Xác nhận tải bản sao lưu (JSON)",
          message: "Bản sao lưu bao gồm " + accs.length + " tài khoản và toàn bộ dữ liệu học tập (bài nộp, điểm, quiz, góp ý, thông báo). Tiếp tục tải về?",
          warnings: [
            "Tệp loại bỏ mật khẩu. Hãy bảo quản thông tin cá nhân và điểm học tập."
          ],
          confirmLabel: "Tải về JSON"
        }).then(function (ok) {
          if (!ok) return;
          var latestAccs = window.THPAuth.getAccounts();
          var snapshot = { app: "TinHocPortal", schema: 3, exportedAt: new Date().toISOString(), accounts: latestAccs };
          BACKUP_COLLECTIONS.forEach(function (k) {
            snapshot[k] = S.load(k);
          });
          var blob = new Blob([JSON.stringify(snapshot, function (key, value) { return /password/i.test(key) ? undefined : value; }, 2)], { type: "application/json" });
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
          S.toast("Đã xuất bản sao lưu", "Tệp JSON đã loại bỏ mật khẩu.");
        });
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
          var data;
          try {
            data = JSON.parse(String(reader.result || ""));
            prepareBackup(data);
          } catch (parseErr) {
            S.toast("Không thể khôi phục từ tệp sao lưu", String(parseErr && parseErr.message ? parseErr.message : parseErr), "error");
            return;
          }

          var when = data.exportedAt ? " (xuất lúc " + data.exportedAt + ")" : "";
          guardConfirm({
            title: "Xác nhận khôi phục dữ liệu từ tệp JSON",
            message: 'Khôi phục dữ liệu bằng nội dung tệp "' + file.name + '"' + when + "?",
            warnings: ["Ghi đè dữ liệu hiện tại. Tài khoản khớp mã và email giữ mật khẩu trên máy. Tài khoản mới dùng 12345678 và phải đổi mật khẩu."],
            danger: true,
            confirmLabel: "Ghi đè & Khôi phục"
          }).then(function (ok) {
            if (!ok) return;
            try {
              var prepared = prepareBackup(data);
              S.restoreCollections(prepared.collections, prepared.accounts);
              var restoredKeys = [prepared.accounts.length + " tài khoản", BACKUP_COLLECTIONS.length + " bộ dữ liệu"];
              S.pushActivity("Admin khôi phục dữ liệu từ tệp sao lưu " + file.name);
              renderStats();
              renderFeedbacks();
              renderClassChart();
              populateBroadcastTargets();
              updateActivityList();
              S.toast(
                "Khôi phục sao lưu thành công",
                "Đã nạp: " + restoredKeys.join(", ") + ".",
                "success"
              );
            } catch (err) {
              S.toast("Không thể khôi phục từ tệp sao lưu", String(err && err.message ? err.message : err), "error");
            }
          });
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
        guardConfirm({
          rule: "data-reset-impact",
          title: "Xác nhận khôi phục dữ liệu mẫu",
          message: "Khôi phục toàn bộ dữ liệu quản trị (lớp học, phân công giảng viên, góp ý, nhật ký hệ thống) về trạng thái mặc định?",
          danger: true,
          confirmLabel: "Khôi phục mặc định"
        }).then(function (ok) {
          if (!ok) return;
          ["chapters", "software", "classes", "classTeacherMap", "feedbacks", "activities", "classActivities"].forEach(function (k) {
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

    var sentNotifsCountBadge = document.getElementById("admin-sent-count-badge");

    function renderSentNotifs() {
      if (!sentNotifsList) return;
      var sent = (S.load("notifications") || []).filter(function (n) {
        return n.source === "admin" || n.source === "admin-action";
      });
      if (sentNotifsCountBadge) {
        sentNotifsCountBadge.textContent = sent.length + " thông báo";
      }
      if (!sent.length) {
        sentNotifsList.innerHTML =
          '<li class="thp-sent-empty">' +
            '<strong>Chưa có thông báo nào được phát đi</strong>' +
            '<span>Thông báo gửi từ biểu mẫu bên trái sẽ hiển thị ngay tại đây để bạn theo dõi hoặc thu hồi.</span>' +
          '</li>';
        return;
      }
      sentNotifsList.innerHTML = sent.slice(0, 12).map(function (n, idx) {
        var scope = n.target && n.target.label ? n.target.label : "Toàn hệ thống";
        var menuId = "notif-menu-" + idx;
        var rawMeta = String(n.meta || "");
        var timePart = n.createdAt || "";
        var bodyText = rawMeta;
        if (timePart && rawMeta.indexOf(timePart) !== -1) {
          bodyText = rawMeta.replace(timePart, "").replace(/[\s•\-–]+$/g, "").trim();
        }
        return (
          '<li class="thp-sent-item">' +
            '<div class="thp-sent-item__head">' +
              '<div class="thp-sent-item__tags">' +
                '<span class="badge badge--info">' + S.esc(scope) + '</span>' +
                (timePart ? '<span class="thp-sent-item__time mono">' + S.esc(timePart) + '</span>' : '') +
              '</div>' +
              '<div class="thp-row-menu" data-row-menu>' +
                '<button type="button" class="thp-row-menu__trigger" data-row-menu-trigger aria-haspopup="menu" aria-expanded="false" aria-controls="' + menuId + '" aria-label="Chức năng cho thông báo ' + S.esc(n.title) + '" title="Chức năng"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>' +
                '<div class="thp-row-menu__dropdown" role="menu" id="' + menuId + '" data-row-menu-dropdown hidden>' +
                  '<button type="button" class="thp-row-menu__item thp-row-menu__item--danger" role="menuitem" data-del-notif="' + S.esc(n.id) + '" data-guard-manual="true">Thu hồi &amp; Xóa</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<p class="thp-sent-item__title">' + S.esc(n.title) + '</p>' +
            (bodyText ? '<p class="thp-sent-item__body">' + S.esc(bodyText) + '</p>' : '') +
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

        var previewBody = body.length > 140 ? body.slice(0, 140) + "…" : body;
        guardConfirm({
          title: "Xác nhận phát thông báo",
          message:
            "Đối tượng nhận: " + target.label + "\n" +
            "Tiêu đề: " + title + "\n" +
            "Nội dung: " + previewBody,
          confirmLabel: "Phát thông báo"
        }).then(function (ok) {
          if (!ok) return;
          S.pushNotification(title, body + " • " + S.nowDateTime(), "notifications.html", target, "admin");
          S.pushActivity("Admin phát thông báo tới " + target.label + ": " + title);
          broadcastForm.reset();
          syncBroadcastTargetUI();
          renderSentNotifs();
          updateActivityList();
          S.toast("Đã phát thông báo", "Đã gửi tới " + target.label + ".");
        });
      });
    }

    if (sentNotifsList) {
      sentNotifsList.addEventListener("click", function (e) {
        var del = e.target.closest("[data-del-notif]");
        if (!del) return;
        var nid = del.getAttribute("data-del-notif");
        var allNotifs = S.load("notifications") || [];
        var notifTarget = allNotifs.find(function (n) { return n.id === nid; });
        var notifScope = notifTarget && notifTarget.target && notifTarget.target.label ? notifTarget.target.label : "người nhận";
        var notifMsg = notifTarget
          ? 'Thu hồi và xóa thông báo "' + notifTarget.title + '" khỏi hộp thư của ' + notifScope + "?"
          : "Thu hồi và xóa thông báo này khỏi hộp thư của người nhận?";
        guardConfirm({
          title: "Xác nhận thu hồi thông báo",
          message: notifMsg,
          warnings: ["Thông báo sẽ bị gỡ khỏi hộp thư của tất cả người nhận và không thể hoàn tác."],
          danger: true,
          confirmLabel: "Thu hồi & Xóa"
        }).then(function (ok) {
          if (!ok) return;
          var list = (S.load("notifications") || []).filter(function (n) { return n.id !== nid; });
          S.save("notifications", list);
          S.syncUnreadBadges();
          renderSentNotifs();
          S.toast("Đã xóa thông báo", "Thông báo đã được thu hồi khỏi hộp thư.", "warning");
        });
      });
    }

    populateBroadcastTargets();
    syncBroadcastTargetUI();
    renderSentNotifs();
    updateActivityList();
    renderFeedbacks();
  }

  /* ---------- 8. Admin: Lớp học & Phân công (admin-curriculum-config.html) ---------- */
  function initAdminCurriculum() {
    var assignSection = document.getElementById("class-assign-section");
    if (!assignSection) return;
    var S = window.THPStore;

    var reviewList = document.getElementById("lesson-review-list");
    function renderReviews(lessons) {
      var records = S.load("reviews");
      var pending = lessons.filter(function (l) { return records[l.id] && records[l.id].pending; });
      document.getElementById("review-count").textContent = pending.length + " chờ duyệt";
      reviewList.innerHTML = pending.concat(lessons.filter(function (l) { return !pending.includes(l); })).map(function (lesson, idx) {
        var record = records[lesson.id] || {};
        var draft = record.pending && record.draft;
        var title = (record.live || lesson).title;
        var menuId = "rev-menu-" + idx;
        var draftDetails = draft
          ? '<p><strong>' + S.esc(draft.author) + ' đề xuất · ' + S.esc(draft.title) + '</strong></p><p style="white-space:pre-wrap">' + S.esc(draft.description) + '</p>'
            + (draft.content ? '<p style="white-space:pre-wrap">' + S.esc(draft.content) + '</p>' : "")
          : "";
        var draftItems = draft
          ? '<button type="button" class="thp-row-menu__item" role="menuitem" data-review="publish" data-guard-manual="true">Xuất bản đề xuất</button>' +
            '<button type="button" class="thp-row-menu__item thp-row-menu__item--danger" role="menuitem" data-review="return" data-guard-manual="true">Trả lại yêu cầu sửa</button>' +
            '<div class="thp-row-menu__sep" role="separator"></div>'
          : "";
        var visLabel = record.hidden ? "Hiện lại bài giảng" : "Ẩn bài giảng";
        var visDanger = record.hidden ? "" : " thp-row-menu__item--danger";
        return '<article data-id="' + S.esc(lesson.id) + '" data-version="' + Number(record.version || 0) + '" style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">' +
          '<div style="flex:1 1 260px;">' +
            '<strong>' + S.esc(lesson.id + " · " + title) + '</strong><p>' +
            (record.hidden ? "Đang ẩn" : "Đang hiển thị") + (draft ? " · Chờ duyệt" : "") + '</p>' +
            draftDetails +
          '</div>' +
          '<div class="thp-row-menu" data-row-menu>' +
            '<button type="button" class="thp-row-menu__trigger" data-row-menu-trigger aria-haspopup="menu" aria-expanded="false" aria-controls="' + menuId + '" aria-label="Chức năng cho bài ' + S.esc(lesson.id) + '" title="Chức năng"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>' +
            '<div class="thp-row-menu__dropdown" role="menu" id="' + menuId + '" data-row-menu-dropdown hidden>' +
              draftItems +
              '<button type="button" class="thp-row-menu__item' + visDanger + '" role="menuitem" data-review="visibility" data-guard-manual="true">' + visLabel + '</button>' +
            '</div>' +
          '</div>' +
        '</article>';
      }).join("");
      reviewList.onclick = function (event) {
        var button = event.target.closest("[data-review]");
        if (!button) return;
        var row = button.closest("article");
        var id = row.dataset.id;
        var action = button.dataset.review;
        var reason = action === "return" ? '<label>Lý do cần sửa<textarea name="reason" required maxlength="1000"></textarea></label>' : "";
        adminDialog(button.textContent + " · " + id, reason || '<p>' + S.esc(row.querySelector("strong").textContent) + '</p>',
          button.textContent, function (form) {
            var latest = S.load("reviews");
            var item = latest[id] || { version: 0 };
            if (item.version !== Number(row.dataset.version)) return "Bài đã thay đổi. Hãy tải lại trang.";
            if (action === "visibility") item.hidden = !item.hidden;
            else {
              if (!item.pending || !item.draft) return "Bài không còn chờ duyệt.";
              var author = item.draft.authorId;
              item.reason = (form.get("reason") || "").trim();
              if (action === "return" && !item.reason) return "Vui lòng nhập lý do.";
              if (action === "publish") {
                item.live = item.draft;
                delete item.draft;
                item.hidden = false;
              }
              item.pending = false;
            }
            item.version++;
            latest[id] = item;
            if (!S.save("reviews", latest)) return "Không thể lưu thay đổi.";
            S.pushActivity(button.textContent + " · " + id + (item.reason ? " · " + item.reason : ""));
            if (author) S.pushNotification("Bài " + id + (item.reason ? " cần sửa" : " đã xuất bản"),
              item.reason || item.live.title, "teacher-lesson-manage.html", { type: "user", value: author });
            renderReviews(lessons);
            S.toast(button.textContent + " thành công", id);
          });
      };
    }
    S.loadCurriculumForMode("standard").then(function (data) { renderReviews(data.lessons); });

    function chapterLabel(ch) {
      return String(ch.shortTitle || ch.title || "").replace(/^Chương\s*\d+\s*[•\-–:]\s*/, "").trim() || String(ch.title || "");
    }

    // Khung chương trình chuẩn CSE122 (chỉ đọc, đồng bộ trực tiếp từ db.json)
    var overviewList = document.getElementById("curriculum-overview-list");
    var overviewTotals = document.getElementById("curriculum-overview-totals");

    function renderCurriculumOverview(payload) {
      if (!overviewList) return;
      var chapters = (payload && Array.isArray(payload.chapters) && payload.chapters.length)
        ? payload.chapters
        : (S.load("chapters") || []);
      var lessons = (payload && Array.isArray(payload.lessons)) ? payload.lessons : [];
      var practices = (payload && Array.isArray(payload.practices)) ? payload.practices : [];

      var totalLessons = 0;
      var totalPractices = 0;

      overviewList.innerHTML = chapters.map(function (ch, idx) {
        var chId = ch.id || ("ch" + (idx + 1));
        var lCount = lessons.length
          ? lessons.filter(function (l) { return l && l.chapterId === chId; }).length
          : Number(ch.lessonCount || 0);
        var pCount = practices.length
          ? practices.filter(function (p) { return p && p.chapterId === chId; }).length
          : Number(ch.practiceCount || 0);
        totalLessons += lCount;
        totalPractices += pCount;
        return (
          '<div class="list-group-item d-flex flex-wrap align-items-center justify-content-between gap-2 py-3">' +
            '<div class="d-flex align-items-center gap-3">' +
              '<span class="text-body-tertiary font-monospace">' + String(idx + 1).padStart(2, "0") + '</span>' +
              '<span class="fw-medium">' + S.esc(chapterLabel(ch)) + '</span>' +
            '</div>' +
            '<span class="text-body-secondary small">' + lCount + ' bài học • ' + pCount + ' thực hành</span>' +
          '</div>'
        );
      }).join("");

      if (overviewTotals) {
        overviewTotals.textContent = chapters.length + " chương • " + totalLessons + " bài học • " + totalPractices + " thực hành";
      }
    }

    if (overviewList) {
      if (typeof S.loadCurriculumForMode === "function") {
        S.loadCurriculumForMode("standard").then(function (payload) {
          renderCurriculumOverview(payload);
        }).catch(function () {
          renderCurriculumOverview(null);
        });
      } else {
        renderCurriculumOverview(null);
      }
    }

    var newClassForm = document.getElementById("admin-class-form");
    var newClassError = document.getElementById("admin-class-error");
    var newClassCode = document.getElementById("new-class-code");
    var newClassName = document.getElementById("new-class-name");
    var newClassTeacher = document.getElementById("new-class-teacher");
    var newClassSchedule = document.getElementById("new-class-schedule");
    var newClassRoom = document.getElementById("new-class-room");
    var newClassTerm = document.getElementById("new-class-term");
    var newClassCapacity = document.getElementById("new-class-capacity");
    var assignTbody = document.getElementById("admin-assignments-tbody");
    var summaryBadge = document.getElementById("admin-classes-summary-badge");
    var exportClassesBtn = document.getElementById("btn-export-classes-csv");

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

    function getStudentsByClassMap() {
      var counts = {};
      var studentsByClass = {};
      if (window.THPAuth && typeof window.THPAuth.getAccounts === "function") {
        window.THPAuth.getAccounts().forEach(function (u) {
          if (u.role === "student" && u.unit) {
            var code = String(u.unit).trim().toUpperCase();
            counts[code] = (counts[code] || 0) + 1;
            if (!studentsByClass[code]) studentsByClass[code] = [];
            studentsByClass[code].push(u);
          }
        });
      }
      return { counts: counts, byClass: studentsByClass };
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

    function editClass(code, roster) {
      var original = S.load("classes").find(function (c) { return c.code === code; });
      if (!original) return;
      var fields = "";
      var students = window.THPAuth.getStudentsByClass("all");
      if (roster) {
        fields = '<p>Chọn sinh viên thuộc lớp này. Bỏ chọn để đưa về nhóm chưa phân lớp. Điểm và bài nộp được giữ lại.</p>' +
          '<div class="admin-roster">' + students.map(function (student) {
            return '<label><input type="checkbox" name="student" value="' + S.esc(student.id) + '"' +
              (student.unit === code ? " checked" : "") + '> ' + S.esc(student.name + " · " + student.code + " · " + student.unit) + '</label>';
          }).join("") + '</div>';
      } else {
        var labels = { name: "Tên lớp", schedule: "Lịch học", room: "Phòng", term: "Học kỳ", maxStudents: "Sĩ số tối đa" };
        fields = Object.keys(labels).map(function (key) {
          var capacity = key === "maxStudents";
          return '<label>' + labels[key] + '<input name="' + key + '" ' +
            (capacity ? 'type="number" min="5" max="200" required' : 'maxlength="120"') +
            ' value="' + S.esc(String(original[key] || (capacity ? 35 : ""))) + '"></label>';
        }).join("");
      }
      adminDialog((roster ? "Sinh viên · " : "Sửa lớp · ") + code, fields, "Lưu thay đổi", function (form) {
        var classes = S.load("classes");
        var current = classes.find(function (c) { return c.code === code; });
        if (JSON.stringify(current) !== JSON.stringify(original)) return "Lớp đã thay đổi. Hãy mở lại.";
        var accounts = window.THPAuth.getAccounts();
        var count = accounts.filter(function (a) { return a.role === "student" && a.unit === code; }).length;
        if (roster) {
          var selected = new Set(form.getAll("student"));
          if (selected.size > (current.maxStudents || 35)) return "Số sinh viên vượt sĩ số tối đa.";
          var moves = [];
          var before = new Map(students.map(function (a) { return [a.id, a.unit]; }));
          for (var user of accounts) {
            if (user.role !== "student") continue;
            if (user.unit !== before.get(user.id)) return "Danh sách đã thay đổi. Hãy mở lại.";
            if (selected.has(user.id) === (user.unit === code)) continue;
            var next = selected.has(user.id) ? code : "Chưa phân lớp";
            moves.push(user.code + " từ " + user.unit + " sang " + next);
            user.unit = next;
          }
          if (!moves.length) return;
          if (!window.THPAuth.saveAccounts(accounts)) return "Không lưu được danh sách.";
          S.pushActivity("Cập nhật lớp " + code + " · " + moves.join(", "));
        } else {
          if (!form.get("name").trim()) return "Nhập tên lớp.";
          if (Number(form.get("maxStudents")) < count) return "Lớp hiện có " + count + " sinh viên.";
          form.forEach(function (value, key) { current[key] = key === "maxStudents" ? Number(value) : value.trim(); });
          if (!S.save("classes", classes)) return "Không lưu được lớp.";
          S.pushActivity("Sửa lớp " + code + " · " + current.schedule + " · " + current.room);
        }
        renderAssignmentsTable();
        S.toast("Đã cập nhật lớp", code);
      });
    }

    function renderAssignmentsTable() {
      if (!assignTbody) return;
      var classes = S.load("classes") || [];
      var map = S.load("classTeacherMap") || {};
      var teachers = getActiveTeachers();
      var stuStats = getStudentsByClassMap();
      var openCount = classes.filter(function (c) { return c.status !== "archived"; }).length;
      var totalEnrolled = 0;
      classes.forEach(function (c) {
        totalEnrolled += stuStats.counts[String(c.code || "").trim().toUpperCase()] || 0;
      });
      if (summaryBadge) {
        summaryBadge.textContent = openCount + " lớp đang mở • " + totalEnrolled + " sinh viên";
      }
      if (!classes.length) {
        assignTbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 16px;">Chưa có lớp học phần nào.</td></tr>';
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
          '<select class="field__input" style="min-width: 200px; padding: 6px 10px; font-size: 0.9em;" data-cls-teacher-select="' + S.esc(key) + '" data-cls-code="' + S.esc(c.code) + '" data-guard-manual="true" aria-label="Chọn giảng viên phụ trách lớp ' + S.esc(c.code) + '">' +
            '<option value="">— Chưa phân quyền —</option>' +
            teachers.map(function (t) {
              var sel = t.id === selectedId ? " selected" : "";
              return '<option value="' + S.esc(t.id) + '"' + sel + '>' + S.esc(t.name) + '</option>';
            }).join("") +
          '</select>';
        var enrolled = stuStats.counts[String(c.code || "").trim().toUpperCase()] || 0;
        var maxCap = Number(c.maxStudents) > 0 ? Number(c.maxStudents) : 35;
        var fillPct = Math.round((enrolled / maxCap) * 100);
        var capBadgeClass = fillPct >= 100 ? "badge--error" : (fillPct >= 85 ? "badge--warning" : "badge--info");
        var capacityHtml =
          '<div style="display:flex;flex-direction:column;gap:4px;">' +
            '<span class="badge ' + capBadgeClass + '" style="width:fit-content;">' + enrolled + ' / ' + maxCap + ' SV (' + fillPct + '%)</span>' +
          '</div>';
        var isArchived = c.status === "archived";
        var statusHtml = isArchived
          ? '<span class="badge badge--neutral">Lưu trữ</span>'
          : '<span class="badge badge--success">Đang mở</span>';
        var displayName = String(c.name || "Tin học đại cương").replace(/\s*[—–-]\s*Nhóm\s*\d+/i, "").trim();
        return (
          '<tr>' +
            '<td data-label="Mã lớp"><span class="mono">' + S.esc(c.code) + '</span></td>' +
            '<td data-label="Thông tin lớp"><strong>' + S.esc(displayName) + '</strong><br><span class="text-muted" style="font-size:0.85em;">' + S.esc((c.schedule || "") + (c.room ? " • " + c.room : "") + (c.term ? " • " + c.term : "")) + '</span></td>' +
            '<td data-label="Sĩ số / Lấp đầy">' + capacityHtml + '</td>' +
            '<td data-label="Giảng viên phụ trách">' + selectHtml + '</td>' +
            '<td data-label="Trạng thái">' + statusHtml + '</td>' +
            '<td data-label="Thao tác" style="text-align:right;">' +
              '<div class="thp-row-menu" data-row-menu>' +
                '<button type="button" class="thp-row-menu__trigger" data-row-menu-trigger aria-haspopup="menu" aria-expanded="false" aria-controls="cls-menu-' + idx + '" aria-label="Chức năng cho lớp ' + S.esc(c.code) + '" title="Chức năng"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>' +
                '<div class="thp-row-menu__dropdown" role="menu" id="cls-menu-' + idx + '" data-row-menu-dropdown hidden>' +
                  '<button type="button" class="thp-row-menu__item" role="menuitem" data-no-confirm data-edit-class="' + S.esc(c.code) + '">Sửa thông tin lớp</button>' +
                  (isArchived ? "" : '<button type="button" class="thp-row-menu__item" role="menuitem" data-no-confirm data-roster="' + S.esc(c.code) + '">Quản lý sinh viên lớp</button>') +
                  '<button type="button" class="thp-row-menu__item" role="menuitem" data-cls-toggle="' + idx + '" data-guard-manual="true">' + (isArchived ? "Mở lại lớp" : "Lưu trữ lớp") + '</button>' +
                  '<div class="thp-row-menu__sep" role="separator"></div>' +
                  '<button type="button" class="thp-row-menu__item thp-row-menu__item--danger" role="menuitem" data-cls-del="' + idx + '" data-guard-manual="true">Xóa lớp học phần</button>' +
                '</div>' +
              '</div>' +
            '</td>' +
          '</tr>'
        );
      }).join("");
    }

    if (exportClassesBtn) {
      exportClassesBtn.addEventListener("click", function () {
        var classes = S.load("classes") || [];
        var map = S.load("classTeacherMap") || {};
        var stuStats = getStudentsByClassMap();
        var subs = S.load("submissions") || [];
        function csvCell(v) {
          var str = String(v == null ? "" : v);
          return /[",\r\n]/.test(str) ? '"' + str.replace(/"/g, '""') + '"' : str;
        }
        var header = ["MaLop", "TenLop", "HocKy", "LichHoc", "PhongHoc", "GiangVien", "SiSo", "SiSoToiDa", "TyLeLapDay", "DiemTrungBinh", "TrangThai"];
        var rows = [header.join(",")];
        classes.forEach(function (c) {
          var codeUp = String(c.code || "").trim().toUpperCase();
          var key = classKeyFromCode(c.code);
          var assigned = map[key];
          var teacherName = (assigned && assigned.teacherName) ? assigned.teacherName : "Chưa phân quyền";
          var classStudents = stuStats.byClass[codeUp] || [];
          var enrolled = classStudents.length;
          var maxCap = Number(c.maxStudents) > 0 ? Number(c.maxStudents) : 35;
          var fillPct = Math.round((enrolled / maxCap) * 100) + "%";
          var stuIds = {};
          classStudents.forEach(function (u) { stuIds[u.id] = true; });
          var graded = subs.filter(function (sb) { return stuIds[sb.studentId] && typeof sb.score === "number"; });
          var avgScore = graded.length
            ? (graded.reduce(function (acc, sb) { return acc + sb.score; }, 0) / graded.length).toFixed(2)
            : "";
          rows.push([
            c.code || "",
            c.name || "Tin học đại cương",
            c.term || "",
            c.schedule || "",
            c.room || "",
            teacherName,
            enrolled,
            maxCap,
            fillPct,
            avgScore,
            c.status === "archived" ? "Lưu trữ" : "Đang mở"
          ].map(csvCell).join(","));
        });
        var blob = new Blob(["\uFEFF" + rows.join("\r\n")], { type: "text/csv;charset=utf-8;" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "tinhocportal-bao-cao-lop-" + new Date().toISOString().slice(0, 10) + ".csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        S.pushActivity("Admin xuất báo cáo tổng hợp " + classes.length + " lớp học phần (CSV)");
        S.toast("Đã xuất báo cáo lớp (CSV)", "Tải xuống thành công báo cáo " + classes.length + " lớp học phần.");
      });
    }

    if (newClassForm) {
      newClassForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (newClassError) newClassError.hidden = true;
        var code = (newClassCode ? newClassCode.value : "").trim().toUpperCase();
        if (!newClassForm.reportValidity()) return;
        if (!code) {
          if (newClassError) {
            newClassError.querySelector(".alert__desc").textContent = "Vui lòng nhập mã lớp học phần (ví dụ: CSE122.05).";
            newClassError.hidden = false;
          }
          return;
        }
        var classes = S.load("classes") || [];
        if (classes.some(function (c) { return classKeyFromCode(c.code) === classKeyFromCode(code); })) {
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
        var rawCap = newClassCapacity ? parseInt(newClassCapacity.value, 10) : 35;
        var maxStudents = (!isNaN(rawCap) && rawCap >= 5 && rawCap <= 200) ? rawCap : 35;

        var gvOpt = newClassTeacher && newClassTeacher.value ? newClassTeacher.options[newClassTeacher.selectedIndex] : null;
        var gvId = gvOpt && gvOpt.value ? gvOpt.value : "";
        var gvName = gvId ? (gvOpt.getAttribute("data-name") || gvOpt.text.split("•")[0].trim()) : "";
        var gvEmail = gvId ? (gvOpt.getAttribute("data-email") || (gvOpt.text.split("•")[1] || "").trim()) : "";
        var teacherSummary = gvName || "Chưa phân quyền";
        var classWarnings = gvId
          ? ["Hệ thống sẽ gửi thông báo phân quyền phụ trách lớp " + code + " tới giảng viên " + gvName + "."]
          : [];

        guardConfirm({
          title: "Xác nhận tạo lớp học phần mới",
          message:
            "Mã lớp: " + code + "\n" +
            "Tên lớp: " + name + "\n" +
            "Sĩ số tối đa: " + maxStudents + " sinh viên\n" +
            "Giảng viên phụ trách: " + teacherSummary,
          warnings: classWarnings,
          confirmLabel: "Tạo lớp"
        }).then(function (ok) {
          if (!ok) return;
          var freshClasses = S.load("classes") || [];
          if (freshClasses.some(function (c) { return classKeyFromCode(c.code) === classKeyFromCode(code); })) {
            if (newClassError) {
              newClassError.querySelector(".alert__desc").textContent = "Mã lớp " + code + " đã tồn tại. Vui lòng chọn mã lớp khác.";
              newClassError.hidden = false;
            }
            return;
          }
          freshClasses.push({
            id: "cls-" + Date.now(),
            code: code,
            name: name,
            schedule: schedule,
            room: room,
            term: term,
            maxStudents: maxStudents,
            status: "active"
          });
          S.save("classes", freshClasses);

          var assignedTeacherMsg = "";
          if (gvId) {
            var clsKey = classKeyFromCode(code);
            var map = S.load("classTeacherMap") || {};
            map[clsKey] = { className: code, teacherId: gvId, teacherName: gvName, teacherEmail: gvEmail };
            S.save("classTeacherMap", map);
            S.pushNotification(
              "Bạn được phân quyền quản lý lớp " + code,
              "Lịch học: " + schedule + " • Phòng: " + room + " • " + S.nowDateTime(),
              "teacher-my-classes.html",
              { type: "user", value: gvId, email: gvEmail, label: "Cá nhân: " + gvName },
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
      });
    }

    if (assignTbody) {
      assignTbody.addEventListener("click", function (event) {
        var button = event.target.closest("[data-edit-class],[data-roster]");
        if (button) editClass(button.dataset.editClass || button.dataset.roster, !!button.dataset.roster);
      });
      assignTbody.addEventListener("change", function (e) {
        var sel = e.target.closest("[data-cls-teacher-select]");
        if (!sel) return;
        var clsKey = sel.getAttribute("data-cls-teacher-select");
        var clsCode = sel.getAttribute("data-cls-code") || clsKey.toUpperCase();
        var teacherId = sel.value;
        var map = S.load("classTeacherMap") || {};
        var rawPrevAssigned = map[clsKey];
        var prevAssigned = rawPrevAssigned && (rawPrevAssigned.teacherId || rawPrevAssigned.teacherEmail || rawPrevAssigned.teacherName)
          ? rawPrevAssigned
          : null;
        var teachers = getActiveTeachers();
        var prevTeacherId = prevAssigned ? (prevAssigned.teacherId || "") : "";
        if (!prevTeacherId && prevAssigned) {
          var prevMatched = teachers.find(function (t) {
            return (prevAssigned.teacherEmail && t.email.toLowerCase() === String(prevAssigned.teacherEmail).toLowerCase()) ||
              (prevAssigned.teacherName && t.name === prevAssigned.teacherName);
          });
          if (prevMatched) prevTeacherId = prevMatched.id;
        }
        if (teacherId === prevTeacherId) return;

        var prevLabel = prevAssigned
          ? (prevAssigned.teacherName || prevAssigned.teacherEmail || prevTeacherId || "Chưa phân quyền")
          : "Chưa phân quyền";

        var teacher = teacherId ? teachers.find(function (t) { return t.id === teacherId; }) : null;
        if (teacherId && !teacher) {
          sel.value = prevTeacherId;
          return;
        }

        var confirmOpts;
        if (!teacherId) {
          var removeWarnings = [];
          if (prevAssigned) {
            removeWarnings.push("Lớp " + clsCode + " sẽ tạm thời chưa có giảng viên phụ trách và thông báo gỡ quyền sẽ được gửi tới " + prevLabel + ".");
          }
          confirmOpts = {
            title: "Xác nhận gỡ giảng viên phụ trách",
            message: "Gỡ giảng viên phụ trách lớp " + clsCode + ":\n" + prevLabel + " → Chưa phân quyền",
            warnings: removeWarnings,
            danger: true,
            confirmLabel: "Gỡ phân quyền"
          };
        } else {
          var assignWarnings = ["Thông báo phân quyền quản lý lớp " + clsCode + " sẽ được gửi tới " + teacher.name + "."];
          if (prevAssigned && prevAssigned.teacherId !== teacher.id && prevAssigned.teacherEmail !== teacher.email) {
            assignWarnings.push("Thông báo chuyển giao quyền quản lý cũng sẽ được gửi tới " + prevLabel + ".");
          }
          confirmOpts = {
            title: "Xác nhận phân quyền giảng viên",
            message: "Thay đổi giảng viên phụ trách lớp " + clsCode + ":\n" + prevLabel + " → " + teacher.name,
            warnings: assignWarnings,
            danger: false,
            confirmLabel: "Cập nhật phân quyền"
          };
        }

        guardConfirm(confirmOpts).then(function (ok) {
          if (!ok) {
            sel.value = prevTeacherId;
            return;
          }
          var freshMap = S.load("classTeacherMap") || {};
          var rawLatestPrev = freshMap[clsKey];
          var latestPrev = rawLatestPrev && (rawLatestPrev.teacherId || rawLatestPrev.teacherEmail || rawLatestPrev.teacherName)
            ? rawLatestPrev
            : null;
          if (!teacherId) {
            delete freshMap[clsKey];
            S.save("classTeacherMap", freshMap);
            S.pushActivity("Admin gỡ quyền quản lý lớp " + clsCode);
            if (latestPrev) {
              S.pushNotification(
                "Quản trị viên đã gỡ quyền quản lý lớp " + clsCode,
                "Tài khoản của bạn không còn phụ trách lớp " + clsCode + " • " + S.nowDateTime(),
                "teacher-my-classes.html",
                { type: "user", value: latestPrev.teacherId || "", email: latestPrev.teacherEmail || "", label: "Cá nhân: " + latestPrev.teacherName },
                "admin-action"
              );
            }
            S.toast("Đã gỡ phân quyền", clsCode + " hiện chưa có giảng viên phụ trách (Đã gửi thông báo).", "warning");
            return;
          }
          freshMap[clsKey] = {
            className: clsCode,
            teacherId: teacher.id,
            teacherName: teacher.name,
            teacherEmail: teacher.email
          };
          S.save("classTeacherMap", freshMap);
          S.pushActivity("Admin phân quyền " + teacher.name + " quản lý lớp " + clsCode);
          S.pushNotification(
            "Bạn được phân quyền quản lý lớp " + clsCode,
            "Quản trị viên đã cấp quyền giảng dạy, giao bài và chấm bài cho lớp " + clsCode + " • " + S.nowDateTime(),
            "teacher-my-classes.html",
            { type: "user", value: teacher.id, email: teacher.email, label: "Cá nhân: " + teacher.name },
            "admin-action"
          );
          if (latestPrev && latestPrev.teacherId !== teacher.id && latestPrev.teacherEmail !== teacher.email) {
            S.pushNotification(
              "Quyền quản lý lớp " + clsCode + " đã được chuyển giao",
              "Quản trị viên đã phân công giảng viên mới phụ trách lớp " + clsCode + " • " + S.nowDateTime(),
              "teacher-my-classes.html",
              { type: "user", value: latestPrev.teacherId || "", email: latestPrev.teacherEmail || "", label: "Cá nhân: " + latestPrev.teacherName },
              "admin-action"
            );
          }
          S.toast("Đã cập nhật phân quyền", teacher.name + " phụ trách lớp " + clsCode + " (Đã gửi thông báo).");
        });
      });

      assignTbody.addEventListener("click", function (e) {
        var toggleBtn = e.target.closest("[data-cls-toggle]");
        if (toggleBtn) {
          var tIdx = Number(toggleBtn.getAttribute("data-cls-toggle"));
          var classes = S.load("classes") || [];
          var clsItem = classes[tIdx];
          if (!clsItem) return;
          var nextStatus = clsItem.status === "archived" ? "active" : "archived";
          var stText = nextStatus === "archived" ? "Lưu trữ" : "Đang mở";
          guardConfirm({
            title: nextStatus === "archived" ? "Xác nhận lưu trữ lớp học phần" : "Xác nhận mở lại lớp học phần",
            message: 'Chuyển lớp "' + clsItem.code + '" sang trạng thái "' + stText + '"?',
            warnings: ["Hệ thống sẽ gửi thông báo thay đổi trạng thái tới toàn bộ thành viên lớp " + clsItem.code + "."],
            danger: nextStatus === "archived",
            confirmLabel: nextStatus === "archived" ? "Lưu trữ lớp" : "Mở lại lớp"
          }).then(function (ok) {
            if (!ok) return;
            var freshClasses = S.load("classes") || [];
            if (!freshClasses[tIdx]) return;
            freshClasses[tIdx].status = nextStatus;
            S.save("classes", freshClasses);
            S.pushActivity("Admin đổi trạng thái lớp " + freshClasses[tIdx].code + " → " + stText);
            S.pushNotification(
              "Trạng thái lớp " + freshClasses[tIdx].code + " đã thay đổi",
              "Quản trị viên đã chuyển lớp " + freshClasses[tIdx].code + " sang trạng thái: " + stText + " • " + S.nowDateTime(),
              "notifications.html",
              { type: "class", value: freshClasses[tIdx].code, label: "Lớp " + freshClasses[tIdx].code },
              "admin-action"
            );
            renderAssignmentsTable();
            S.toast("Đã cập nhật trạng thái lớp", freshClasses[tIdx].code + " (Đã gửi thông báo tới lớp)");
          });
          return;
        }

        var delBtn = e.target.closest("[data-cls-del]");
        if (delBtn) {
          var dIdx = Number(delBtn.getAttribute("data-cls-del"));
          var clsList = S.load("classes") || [];
          var target = clsList[dIdx];
          if (!target) return;
          guardConfirm({
            rule: "class-delete-impact",
            context: { classCode: target.code },
            title: "Xác nhận xóa lớp học phần",
            message: 'Xóa lớp học phần "' + target.code + '"? Hành động này không thể hoàn tác.',
            danger: true,
            confirmLabel: "Xóa lớp"
          }).then(function (ok) {
            if (!ok) return;
            var freshCls = S.load("classes") || [];
            if (!freshCls[dIdx]) return;
            freshCls.splice(dIdx, 1);
            S.save("classes", freshCls);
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
          });
        }
      });
    }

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
      "admin-communications.html": [
        { container: "#admin-feedback-tbody", itemSelector: "tr", insertBefore: ".table-wrap", placeholder: "Tìm góp ý theo họ tên, chủ đề, trạng thái..." },
        { container: "#admin-sent-notifs", itemSelector: "li", placeholder: "Tìm thông báo đã phát..." }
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
    else if (f === "admin-dashboard.html" || f === "admin-communications.html" || f === "admin-system.html") initAdminDashboard();
    else if (f === "admin-curriculum-config.html") initAdminCurriculum();
    initGlobalListEnhancers(f);
  });
})();

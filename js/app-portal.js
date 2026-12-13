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
    return p.split("/").pop() || "index.html";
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
    var main = document.querySelector("#main .page-default");
    if (!main) return;
    var S = window.THPStore;

    document.querySelectorAll("#state-unread, #state-read, #state-all-read").forEach(function (el) {
      el.remove();
    });

    var filter = "all";
    var listWrap = main.querySelector(".notif-list");
    var filterWrap = main.querySelector(".filter-badges");
    var markAllBtn = main.querySelector(".page-head__actions a");

    function render() {
      var all = S.load("notifications");
      var unread = all.filter(function (n) { return !n.read; });
      var read = all.filter(function (n) { return n.read; });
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
          return (
            '<article class="notif-item ' + (n.read ? "" : "notif-item--unread") + '" data-nid="' + S.esc(n.id) + '" style="cursor:pointer;">' +
              '<span class="notif-item__dot" aria-hidden="true"></span>' +
              '<div class="notif-item__copy">' +
                '<h2 class="notif-item__title">' + S.esc(n.title) + '</h2>' +
                '<p class="notif-item__meta">' + S.esc(n.meta) + '</p>' +
              '</div>' +
              '<span class="badge ' + (n.read ? "badge-neutral" : "badge-info") + '">' + (n.read ? "Đã đọc" : "Chưa đọc") + '</span>' +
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
      });
    }

    if (listWrap) {
      listWrap.addEventListener("click", function (e) {
        var card = e.target.closest("[data-nid]");
        if (!card) return;
        var nid = card.getAttribute("data-nid");
        var list = S.load("notifications");
        var item = list.find(function (n) { return n.id === nid; });
        if (item) {
          item.read = !item.read;
          S.save("notifications", list);
          render();
          S.toast(item.read ? "Đã đánh dấu là đã đọc" : "Đã đánh dấu chưa đọc", item.title, "info");
        }
      });
    }

    if (markAllBtn) {
      markAllBtn.addEventListener("click", function (e) {
        e.preventDefault();
        var list = S.load("notifications");
        list.forEach(function (n) { n.read = true; });
        S.save("notifications", list);
        render();
        S.toast("Đã đánh dấu tất cả là đã đọc", "Hộp thư thông báo của bạn đã gọn gàng.");
      });
    }

    render();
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
    var accounts = window.THPAuth.getAccounts();
    var svCount = accounts.filter(function (a) { return a.role === "student"; }).length;
    var gvCount = accounts.filter(function (a) { return a.role === "teacher"; }).length;
    var admCount = accounts.filter(function (a) { return a.role === "admin"; }).length;
    var chapters = S.load("chapters");
    var practices = S.load("practices");
    var openPractices = practices.filter(function (p) { return p.status !== "archived"; }).length;

    var stats = document.querySelectorAll("#admin-stats-grid .stat-card, .grid--4 .stat-card");
    if (stats[0]) {
      stats[0].querySelector(".stat-card__value").textContent = String(accounts.length);
      stats[0].querySelector(".stat-card__meta").textContent = svCount + " SV • " + gvCount + " GV • " + admCount + " Admin";
    }
    if (stats[1]) {
      stats[1].querySelector(".stat-card__value").textContent = String(chapters.length).padStart(2, "0");
    }
    if (stats[2]) {
      stats[2].querySelector(".stat-card__value").textContent = String(practices.length).padStart(2, "0");
      stats[2].querySelector(".stat-card__meta").textContent = openPractices + " đang mở • " + (practices.length - openPractices) + " lưu trữ";
    }

    var actList = document.querySelector(".activity-list");
    if (actList) {
      var acts = S.load("activities");
      actList.innerHTML = acts.slice(0, 6).map(function (a) {
        return (
          '<li class="activity-item">' +
            '<span class="badge badge-neutral">' + S.esc(a.time) + '</span>' +
            '<span class="activity-item__text">' + S.esc(a.text) + '</span>' +
          '</li>'
        );
      }).join("");
    }
  }

  /* ---------- 8. Admin: Cấu hình chương trình (admin-curriculum-config.html) ---------- */
  function initAdminCurriculum() {
    var chapWrap = document.querySelector(".chapter-list");
    var swWrap = document.querySelector(".software-list");
    if (!chapWrap || !swWrap) return;
    var S = window.THPStore;
    // Trang dùng vùng Bootstrap (.bs): template viết bằng class Bootstrap
    function renderChapters() {
      var chapters = S.load("chapters");
      var items = chapWrap.querySelector(".chapter-list__items");
      if (!items) return;

      items.innerHTML = chapters.map(function (ch, idx) {
        var isDraft = ch.status === "draft";
        return (
          '<div class="list-group-item d-flex flex-wrap align-items-center gap-3 py-3">' +
            '<span class="text-body-tertiary font-monospace">' + String(idx + 1).padStart(2, "0") + '</span>' +
            '<span class="flex-grow-1">' + S.esc(ch.title) + '</span>' +
            '<button type="button" class="badge badge-button ' + (isDraft ? "badge-warning" : "badge-success") + '" data-ch-toggle="' + idx + '" title="Nhấp để đổi trạng thái">' + (isDraft ? "Bản nháp" : "Đang dùng") + '</button>' +
            '<span class="d-flex gap-1">' +
              '<button class="btn btn-sm btn-secondary" type="button" data-ch-up="' + idx + '" aria-label="Đưa chương lên">↑</button>' +
              '<button class="btn btn-sm btn-secondary" type="button" data-ch-down="' + idx + '" aria-label="Đưa chương xuống">↓</button>' +
            '</span>' +
          '</div>'
        );
      }).join("");
    }

    function renderSoftware() {
      var list = S.load("software");
      var items = swWrap.querySelector(".software-list__items");
      if (!items) return;

      items.innerHTML = list.map(function (sw, idx) {
        var isArchived = sw.status === "archived";
        return (
          '<div class="list-group-item py-3">' +
            '<div class="d-flex align-items-center justify-content-between gap-3">' +
              '<span class="fw-medium">' + S.esc(sw.name) + '</span>' +
              '<button type="button" class="badge badge-button ' + (isArchived ? "badge-neutral" : "badge-success") + '" data-sw-toggle="' + idx + '" title="Nhấp để đổi trạng thái">' + (isArchived ? "Lưu trữ" : "Đang dùng") + '</button>' +
            '</div>' +
            '<p class="text-body-tertiary small mt-1 mb-0">Slug: ' + S.esc(sw.slug) + '</p>' +
          '</div>'
        );
      }).join("");
    }

    var addSoftwareBtn = document.getElementById("btn-add-software");
    if (addSoftwareBtn) {
      addSoftwareBtn.addEventListener("click", function () {
        var name = window.prompt("Nhập tên phần mềm mới (ví dụ: Canva, Python):");
        if (!name || !name.trim()) return;
        var slug = name.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");
        var sws = S.load("software");
        sws.push({ id: "sw-" + Date.now(), name: name.trim(), slug: slug || "phan-mem", status: "active" });
        S.save("software", sws);
        S.pushActivity("Admin thêm phần mềm mới: " + name.trim());
        renderSoftware();
        S.toast("Đã thêm phần mềm", name.trim() + " đã có mặt trong danh mục dùng chung.");
      });
    }

    chapWrap.addEventListener("click", function (e) {
      var up = e.target.closest("[data-ch-up]");
      var dn = e.target.closest("[data-ch-down]");
      var tg = e.target.closest("[data-ch-toggle]");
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
        S.toast(
          "Đã cập nhật trạng thái chương",
          chapters[k].title + " → " + (chapters[k].status === "draft" ? "Bản nháp" : "Đang dùng")
        );
      }
    });

    swWrap.addEventListener("click", function (e) {
      var tg = e.target.closest("[data-sw-toggle]");
      if (!tg) return;
      var i = Number(tg.getAttribute("data-sw-toggle"));
      var sws = S.load("software");
      sws[i].status = sws[i].status === "archived" ? "active" : "archived";
      S.save("software", sws);
      renderSoftware();
      S.toast("Đã cập nhật danh mục phần mềm", sws[i].name + " → " + (sws[i].status === "archived" ? "Lưu trữ" : "Đang dùng"));
    });

    var historyBtn = document.getElementById("btn-curriculum-history");
    if (historyBtn) {
      historyBtn.addEventListener("click", function () {
        var acts = S.load("activities").slice(0, 5).map(function (a) { return "• " + a.time + " — " + a.text; }).join("\n");
        S.toast("Lịch sử thay đổi gần nhất", S.load("activities")[0] ? S.load("activities")[0].text : "Chưa có thay đổi.", "info");
        if (acts) window.alert("Lịch sử cấu hình gần nhất:\n\n" + acts);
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

    var selClass = document.getElementById("assign-class");
    var selTeacher = document.getElementById("assign-teacher");
    var scopeEl = document.getElementById("assign-scope");
    var confirmText = document.getElementById("assign-confirm-text");
    var savedText = document.getElementById("assign-saved-text");
    var confirmBtn = document.getElementById("assign-confirm-ok");
    var confirmModalEl = document.getElementById("modal-assign-confirm");
    var savedModalEl = document.getElementById("modal-assign-saved");
    var reviewBtn = document.getElementById("btn-assign-review");
    var BsModal = window.bootstrap ? window.bootstrap.Modal : null;

    function updateAssignCopy() {
      var clsText = selClass ? selClass.options[selClass.selectedIndex].text.split("•")[0].trim() : "CSE122.01";
      var gvText = selTeacher ? selTeacher.options[selTeacher.selectedIndex].text.split("•")[0].trim() : "Trần Thu Hà";
      if (scopeEl) scopeEl.textContent = "Phạm vi: chỉ lớp " + clsText + ". Điểm và bài nộp hiện có được giữ nguyên.";
      if (confirmText) confirmText.textContent = gvText + " sẽ quản lý lớp " + clsText + ", bao gồm giao bài và chấm bài. Thay đổi không áp dụng cho các lớp khác.";
      if (savedText) savedText.textContent = gvText + " đã được phân công phụ trách lớp " + clsText + ". Bài nộp và kết quả hiện có được giữ nguyên.";
    }

    if (selClass) selClass.addEventListener("change", updateAssignCopy);
    if (selTeacher) selTeacher.addEventListener("change", updateAssignCopy);
    if (confirmBtn) {
      confirmBtn.addEventListener("click", function () {
        var clsKey = selClass ? selClass.value : "cse122-01";
        var clsText = selClass ? selClass.options[selClass.selectedIndex].text.split("•")[0].trim() : "CSE122.01";
        var gvText = selTeacher ? selTeacher.options[selTeacher.selectedIndex].text.split("•")[0].trim() : "Trần Thu Hà";
        var map = S.load("classTeacherMap");
        map[clsKey] = { className: clsText, teacherName: gvText };
        S.save("classTeacherMap", map);
        S.pushActivity("Admin phân công " + gvText + " phụ trách lớp " + clsText);
        if (!BsModal || !confirmModalEl || !savedModalEl) return;
        // Bootstrap chỉ hỗ trợ một modal cùng lúc: chờ hộp xác nhận đóng hẳn rồi mới mở hộp "đã lưu"
        confirmModalEl.addEventListener("hidden.bs.modal", function onHidden() {
          confirmModalEl.removeEventListener("hidden.bs.modal", onHidden);
          BsModal.getOrCreateInstance(savedModalEl).show();
        });
        BsModal.getOrCreateInstance(confirmModalEl).hide();
      });
    }
    if (savedModalEl && BsModal) {
      // Hộp "đã lưu" mở bằng JS nên không có nút kích hoạt để Bootstrap tự trả focus về
      savedModalEl.addEventListener("hidden.bs.modal", function () {
        if (reviewBtn) reviewBtn.focus();
      });
    }

    renderChapters();
    renderSoftware();
    updateAssignCopy();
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

    var box = document.createElement("aside");
    box.className = "storage-notice";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "Thông báo lưu trữ dữ liệu cục bộ");
    box.innerHTML =
      '<p class="storage-notice__title">Lưu trữ dữ liệu trên trình duyệt</p>' +
      '<p style="margin:0; line-height:1.45;">TinHocPortal chỉ dùng bộ nhớ cục bộ thiết yếu (<code>localStorage</code>) để lưu tiến độ học và tùy chọn giao diện, không dùng cookie theo dõi bên thứ ba.</p>' +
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

  document.addEventListener("DOMContentLoaded", function () {
    initLearningModeGlobal();
    initStorageNotice();
    var f = fileName();
    if (f === "visitor-course-overview.html") initVisitorCourse();
    else if (f === "visitor-practice-preview.html") initVisitorPracticePreview();
    else if (f === "visitor-topic-feedback.html") initVisitorFeedback();
    else if (f === "settings.html") initSettingsPage();
    else if (f === "notifications.html") initNotificationsPage();
    else if (f === "student-account.html" || f === "teacher-account.html" || f === "admin-account.html") initRoleAccountHub();
    else if (f === "admin-dashboard.html") initAdminDashboard();
    else if (f === "admin-curriculum-config.html") initAdminCurriculum();
  });
})();

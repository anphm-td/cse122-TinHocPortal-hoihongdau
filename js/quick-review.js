/* ============================================================
   TinHocPortal — quick-review.js
   Lịch ôn nhanh 60 giây theo chương, đồng bộ trực tiếp với
   Ngân hàng câu hỏi (THPStore.load("questions")) của Giảng viên.
   ============================================================ */
(function () {
  "use strict";

  var CHAPTERS = [
    { id: "all", label: "Tất cả chương" },
    { id: "ch1", label: "Chương 1 • Tin học văn phòng" },
    { id: "ch2", label: "Chương 2 • Kiến trúc máy tính" },
    { id: "ch3", label: "Chương 3 • Mạng & Internet" },
    { id: "ch4", label: "Chương 4 • An toàn thông tin" },
    { id: "ch5", label: "Chương 5 • Tư duy thuật toán" }
  ];

  var SRS_KEY = "thp_quick_review_srs_v1";
  var SRS_INTERVALS_MS = [
    10 * 60 * 1000,          // Chưa nhớ: 10 phút
    24 * 60 * 60 * 1000,     // Nhớ lần 1: 1 ngày
    3 * 24 * 60 * 60 * 1000, // Nhớ lần 2: 3 ngày
    7 * 24 * 60 * 60 * 1000, // Nhớ lần 3: 7 ngày
    14 * 24 * 60 * 60 * 1000 // Nhớ lần 4+: 14 ngày
  ];

  function loadSrsMap() {
    try {
      var raw = localStorage.getItem(SRS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveSrsMap(map) {
    try {
      localStorage.setItem(SRS_KEY, JSON.stringify(map || {}));
    } catch (e) {}
  }

  function formatRelativeDue(nextReviewAt) {
    if (!nextReviewAt) return { text: "Chưa ôn • Cần ôn ngay", isDue: true, cls: "badge--warning" };
    var diff = nextReviewAt - Date.now();
    if (diff <= 0) return { text: "Đến hạn ôn ngay", isDue: true, cls: "badge--warning" };
    var mins = Math.round(diff / 60000);
    if (mins < 60) return { text: "Ôn lại sau " + Math.max(1, mins) + " phút", isDue: false, cls: "badge--info" };
    var hours = Math.round(mins / 60);
    if (hours < 24) return { text: "Ôn lại sau " + hours + " giờ", isDue: false, cls: "badge--info" };
    var days = Math.round(hours / 24);
    return { text: "Ôn lại sau " + days + " ngày", isDue: false, cls: "badge--success" };
  }

  function formatDateTimeVi(ts) {
    var d = new Date(ts);
    var pad = function (n) { return n < 10 ? "0" + n : String(n); };
    return pad(d.getDate()) + "/" + pad(d.getMonth() + 1) + "/" + d.getFullYear() + " lúc " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function initQuickReview() {
    var tabsEl = document.getElementById("qr-chapter-tabs");
    var cardsEl = document.getElementById("qr-cards-list");
    if (!tabsEl || !cardsEl) return;

    var S = window.THPStore;
    if (!S) return;

    var syncBadgeEl = document.getElementById("qr-sync-badge");
    var btnStartEl = document.getElementById("qr-btn-start");
    var btnStopEl = document.getElementById("qr-btn-stop");
    var sprintCardEl = document.getElementById("qr-sprint-card");
    var timerBadgeEl = document.getElementById("qr-timer-badge");
    var timerBarEl = document.getElementById("qr-timer-bar");
    var progressTextEl = document.getElementById("qr-progress-text");
    var scoreBadgeEl = document.getElementById("qr-score-badge");
    var qHostEl = document.getElementById("qr-question-host");
    var listTitleEl = document.getElementById("qr-list-title");
    var listSubEl = document.getElementById("qr-list-sub");
    var searchEl = document.getElementById("qr-search");
    var dueBadgeEl = document.getElementById("qr-due-badge");
    var nextReviewTextEl = document.getElementById("qr-next-review-text");
    var btnDueEl = document.getElementById("qr-btn-due");

    var srsMap = loadSrsMap();

    var params = new URLSearchParams(window.location.search);
    var initCh = params.get("ch") || "all";
    var initDue = params.get("due") === "1";

    var state = {
      chapter: CHAPTERS.some(function (c) { return c.id === initCh; }) ? initCh : "all",
      onlyDue: initDue,
      search: "",
      running: false,
      timeLeft: 60,
      timerId: null,
      queue: [],
      index: 0,
      knownCount: 0,
      reviewedCount: 0,
      flipped: false
    };

    function isQuestionDue(qid) {
      var rec = srsMap[qid];
      return !rec || !rec.nextReviewAt || rec.nextReviewAt <= Date.now();
    }

    function recordReview(qid, remembered) {
      var prev = srsMap[qid] || { level: 0 };
      var nextLevel = remembered ? Math.min(prev.level + 1, SRS_INTERVALS_MS.length - 1) : 0;
      var intervalMs = SRS_INTERVALS_MS[nextLevel];
      var nextAt = Date.now() + intervalMs;
      srsMap[qid] = {
        level: nextLevel,
        lastReviewedAt: Date.now(),
        nextReviewAt: nextAt
      };
      saveSrsMap(srsMap);
      return nextAt;
    }

    function renderReminderBar() {
      var scoped = getScopedQuestions();
      var dueList = scoped.filter(function (q) { return isQuestionDue(q.id); });
      var upcoming = scoped
        .map(function (q) { return srsMap[q.id] && srsMap[q.id].nextReviewAt; })
        .filter(function (ts) { return ts && ts > Date.now(); })
        .sort(function (a, b) { return a - b; });

      if (dueBadgeEl) {
        dueBadgeEl.textContent = dueList.length > 0
          ? dueList.length + " thẻ cần ôn ngay"
          : "Đã hoàn thành lịch ôn hiện tại";
        dueBadgeEl.className = "badge " + (dueList.length > 0 ? "badge--warning" : "badge--success");
      }
      if (nextReviewTextEl) {
        if (dueList.length > 0) {
          nextReviewTextEl.textContent = "Nên ôn ngay hôm nay để không quên kiến thức.";
        } else if (upcoming.length > 0) {
          nextReviewTextEl.textContent = "Lần ôn tiếp theo được hẹn vào " + formatDateTimeVi(upcoming[0]) + ".";
        } else {
          nextReviewTextEl.textContent = "Chưa có thẻ nào trong phạm vi đang chọn.";
        }
      }
      if (btnDueEl) {
        btnDueEl.disabled = dueList.length === 0;
        btnDueEl.textContent = state.onlyDue
          ? "Đang lọc thẻ đến hạn (" + dueList.length + ")"
          : "Ôn ngay " + dueList.length + " thẻ đến hạn";
      }
    }

    function getAllQuestions() {
      var list = S.load("questions");
      return Array.isArray(list) ? list : [];
    }

    function getScopedQuestions() {
      var all = getAllQuestions();
      if (state.chapter === "all") return all;
      return all.filter(function (q) { return q.chapter === state.chapter; });
    }

    function chapterShortName(chId) {
      var found = CHAPTERS.find(function (c) { return c.id === chId; });
      return found ? found.label : chId;
    }

    function renderTabs() {
      var all = getAllQuestions();
      if (syncBadgeEl) syncBadgeEl.textContent = all.length + " câu từ Ngân hàng đề";

      tabsEl.innerHTML = CHAPTERS.map(function (c) {
        var count = c.id === "all"
          ? all.length
          : all.filter(function (q) { return q.chapter === c.id; }).length;
        var active = state.chapter === c.id;
        return (
          '<button type="button" class="btn btn-sm ' + (active ? "btn-primary" : "btn-outline-secondary") + '" data-qr-ch="' + S.esc(c.id) + '">' +
            S.esc(c.label) + " (" + count + ")" +
          "</button>"
        );
      }).join("");
    }

    function renderCardsList() {
      var scoped = getScopedQuestions();
      var kw = state.search.toLowerCase();
      var filtered = scoped.filter(function (q) {
        if (!kw) return true;
        var hay = ((q.question || "") + " " + (q.explain || "")).toLowerCase();
        return hay.indexOf(kw) !== -1;
      });

      if (listTitleEl) {
        listTitleEl.textContent = chapterShortName(state.chapter) + " (" + filtered.length + " câu hỏi)";
      }
      if (listSubEl) {
        listSubEl.textContent = "Câu hỏi được đồng bộ trực tiếp từ Ngân hàng câu hỏi của Giảng viên.";
      }

      if (!filtered.length) {
        cardsEl.innerHTML =
          '<div class="col-12"><div class="text-center text-body-secondary py-4">Chưa có câu hỏi nào trong chương này. Giảng viên có thể thêm câu hỏi mới tại Ngân hàng câu hỏi.</div></div>';
        return;
      }

      cardsEl.innerHTML = filtered.map(function (q, idx) {
        var opts = q.options || {};
        var correctKey = q.correct || "A";
        var dueInfo = formatRelativeDue(srsMap[q.id] && srsMap[q.id].nextReviewAt);
        return (
          '<div class="col-12 col-md-6">' +
            '<div class="card h-100">' +
              '<div class="card-body d-flex flex-column gap-2">' +
                '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2">' +
                  '<div class="d-flex flex-wrap align-items-center gap-1">' +
                    '<span class="badge badge--neutral">' + S.esc(chapterShortName(q.chapter).split("•")[0].trim()) + " • Câu " + (idx + 1) + "</span>" +
                    '<span class="badge ' + dueInfo.cls + '">' + S.esc(dueInfo.text) + "</span>" +
                  "</div>" +
                  '<button type="button" class="btn btn-outline-primary btn-sm" data-qr-toggle="' + S.esc(q.id) + '">Xem đáp án</button>' +
                "</div>" +
                '<div class="fw-semibold">' + S.esc(q.question) + "</div>" +
                '<ul class="list-unstyled small mb-0 d-flex flex-column gap-1">' +
                  ["A", "B", "C", "D"].map(function (k) {
                    return '<li><strong class="mono">' + k + ".</strong> " + S.esc(opts[k] || "") + "</li>";
                  }).join("") +
                "</ul>" +
                '<div class="p-2 rounded-3 border bg-body-tertiary small mt-auto" data-qr-ans="' + S.esc(q.id) + '" hidden>' +
                  '<div class="fw-bold text-success mb-1">Đáp án đúng: ' + S.esc(correctKey) + " — " + S.esc(opts[correctKey] || "") + "</div>" +
                  '<div class="text-body-secondary">' + S.esc(q.explain || "") + "</div>" +
                "</div>" +
              "</div>" +
            "</div>" +
          "</div>"
        );
      }).join("");
    }

    function stopSprint(showSummary) {
      if (state.timerId) {
        clearInterval(state.timerId);
        state.timerId = null;
      }
      state.running = false;
      if (!showSummary) {
        loadDeck(false);
        return;
      }
      var pct = state.reviewedCount ? Math.round((state.knownCount / state.reviewedCount) * 100) : 0;
      if (qHostEl) {
        qHostEl.innerHTML =
          '<div class="text-center py-4 d-flex flex-column align-items-center gap-2">' +
            '<span class="badge badge--info">HOÀN THÀNH PHIÊN FLASHCARD 60 GIÂY</span>' +
            '<h3 class="h4 fw-bold mb-0">Đã nhớ: ' + state.knownCount + " / " + state.reviewedCount + " thẻ (" + pct + "%)</h3>" +
            '<p class="text-body-secondary mb-2">Phạm vi: ' + S.esc(chapterShortName(state.chapter)) + "</p>" +
            '<div class="d-flex gap-2">' +
              '<button type="button" class="btn btn-primary" data-qr-restart>Lật thẻ 60 giây lại</button>' +
              '<button type="button" class="btn btn-outline-secondary" data-qr-close>Xem tự do</button>' +
            "</div>" +
          "</div>";
      }
    }

    function renderFlashcard() {
      if (!qHostEl) return;
      if (!state.queue.length) {
        qHostEl.innerHTML = '<div class="text-center text-body-secondary py-4">Chưa có thẻ câu hỏi nào trong chương này.</div>';
        if (progressTextEl) progressTextEl.textContent = "0 thẻ";
        return;
      }
      if (state.index >= state.queue.length) {
        if (state.running) {
          stopSprint(true);
          return;
        }
        state.index = 0;
      }
      var q = state.queue[state.index];
      var opts = q.options || {};
      var correctKey = q.correct || "A";
      var dueInfo = formatRelativeDue(srsMap[q.id] && srsMap[q.id].nextReviewAt);
      state.flipped = false;

      if (progressTextEl) {
        progressTextEl.textContent = "Thẻ " + (state.index + 1) + " / " + state.queue.length + " • " + chapterShortName(q.chapter).split("•")[0].trim();
      }
      if (scoreBadgeEl) {
        scoreBadgeEl.textContent = "Đã nhớ: " + state.knownCount + "/" + state.reviewedCount;
      }

      qHostEl.innerHTML =
        '<div class="d-flex flex-column align-items-center gap-3">' +
          '<div class="qr-fc-stage">' +
            '<div id="qr-fc-card" class="qr-fc-card" role="button" tabindex="0" aria-label="Bấm để lật thẻ Flashcard">' +
              '<div class="qr-fc-face qr-fc-face--front">' +
                '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2">' +
                  '<span class="badge badge--neutral">Mặt trước • Câu hỏi</span>' +
                  '<div class="d-flex align-items-center gap-1">' +
                    '<span class="badge ' + dueInfo.cls + '">' + S.esc(dueInfo.text) + "</span>" +
                    '<span class="badge badge--info">' + S.esc(chapterShortName(q.chapter).split("•")[0].trim()) + "</span>" +
                  "</div>" +
                "</div>" +
                '<div class="d-flex flex-column gap-2 my-auto">' +
                  '<h3 class="h5 fw-bold mb-1">' + S.esc(q.question) + "</h3>" +
                  '<ul class="list-unstyled small mb-0 d-flex flex-column gap-1 text-body-secondary">' +
                    ["A", "B", "C", "D"].map(function (k) {
                      return '<li><strong class="mono">' + k + ".</strong> " + S.esc(opts[k] || "") + "</li>";
                    }).join("") +
                  "</ul>" +
                "</div>" +
                '<div class="qr-fc-hint">Bấm vào thẻ hoặc nhấn phím Space để lật xem đáp án</div>' +
              "</div>" +
              '<div class="qr-fc-face qr-fc-face--back">' +
                '<div class="d-flex justify-content-between align-items-center">' +
                  '<span class="badge badge--success">Mặt sau • Đáp án &amp; Giải thích</span>' +
                  '<span class="badge badge--info">' + S.esc(chapterShortName(q.chapter).split("•")[0].trim()) + "</span>" +
                "</div>" +
                '<div class="d-flex flex-column gap-2 my-auto">' +
                  '<div class="h5 fw-bold text-success mb-0">Đáp án đúng: ' + S.esc(correctKey) + " — " + S.esc(opts[correctKey] || "") + "</div>" +
                  '<p class="mb-0 text-body-secondary">' + S.esc(q.explain || "Không có giải thích thêm.") + "</p>" +
                "</div>" +
                '<div class="qr-fc-hint">Bấm vào thẻ để lật lại câu hỏi</div>' +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="d-flex flex-wrap justify-content-center align-items-center gap-2">' +
            '<button type="button" class="btn btn-outline-secondary btn-sm" data-qr-prev>← Thẻ trước</button>' +
            '<button type="button" class="btn btn-outline-danger btn-sm" data-qr-again>Chưa nhớ (Ôn lại)</button>' +
            '<button type="button" class="btn btn-success btn-sm" data-qr-known>Đã nhớ ✓</button>' +
            '<button type="button" class="btn btn-outline-secondary btn-sm" data-qr-next>Thẻ sau →</button>' +
          "</div>" +
        "</div>";
    }

    function loadDeck(startTimer) {
      var scoped = getScopedQuestions();
      var deckSource = state.onlyDue
        ? scoped.filter(function (q) { return isQuestionDue(q.id); })
        : scoped;
      if (state.timerId) {
        clearInterval(state.timerId);
        state.timerId = null;
      }
      state.running = !!startTimer;
      state.timeLeft = 60;
      state.queue = startTimer ? shuffle(deckSource) : deckSource.slice();
      state.index = 0;
      state.knownCount = 0;
      state.reviewedCount = 0;
      state.flipped = false;

      if (timerBadgeEl) timerBadgeEl.textContent = "60s";
      if (timerBarEl) timerBarEl.style.width = "100%";

      renderReminderBar();
      renderFlashcard();

      if (startTimer && deckSource.length) {
        state.timerId = setInterval(function () {
          state.timeLeft -= 1;
          if (timerBadgeEl) timerBadgeEl.textContent = Math.max(0, state.timeLeft) + "s";
          if (timerBarEl) timerBarEl.style.width = Math.max(0, Math.round((state.timeLeft / 60) * 100)) + "%";
          if (state.timeLeft <= 0) {
            stopSprint(true);
          }
        }, 1000);
      }
    }

    function startSprint() {
      var scoped = getScopedQuestions();
      if (!scoped.length) {
        S.toast("Chưa có câu hỏi", "Chương này chưa có câu hỏi trong Ngân hàng đề.", "warning");
        return;
      }
      loadDeck(true);
    }

    tabsEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-qr-ch]");
      if (!btn) return;
      state.chapter = btn.getAttribute("data-qr-ch") || "all";
      renderTabs();
      renderCardsList();
      loadDeck(false);
    });

    if (searchEl) {
      searchEl.addEventListener("input", function () {
        state.search = searchEl.value.trim();
        renderCardsList();
      });
    }

    cardsEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-qr-toggle]");
      if (!btn) return;
      var qid = btn.getAttribute("data-qr-toggle");
      var box = cardsEl.querySelector('[data-qr-ans="' + qid + '"]');
      if (!box) return;
      box.hidden = !box.hidden;
      btn.textContent = box.hidden ? "Xem đáp án" : "Ẩn đáp án";
    });

    if (btnStartEl) btnStartEl.addEventListener("click", startSprint);
    if (btnStopEl) btnStopEl.addEventListener("click", function () { stopSprint(false); });
    if (btnDueEl) {
      btnDueEl.addEventListener("click", function () {
        state.onlyDue = !state.onlyDue;
        loadDeck(false);
        renderCardsList();
      });
    }

    if (qHostEl) {
      qHostEl.addEventListener("click", function (e) {
        if (e.target.closest("[data-qr-restart]")) {
          startSprint();
          return;
        }
        if (e.target.closest("[data-qr-close]")) {
          stopSprint(false);
          return;
        }
        if (e.target.closest("#qr-fc-card")) {
          var card = document.getElementById("qr-fc-card");
          if (card) {
            state.flipped = !state.flipped;
            card.classList.toggle("is-flipped", state.flipped);
          }
          return;
        }
        if (e.target.closest("[data-qr-prev]")) {
          if (state.queue.length) {
            state.index = (state.index - 1 + state.queue.length) % state.queue.length;
            renderFlashcard();
          }
          return;
        }
        if (e.target.closest("[data-qr-next]")) {
          state.index += 1;
          renderFlashcard();
          return;
        }
        if (e.target.closest("[data-qr-known]")) {
          var curKnown = state.queue[state.index];
          if (curKnown) {
            var nextAtKnown = recordReview(curKnown.id, true);
            S.toast("Đã lên lịch ôn lại", "Thẻ này sẽ được nhắc ôn lại vào " + formatDateTimeVi(nextAtKnown), "success");
          }
          state.reviewedCount += 1;
          state.knownCount += 1;
          state.index += 1;
          renderReminderBar();
          renderCardsList();
          renderFlashcard();
          return;
        }
        if (e.target.closest("[data-qr-again]")) {
          var curAgain = state.queue[state.index];
          if (curAgain) {
            recordReview(curAgain.id, false);
            S.toast("Đã hẹn ôn lại sau 10 phút", "Thẻ đã được đẩy về cuối hàng đợi để ôn lại ngay.", "warning");
            state.queue.push(curAgain);
          }
          state.reviewedCount += 1;
          state.index += 1;
          renderReminderBar();
          renderCardsList();
          renderFlashcard();
          return;
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.code === "Space" && document.activeElement && document.activeElement.tagName !== "INPUT") {
        var card = document.getElementById("qr-fc-card");
        if (card) {
          e.preventDefault();
          state.flipped = !state.flipped;
          card.classList.toggle("is-flipped", state.flipped);
        }
      }
    });

    // Tự động cập nhật ngay nếu giảng viên vừa thêm/sửa câu hỏi ở tab khác
    window.addEventListener("storage", function (e) {
      if (e && e.key && e.key.indexOf("questions") !== -1) {
        renderTabs();
        renderCardsList();
        if (!state.running) loadDeck(false);
      }
    });

    renderTabs();
    renderCardsList();
    loadDeck(false);
  }

  function initDashboardDueFlashcards() {
    var host = document.getElementById("sdash-due-flashcards");
    if (!host) return;
    var S = window.THPStore;
    if (!S) return;

    function renderWidget() {
      var all = S.load("questions");
      if (!Array.isArray(all) || !all.length) {
        host.hidden = true;
        return;
      }
      var srsMap = loadSrsMap();
      var dueList = all.filter(function (q) {
        var rec = srsMap[q.id];
        return !rec || !rec.nextReviewAt || rec.nextReviewAt <= Date.now();
      });
      var upcoming = all
        .map(function (q) { return srsMap[q.id] && srsMap[q.id].nextReviewAt; })
        .filter(function (ts) { return ts && ts > Date.now(); })
        .sort(function (a, b) { return a - b; });

      var chapterLabelOf = function (chId) {
        var found = CHAPTERS.find(function (c) { return c.id === chId; });
        return found ? found.label.split("•")[0].trim() : chId;
      };

      host.hidden = false;
      if (dueList.length === 0) {
        host.innerHTML =
          '<div class="sdash-sec-head">' +
            '<h2 class="sdash-sec-title">Flashcard đến hạn ôn tập</h2>' +
            '<a class="sdash-sec-link" href="student-quick-review.html">Mở Ôn nhanh 60s</a>' +
          "</div>" +
          '<div class="card">' +
            '<div class="card-body d-flex flex-wrap justify-content-between align-items-center gap-2">' +
              '<div class="d-flex flex-wrap align-items-center gap-2">' +
                '<span class="badge badge--success">Đã hoàn thành</span>' +
                '<span class="text-body-secondary small">' +
                  (upcoming.length
                    ? "Không còn thẻ đến hạn. Lần ôn tiếp theo: " + formatDateTimeVi(upcoming[0]) + "."
                    : "Bạn đã ôn xong toàn bộ thẻ hiện có.") +
                "</span>" +
              "</div>" +
              '<a class="btn btn-outline-primary btn-sm" href="student-quick-review.html">Ôn tự do</a>' +
            "</div>" +
          "</div>";
        return;
      }

      var preview = dueList.slice(0, 4);
      host.innerHTML =
        '<div class="sdash-sec-head">' +
          '<div class="d-flex align-items-center gap-2">' +
            '<h2 class="sdash-sec-title mb-0">Flashcard đến hạn ôn tập</h2>' +
            '<span class="badge badge--warning">' + dueList.length + " thẻ cần ôn</span>" +
          "</div>" +
          '<a class="btn btn-primary btn-sm" href="student-quick-review.html?due=1">Ôn nhanh 60s ngay</a>' +
        "</div>" +
        '<div class="row g-3">' +
          preview.map(function (q) {
            var dueInfo = formatRelativeDue(srsMap[q.id] && srsMap[q.id].nextReviewAt);
            return (
              '<div class="col-12 col-md-6">' +
                '<a class="card h-100 text-decoration-none text-reset" href="student-quick-review.html?due=1&ch=' + encodeURIComponent(q.chapter || "all") + '">' +
                  '<div class="card-body d-flex flex-column gap-2">' +
                    '<div class="d-flex justify-content-between align-items-center gap-2">' +
                      '<span class="badge badge--info">' + S.esc(chapterLabelOf(q.chapter)) + "</span>" +
                      '<span class="badge ' + dueInfo.cls + '">' + S.esc(dueInfo.text) + "</span>" +
                    "</div>" +
                    '<div class="fw-semibold small">' + S.esc(q.question) + "</div>" +
                    '<div class="text-primary small mt-auto">Lật thẻ ôn ngay →</div>' +
                  "</div>" +
                "</a>" +
              "</div>"
            );
          }).join("") +
        "</div>";
    }

    renderWidget();
    window.addEventListener("storage", function (e) {
      if (e && e.key && (e.key.indexOf("questions") !== -1 || e.key === SRS_KEY)) {
        renderWidget();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initQuickReview();
    initDashboardDueFlashcards();
  });
})();

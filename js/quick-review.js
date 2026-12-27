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

    var state = {
      chapter: "all",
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
        return (
          '<div class="col-12 col-md-6">' +
            '<div class="card h-100">' +
              '<div class="card-body d-flex flex-column gap-2">' +
                '<div class="d-flex justify-content-between align-items-center gap-2">' +
                  '<span class="badge badge--neutral">' + S.esc(chapterShortName(q.chapter).split("•")[0].trim()) + " • Câu " + (idx + 1) + "</span>" +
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
                '<div class="d-flex justify-content-between align-items-center">' +
                  '<span class="badge badge--neutral">Mặt trước • Câu hỏi</span>' +
                  '<span class="badge badge--info">' + S.esc(chapterShortName(q.chapter).split("•")[0].trim()) + "</span>" +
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
            '<button type="button" class="btn btn-outline-primary btn-sm" data-qr-flip>Lật thẻ</button>' +
            '<button type="button" class="btn btn-outline-danger btn-sm" data-qr-again>Chưa nhớ (Ôn lại)</button>' +
            '<button type="button" class="btn btn-success btn-sm" data-qr-known>Đã nhớ ✓</button>' +
            '<button type="button" class="btn btn-outline-secondary btn-sm" data-qr-next>Thẻ sau →</button>' +
          "</div>" +
        "</div>";
    }

    function loadDeck(startTimer) {
      var scoped = getScopedQuestions();
      if (state.timerId) {
        clearInterval(state.timerId);
        state.timerId = null;
      }
      state.running = !!startTimer;
      state.timeLeft = 60;
      state.queue = startTimer ? shuffle(scoped) : scoped.slice();
      state.index = 0;
      state.knownCount = 0;
      state.reviewedCount = 0;
      state.flipped = false;

      if (timerBadgeEl) timerBadgeEl.textContent = "60s";
      if (timerBarEl) timerBarEl.style.width = "100%";

      renderFlashcard();

      if (startTimer && scoped.length) {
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
        if (e.target.closest("[data-qr-flip]") || e.target.closest("#qr-fc-card")) {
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
          state.reviewedCount += 1;
          state.knownCount += 1;
          state.index += 1;
          renderFlashcard();
          return;
        }
        if (e.target.closest("[data-qr-again]")) {
          state.reviewedCount += 1;
          if (state.queue[state.index]) {
            state.queue.push(state.queue[state.index]);
          }
          state.index += 1;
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

  document.addEventListener("DOMContentLoaded", initQuickReview);
})();

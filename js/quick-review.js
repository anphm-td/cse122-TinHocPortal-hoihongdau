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
      correctCount: 0,
      answeredCount: 0,
      locked: false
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
            S.esc(c.label) + ' <span class="badge ' + (active ? "text-bg-light text-dark" : "text-bg-secondary") + ' ms-1">' + count + "</span>" +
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
                  '<span class="badge text-bg-secondary">' + S.esc(chapterShortName(q.chapter).split("•")[0].trim()) + " • Câu " + (idx + 1) + "</span>" +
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
        if (sprintCardEl) sprintCardEl.hidden = true;
        return;
      }
      var pct = state.answeredCount ? Math.round((state.correctCount / state.answeredCount) * 100) : 0;
      if (qHostEl) {
        qHostEl.innerHTML =
          '<div class="text-center py-4 d-flex flex-column align-items-center gap-2">' +
            '<span class="badge text-bg-primary px-3 py-2">HOÀN THÀNH PHIÊN ÔN NHANH 60 GIÂY</span>' +
            '<h3 class="h4 fw-bold mb-0">Kết quả: ' + state.correctCount + " / " + state.answeredCount + " câu đúng (" + pct + "%)</h3>" +
            '<p class="text-body-secondary mb-2">Phạm vi: ' + S.esc(chapterShortName(state.chapter)) + "</p>" +
            '<div class="d-flex gap-2">' +
              '<button type="button" class="btn btn-primary" data-qr-restart>Ôn lại 60 giây</button>' +
              '<button type="button" class="btn btn-outline-secondary" data-qr-close>Đóng</button>' +
            "</div>" +
          "</div>";
      }
    }

    function renderSprintQuestion() {
      if (!qHostEl) return;
      if (state.index >= state.queue.length) {
        stopSprint(true);
        return;
      }
      var q = state.queue[state.index];
      var opts = q.options || {};
      state.locked = false;
      if (progressTextEl) {
        progressTextEl.textContent = "Câu " + (state.index + 1) + " / " + state.queue.length + " • " + chapterShortName(q.chapter).split("•")[0].trim();
      }
      if (scoreBadgeEl) {
        scoreBadgeEl.textContent = "Đúng: " + state.correctCount + "/" + state.answeredCount;
      }

      qHostEl.innerHTML =
        '<div class="d-flex flex-column gap-3">' +
          '<h3 class="h5 fw-bold mb-0">' + S.esc(q.question) + "</h3>" +
          '<div class="row g-2">' +
            ["A", "B", "C", "D"].map(function (k) {
              return (
                '<div class="col-12 col-md-6">' +
                  '<button type="button" class="btn btn-outline-secondary w-100 text-start p-3" data-qr-pick="' + k + '">' +
                    '<strong class="mono me-2">' + k + ".</strong>" + S.esc(opts[k] || "") +
                  "</button>" +
                "</div>"
              );
            }).join("") +
          "</div>" +
          '<div id="qr-feedback" class="p-3 rounded-3 border bg-body-tertiary small" hidden></div>' +
        "</div>";
    }

    function startSprint() {
      var scoped = getScopedQuestions();
      if (!scoped.length) {
        S.toast("Chưa có câu hỏi", "Chương này chưa có câu hỏi trong Ngân hàng đề.", "warning");
        return;
      }
      if (state.timerId) clearInterval(state.timerId);
      state.running = true;
      state.timeLeft = 60;
      state.queue = shuffle(scoped);
      state.index = 0;
      state.correctCount = 0;
      state.answeredCount = 0;
      state.locked = false;

      if (sprintCardEl) sprintCardEl.hidden = false;
      if (timerBadgeEl) timerBadgeEl.textContent = "60s";
      if (timerBarEl) timerBarEl.style.width = "100%";

      renderSprintQuestion();

      state.timerId = setInterval(function () {
        state.timeLeft -= 1;
        if (timerBadgeEl) timerBadgeEl.textContent = Math.max(0, state.timeLeft) + "s";
        if (timerBarEl) timerBarEl.style.width = Math.max(0, Math.round((state.timeLeft / 60) * 100)) + "%";
        if (state.timeLeft <= 0) {
          stopSprint(true);
        }
      }, 1000);
    }

    tabsEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-qr-ch]");
      if (!btn) return;
      state.chapter = btn.getAttribute("data-qr-ch") || "all";
      if (state.running) stopSprint(false);
      renderTabs();
      renderCardsList();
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
        if (e.target.closest("[data-qr-next]")) {
          state.index += 1;
          renderSprintQuestion();
          return;
        }
        var pickBtn = e.target.closest("[data-qr-pick]");
        if (!pickBtn || state.locked) return;

        state.locked = true;
        var chosen = pickBtn.getAttribute("data-qr-pick");
        var q = state.queue[state.index];
        var isRight = chosen === (q.correct || "A");
        state.answeredCount += 1;
        if (isRight) state.correctCount += 1;

        qHostEl.querySelectorAll("[data-qr-pick]").forEach(function (b) {
          var k = b.getAttribute("data-qr-pick");
          b.disabled = true;
          if (k === (q.correct || "A")) {
            b.className = "btn btn-success w-100 text-start p-3";
          } else if (k === chosen && !isRight) {
            b.className = "btn btn-danger w-100 text-start p-3";
          }
        });

        if (scoreBadgeEl) {
          scoreBadgeEl.textContent = "Đúng: " + state.correctCount + "/" + state.answeredCount;
        }
        var fb = document.getElementById("qr-feedback");
        if (fb) {
          fb.hidden = false;
          fb.innerHTML =
            '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2">' +
              '<div><strong class="' + (isRight ? "text-success" : "text-danger") + '">' + (isRight ? "Chính xác!" : "Chưa đúng (Đáp án: " + S.esc(q.correct || "A") + ")") + "</strong> — " + S.esc(q.explain || "") + "</div>" +
              '<button type="button" class="btn btn-primary btn-sm" data-qr-next>Câu tiếp theo →</button>' +
            "</div>";
        }
      });
    }

    // Tự động cập nhật ngay nếu giảng viên vừa thêm/sửa câu hỏi ở tab khác
    window.addEventListener("storage", function (e) {
      if (e && e.key && e.key.indexOf("questions") !== -1) {
        renderTabs();
        renderCardsList();
      }
    });

    renderTabs();
    renderCardsList();
  }

  document.addEventListener("DOMContentLoaded", initQuickReview);
})();

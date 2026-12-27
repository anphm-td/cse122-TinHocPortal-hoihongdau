/* ============================================================
   TinHocPortal — quick-review.js
   Lịch ôn nhanh 60 giây dạng Flashcard 3D theo chương,
   đồng bộ trực tiếp với Ngân hàng câu hỏi (THPStore.load("questions")).
   Cơ chế tiến độ % theo tuần:
   - Ngày 0..7 sau lần ôn gần nhất: 100%
   - Từ ngày thứ 8 trở đi không ôn: giảm 10% mỗi ngày (ngày 8 -> 90%, ngày 9 -> 80%...)
   - Hiện nổi bật 1 thẻ đang bị giảm % nhiều nhất trên cả Tổng quan & Ôn nhanh 60s.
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

  var SRS_KEY = "thp_quick_review_srs_v2";
  var DAY_MS = 24 * 60 * 60 * 1000;

  function loadSrsMap(allQuestions) {
    var map = null;
    try {
      var raw = localStorage.getItem(SRS_KEY);
      if (raw) map = JSON.parse(raw);
    } catch (e) {
      map = null;
    }
    if (!map && Array.isArray(allQuestions) && allQuestions.length) {
      // Khởi tạo mẫu thực tế cho lần đầu vào để thấy rõ cơ chế giảm 10%/ngày từ ngày thứ 8
      map = {};
      var sampleDaysAgo = [11, 10, 9, 8, 5, 3, 2, 1, 9, 8, 4, 2];
      allQuestions.forEach(function (q, idx) {
        var daysAgo = sampleDaysAgo[idx % sampleDaysAgo.length];
        map[q.id] = {
          lastReviewedAt: Date.now() - daysAgo * DAY_MS,
          reviewCount: daysAgo >= 8 ? 1 : 2
        };
      });
      saveSrsMap(map);
    }
    return map || {};
  }

  function saveSrsMap(map) {
    try {
      localStorage.setItem(SRS_KEY, JSON.stringify(map || {}));
    } catch (e) {}
  }

  /**
   * Tính tiến độ % ghi nhớ của 1 thẻ flashcard:
   * - Trong 7 ngày đầu (0..7 ngày): 100%
   * - Từ ngày thứ 8 trở đi không ôn: mỗi ngày giảm 10% (min 0%)
   */
  function getRetentionInfo(rec) {
    if (!rec || !rec.lastReviewedAt) {
      return {
        pct: 0,
        decayed: 100,
        daysSince: null,
        isDecaying: true,
        isUnstudied: true,
        badgeText: "Chưa học • 0%",
        cls: "badge--warning",
        barColor: "#f59e0b"
      };
    }
    var daysSince = Math.max(0, Math.floor((Date.now() - rec.lastReviewedAt) / DAY_MS));
    if (daysSince < 8) {
      var daysLeft = 8 - daysSince;
      return {
        pct: 100,
        decayed: 0,
        daysSince: daysSince,
        isDecaying: false,
        isUnstudied: false,
        badgeText: "100% • Ổn định (còn " + daysLeft + " ngày)",
        cls: "badge--success",
        barColor: "#10b981"
      };
    }
    var extraDays = daysSince - 7; // ngày 8 => 1 (-10%), ngày 9 => 2 (-20%)...
    var decayed = Math.min(100, extraDays * 10);
    var pct = Math.max(0, 100 - decayed);
    return {
      pct: pct,
      decayed: decayed,
      daysSince: daysSince,
      isDecaying: true,
      isUnstudied: false,
      badgeText: pct + "% • Giảm " + decayed + "% (" + daysSince + " ngày chưa ôn)",
      cls: pct <= 60 ? "badge--error" : "badge--warning",
      barColor: pct <= 60 ? "#ef4444" : "#f59e0b"
    };
  }

  function findMostDecayed(questions, srsMap) {
    if (!Array.isArray(questions) || !questions.length) return null;
    var ranked = questions.map(function (q) {
      var info = getRetentionInfo(srsMap[q.id]);
      return { q: q, info: info };
    });
    // Ưu tiên thẻ đã từng học nhưng đang bị giảm % mạnh nhất; nếu không có thì lấy thẻ % thấp nhất
    var decaying = ranked.filter(function (x) { return x.info.isDecaying; });
    if (!decaying.length) return null;
    decaying.sort(function (a, b) {
      if (b.info.decayed !== a.info.decayed) return b.info.decayed - a.info.decayed;
      return (b.info.daysSince || 0) - (a.info.daysSince || 0);
    });
    return decaying[0];
  }

  function chapterShortName(chId) {
    var found = CHAPTERS.find(function (c) { return c.id === chId; });
    return found ? found.label : chId;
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

  /* ---------- 1. TRANG ÔN NHANH 60S (student-quick-review.html) ---------- */
  function initQuickReview() {
    var tabsEl = document.getElementById("qr-chapter-tabs");
    var cardsEl = document.getElementById("qr-cards-list");
    if (!tabsEl || !cardsEl) return;

    var S = window.THPStore;
    if (!S) return;

    var syncBadgeEl = document.getElementById("qr-sync-badge");
    var btnStartEl = document.getElementById("qr-btn-start");
    var btnStopEl = document.getElementById("qr-btn-stop");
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
    var worstHostEl = document.getElementById("qr-worst-host");

    function getAllQuestions() {
      var list = S.load("questions");
      return Array.isArray(list) ? list : [];
    }

    var srsMap = loadSrsMap(getAllQuestions());
    var params = new URLSearchParams(window.location.search);
    var initCh = params.get("ch") || "all";
    var initDue = params.get("due") === "1";
    var initFocusId = params.get("qid") || "";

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

    function getScopedQuestions() {
      var all = getAllQuestions();
      if (state.chapter === "all") return all;
      return all.filter(function (q) { return q.chapter === state.chapter; });
    }

    function recordReview(qid, remembered) {
      if (remembered) {
        srsMap[qid] = {
          lastReviewedAt: Date.now(),
          reviewCount: ((srsMap[qid] && srsMap[qid].reviewCount) || 0) + 1
        };
      } else {
        // Chưa nhớ: đánh dấu đang cần ôn lại ngay (tương đương ngày thứ 8 = 90% nếu chưa giảm sâu hơn)
        var cur = getRetentionInfo(srsMap[qid]);
        var targetDays = cur.daysSince && cur.daysSince >= 8 ? cur.daysSince : 8;
        srsMap[qid] = {
          lastReviewedAt: Date.now() - targetDays * DAY_MS,
          reviewCount: (srsMap[qid] && srsMap[qid].reviewCount) || 0
        };
      }
      saveSrsMap(srsMap);
    }

    function renderReminderBar() {
      var scoped = getScopedQuestions();
      var decayingList = scoped.filter(function (q) { return getRetentionInfo(srsMap[q.id]).isDecaying; });
      var worst = findMostDecayed(scoped, srsMap);

      if (dueBadgeEl) {
        dueBadgeEl.textContent = decayingList.length > 0
          ? decayingList.length + " thẻ đang bị giảm %"
          : "Tất cả thẻ đều đạt 100%";
        dueBadgeEl.className = "badge " + (decayingList.length > 0 ? "badge--warning" : "badge--success");
      }
      if (nextReviewTextEl) {
        nextReviewTextEl.textContent = "Mỗi tuần giữ 100% — từ ngày thứ 8 không ôn giảm 10%/ngày.";
      }
      if (btnDueEl) {
        btnDueEl.disabled = decayingList.length === 0;
        btnDueEl.textContent = state.onlyDue
          ? "Đang lọc thẻ giảm % (" + decayingList.length + ")"
          : "Chỉ xem thẻ đang giảm % (" + decayingList.length + ")";
      }

      if (worstHostEl) {
        if (!worst) {
          worstHostEl.innerHTML = "";
        } else {
          worstHostEl.innerHTML =
            '<div class="p-3 rounded-3 border bg-body-tertiary d-flex flex-wrap justify-content-between align-items-center gap-3">' +
              '<div class="d-flex flex-column gap-1 flex-grow-1" style="min-width: 240px;">' +
                '<div class="d-flex flex-wrap align-items-center gap-2">' +
                  '<span class="badge badge--error">Giảm % nhiều nhất</span>' +
                  '<span class="badge badge--info">' + S.esc(chapterShortName(worst.q.chapter).split("•")[0].trim()) + "</span>" +
                  '<span class="badge ' + worst.info.cls + '">' + S.esc(worst.info.badgeText) + "</span>" +
                "</div>" +
                '<div class="fw-semibold">' + S.esc(worst.q.question) + "</div>" +
                '<div class="d-flex align-items-center gap-2" style="max-width: 320px;">' +
                  '<div class="progress flex-grow-1" style="height: 8px; background-color: rgba(148,163,184,0.22); border-radius: 999px; overflow: hidden;"><div class="progress-bar" style="width:' + worst.info.pct + "%; height:100%; background-color:" + worst.info.barColor + '; border-radius:999px;"></div></div>' +
                  '<span class="small mono fw-semibold" style="color:' + worst.info.barColor + ';">' + worst.info.pct + "%</span>" +
                "</div>" +
              "</div>" +
              '<button type="button" class="btn btn-primary btn-sm" data-qr-focus="' + S.esc(worst.q.id) + '">Ôn ngay thẻ này</button>' +
            "</div>";
        }
      }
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
      if (state.onlyDue) {
        scoped = scoped.filter(function (q) { return getRetentionInfo(srsMap[q.id]).isDecaying; });
      }
      var kw = state.search.toLowerCase();
      var filtered = scoped.filter(function (q) {
        if (!kw) return true;
        var hay = ((q.question || "") + " " + (q.explain || "")).toLowerCase();
        return hay.indexOf(kw) !== -1;
      });

      // Sắp xếp thẻ giảm % nhiều nhất lên đầu list
      filtered.sort(function (a, b) {
        return getRetentionInfo(srsMap[a.id]).pct - getRetentionInfo(srsMap[b.id]).pct;
      });

      if (listTitleEl) {
        listTitleEl.textContent = chapterShortName(state.chapter) + " (" + filtered.length + " thẻ)";
      }
      if (listSubEl) {
        listSubEl.textContent = "Sắp xếp ưu tiên thẻ bị giảm % nhiều nhất lên đầu • Đồng bộ trực tiếp từ Ngân hàng đề.";
      }

      if (!filtered.length) {
        cardsEl.innerHTML =
          '<div class="list-group-item text-center text-body-secondary py-4 bg-transparent">Không có thẻ câu hỏi nào phù hợp.</div>';
        return;
      }

      cardsEl.innerHTML = filtered.map(function (q, idx) {
        var opts = q.options || {};
        var correctKey = q.correct || "A";
        var info = getRetentionInfo(srsMap[q.id]);
        return (
          '<div class="list-group-item bg-transparent px-0 py-3">' +
            '<div class="d-flex flex-wrap justify-content-between align-items-start gap-3">' +
              '<div class="d-flex flex-column gap-1 flex-grow-1" style="min-width: 260px;">' +
                '<div class="d-flex flex-wrap align-items-center gap-2">' +
                  '<span class="badge badge--neutral">' + S.esc(chapterShortName(q.chapter).split("•")[0].trim()) + " • #" + (idx + 1) + "</span>" +
                  '<span class="badge ' + info.cls + '">' + S.esc(info.badgeText) + "</span>" +
                "</div>" +
                '<div class="fw-semibold">' + S.esc(q.question) + "</div>" +
                '<div class="d-flex align-items-center gap-2 mt-1" style="max-width: 280px;">' +
                  '<div class="progress flex-grow-1" style="height: 8px; background-color: rgba(148,163,184,0.22); border-radius: 999px; overflow: hidden;"><div class="progress-bar" style="width:' + info.pct + "%; height:100%; background-color:" + info.barColor + '; border-radius:999px;"></div></div>' +
                  '<span class="small mono fw-semibold" style="color:' + info.barColor + ';">' + info.pct + "%</span>" +
                "</div>" +
              "</div>" +
              '<div class="d-flex align-items-center gap-2 flex-shrink-0">' +
                '<button type="button" class="btn btn-outline-secondary btn-sm" data-qr-toggle="' + S.esc(q.id) + '">Xem đáp án</button>' +
                '<button type="button" class="btn btn-outline-primary btn-sm" data-qr-focus="' + S.esc(q.id) + '">Ôn thẻ này</button>' +
              "</div>" +
            "</div>" +
            '<div class="mt-2 p-3 rounded-3 border bg-body-tertiary small" data-qr-ans="' + S.esc(q.id) + '" hidden>' +
              '<ul class="list-unstyled mb-2 d-flex flex-column gap-1">' +
                ["A", "B", "C", "D"].map(function (k) {
                  return '<li><strong class="mono">' + k + ".</strong> " + S.esc(opts[k] || "") + "</li>";
                }).join("") +
              "</ul>" +
              '<div class="fw-bold text-success mb-1">Đáp án đúng: ' + S.esc(correctKey) + " — " + S.esc(opts[correctKey] || "") + "</div>" +
              '<div class="text-body-secondary">' + S.esc(q.explain || "") + "</div>" +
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
            '<p class="text-body-secondary mb-2">Các thẻ bấm "Đã nhớ" đã được phục hồi về 100% cho chu kỳ 7 ngày mới.</p>' +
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
        qHostEl.innerHTML = '<div class="text-center text-body-secondary py-4">Chưa có thẻ câu hỏi nào trong phạm vi này.</div>';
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
      var info = getRetentionInfo(srsMap[q.id]);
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
                    '<span class="badge ' + info.cls + '">' + S.esc(info.badgeText) + "</span>" +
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
                '<div class="d-flex align-items-center gap-2">' +
                  '<div class="progress flex-grow-1" style="height: 8px; background-color: rgba(148,163,184,0.22); border-radius: 999px; overflow: hidden;"><div class="progress-bar" style="width:' + info.pct + "%; height:100%; background-color:" + info.barColor + '; border-radius:999px;"></div></div>' +
                  '<span class="small mono fw-semibold" style="color:' + info.barColor + ';">' + info.pct + "%</span>" +
                "</div>" +
                '<div class="qr-fc-hint">Bấm trực tiếp vào thẻ hoặc nhấn phím Space để lật xem đáp án</div>' +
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
            '<button type="button" class="btn btn-success btn-sm" data-qr-known>Đã nhớ ✓ (Về 100%)</button>' +
            '<button type="button" class="btn btn-outline-secondary btn-sm" data-qr-next>Thẻ sau →</button>' +
          "</div>" +
        "</div>";
    }

    function loadDeck(startTimer, focusQid) {
      var scoped = getScopedQuestions();
      var deckSource = state.onlyDue
        ? scoped.filter(function (q) { return getRetentionInfo(srsMap[q.id]).isDecaying; })
        : scoped.slice();

      // Ưu tiên thẻ bị giảm % nhiều nhất lên đầu nếu không xáo trộn
      if (!startTimer) {
        deckSource.sort(function (a, b) {
          return getRetentionInfo(srsMap[a.id]).pct - getRetentionInfo(srsMap[b.id]).pct;
        });
      }

      if (state.timerId) {
        clearInterval(state.timerId);
        state.timerId = null;
      }
      state.running = !!startTimer;
      state.timeLeft = 60;
      state.queue = startTimer ? shuffle(deckSource) : deckSource;
      state.index = 0;

      if (focusQid) {
        var foundIdx = state.queue.findIndex(function (q) { return q.id === focusQid; });
        if (foundIdx !== -1) state.index = foundIdx;
      }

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

    function focusCardById(qid) {
      if (!qid) return;
      loadDeck(false, qid);
      var stage = document.getElementById("qr-sprint-card");
      if (stage && typeof stage.scrollIntoView === "function") {
        stage.scrollIntoView({ behavior: "smooth", block: "start" });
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

    if (worstHostEl) {
      worstHostEl.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-qr-focus]");
        if (!btn) return;
        focusCardById(btn.getAttribute("data-qr-focus"));
      });
    }

    cardsEl.addEventListener("click", function (e) {
      var focusBtn = e.target.closest("[data-qr-focus]");
      if (focusBtn) {
        focusCardById(focusBtn.getAttribute("data-qr-focus"));
        return;
      }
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
            recordReview(curKnown.id, true);
            S.toast("Đã phục hồi 100%", "Thẻ sẽ giữ mức 100% trong 7 ngày tới.", "success");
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
            S.toast("Đã đưa về cuối hàng đợi", "Hãy ôn lại thẻ này để phục hồi về 100%.", "warning");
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

    window.addEventListener("storage", function (e) {
      if (e && e.key && (e.key.indexOf("questions") !== -1 || e.key === SRS_KEY)) {
        srsMap = loadSrsMap(getAllQuestions());
        renderTabs();
        renderCardsList();
        if (!state.running) loadDeck(false);
      }
    });

    renderTabs();
    renderCardsList();
    loadDeck(false, initFocusId);
  }

  /* ---------- 2. WIDGET TỔNG QUAN SINH VIÊN (student-dashboard.html) ---------- */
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
      var srsMap = loadSrsMap(all);
      var decaying = all
        .map(function (q) { return { q: q, info: getRetentionInfo(srsMap[q.id]) }; })
        .filter(function (x) { return x.info.isDecaying; })
        .sort(function (a, b) {
          if (b.info.decayed !== a.info.decayed) return b.info.decayed - a.info.decayed;
          return (b.info.daysSince || 0) - (a.info.daysSince || 0);
        });

      host.hidden = false;
      if (decaying.length === 0) {
        host.innerHTML =
          '<div class="sdash-sec-head">' +
            '<h2 class="sdash-sec-title">Flashcard cần ôn tập</h2>' +
            '<a class="sdash-sec-link" href="student-quick-review.html">Mở Ôn nhanh 60s</a>' +
          "</div>" +
          '<div class="card">' +
            '<div class="card-body d-flex flex-wrap justify-content-between align-items-center gap-2">' +
              '<div class="d-flex flex-wrap align-items-center gap-2">' +
                '<span class="badge badge--success">100% Ổn định</span>' +
                '<span class="text-body-secondary small">Tất cả thẻ Flashcard đều đang ở mức 100% trong tuần này.</span>' +
              "</div>" +
              '<a class="btn btn-outline-primary btn-sm" href="student-quick-review.html">Ôn tự do</a>' +
            "</div>" +
          "</div>";
        return;
      }

      var worst = decaying[0];
      var rest = decaying.slice(1, 4);

      host.innerHTML =
        '<div class="sdash-sec-head">' +
          '<div class="d-flex align-items-center gap-2">' +
            '<h2 class="sdash-sec-title mb-0">Flashcard đang giảm % trí nhớ</h2>' +
            '<span class="badge badge--warning">' + decaying.length + " thẻ</span>" +
          "</div>" +
          '<a class="btn btn-primary btn-sm" href="student-quick-review.html?due=1">Ôn nhanh 60s</a>' +
        "</div>" +
        '<div class="card">' +
          '<div class="card-body d-flex flex-column gap-3">' +
            /* Thẻ đang giảm % nhất */
            '<div class="p-3 rounded-3 border bg-body-tertiary d-flex flex-wrap justify-content-between align-items-center gap-3">' +
              '<div class="d-flex flex-column gap-1 flex-grow-1" style="min-width: 220px;">' +
                '<div class="d-flex flex-wrap align-items-center gap-2">' +
                  '<span class="badge badge--error">Giảm % nhiều nhất</span>' +
                  '<span class="badge badge--info">' + S.esc(chapterShortName(worst.q.chapter).split("•")[0].trim()) + "</span>" +
                  '<span class="badge ' + worst.info.cls + '">' + S.esc(worst.info.badgeText) + "</span>" +
                "</div>" +
                '<div class="fw-semibold">' + S.esc(worst.q.question) + "</div>" +
                '<div class="d-flex align-items-center gap-2" style="max-width: 300px;">' +
                  '<div class="progress flex-grow-1" style="height: 8px; background-color: rgba(148,163,184,0.22); border-radius: 999px; overflow: hidden;"><div class="progress-bar" style="width:' + worst.info.pct + "%; height:100%; background-color:" + worst.info.barColor + '; border-radius:999px;"></div></div>' +
                  '<span class="small mono fw-semibold" style="color:' + worst.info.barColor + ';">' + worst.info.pct + "%</span>" +
                "</div>" +
              "</div>" +
              '<a class="btn btn-primary btn-sm" href="student-quick-review.html?ch=' + encodeURIComponent(worst.q.chapter || "all") + "&qid=" + encodeURIComponent(worst.q.id) + '">Ôn ngay thẻ này →</a>' +
            "</div>" +
            /* Danh sách dạng list các thẻ đang giảm khác */
            (rest.length
              ? '<div class="list-group list-group-flush">' +
                  rest.map(function (item) {
                    return (
                      '<a class="list-group-item list-group-item-action bg-transparent px-0 py-2 d-flex flex-wrap justify-content-between align-items-center gap-2 text-decoration-none" href="student-quick-review.html?ch=' + encodeURIComponent(item.q.chapter || "all") + "&qid=" + encodeURIComponent(item.q.id) + '">' +
                        '<div class="d-flex flex-column gap-1 flex-grow-1" style="min-width: 220px;">' +
                          '<div class="small fw-semibold">' + S.esc(item.q.question) + "</div>" +
                          '<div class="d-flex align-items-center gap-2">' +
                            '<span class="badge badge--neutral">' + S.esc(chapterShortName(item.q.chapter).split("•")[0].trim()) + "</span>" +
                            '<div class="progress" style="width: 110px; height: 7px; background-color: rgba(148,163,184,0.22); border-radius: 999px; overflow: hidden;"><div class="progress-bar" style="width:' + item.info.pct + "%; height:100%; background-color:" + item.info.barColor + '; border-radius:999px;"></div></div>' +
                            '<span class="small mono fw-semibold" style="color:' + item.info.barColor + ';">' + item.info.pct + "% (-" + item.info.decayed + "%)</span>" +
                          "</div>" +
                        "</div>" +
                        '<span class="small text-primary flex-shrink-0">Ôn ngay →</span>' +
                      "</a>"
                    );
                  }).join("") +
                "</div>"
              : "") +
          "</div>" +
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

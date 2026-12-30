/* ============================================================
   TinHocPortal — review-engine.js
   Động cơ lặp lại ngắt quãng (1 → 3 → 7 → 14 → 30 ngày),
   ma trận Hypercorrection (Mức tự tin 1–5 × Kết quả × Hệ số gợi ý),
   lưu localStorage riêng (tinhocportal_review_state_v1) và
   đồng bộ hai chiều với window.THPDeepCS (không sửa deep-cs.js).
   ============================================================ */
(function (global) {
  "use strict";

  var STORAGE_KEY = "tinhocportal_review_state_v1";
  var INTERVALS = [1, 3, 7, 14, 30];
  var MS_PER_DAY = 86400000;
  var HINT_FACTORS = { 0: 1.0, 1: 0.7, 2: 0.4 };

  function clamp(num, min, max) {
    return Math.max(min, Math.min(max, num));
  }

  function safeReadStorage() {
    try {
      if (!global.localStorage) return {};
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function safeWriteStorage(obj) {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
      }
    } catch (e) {}
  }

  function getBank() {
    return Array.isArray(global.REVIEW_BANK) ? global.REVIEW_BANK : [];
  }

  function getCardById(cardId) {
    var bank = getBank();
    for (var i = 0; i < bank.length; i++) {
      if (bank[i] && bank[i].cardId === cardId) return bank[i];
    }
    return null;
  }

  function getCardsForLesson(lessonCode) {
    if (!lessonCode) return [];
    var code = String(lessonCode).trim();
    return getBank().filter(function (c) {
      return c && c.lessonCode === code;
    });
  }

  function hasLessonCards(lessonCode) {
    return getCardsForLesson(lessonCode).length > 0;
  }

  function createDefaultCardState(nowMs) {
    var baseMs = typeof nowMs === "number" ? nowMs : Date.now();
    return {
      intervalDays: 1,
      reviewCount: 0,
      mastery: 0,
      dueAt: new Date(baseMs).toISOString(),
      lastMode: null,
      lastConfidence: null,
      lastOutcome: null,
      streak: 0
    };
  }

  function normalizeCardState(raw) {
    var base = createDefaultCardState();
    if (!raw || typeof raw !== "object") return base;
    var iv = Number(raw.intervalDays);
    base.intervalDays = INTERVALS.indexOf(iv) !== -1 ? iv : 1;
    base.reviewCount = Math.max(0, Math.round(Number(raw.reviewCount) || 0));
    base.mastery = clamp(Math.round(Number(raw.mastery) || 0), 0, 100);
    base.dueAt = (typeof raw.dueAt === "string" && !isNaN(Date.parse(raw.dueAt)))
      ? raw.dueAt
      : base.dueAt;
    base.lastMode = raw.lastMode ? String(raw.lastMode) : null;
    var conf = Number(raw.lastConfidence);
    base.lastConfidence = (conf >= 1 && conf <= 5) ? Math.round(conf) : null;
    base.lastOutcome = (raw.lastOutcome === "correct" || raw.lastOutcome === "wrong" || raw.lastOutcome === "hypercorrection")
      ? raw.lastOutcome
      : null;
    base.streak = Math.max(0, Math.round(Number(raw.streak) || 0));
    return base;
  }

  function loadAllStates() {
    var raw = safeReadStorage();
    var out = {};
    Object.keys(raw).forEach(function (cardId) {
      out[cardId] = normalizeCardState(raw[cardId]);
    });
    return out;
  }

  function getCardState(cardId) {
    var all = safeReadStorage();
    return normalizeCardState(all[cardId]);
  }

  function saveCardState(cardId, nextState) {
    var all = safeReadStorage();
    var normalized = normalizeCardState(nextState);
    all[cardId] = normalized;
    safeWriteStorage(all);
    return normalized;
  }

  function getHintFactor(hintLevel) {
    var lvl = clamp(Math.round(Number(hintLevel) || 0), 0, 2);
    return HINT_FACTORS[lvl] !== undefined ? HINT_FACTORS[lvl] : 1.0;
  }

  function getNextInterval(currentDays) {
    var idx = INTERVALS.indexOf(currentDays);
    if (idx === -1) return INTERVALS[0];
    return INTERVALS[Math.min(INTERVALS.length - 1, idx + 1)];
  }

  function pickRecommendedMode(card, state, availableModes) {
    var st = state ? normalizeCardState(state) : getCardState(card && card.cardId);
    var modesObj = (card && card.modes) ? card.modes : {};
    var allModes = ["match", "cloze", "pipeline", "spot_error", "rapid_contrast", "feynman"];
    var allowed = Array.isArray(availableModes) && availableModes.length
      ? availableModes
      : allModes;

    function isCardModeAvailable(m) {
      if (allowed.indexOf(m) === -1) return false;
      if (m === "feynman") {
        return Boolean(card && card.feynmanPrompt && card.feynmanRef);
      }
      return Boolean(modesObj[m]);
    }

    var preferred;
    if (st.intervalDays <= 1) {
      preferred = ["match", "rapid_contrast"];
    } else if (st.intervalDays <= 3) {
      preferred = ["cloze", "pipeline"];
    } else if (st.intervalDays <= 7) {
      preferred = ["spot_error"];
    } else {
      preferred = ["cloze", "feynman"];
    }

    var candidates = preferred.filter(isCardModeAvailable);
    if (!candidates.length) {
      candidates = allModes.filter(isCardModeAvailable);
    }
    if (!candidates.length) return allowed[0] || "match";

    if (candidates.length > 1 && st.lastMode && candidates.indexOf(st.lastMode) !== -1) {
      for (var i = 0; i < candidates.length; i++) {
        if (candidates[i] !== st.lastMode) return candidates[i];
      }
    }
    return candidates[0];
  }

  function computeReviewOutcome(prevState, params) {
    var prev = normalizeCardState(prevState);
    var conf = clamp(Math.round(Number(params.confidence) || 3), 1, 5);
    var isCorrect = Boolean(params.isCorrect);
    var hintLevel = clamp(Math.round(Number(params.hintLevel) || 0), 0, 2);
    var hintFactor = typeof params.hintFactor === "number"
      ? clamp(params.hintFactor, 0.4, 1.0)
      : getHintFactor(hintLevel);
    var mode = params.mode ? String(params.mode) : (prev.lastMode || "match");
    var nowMs = typeof params.nowMs === "number" ? params.nowMs : Date.now();

    var nextInterval = prev.intervalDays;
    var masteryDelta = 0;
    var nextStreak = prev.streak;
    var outcome = "correct";
    var badgeLabel = "";
    var headline = "";
    var requeueEnd = false;

    if (!isCorrect && conf >= 4) {
      // Hypercorrection Effect: tự tin cao (4–5) nhưng sai
      outcome = "hypercorrection";
      badgeLabel = "Bẫy tự tin!";
      headline = "Bẫy tự tin! Tự tin " + conf + "/5 nhưng chưa chính xác — đặt lại chu kỳ 1 ngày và xếp ôn cuối phiên.";
      nextInterval = 1;
      masteryDelta = -12;
      nextStreak = 0;
      requeueEnd = true;
    } else if (!isCorrect) {
      // Tự tin 1–3 & sai
      outcome = "wrong";
      badgeLabel = "Cần củng cố";
      headline = "Chưa chính xác — đã đặt lại chu kỳ 1 ngày để bạn gặp lại sớm.";
      nextInterval = 1;
      masteryDelta = -5;
      nextStreak = 0;
      requeueEnd = true;
    } else if (conf <= 2) {
      // Tự tin 1–2 & đúng
      outcome = "correct";
      badgeLabel = "Bạn nhớ tốt hơn mình tưởng!";
      headline = "Bạn nhớ tốt hơn mình tưởng! Đã giữ đà tiến độ và củng cố thận trọng.";
      masteryDelta = Math.round(14 * hintFactor);
      if (hintFactor >= 1.0 && prev.intervalDays === 1) {
        nextInterval = 3;
      } else {
        nextInterval = prev.intervalDays;
      }
      nextStreak = hintFactor >= 1.0 ? prev.streak + 1 : 0;
    } else {
      // Tự tin 3–5 & đúng (áp dụng hệ số gợi ý 1.0 / 0.7 / 0.4)
      outcome = "correct";
      if (hintFactor >= 0.99) {
        badgeLabel = "Nhớ vững • 100%";
        nextInterval = getNextInterval(prev.intervalDays);
        masteryDelta = 22;
        nextStreak = prev.streak + 1;
        headline = "Chính xác không dùng gợi ý (hệ số 100%) — nâng chu kỳ lên +" + nextInterval + " ngày.";
      } else if (hintFactor >= 0.69) {
        badgeLabel = "Đúng có gợi ý • 70%";
        nextInterval = prev.intervalDays;
        masteryDelta = 12;
        nextStreak = 0;
        headline = "Chính xác với Gợi ý 1 (hệ số 70%) — giữ mốc +" + nextInterval + " ngày để ôn chắc hơn.";
      } else {
        badgeLabel = "Hoàn thành • 40%";
        nextInterval = prev.intervalDays;
        masteryDelta = 5;
        nextStreak = 0;
        headline = "Hoàn thành với Gợi ý 2 (hệ số 40%) — giữ mốc +" + nextInterval + " ngày.";
      }
    }

    var nextMastery = clamp(prev.mastery + masteryDelta, 0, 100);
    var actualDelta = nextMastery - prev.mastery;
    var nextDueAt = new Date(nowMs + nextInterval * MS_PER_DAY).toISOString();

    var nextState = {
      intervalDays: nextInterval,
      reviewCount: prev.reviewCount + 1,
      mastery: nextMastery,
      dueAt: nextDueAt,
      lastMode: mode,
      lastConfidence: conf,
      lastOutcome: outcome,
      streak: nextStreak
    };

    return {
      prevState: prev,
      state: nextState,
      outcome: outcome,
      isCorrect: isCorrect,
      confidence: conf,
      hintLevel: hintLevel,
      hintFactor: hintFactor,
      masteryDelta: actualDelta,
      badgeLabel: badgeLabel,
      headline: headline,
      requeueEnd: requeueEnd
    };
  }

  function recordReview(cardId, params) {
    var prev = getCardState(cardId);
    var result = computeReviewOutcome(prev, params || {});
    saveCardState(cardId, result.state);
    result.cardId = cardId;
    return result;
  }

  /**
   * Quy tắc gộp trạng thái nhiều thẻ nguyên tử (ví dụ <lessonId>a + <lessonId>b)
   * thành 1 bản tóm tắt duy nhất cho lessonCode trên .recall-card:
   *  - intervalDays: MIN của các thẻ con (thẻ yếu nhất quyết định mốc ôn bài)
   *  - mastery: Trung bình làm tròn (AVG) của tất cả thẻ con
   *  - reviewCount: Tổng số lượt ôn của các thẻ con
   *  - dueAt: Mốc sớm nhất (MIN) trong các thẻ con
   *  - isDue: true nếu chưa ôn hết thẻ con, hoặc có thẻ đến hạn / hypercorrection
   *  - hasHypercorrection: true nếu có ít nhất 1 thẻ vừa dính "Bẫy tự tin!"
   */
  function getLessonSummary(lessonCode, nowMs) {
    var cards = getCardsForLesson(lessonCode);
    var now = typeof nowMs === "number" ? nowMs : Date.now();
    if (!cards.length) return null;

    var states = cards.map(function (c) {
      return { card: c, state: getCardState(c.cardId) };
    });

    var masterySum = 0;
    var minInterval = Infinity;
    var totalReviews = 0;
    var earliestDueMs = Infinity;
    var hasHyper = false;
    var allReviewed = true;
    var allHealthy = true;

    states.forEach(function (entry) {
      var st = entry.state;
      masterySum += st.mastery;
      if (st.intervalDays < minInterval) minInterval = st.intervalDays;
      totalReviews += st.reviewCount;
      var dueMs = Date.parse(st.dueAt);
      if (!isNaN(dueMs) && dueMs < earliestDueMs) earliestDueMs = dueMs;
      if (st.reviewCount === 0) allReviewed = false;
      if (st.lastOutcome === "hypercorrection") {
        hasHyper = true;
        allHealthy = false;
      } else if (st.lastOutcome === "wrong") {
        allHealthy = false;
      }
    });

    var avgMastery = Math.round(masterySum / states.length);
    if (!isFinite(minInterval)) minInterval = 1;
    var dueAtIso = isFinite(earliestDueMs) ? new Date(earliestDueMs).toISOString() : new Date(now).toISOString();
    var isDue = !allReviewed || hasHyper || (isFinite(earliestDueMs) && now >= earliestDueMs);

    return {
      lessonCode: lessonCode,
      cardCount: cards.length,
      reviewedCardsCount: states.filter(function (e) { return e.state.reviewCount > 0; }).length,
      allReviewed: allReviewed,
      allHealthy: allReviewed && allHealthy,
      intervalDays: minInterval,
      mastery: avgMastery,
      reviewCount: totalReviews,
      dueAt: dueAtIso,
      isDue: isDue,
      hasHypercorrection: hasHyper,
      cards: states
    };
  }

  /**
   * Đồng bộ kết quả ôn thẻ con sang window.THPDeepCS (không sửa deep-cs.js).
   * Dùng đúng public API:
   *  - THPDeepCS.scheduleRecall(lessonId, meta)
   *  - THPDeepCS.completeRecallReview(lessonId, confidence1to5, isCorrect, meta)
   *  - THPDeepCS.masterBreakpoint(lessonId)
   */
  function syncLessonToDeepCS(lessonCode, reviewResult, cardMeta) {
    var D = global.THPDeepCS;
    if (!D || !lessonCode || !reviewResult) return null;

    var card = cardMeta || getCardById(reviewResult.cardId) || {};
    var summary = getLessonSummary(lessonCode);
    var chapterId = card.chapterId || (String(lessonCode).split("-")[0] || "");
    var lessonTitle = card.lessonTitle || lessonCode;

    if (typeof D.scheduleRecall === "function") {
      D.scheduleRecall(lessonCode, {
        chapterId: chapterId,
        lessonTitle: lessonTitle,
        priority: (summary && summary.hasHypercorrection) ? "high" : "normal"
      });
    }

    var syncRes = null;
    if (typeof D.completeRecallReview === "function") {
      var modeLabelMap = {
        match: "Nối cặp",
        cloze: "Điền chỗ trống",
        pipeline: "Lắp quy trình",
        spot_error: "Bắt lỗi",
        rapid_contrast: "Phản xạ nhanh",
        feynman: "Mini-Feynman"
      };
      var lastM = (reviewResult.state && reviewResult.state.lastMode) || "match";
      var modeLabel = modeLabelMap[lastM] || lastM;
      syncRes = D.completeRecallReview(
        lessonCode,
        reviewResult.confidence,
        reviewResult.isCorrect,
        {
          chapterId: chapterId,
          lessonTitle: lessonTitle,
          prompt: "[" + (card.cardId || lessonCode) + " • " + modeLabel + "] " + (card.concept || ""),
          predicted: reviewResult.isCorrect
            ? ("Hoàn thành đúng (hệ số " + Math.round(reviewResult.hintFactor * 100) + "%)")
            : ("Chưa chính xác ở " + (card.cardId || lessonCode)),
          actual: card.concept || lessonTitle,
          explain: card.explanation || "",
          source: "spaced-recall-game"
        }
      );
    }

    if (summary && summary.allHealthy && typeof D.masterBreakpoint === "function") {
      D.masterBreakpoint(lessonCode);
    }

    return syncRes;
  }

  function getDueCardQueue(nowMs) {
    var now = typeof nowMs === "number" ? nowMs : Date.now();
    return getBank()
      .map(function (card) {
        var st = getCardState(card.cardId);
        var dueMs = Date.parse(st.dueAt);
        var isDue = st.reviewCount === 0 || st.lastOutcome === "hypercorrection" || (!isNaN(dueMs) && now >= dueMs);
        return { card: card, state: st, isDue: isDue };
      })
      .sort(function (a, b) {
        var aHyper = a.state.lastOutcome === "hypercorrection" ? 0 : 1;
        var bHyper = b.state.lastOutcome === "hypercorrection" ? 0 : 1;
        if (aHyper !== bHyper) return aHyper - bHyper;
        if (a.isDue !== b.isDue) return a.isDue ? -1 : 1;
        return a.state.mastery - b.state.mastery;
      });
  }

  function shuffleList(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  /**
   * Dựng lượt "Ôn nhanh 2 phút" trộn tối đa maxCount thẻ (mặc định 3).
   * Ưu tiên thẻ đến hạn / Bẫy tự tin và xen kẽ mỗi bài tối đa 1 thẻ khác nhau
   * (Interleaving đa bài); nếu tổng số bài ít hơn maxCount thì lấp thêm thẻ còn lại.
   */
  function buildQuickReviewSession(maxCount, nowMs) {
    var limit = Math.max(1, Number(maxCount) || 3);
    var queue = getDueCardQueue(nowMs);
    var dueOnly = queue.filter(function (item) { return item.isDue; });
    var pool = dueOnly.length >= limit ? dueOnly : queue;

    var picked = [];
    var pickedCardIds = {};
    var usedLessons = {};

    // Lượt 1: ưu tiên tối đa 1 thẻ cho mỗi lessonCode để tăng xen kẽ đa bài
    for (var i = 0; i < pool.length && picked.length < limit; i++) {
      var cand = pool[i];
      var code = cand.card.lessonCode || cand.card.cardId;
      if (!usedLessons[code]) {
        picked.push(cand);
        pickedCardIds[cand.card.cardId] = true;
        usedLessons[code] = true;
      }
    }

    // Lượt 2: nếu còn thiếu slot (do ít bài), lấp thêm từ pool đã sắp ưu tiên
    for (var j = 0; j < pool.length && picked.length < limit; j++) {
      var extra = pool[j];
      if (!pickedCardIds[extra.card.cardId]) {
        picked.push(extra);
        pickedCardIds[extra.card.cardId] = true;
      }
    }

    return shuffleList(picked).map(function (item) { return item.card; });
  }

  global.ReviewEngine = {
    STORAGE_KEY: STORAGE_KEY,
    INTERVALS: INTERVALS,
    getBank: getBank,
    getCardById: getCardById,
    getCardsForLesson: getCardsForLesson,
    hasLessonCards: hasLessonCards,
    loadAllStates: loadAllStates,
    getCardState: getCardState,
    saveCardState: saveCardState,
    getHintFactor: getHintFactor,
    pickRecommendedMode: pickRecommendedMode,
    computeReviewOutcome: computeReviewOutcome,
    recordReview: recordReview,
    getLessonSummary: getLessonSummary,
    syncLessonToDeepCS: syncLessonToDeepCS,
    getDueCardQueue: getDueCardQueue,
    buildQuickReviewSession: buildQuickReviewSession
  };
})(window);

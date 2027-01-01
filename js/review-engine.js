/* ============================================================
   TinHocPortal — review-engine.js
   Động cơ lặp lại ngắt quãng (1 → 3 → 7 → 14 → 30 ngày),
   ma trận Hypercorrection, lưu localStorage riêng và đồng bộ DeepCS.
   ============================================================ */
(function (global) {
  "use strict";

  var STORAGE_KEY = "tinhocportal_review_state_v1";
  var INTERVALS = [1, 3, 7, 14, 30];
  var MS_PER_DAY = 86400000;
  var HINT_FACTORS = { 0: 1.0, 1: 0.7, 2: 0.4 };
  var ROUTES = {
    "wrong-5": { track: "hypercorrection", cardUI: "trap_spotlight", lockUnderstood: true, nextGame: "spot_error", followUpGame: "rapid_contrast", priority: 100, boxAction: "reset1", in60s: true, label: "Bẫy tự tin cực mạnh" },
    "wrong-4": { track: "hypercorrection", cardUI: "trap_spotlight", lockUnderstood: false, nextGame: "spot_error", priority: 90, boxAction: "reset1", in60s: true, label: "Bẫy tự tin" },
    "wrong-3": { track: "boundary_sharpen", cardUI: "twin_diff", lockUnderstood: false, nextGame: "rapid_contrast", priority: 80, boxAction: "reset1", in60s: true, label: "Dễ nhầm ranh giới" },
    "wrong-2": { track: "rebuild_base", cardUI: "micro_fix", lockUnderstood: false, nextGame: "cloze_wordbank", priority: 70, boxAction: "reset1", in60s: true, label: "Xây lại nền" },
    "wrong-1": { track: "rebuild_base", cardUI: "micro_fix", showLessonLink: true, lockUnderstood: false, nextGame: "match", priority: 65, boxAction: "reset1", in60s: true, label: "Cần ôn gốc" },
    "correct-1": { track: "lucky_guess", cardUI: "one_tap_reason", lockUnderstood: false, nextGame: "cloze_free", priority: 60, boxAction: "keep1", in60s: true, label: "Đoán trúng • Cần chốt" },
    "correct-2": { track: "lucky_guess", cardUI: "one_tap_reason", lockUnderstood: false, nextGame: "pipeline", priority: 50, boxAction: "set2", in60s: true, label: "Nhớ chưa chắc" },
    "correct-3": { track: "boundary_sharpen", cardUI: "twin_diff", lockUnderstood: false, nextGame: "rapid_contrast", priority: 40, boxAction: "keep", in60s: false, label: "Tách khái niệm" },
    "correct-4": { track: "mastery_pack", cardUI: "cheat_sheet_pin", lockUnderstood: false, nextGame: "feynman", priority: 15, boxAction: "up1", in60s: false, label: "Vững kiến thức" },
    "correct-5": { track: "mastery_pack", cardUI: "cheat_sheet_pin", lockUnderstood: false, nextGame: "none", fallbackGame: "feynman", priority: 5, boxAction: "up2", in60s: false, label: "Thành thạo" }
  };

  function clamp(num, min, max) { return Math.max(min, Math.min(max, num)); }
  function safeReadStorage() {
    try {
      if (!global.localStorage) return {};
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch (e) { return {}; }
  }
  function safeWriteStorage(obj) {
    try { if (global.localStorage) global.localStorage.setItem(STORAGE_KEY, JSON.stringify(obj)); } catch (e) {}
  }
  function getBank() { return Array.isArray(global.REVIEW_BANK) ? global.REVIEW_BANK : []; }
  function getCardById(cardId) {
    var bank = getBank();
    for (var i = 0; i < bank.length; i++) if (bank[i] && bank[i].cardId === cardId) return bank[i];
    return null;
  }
  function getCardsForLesson(lessonCode) {
    if (!lessonCode) return [];
    var code = String(lessonCode).trim();
    return getBank().filter(function (c) { return c && c.lessonCode === code; });
  }
  function hasLessonCards(lessonCode) { return getCardsForLesson(lessonCode).length > 0; }
  function createDefaultCardState(nowMs) {
    var baseMs = typeof nowMs === "number" ? nowMs : Date.now();
    return { intervalDays: 1, reviewCount: 0, mastery: 0, dueAt: new Date(baseMs).toISOString(), lastMode: null, lastConfidence: null, lastOutcome: null, streak: 0,
      leitnerBox: 1, track: null, cardUI: null, priority: 0, nextGame: null, lastReason: null, pinnedCheatSheet: false, lockedUntilFix: false };
  }
  function normalizeCardState(raw) {
    var base = createDefaultCardState();
    if (!raw || typeof raw !== "object") return base;
    var iv = Number(raw.intervalDays);
    base.intervalDays = INTERVALS.indexOf(iv) !== -1 ? iv : 1;
    base.reviewCount = Math.max(0, Math.round(Number(raw.reviewCount) || 0));
    base.mastery = clamp(Math.round(Number(raw.mastery) || 0), 0, 100);
    base.dueAt = typeof raw.dueAt === "string" && !isNaN(Date.parse(raw.dueAt)) ? raw.dueAt : base.dueAt;
    base.lastMode = raw.lastMode ? String(raw.lastMode) : null;
    var conf = Number(raw.lastConfidence);
    base.lastConfidence = conf >= 1 && conf <= 5 ? Math.round(conf) : null;
    base.lastOutcome = raw.lastOutcome === "correct" || raw.lastOutcome === "wrong" || raw.lastOutcome === "hypercorrection" ? raw.lastOutcome : null;
    base.streak = Math.max(0, Math.round(Number(raw.streak) || 0));
    base.leitnerBox = clamp(Math.round(Number(raw.leitnerBox) || 1), 1, 5);
    base.track = typeof raw.track === "string" ? raw.track : null;
    base.cardUI = typeof raw.cardUI === "string" ? raw.cardUI : null;
    base.priority = Number.isFinite(Number(raw.priority)) ? Number(raw.priority) : 0;
    base.nextGame = typeof raw.nextGame === "string" ? raw.nextGame : null;
    base.lastReason = typeof raw.lastReason === "string" ? raw.lastReason : null;
    base.pinnedCheatSheet = raw.pinnedCheatSheet === true;
    base.lockedUntilFix = raw.lockedUntilFix === true;
    return base;
  }
  function loadAllStates() {
    var raw = safeReadStorage(), out = {};
    Object.keys(raw).forEach(function (cardId) { out[cardId] = normalizeCardState(raw[cardId]); });
    return out;
  }
  function getCardState(cardId) { return normalizeCardState(safeReadStorage()[cardId]); }
  function saveCardState(cardId, nextState) {
    var all = safeReadStorage(), normalized = normalizeCardState(nextState);
    all[cardId] = normalized; safeWriteStorage(all); return normalized;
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
  function routeByCalibration(isCorrect, confidence) {
    var conf = clamp(Math.round(Number(confidence) || 1), 1, 5);
    return Object.assign({}, ROUTES[(isCorrect ? "correct-" : "wrong-") + conf]);
  }
  function resolveGameModeForCard(card, desiredGame, availableModes) {
    var allModes = ["match", "cloze", "pipeline", "spot_error", "rapid_contrast", "feynman"];
    var allowed = Array.isArray(availableModes) && availableModes.length ? availableModes : allModes;
    var modes = card && card.modes ? card.modes : {};
    function available(mode) {
      if (allowed.indexOf(mode) === -1) return false;
      if (mode === "feynman") return Boolean(card && card.feynmanPrompt && card.feynmanRef);
      return Boolean(modes[mode]);
    }
    var mapped = desiredGame === "cloze_wordbank" || desiredGame === "cloze_free" ? "cloze" : desiredGame;
    if (mapped !== "none" && available(mapped)) return { mode: mapped, showWordBank: desiredGame === "cloze_wordbank" };
    var fallback = ["rapid_contrast", "spot_error", "cloze", "match", "pipeline", "feynman"].filter(available);
    return { mode: fallback[0] || allowed[0] || "match", showWordBank: true };
  }
  function pickRecommendedMode(card, state, availableModes) {
    var st = state ? normalizeCardState(state) : getCardState(card && card.cardId);
    if (st.nextGame) return resolveGameModeForCard(card, st.nextGame, availableModes).mode;
    var preferred = st.intervalDays <= 1 ? ["match", "rapid_contrast"] : st.intervalDays <= 3 ? ["cloze", "pipeline"] : st.intervalDays <= 7 ? ["spot_error"] : ["cloze", "feynman"];
    var resolved = resolveGameModeForCard(card, preferred[0], availableModes);
    if (resolved.mode !== preferred[0]) {
      var options = preferred.concat(["match", "rapid_contrast", "cloze", "pipeline", "spot_error", "feynman"]);
      for (var i = 0; i < options.length; i++) {
        var candidate = resolveGameModeForCard(card, options[i], availableModes).mode;
        if (candidate && candidate !== "none") return candidate;
      }
    }
    return resolved.mode;
  }
  function computeReviewOutcome(prevState, params) {
    params = params || {};
    var prev = normalizeCardState(prevState);
    var conf = clamp(Math.round(Number(params.confidence) || 3), 1, 5);
    var isCorrect = Boolean(params.isCorrect), route = routeByCalibration(isCorrect, conf);
    var hintLevel = clamp(Math.round(Number(params.hintLevel) || 0), 0, 2);
    var hintFactor = typeof params.hintFactor === "number" ? clamp(params.hintFactor, 0.4, 1.0) : getHintFactor(hintLevel);
    var mode = params.mode ? String(params.mode) : (prev.lastMode || "match");
    var nowMs = typeof params.nowMs === "number" ? params.nowMs : Date.now();
    var nextBox = prev.leitnerBox;
    if (route.boxAction === "reset1") nextBox = 1;
    else if (route.boxAction === "keep1") nextBox = 1;
    else if (route.boxAction === "set2") nextBox = 2;
    else if (route.boxAction === "up1") nextBox = Math.min(5, prev.leitnerBox + 1);
    else if (route.boxAction === "up2") nextBox = Math.min(5, prev.leitnerBox + 2);
    var nextInterval = INTERVALS[nextBox - 1];
    var masteryDelta = isCorrect ? (conf >= 4 ? 22 : conf === 3 ? 12 : 5) : (conf >= 4 ? -12 : -5);
    masteryDelta = Math.round(masteryDelta * (isCorrect ? hintFactor : 1));
    var nextMastery = clamp(prev.mastery + masteryDelta, 0, 100);
    var outcome = !isCorrect && conf >= 4 ? "hypercorrection" : (isCorrect ? "correct" : "wrong");
    var badgeLabel = route.label;
    var headline = isCorrect ? "Chính xác — " + route.label + "." : "Chưa chính xác — " + route.label + "; đã đặt lại chu kỳ ôn.";
    var state = { intervalDays: nextInterval, reviewCount: prev.reviewCount + 1, mastery: nextMastery,
      dueAt: new Date(nowMs + nextInterval * MS_PER_DAY).toISOString(), lastMode: mode, lastConfidence: conf,
      lastOutcome: outcome, streak: isCorrect ? prev.streak + 1 : 0, leitnerBox: nextBox, track: route.track,
      cardUI: route.cardUI, priority: route.priority, nextGame: route.nextGame, lastReason: prev.lastReason,
      pinnedCheatSheet: prev.pinnedCheatSheet, lockedUntilFix: route.lockUnderstood };
    return { prevState: prev, state: state, outcome: outcome, isCorrect: isCorrect, confidence: conf, hintLevel: hintLevel,
      hintFactor: hintFactor, masteryDelta: nextMastery - prev.mastery, badgeLabel: badgeLabel, headline: headline,
      requeueEnd: !isCorrect, route: route };
  }
  function recordReview(cardId, params) {
    var result = computeReviewOutcome(getCardState(cardId), params || {});
    saveCardState(cardId, result.state); result.cardId = cardId; return result;
  }
  function getLessonSummary(lessonCode, nowMs) {
    var cards = getCardsForLesson(lessonCode), now = typeof nowMs === "number" ? nowMs : Date.now();
    if (!cards.length) return null;
    var states = cards.map(function (c) { return { card: c, state: getCardState(c.cardId) }; });
    var masterySum = 0, minInterval = Infinity, totalReviews = 0, earliestDueMs = Infinity, hasHyper = false, allReviewed = true, allHealthy = true;
    states.forEach(function (entry) {
      var st = entry.state, dueMs = Date.parse(st.dueAt); masterySum += st.mastery;
      if (st.intervalDays < minInterval) minInterval = st.intervalDays;
      totalReviews += st.reviewCount;
      if (!isNaN(dueMs) && dueMs < earliestDueMs) earliestDueMs = dueMs;
      if (st.reviewCount === 0) allReviewed = false;
      if (st.lastOutcome === "hypercorrection") { hasHyper = true; allHealthy = false; }
      else if (st.lastOutcome === "wrong") allHealthy = false;
    });
    var avgMastery = Math.round(masterySum / states.length);
    if (!isFinite(minInterval)) minInterval = 1;
    var dueAtIso = isFinite(earliestDueMs) ? new Date(earliestDueMs).toISOString() : new Date(now).toISOString();
    return { lessonCode: lessonCode, cardCount: cards.length, reviewedCardsCount: states.filter(function (e) { return e.state.reviewCount > 0; }).length,
      allReviewed: allReviewed, allHealthy: allReviewed && allHealthy, intervalDays: minInterval, mastery: avgMastery,
      reviewCount: totalReviews, dueAt: dueAtIso, isDue: !allReviewed || hasHyper || (isFinite(earliestDueMs) && now >= earliestDueMs),
      hasHypercorrection: hasHyper, cards: states };
  }
  function syncLessonToDeepCS(lessonCode, reviewResult, cardMeta) {
    var D = global.THPDeepCS;
    if (!D || !lessonCode || !reviewResult) return null;
    var card = cardMeta || getCardById(reviewResult.cardId) || {}, summary = getLessonSummary(lessonCode);
    var chapterId = card.chapterId || (String(lessonCode).split("-")[0] || ""), lessonTitle = card.lessonTitle || lessonCode;
    if (typeof D.scheduleRecall === "function") D.scheduleRecall(lessonCode, { chapterId: chapterId, lessonTitle: lessonTitle, priority: summary && summary.hasHypercorrection ? "high" : "normal" });
    var syncRes = null;
    if (typeof D.completeRecallReview === "function") {
      var modeLabelMap = { match: "Nối cặp", cloze: "Điền chỗ trống", pipeline: "Lắp quy trình", spot_error: "Bắt lỗi", rapid_contrast: "Phản xạ nhanh", feynman: "Mini-Feynman" };
      var lastM = reviewResult.state && reviewResult.state.lastMode || "match", modeLabel = modeLabelMap[lastM] || lastM;
      var predicted = reviewResult.isCorrect ? "Hoàn thành đúng (hệ số " + Math.round(reviewResult.hintFactor * 100) + "%)" : (card.trapMyth || reviewResult.predictedText || card.concept || "Cần củng cố kiến thức của bài học");
      syncRes = D.completeRecallReview(lessonCode, reviewResult.confidence, reviewResult.isCorrect, {
        chapterId: chapterId, lessonTitle: lessonTitle, prompt: "[" + (card.cardId || lessonCode) + " • " + modeLabel + "] " + (card.concept || ""),
        predicted: predicted, actual: card.concept || lessonTitle, explain: card.explanation || "", source: "spaced-recall-game"
      });
    }
    if (summary && summary.allHealthy && typeof D.masterBreakpoint === "function") D.masterBreakpoint(lessonCode);
    return syncRes;
  }
  function getDueCardQueue(nowMs) {
    var now = typeof nowMs === "number" ? nowMs : Date.now();
    return getBank().map(function (card) {
      var st = getCardState(card.cardId), dueMs = Date.parse(st.dueAt);
      var isDue = st.reviewCount === 0 || st.lastOutcome === "hypercorrection" || (!isNaN(dueMs) && now >= dueMs);
      return { card: card, state: st, isDue: isDue };
    }).sort(function (a, b) {
      if (a.state.priority !== b.state.priority) return b.state.priority - a.state.priority;
      if (a.isDue !== b.isDue) return a.isDue ? -1 : 1;
      return a.state.mastery - b.state.mastery;
    });
  }
  function shuffleList(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), tmp = out[i]; out[i] = out[j]; out[j] = tmp; }
    return out;
  }
  function buildQuickReviewSession(maxCount, nowMs) {
    var limit = Math.max(1, Number(maxCount) || 4), queue = getDueCardQueue(nowMs), dueOnly = queue.filter(function (item) { return item.isDue; });
    var pool = dueOnly.length >= limit ? dueOnly : queue, picked = [], pickedIds = {}, usedLessons = {};
    for (var i = 0; i < pool.length && picked.length < limit; i++) {
      var cand = pool[i], code = cand.card.lessonCode || cand.card.cardId;
      if (!usedLessons[code]) { picked.push(cand); pickedIds[cand.card.cardId] = true; usedLessons[code] = true; }
    }
    for (var j = 0; j < pool.length && picked.length < limit; j++) {
      var extra = pool[j]; if (!pickedIds[extra.card.cardId]) { picked.push(extra); pickedIds[extra.card.cardId] = true; }
    }
    return shuffleList(picked).map(function (item) { return item.card; });
  }
  function toggleCheatSheetPin(cardId) {
    var state = getCardState(cardId); state.pinnedCheatSheet = !state.pinnedCheatSheet; saveCardState(cardId, state); return state.pinnedCheatSheet;
  }
  function getPinnedCheatSheetCards() {
    return getBank().filter(function (card) { return getCardState(card.cardId).pinnedCheatSheet; });
  }
  function saveCardReason(cardId, reason, note) {
    var state = getCardState(cardId), value = String(reason || "").trim();
    if (note) value += (value ? " — " : "") + String(note).trim();
    state.lastReason = value || null; return saveCardState(cardId, state);
  }
  global.ReviewEngine = {
    STORAGE_KEY: STORAGE_KEY, INTERVALS: INTERVALS, getBank: getBank, getCardById: getCardById,
    getCardsForLesson: getCardsForLesson, hasLessonCards: hasLessonCards, loadAllStates: loadAllStates,
    getCardState: getCardState, saveCardState: saveCardState, getHintFactor: getHintFactor,
    routeByCalibration: routeByCalibration, resolveGameModeForCard: resolveGameModeForCard,
    pickRecommendedMode: pickRecommendedMode, computeReviewOutcome: computeReviewOutcome,
    recordReview: recordReview, getLessonSummary: getLessonSummary, syncLessonToDeepCS: syncLessonToDeepCS,
    getDueCardQueue: getDueCardQueue, buildQuickReviewSession: buildQuickReviewSession,
    toggleCheatSheetPin: toggleCheatSheetPin, getPinnedCheatSheetCards: getPinnedCheatSheetCards,
    saveCardReason: saveCardReason
  };
})(window);

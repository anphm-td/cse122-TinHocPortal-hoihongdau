/* ============================================================
   TinHocPortal — results.js
   Đồng bộ kết quả học tập trực tiếp từ THPStore (bài thực hành đã nộp/chấm
   + lịch sử bài kiểm tra 5 chương & cuối kỳ) và tích hợp
   Nhật ký Ôn tập (Tự đánh giá, Câu dễ nhầm, Điểm cốt lõi, Ôn nhanh 60 giây).
   ============================================================ */
(function () {
  "use strict";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getMode() {
    if (window.THPTheme && typeof window.THPTheme.getLearningMode === "function") {
      return window.THPTheme.getLearningMode();
    }
    return document.documentElement.getAttribute("data-learning-mode") === "ocean" ? "ocean" : "standard";
  }

  function scoreClass(score, maxScore) {
    if (score === null || score === undefined) return "score-pill--muted";
    var norm10 = maxScore && maxScore !== 10 ? (score / maxScore) * 10 : score;
    if (norm10 >= 8.5) return "score-pill--success";
    if (norm10 >= 7.0) return "score-pill--sky";
    return "score-pill--warning";
  }

  function badgeClass(status) {
    if (status === "graded") return "badge--success";
    if (status === "pending") return "badge--info";
    if (status === "rejected") return "badge--error";
    return "badge--warning";
  }

  function getCurrentUser() {
    if (window.THPAuth) {
      if (typeof window.THPAuth.getCurrentUser === "function") {
        var u = window.THPAuth.getCurrentUser();
        if (u) return u;
      }
      if (typeof window.THPAuth.getSession === "function") {
        return window.THPAuth.getSession();
      }
    }
    return null;
  }

  function normStr(val) {
    return String(val || "").trim().toLowerCase();
  }

  function isValidScore(val) {
    if (val === null || val === undefined || val === "") return false;
    var n = Number(val);
    return typeof n === "number" && !isNaN(n) && isFinite(n);
  }

  function isDemoSv01(user) {
    if (!user) return false;
    return normStr(user.id) === "sv-01" || normStr(user.email) === "minhan@example.com";
  }

  function matchesUserSubmission(sub, user) {
    if (!sub || !user) return false;
    var uId = normStr(user.id);
    var uEmail = normStr(user.email);
    var uName = normStr(user.name);
    var sId = normStr(sub.studentId);
    var sEmail = normStr(sub.studentEmail || sub.email);
    var sName = normStr(sub.studentName);

    if (sId && uId) {
      if (sId === uId) return true;
      return false;
    }
    if (sEmail && uEmail) {
      return sEmail === uEmail;
    }
    if (!sId && !sEmail && sName && uName) {
      return sName === uName;
    }
    return false;
  }

  function matchesUserQuizRecord(rec, user) {
    if (!rec || !user) return false;
    var uId = normStr(user.id);
    var uEmail = normStr(user.email);
    var uName = normStr(user.name);
    var rId = normStr(rec.studentId || rec.userId);
    var rEmail = normStr(rec.studentEmail || rec.email);
    var rName = normStr(rec.studentName || rec.userName);

    if (rId || rEmail || rName) {
      if (rId && uId) return rId === uId;
      if (rEmail && uEmail) return rEmail === uEmail;
      if (!rId && !rEmail && rName && uName) return rName === uName;
      return false;
    }

    // Dữ liệu mẫu mặc định att-1 không gắn studentId chỉ thuộc về tài khoản demo sv-01,
    // KHÔNG bao giờ gán cho sv-full hay tài khoản mới!
    if (normStr(rec.id) === "att-1") {
      return isDemoSv01(user);
    }
    // Các bản ghi kiểm tra thực tế không gắn studentId (do phiên cũ lưu trực tiếp)
    return true;
  }

  function readRawQuizResults(S) {
    var collected = [];
    function absorb(raw) {
      if (!raw) return;
      if (Array.isArray(raw)) {
        raw.forEach(function (item) {
          if (item && typeof item === "object") collected.push(item);
        });
      } else if (typeof raw === "object") {
        Object.keys(raw).forEach(function (key) {
          var val = raw[key];
          if (!val) return;
          if (Array.isArray(val)) {
            val.forEach(function (item) {
              if (item && typeof item === "object") {
                var extra = /^quiz-/i.test(key) ? { quizId: item.quizId || key } : { studentId: item.studentId || key };
                collected.push(Object.assign(extra, item));
              }
            });
          } else if (typeof val === "object") {
            if (isValidScore(val.score) || val.quizId || val.chapterId) {
              collected.push(Object.assign({ quizId: val.quizId || (/^quiz-/i.test(key) ? key : undefined) }, val));
            } else {
              Object.keys(val).forEach(function (subKey) {
                var subVal = val[subKey];
                if (subVal && typeof subVal === "object" && (isValidScore(subVal.score) || subVal.quizId || subVal.chapterId)) {
                  collected.push(Object.assign({
                    studentId: subVal.studentId || key,
                    quizId: subVal.quizId || (/^quiz-/i.test(subKey) ? subKey : undefined)
                  }, subVal));
                }
              });
            }
          }
        });
      }
    }

    if (S && typeof S.load === "function") {
      try { absorb(S.load("quizResults")); } catch (e) {}
    }
    var lsKeys = ["thp_quiz_results_v2", "thp_quiz_results_v1", "thp_quiz_results", "quizResults"];
    lsKeys.forEach(function (k) {
      try {
        var rawStr = localStorage.getItem(k);
        if (rawStr) absorb(JSON.parse(rawStr));
      } catch (e) {}
    });
    return collected;
  }

  function normalizeQuizId(rec) {
    if (rec && rec.quizId) return String(rec.quizId).trim();
    var chId = String((rec && rec.chapterId) || "ch1").trim();
    if (chId === "final") return "quiz-final";
    if (/^quiz-/i.test(chId)) return chId;
    return "quiz-" + chId;
  }

  function collectUserQuizRecords(S, user) {
    if (!S || !user) return [];
    var rawResults = readRawQuizResults(S);
    var rawAttempts = S.load("quizAttempts") || [];
    var merged = [];
    var seen = {};

    function addRec(rec) {
      if (!rec || typeof rec !== "object") return;
      if (!matchesUserQuizRecord(rec, user)) return;
      if (!isValidScore(rec.score)) return;

      var quizId = normalizeQuizId(rec);
      var chId = rec.chapterId || quizId.replace(/^quiz-/i, "") || "ch1";
      var isFinal = chId === "final" || quizId === "quiz-final";
      var total = Number(rec.total || rec.maxScore) || (isFinal ? 25 : 10);
      var score = Number(rec.score);
      var passMark = Number(rec.passScore) || (isFinal ? 18 : 7);
      var passed = typeof rec.passed === "boolean" ? rec.passed : (score >= passMark);
      var attemptNo = Number(rec.attemptNo) || 1;
      var date = rec.date || rec.completedAt || rec.submittedAt || "Gần đây";
      var norm10 = total > 0 ? (score / total) * 10 : score;

      var dedupeKey = rec.id
        ? ("id:" + String(rec.id))
        : ("q:" + quizId + "|a:" + attemptNo + "|s:" + score + "|t:" + total + "|d:" + date);
      if (seen[dedupeKey]) return;
      seen[dedupeKey] = true;

      merged.push({
        id: rec.id || dedupeKey,
        quizId: quizId,
        chapterId: chId,
        isFinal: isFinal,
        title: rec.title || (isFinal ? "Bài thi Tổng kết Cuối kỳ" : ("Kiểm tra cuối chương " + (chId.replace(/\D/g, "") || "1"))),
        attemptNo: attemptNo,
        score: score,
        total: total,
        passMark: passMark,
        passed: passed,
        norm10: norm10,
        date: date,
        timestamp: parseSubmissionTimestamp({ submittedAt: date, submittedAtIso: rec.completedAt || rec.createdAt || rec.date })
      });
    }

    rawResults.forEach(addRec);
    rawAttempts.forEach(addRec);
    return merged;
  }

  function buildLearningResultsModel(curriculum) {
    var S = window.THPStore;
    var user = getCurrentUser();
    var items = [];

    if (!S) {
      return {
        user: user,
        items: [],
        mySubs: [],
        myQuizzes: [],
        gradedPractices: [],
        gradedPracticesCount: 0,
        completedQuizzesCount: 0,
        totalGradedItems: 0,
        avg: null,
        doneCount: 0,
        totalLessons: 38,
        lessonPct: 0,
        todoPracticesCount: 0,
        todoQuizzesCount: 0,
        passedQuizIds: {}
      };
    }

    var currLessons = (curriculum && Array.isArray(curriculum.lessons) && curriculum.lessons.length)
      ? curriculum.lessons
      : [];
    var totalLessons = currLessons.length || 38;
    var doneRaw = S.load("completedLessons") || [];
    var doneUniqueMap = {};
    doneRaw.forEach(function (lid) {
      if (lid) doneUniqueMap[String(lid)] = true;
    });
    var doneCount = Math.min(totalLessons, Object.keys(doneUniqueMap).length);
    var lessonPct = totalLessons > 0 ? Math.min(100, Math.round((doneCount / totalLessons) * 100)) : 0;

    var currPractices = (curriculum && Array.isArray(curriculum.practices) && curriculum.practices.length)
      ? curriculum.practices
      : (S.load("practices") || []);
    var openPractices = currPractices.filter(function (p) { return p && p.status !== "archived"; });
    var practiceMap = {};
    currPractices.forEach(function (p) {
      if (p && p.id) practiceMap[String(p.id).toLowerCase()] = p;
    });

    var allSubs = S.load("submissions") || [];
    var mySubs = user
      ? allSubs.filter(function (sub) { return matchesUserSubmission(sub, user); })
      : [];

    // Lấy bản ghi nộp mới nhất theo từng mã bài thực hành của user hiện tại
    var subsByPractice = {};
    mySubs.forEach(function (sub) {
      if (!sub || !sub.practiceId) return;
      var pid = String(sub.practiceId);
      if (!subsByPractice[pid]) {
        subsByPractice[pid] = [sub];
      } else {
        subsByPractice[pid].push(sub);
      }
    });

    var latestSubs = [];
    Object.keys(subsByPractice).forEach(function (pid) {
      var newest = pickNewestSubmission(subsByPractice[pid]);
      if (newest) latestSubs.push(newest);
    });
    latestSubs.sort(function (a, b) {
      return parseSubmissionTimestamp(b) - parseSubmissionTimestamp(a);
    });

    function subHref(sub, practiceId, hash) {
      var qs = [];
      if (sub && sub.id) qs.push("sub=" + encodeURIComponent(sub.id));
      if (practiceId) qs.push("id=" + encodeURIComponent(practiceId));
      return "student-submission-result.html" + (qs.length ? ("?" + qs.join("&")) : "") + (hash || "");
    }

    var gradedPractices = [];
    var submittedPracticeIds = {};

    latestSubs.forEach(function (sub) {
      var pid = String(sub.practiceId || "");
      var pMeta = practiceMap[pid.toLowerCase()] || {};
      var software = pMeta.software || sub.software || "Thực hành";
      var title = pMeta.title || sub.practiceTitle || pid;

      if (sub.status === "graded") {
        var hasScore = isValidScore(sub.score);
        var scoreVal = hasScore ? Number(sub.score) : null;
        if (hasScore) {
          gradedPractices.push({
            practiceId: pid,
            software: software,
            title: title,
            score: scoreVal,
            sub: sub
          });
        }
        submittedPracticeIds[pid.toLowerCase()] = true;
        items.push({
          code: pid,
          category: "practice",
          software: software,
          title: title,
          feedback: sub.feedback || "Đạt yêu cầu bài thực hành.",
          score: scoreVal,
          maxScore: 10,
          status: "graded",
          statusLabel: "Đã chấm",
          dateLabel: "Chấm " + (sub.gradedAt || sub.submittedAt || "Gần đây"),
          actionLabel: "Xem nhận xét",
          actionHref: subHref(sub, pid, ""),
          actionVariant: "primary",
          timestamp: parseSubmissionTimestamp(sub)
        });
      } else if (sub.status === "waiting" || sub.status === "resubmitted") {
        submittedPracticeIds[pid.toLowerCase()] = true;
        items.push({
          code: pid,
          category: "practice",
          software: software,
          title: title,
          feedback: "Đã nộp " + (sub.submittedAt || "gần đây") + " • Đang chờ giảng viên chấm điểm.",
          score: null,
          maxScore: 10,
          status: "pending",
          statusLabel: sub.status === "resubmitted" ? "Đã nộp lại" : "Chờ chấm",
          dateLabel: "Nộp " + (sub.submittedAt || "gần đây"),
          actionLabel: "Xem trạng thái",
          actionHref: subHref(sub, pid, "#state-waiting"),
          actionVariant: "secondary",
          timestamp: parseSubmissionTimestamp(sub)
        });
      } else if (sub.status === "rejected") {
        items.push({
          code: pid,
          category: "practice",
          software: software,
          title: title,
          feedback: "Yêu cầu sửa: “" + (sub.feedback || "Kiểm tra lại định dạng trước khi nộp lại.") + "”",
          score: null,
          maxScore: 10,
          status: "rejected",
          statusLabel: "Cần sửa",
          dateLabel: "Yêu cầu nộp lại",
          actionLabel: "Sửa & nộp lại",
          actionHref: "student-practice-do.html?id=" + encodeURIComponent(pid),
          actionVariant: "primary",
          timestamp: parseSubmissionTimestamp(sub)
        });
      }
    });

    // Các lượt kiểm tra trắc nghiệm của đúng tài khoản đang đăng nhập
    var myQuizzes = collectUserQuizRecords(S, user);
    var bestQuizById = {};
    var passedQuizIds = {};

    myQuizzes.forEach(function (att) {
      var qKey = normStr(att.quizId);
      if (!bestQuizById[qKey] || att.norm10 > bestQuizById[qKey].norm10) {
        bestQuizById[qKey] = att;
      }
      if (att.passed) {
        passedQuizIds[qKey] = true;
      }

      var chNum = att.chapterId.replace(/\D/g, "") || "1";
      var codePrefix = att.isFinal ? "KT-CK" : ("KT-C" + chNum);
      var quizHref = att.isFinal ? "student-quiz.html?quiz=quiz-final" : ("student-quiz.html?quiz=" + encodeURIComponent(att.quizId));

      items.push({
        code: codePrefix + "-L" + att.attemptNo,
        category: "quiz",
        software: att.isFinal ? "Tổng kết" : "Trắc nghiệm",
        title: att.title + " — Lần " + String(att.attemptNo).padStart(2, "0"),
        feedback: att.passed
          ? ("Đạt yêu cầu (" + att.score + "/" + att.total + ") • Đã ghi nhận hoàn thành chương.")
          : ("Đạt " + att.score + "/" + att.total + " điểm • Cần đạt từ " + att.passMark + "/" + att.total + " để đạt yêu cầu."),
        score: att.score,
        maxScore: att.total,
        status: att.passed ? "graded" : "todo",
        statusLabel: att.passed ? "Đạt yêu cầu" : "Cần cải thiện",
        dateLabel: att.date || "Gần đây",
        actionLabel: att.passed ? "Xem bài giảng" : "Làm lại kiểm tra",
        actionHref: att.passed
          ? (isFinal ? "student-lesson-view.html#state-chapter-list" : ("student-lesson-view.html?chapter=" + encodeURIComponent(chId)))
          : quizHref,
        actionVariant: att.passed ? "secondary" : "primary",
        timestamp: att.timestamp || 0
      });
    });

    var gradedPracticesCount = gradedPractices.length;
    var distinctQuizKeys = Object.keys(bestQuizById);
    var completedQuizzesCount = distinctQuizKeys.length;
    var totalGradedItems = gradedPracticesCount + completedQuizzesCount;

    // Tính điểm trung bình trên thang 10 từ đúng totalGradedItems (thực hành đã chấm + trắc nghiệm đã có điểm)
    var avg = null;
    if (totalGradedItems > 0) {
      var sum10 = 0;
      gradedPractices.forEach(function (gp) {
        sum10 += gp.score;
      });
      distinctQuizKeys.forEach(function (qKey) {
        sum10 += bestQuizById[qKey].norm10;
      });
      avg = sum10 / totalGradedItems;
    }

    // Số bài cần hoàn thành (thực hành chưa nộp + kiểm tra chương chưa đạt)
    var todoPracticesCount = openPractices.filter(function (p) {
      return !submittedPracticeIds[String(p.id || "").toLowerCase()];
    }).length;
    var currQuizzes = (curriculum && Array.isArray(curriculum.quizzes) && curriculum.quizzes.length)
      ? curriculum.quizzes
      : [{ id: "quiz-ch1" }, { id: "quiz-ch2" }, { id: "quiz-ch3" }, { id: "quiz-ch4" }, { id: "quiz-ch5" }];
    var todoQuizzesCount = currQuizzes.filter(function (q) {
      var qid = normStr(q.id || ("quiz-" + (q.chapterId || "ch1")));
      return !passedQuizIds[qid];
    }).length;

    return {
      user: user,
      items: items,
      mySubs: latestSubs,
      myQuizzes: myQuizzes,
      gradedPractices: gradedPractices,
      bestQuizById: bestQuizById,
      gradedPracticesCount: gradedPracticesCount,
      completedQuizzesCount: completedQuizzesCount,
      totalGradedItems: totalGradedItems,
      avg: avg,
      doneCount: doneCount,
      totalLessons: totalLessons,
      lessonPct: lessonPct,
      todoPracticesCount: todoPracticesCount,
      todoQuizzesCount: todoQuizzesCount,
      passedQuizIds: passedQuizIds
    };
  }

  /* ---------- Nhật ký Ôn tập & Chẩn đoán kỹ năng ---------- */
  function cleanLearnerText(str) {
    return String(str || "")
      .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, "")
      .replace(/[\u25B6\u2600-\u27BF\uFE0F]/g, "")
      .replace(/\[(?:Predict|Quick-Fix|Trace|Make)\]\s*/gi, "")
      .replace(/\bDEEP-CS\s*v?2\.0\b/gi, "hệ thống học tập")
      .replace(/\bNotional\s+Machine\b/gi, "cơ chế hoạt động thật")
      .replace(/\bHick-Hyman\b/gi, "tải lựa chọn")
      .replace(/\bBrier\s+Score\b/gi, "độ hiểu đúng bản thân")
      .replace(/\bSchulte\b/gi, "mức kỹ năng")
      .replace(/\bPRIMM\b/gi, "4 bước học")
      .replace(/\bSocratic\b/gi, "từng bước")
      .replace(/\bDAG\b/g, "lộ trình")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function pickModeText(val, mode) {
    if (val === null || val === undefined) return "";
    if (typeof val === "string") return val;
    if (typeof val === "object") {
      return val[mode] || val.standard || val.ocean || "";
    }
    return String(val);
  }

  function initDeepCsDiveLog() {
    var mount = document.getElementById("deepcs-divelog-panel");
    if (!mount) {
      var listSection = document.getElementById("results-list-body");
      var cardSec = listSection ? listSection.closest("section") : null;
      if (cardSec && cardSec.parentNode) {
        mount = document.createElement("section");
        mount.id = "deepcs-divelog-panel";
        mount.className = "divelog-panel";
        cardSec.parentNode.insertBefore(mount, cardSec);
      }
    }
    if (!mount) return;

    var activeTab = window.location.hash === "#recall" ? "recall" : "overview"; // overview | mismatches | breakpoints | recall
    var openRecallLessonId = null;
    var recallPickMap = {};
    var recallConfMap = {};
    var recallGradedMap = {};
    var activeCardIdMap = {};
    var activeGameModeMap = {};
    var gameGradedMap = {};
    var modeMenuOpen = false;
    var quickSession = null; // { queue: [card], index, completedCount, correctCount, hyperCount, requeuedIds: {}, done: false }
    var activeGameSession = null;
    var activeGameStatus = null;
    var isSyncingReview = false;
    var loadedCurriculum = null;

    function hasReviewGameCards(lessonId) {
      return Boolean(
        window.ReviewEngine &&
        window.ReviewGames &&
        typeof window.ReviewEngine.hasLessonCards === "function" &&
        window.ReviewEngine.hasLessonCards(lessonId)
      );
    }

    function getActiveCardForLesson(lessonId) {
      var cards = window.ReviewEngine ? window.ReviewEngine.getCardsForLesson(lessonId) : [];
      if (!cards.length) return null;
      var savedId = activeCardIdMap[lessonId];
      for (var i = 0; i < cards.length; i++) {
        if (cards[i].cardId === savedId) return cards[i];
      }
      // Ưu tiên thẻ chưa ôn hoặc đang dính Bẫy tự tin / có mastery thấp nhất
      var sorted = cards.slice().sort(function (a, b) {
        var stA = window.ReviewEngine.getCardState(a.cardId);
        var stB = window.ReviewEngine.getCardState(b.cardId);
        var hA = stA.lastOutcome === "hypercorrection" ? 0 : 1;
        var hB = stB.lastOutcome === "hypercorrection" ? 0 : 1;
        if (hA !== hB) return hA - hB;
        if ((stA.reviewCount === 0) !== (stB.reviewCount === 0)) return stA.reviewCount === 0 ? -1 : 1;
        return stA.mastery - stB.mastery;
      });
      activeCardIdMap[lessonId] = sorted[0].cardId;
      return sorted[0];
    }

    function getActiveModeForCard(card) {
      if (!card) return "match";
      var supported = window.ReviewGames.getSupportedModesForCard(card);
      if (!supported.length) return "match";
      var saved = activeGameModeMap[card.cardId];
      if (saved && supported.indexOf(saved) !== -1) return saved;
      var st = window.ReviewEngine.getCardState(card.cardId);
      var picked = window.ReviewEngine.pickRecommendedMode(card, st, supported);
      activeGameModeMap[card.cardId] = picked;
      return picked;
    }

    function syncGameGradeBar(lessonId, confKey) {
      var gradeBtn = mount.querySelector('[data-rc-grade="' + lessonId + '"]');
      if (!gradeBtn) return;
      var hasConf = Boolean(recallConfMap[confKey]);
      var ready = Boolean(activeGameStatus && activeGameStatus.canGrade);
      gradeBtn.disabled = !(hasConf && ready);
    }

    function buildModePickerHtml(lessonKey, supportedModes, activeMode) {
      var curLabel = (window.ReviewGames && window.ReviewGames.MODE_LABELS[activeMode]) || activeMode;
      var buttonsHtml = supportedModes.map(function (m) {
        var isAct = m === activeMode;
        return (
          '<button type="button" class="rg-mode-btn' + (isAct ? " is-active" : "") + '"' +
          ' data-rg-mode="' + esc(m) + '" data-rg-lesson="' + esc(lessonKey) + '"' +
          ' aria-pressed="' + (isAct ? "true" : "false") + '">' +
            esc(window.ReviewGames.MODE_LABELS[m] || m) +
          "</button>"
        );
      }).join("");
      return (
        '<div class="rg-mode-picker">' +
          '<button type="button" class="rg-mode-toggle" data-rg-mode-toggle="' + esc(lessonKey) + '"' +
          ' aria-expanded="' + (modeMenuOpen ? "true" : "false") + '"' +
          ' aria-controls="rg-mode-pop-' + esc(lessonKey) + '">' +
            '<span>⇄ Đổi kiểu chơi</span>' +
            '<span class="rg-tab-code">(' + esc(curLabel) + ")</span>" +
          "</button>" +
        "</div>" +
        '<div class="rg-mode-popover" id="rg-mode-pop-' + esc(lessonKey) + '" role="group" aria-label="Chọn kiểu chơi mini-game"' +
          (modeMenuOpen ? "" : " hidden") + ">" + buttonsHtml + "</div>"
      );
    }

    function buildConfidenceFieldsetHtml(lessonKey, confKey, curConf, isDisabled) {
      var btns = [1, 2, 3, 4, 5].map(function (c) {
        return (
          '<button type="button" class="cr-conf-btn' + (curConf === c ? " is-selected" : "") + '"' +
          ' data-rc-conf="' + esc(lessonKey) + '" data-rc-conf-key="' + esc(confKey) + '" data-val="' + c + '"' +
          ' aria-label="Mức tự tin ' + c + ' trên 5"' +
          ' aria-pressed="' + (curConf === c ? "true" : "false") + '"' +
          (isDisabled ? " disabled" : "") + ">" + c + "</button>"
        );
      }).join("");
      return (
        '<fieldset class="rg-conf-fieldset">' +
          '<legend class="rg-conf-legend">Mức tự tin (1–5):</legend>' +
          '<div class="cr-conf-pills">' + btns + "</div>" +
        "</fieldset>"
      );
    }

    function startQuickReview() {
      if (!window.ReviewEngine || typeof window.ReviewEngine.buildQuickReviewSession !== "function") return;
      var qCards = window.ReviewEngine.buildQuickReviewSession(4);
      if (!qCards.length) return;
      openRecallLessonId = null;
      modeMenuOpen = false;
      qCards.forEach(function (c) {
        delete gameGradedMap[c.cardId];
        delete recallConfMap[c.cardId];
        delete activeGameModeMap[c.cardId];
      });
      quickSession = {
        queue: qCards,
        index: 0,
        completedCount: 0,
        correctCount: 0,
        hyperCount: 0,
        requeuedIds: {},
        done: false
      };
      activeTab = "recall";
      render();
    }

    function advanceQuickReview() {
      if (!quickSession || quickSession.done) return;
      if (quickSession.index + 1 < quickSession.queue.length) {
        quickSession.index += 1;
        modeMenuOpen = false;
        var nextCard = quickSession.queue[quickSession.index];
        delete gameGradedMap[nextCard.cardId];
        delete recallConfMap[nextCard.cardId];
        delete activeGameModeMap[nextCard.cardId];
      } else {
        quickSession.done = true;
      }
      render();
    }

    function closeQuickReview() {
      quickSession = null;
      modeMenuOpen = false;
      render();
    }

    function syncOuterRecallCardHeader(lessonId) {
      if (!hasReviewGameCards(lessonId)) return;
      var cardEl = mount.querySelector('.recall-card[data-lesson-id="' + lessonId + '"]');
      var summary = window.ReviewEngine.getLessonSummary(lessonId);
      if (!cardEl || !summary) return;
      cardEl.classList.toggle("recall-card--due", Boolean(summary.isDue || summary.hasHypercorrection));
      var stageEl = cardEl.querySelector("[data-rc-stage]");
      if (stageEl) {
        stageEl.textContent = "Mốc +" + summary.intervalDays + " ngày";
        stageEl.className = "badge " + (summary.hasHypercorrection ? "badge--error" : "badge--info");
      }
      var statusBadge = cardEl.querySelector("[data-rc-status-badge]");
      if (statusBadge) {
        if (summary.hasHypercorrection) {
          statusBadge.hidden = false;
          statusBadge.className = "badge badge--error";
          statusBadge.textContent = "Bẫy tự tin!";
        } else if (summary.isDue) {
          statusBadge.hidden = false;
          statusBadge.className = "haze-badge";
          statusBadge.textContent = "Đến hạn ôn tập";
        } else {
          statusBadge.hidden = true;
        }
      }
      var metaEl = cardEl.querySelector("[data-rc-meta]");
      if (metaEl) {
        metaEl.textContent = "Đã ôn " + summary.reviewCount + " lần • Chu kỳ " + summary.intervalDays + " ngày";
      }
      var fillEl = cardEl.querySelector(".recall-retention__fill");
      if (fillEl) fillEl.style.width = summary.mastery + "%";
      var pctEl = cardEl.querySelector("[data-rc-pct]");
      if (pctEl) pctEl.textContent = "Ghi nhớ " + summary.mastery + "%";
      // Cập nhật % trên tab thẻ con (nếu bài tách nhiều thẻ)
      var cards = window.ReviewEngine.getCardsForLesson(lessonId);
      cards.forEach(function (c) {
        var tabPct = cardEl.querySelector('[data-rg-tab-pct="' + c.cardId + '"]');
        if (tabPct) {
          tabPct.textContent = window.ReviewEngine.getCardState(c.cardId).mastery + "%";
        }
      });
    }

    function loadCurriculumOnce() {
      var S = window.THPStore;
      if (S && typeof S.loadCurriculumForMode === "function") {
        S.loadCurriculumForMode(getMode()).then(function (curr) {
          loadedCurriculum = curr;
          render();
        });
      }
    }

    function buildTransferMiniCheck(item) {
      var mode = getMode();
      var lid = item.lessonId || "";
      var chId = item.chapterId || (lid.split("-")[0] || "ch1");
      var curr = loadedCurriculum;
      var lessons = (curr && Array.isArray(curr.lessons)) ? curr.lessons : [];
      var quizzes = (curr && Array.isArray(curr.quizzes)) ? curr.quizzes : [];
      var lessonObj = lessons.find(function (l) { return l && l.id === lid; }) || null;
      var schulteLevel = (lessonObj && lessonObj.deepCs && lessonObj.deepCs.schulteLevel) ? String(lessonObj.deepCs.schulteLevel) : "";
      var transferPrompt = cleanLearnerText(pickModeText(item.transferPrompt, mode));

      // 1. Ưu tiên câu hỏi thực tế trong ngân hàng trắc nghiệm khớp đúng bài học
      for (var qi = 0; qi < quizzes.length; qi++) {
        var qs = quizzes[qi] && Array.isArray(quizzes[qi].questions) ? quizzes[qi].questions : [];
        var hit = qs.find(function (q) { return q && q.lessonId === lid && q.options && Object.keys(q.options).length >= 2; });
        if (hit) {
          return {
            question: cleanLearnerText(hit.question),
            options: hit.options,
            correct: String(hit.correct || "A").trim().toUpperCase(),
            explain: cleanLearnerText(hit.explanation || hit.explain || ""),
            transferPrompt: transferPrompt,
            schulteLevel: schulteLevel
          };
        }
      }

      // 2. Lấy tình huống thử đoán từ bài học trong giáo trình
      if (lessonObj && lessonObj.deepCs && lessonObj.deepCs.beats) {
        var b = lessonObj.deepCs.beats[mode] || lessonObj.deepCs.beats;
        if (b && b.predictPrompt && b.predictOptions && Object.keys(b.predictOptions).length >= 2) {
          return {
            question: cleanLearnerText(pickModeText(b.predictPrompt, mode)),
            options: b.predictOptions,
            correct: String(b.predictCorrect || "B").trim().toUpperCase(),
            explain: cleanLearnerText(pickModeText(b.predictExplain, mode)),
            transferPrompt: transferPrompt || cleanLearnerText(pickModeText(lessonObj.deepCs.spacedRecall && lessonObj.deepCs.spacedRecall.transferPrompt, mode)),
            schulteLevel: schulteLevel
          };
        }
      }

      // 3. Fallback từ ngân hàng câu hỏi cùng chương hoặc THPStore
      for (var qj = 0; qj < quizzes.length; qj++) {
        var qList = quizzes[qj] && Array.isArray(quizzes[qj].questions) ? quizzes[qj].questions : [];
        if (quizzes[qj].chapterId === chId && qList.length) {
          var q0 = qList[0];
          return {
            question: cleanLearnerText(q0.question),
            options: q0.options || {},
            correct: String(q0.correct || "A").trim().toUpperCase(),
            explain: cleanLearnerText(q0.explanation || q0.explain || ""),
            transferPrompt: transferPrompt,
            schulteLevel: schulteLevel
          };
        }
      }

      var storeQs = window.THPStore ? (window.THPStore.load("questions") || []) : [];
      var chStoreQ = storeQs.find(function (q) { return (q.chapter || q.chapterId) === chId; }) || storeQs[0];
      if (chStoreQ && chStoreQ.options) {
        return {
          question: cleanLearnerText(chStoreQ.question),
          options: chStoreQ.options,
          correct: String(chStoreQ.correct || "A").trim().toUpperCase(),
          explain: cleanLearnerText(chStoreQ.explain || chStoreQ.explanation || ""),
          transferPrompt: transferPrompt,
          schulteLevel: schulteLevel
        };
      }

      return {
        question: "Trong bài “" + cleanLearnerText(item.lessonTitle || lid) + "”, cách tiếp cận nào giúp tránh sai sót khi áp dụng vào tình huống mới?",
        options: {
          A: "Sao chép máy móc thao tác cũ mà không kiểm tra dữ liệu đầu vào",
          B: "Kiểm tra điều kiện đầu vào, áp dụng đúng nguyên lý cốt lõi và đối chiếu kết quả",
          C: "Bỏ qua bước kiểm thử khi kết quả ban đầu trông hợp lý",
          D: "Chỉnh sửa thủ công rời rạc từng phần tử một"
        },
        correct: "B",
        explain: "Nắm chắc nguyên lý cốt lõi và luôn kiểm chứng kết quả đầu ra giúp vận dụng đúng trong tình huống mới.",
        transferPrompt: transferPrompt,
        schulteLevel: schulteLevel
      };
    }

    function formatShortDate(iso) {
      if (!iso) return "Gần đây";
      var d = new Date(iso);
      if (isNaN(d.getTime())) return String(iso);
      var dd = String(d.getDate()).padStart(2, "0");
      var mm = String(d.getMonth() + 1).padStart(2, "0");
      var hh = String(d.getHours()).padStart(2, "0");
      var mi = String(d.getMinutes()).padStart(2, "0");
      return dd + "/" + mm + " • " + hh + ":" + mi;
    }

    function render() {
      var isOcean = getMode() === "ocean";
      var D = window.THPDeepCS;
      var summary = D && typeof D.getDiveLogSummary === "function"
        ? D.getDiveLogSummary()
        : {
            calibrationStats: {
              total: 0,
              counts: {
                "calibrated-mastery": 0,
                "illusion-of-competence": 0,
                "fragile-competence": 0,
                "calibrated-gap": 0
              },
              accuracyPct: 0,
              illusionCount: 0,
              avgConfidence: 0,
              calibrationScorePct: 0
            },
            mismatches: [],
            highConfidenceErrors: [],
            breakpoints: [],
            recallQueue: [],
            dueCount: 0,
            hazeCount: 0,
            beatsSummary: { startedLessons: 0, completedLessons: 0 },
            completedChapters: [],
            exemptedChapters: {}
          };

      var diag = (D && typeof D.getLearnerDiagnostics === "function")
        ? D.getLearnerDiagnostics()
        : {
            totalSamples: 0,
            selfAwarenessPct: null,
            selfAwarenessLabel: "Độ hiểu đúng bản thân: Chưa có dữ liệu",
            calibrationAdvice: "Hãy thử trả lời vài câu kiểm tra nhanh kèm mức tự tin để xem nhận xét kỹ năng của bạn.",
            weakestSkill: null,
            skillBreakdown: [],
            adviceList: []
          };

      var cs = summary.calibrationStats;
      var counts = cs.counts || {};
      var mismatches = summary.mismatches || [];
      var breakpoints = summary.breakpoints || [];
      var recallQueue = summary.recallQueue || [];

      var panelTitle = "Nhật ký ôn tập";
      var panelSub = isOcean
        ? "Theo dõi mức độ hiểu đúng bản thân, câu dễ nhầm, điểm cốt lõi và bài ôn nhanh 60 giây."
        : "Theo dõi mức độ hiểu đúng bản thân, câu dễ nhầm, điểm cốt lõi và bài ôn nhanh 60 giây.";

      var tabsHtml =
        '<div class="filter-row" role="tablist" aria-label="Mục Nhật ký ôn tập">' +
          '<button type="button" role="tab" id="tab-review" aria-controls="panel-review" aria-selected="' + (activeTab === "recall" ? "true" : "false") + '" tabindex="' + (activeTab === "recall" ? "0" : "-1") + '" class="btn btn--secondary btn--sm' + (activeTab === "recall" ? " is-on" : "") + '" data-dl-tab="recall">Ôn tập (<span id="tab-review-count">' + recallQueue.length + "</span>)</button>" +
          '<button type="button" role="tab" id="tab-scores" aria-controls="panel-scores" aria-selected="' + (activeTab === "overview" ? "true" : "false") + '" tabindex="' + (activeTab === "overview" ? "0" : "-1") + '" class="btn btn--secondary btn--sm' + (activeTab === "overview" ? " is-on" : "") + '" data-dl-tab="overview">Tổng quan</button>' +
          '<button type="button" role="tab" id="tab-competency" aria-controls="panel-competency" aria-selected="' + (activeTab === "breakpoints" || activeTab === "mismatches" ? "true" : "false") + '" tabindex="' + (activeTab === "breakpoints" || activeTab === "mismatches" ? "0" : "-1") + '" class="btn btn--secondary btn--sm' + (activeTab === "breakpoints" || activeTab === "mismatches" ? " is-on" : "") + '" data-dl-tab="breakpoints">Năng lực</button>' +
        "</div>";

      // 0) Gợi ý tự nhận thức & khoảng trống kỹ năng (tiếng Việt dễ hiểu, không thuật ngữ học thuật)
      var skillRowsHtml = (diag.skillBreakdown || []).map(function (sk) {
        var hasData = sk.total > 0;
        var pctVal = hasData ? sk.accuracyPct : 0;
        var statusTxt = hasData ? (sk.correct + "/" + sk.total + " câu đúng (" + pctVal + "%)") : "Chưa có dữ liệu";
        return (
          '<div class="stack" style="gap:4px;">' +
            '<div class="d-flex justify-content-between" style="gap:8px; font-size:var(--fs-xs);">' +
              "<strong>" + esc(cleanLearnerText(sk.label)) + "</strong>" +
              '<span class="mono text-secondary">' + esc(statusTxt) + "</span>" +
            "</div>" +
            '<div class="prog-row__track"><span class="prog-row__fill ' + (sk.needsPractice ? "prog-row__fill--warning" : "prog-row__fill--sky") + '" style="width:' + pctVal + '%;"></span></div>' +
          "</div>"
        );
      }).join("");

      var diagnosticsHtml =
        '<section class="card stack" style="gap:var(--sp-3);" aria-label="Đánh giá mức hiểu bài và gợi ý luyện tập">' +
          '<div class="d-flex justify-content-between align-items-center flex-wrap" style="gap:8px;">' +
            '<strong style="font-size:var(--fs-base);">' + esc(cleanLearnerText(diag.selfAwarenessLabel)) + "</strong>" +
            (diag.totalSamples > 0
              ? '<span class="badge ' + (diag.calibrationBias === "balanced" ? "badge--success" : "badge--info") + '">' +
                  (diag.calibrationBias === "overconfident"
                    ? "Cần kiểm tra kỹ hơn trước khi chốt"
                    : diag.calibrationBias === "underconfident"
                      ? "Làm tốt hơn mức tự đánh giá"
                      : "Tự đánh giá sát thực tế") +
                "</span>"
              : '<span class="badge badge--neutral">Chưa đủ dữ liệu</span>') +
          "</div>" +
          '<p class="text-secondary" style="font-size:var(--fs-sm); line-height:1.55;">' + esc(cleanLearnerText(diag.calibrationAdvice)) + "</p>" +
          (diag.weakestSkill
            ? '<div class="alert alert--info"><p class="alert__title">Gợi ý ưu tiên luyện thêm</p><p class="alert__desc">' + esc(cleanLearnerText(diag.weakestSkill.advice)) + "</p></div>"
            : "") +
          (skillRowsHtml ? '<div class="grid grid--2" style="gap:var(--sp-3);">' + skillRowsHtml + "</div>" : "") +
        "</section>";

      // 1) Tóm tắt 4 nhóm tự đánh giá
      var matrixHtml =
        '<div class="cal-matrix">' +
          '<article class="cal-stat-card cal-stat-card--mastery">' +
            '<span class="cal-stat-card__lbl">Hiểu chắc</span>' +
            '<strong class="cal-stat-card__val">' + (counts["calibrated-mastery"] || 0) + "</strong>" +
            '<span class="cal-stat-card__sub">Tự tin cao &amp; trả lời đúng</span>' +
          "</article>" +
          '<article class="cal-stat-card cal-stat-card--illusion">' +
            '<span class="cal-stat-card__lbl">Cần xem kỹ lại</span>' +
            '<strong class="cal-stat-card__val">' + (counts["illusion-of-competence"] || 0) + "</strong>" +
            '<span class="cal-stat-card__sub">Tự tin cao nhưng nhầm đáp án</span>' +
          "</article>" +
          '<article class="cal-stat-card cal-stat-card--fragile">' +
            '<span class="cal-stat-card__lbl">Đúng nhưng chưa chắc</span>' +
            '<strong class="cal-stat-card__val">' + (counts["fragile-competence"] || 0) + "</strong>" +
            '<span class="cal-stat-card__sub">Nên đọc thêm giải thích để vững</span>' +
          "</article>" +
          '<article class="cal-stat-card cal-stat-card--gap">' +
            '<span class="cal-stat-card__lbl">Đang củng cố</span>' +
            '<strong class="cal-stat-card__val">' + (counts["calibrated-gap"] || 0) + "</strong>" +
            '<span class="cal-stat-card__sub">Đã biết phần cần ôn thêm</span>' +
          "</article>" +
        "</div>";

      var chipsSummaryHtml =
        '<div class="d-flex flex-wrap" style="gap:8px;">' +
          '<span class="editor-chip">Lượt kiểm tra nhanh: <strong>' + cs.total + "</strong></span>" +
          '<span class="editor-chip">Tỷ lệ chính xác: <strong>' + cs.accuracyPct + "%</strong></span>" +
          '<span class="editor-chip">Bài đã hoàn thành ôn: <strong>' + summary.beatsSummary.completedLessons + "</strong></span>" +
          (summary.hazeCount > 0
            ? '<span class="haze-badge">Đến hạn ôn tập: ' + summary.hazeCount + " bài</span>"
            : '<span class="badge badge--success">Trí nhớ ổn định</span>') +
        "</div>";

      // 2) Danh sách câu dễ nhầm cần xem lại
      var mismatchesHtml = mismatches.length
        ? '<div class="mismatch-list">' +
            mismatches.slice(0, 12).map(function (m) {
              var isHigh = !!m.isHighConfidenceError;
              var route = window.ReviewEngine && typeof window.ReviewEngine.routeByCalibration === "function" ? window.ReviewEngine.routeByCalibration(false, m.confidence || 1) : {};
              var card = window.ReviewEngine && typeof window.ReviewEngine.getCardById === "function" ? window.ReviewEngine.getCardById(m.cardId) : null;
              var cardUI = route.cardUI || "trap_spotlight";
              var techText = function (value) { return esc(cleanLearnerText(value || ""))
                .replace(/\\b(Alt\\+F9|Ctrl\\+Shift\\+[^\\s<]+|F9)\\b/g, '<kbd class="rg-kbd">$1</kbd>')
                .replace(/(VLOOKUP|IF|SUMIFS|\\\\@[^<]*|\\\\#[^<]*)/gi, '<code class="rg-code">$1</code>'); };
              return (
                '<article class="mismatch-card' + (isHigh ? " mismatch-card--high" : "") + '" data-card-ui="' + esc(cardUI) + '">' +
                  '<div class="d-flex justify-content-between align-items-center flex-wrap" style="gap:8px;">' +
                    '<div class="d-flex align-items-center flex-wrap" style="gap:6px;">' +
                      '<span class="badge ' + (isHigh ? "badge--error" : "badge--warning") + '">' +
                        (isHigh ? "Ưu tiên ôn lại • Tự tin " + m.confidence + "/5" : "Cần xem lại • Tự tin " + m.confidence + "/5") +
                      "</span>" +
                      '<strong style="font-size:var(--fs-sm);">' + esc(cleanLearnerText(m.lessonTitle || m.lessonId)) + "</strong>" +
                    "</div>" +
                    '<span class="mono text-muted">' + esc(formatShortDate(m.timestamp)) + "</span>" +
                  "</div>" +
                  (m.prompt ? '<p style="font-size:var(--fs-sm);">' + esc(cleanLearnerText(m.prompt)) + "</p>" : "") +
                  (cardUI === "trap_spotlight" ? '<div class="rg-feedback rg-feedback--hypercorrection"><strong>Bẫy bạn vừa tin</strong><p>' + techText(card && card.trapMyth || m.predicted || "—") + '</p><strong>Bản chất đúng</strong><p>' + techText(card && (card.oneLineRule || card.concept) || m.actual || "—") + '</p></div>' : "") +
                  (cardUI === "micro_fix" ? '<button type="button" class="rg-microfix-token" data-microfix="' + esc(m.id) + '">' + techText(card && card.microFix && (card.microFix.wrongToken || card.microFix.sentence) || m.predicted || "Bấm để sửa") + '</button><span hidden data-microfix-right="' + esc(m.id) + '">' + techText(card && card.microFix && card.microFix.rightToken || m.actual || "") + '</span>' : "") +
                  (cardUI === "twin_diff" ? '<div class="rg-twin-grid"><div>' + techText(card && card.twinPair && card.twinPair.left || m.predicted || "—") + '</div><div>' + techText(card && card.twinPair && card.twinPair.right || m.actual || "—") + '</div></div>' : "") +
                  (cardUI === "one_tap_reason" ? '<p>Trúng rồi, nhưng nãy bạn còn lưỡng lự vì đâu?</p><div class="rg-chip-reasons">' + ["Đoán loại trừ", "Nhớ mang máng cú pháp", "Lẫn 2 khái niệm", "Sợ bẫy đề"].map(function (reason) { return '<button type="button" class="rg-chip-reason" data-reason="' + esc(reason) + '" data-card-id="' + esc(m.cardId || "") + '">' + reason + '</button>'; }).join("") + '</div>' : "") +
                  (cardUI === "cheat_sheet_pin" ? '<p>' + techText(card && (card.oneLineRule || card.concept) || m.actual || "—") + '</p><button type="button" data-pin-card="' + esc(m.cardId || "") + '">Ghim vào sổ tay thi</button>' : "") +
                  '<div class="mismatch-diff">' +
                    '<div class="mismatch-diff__box"><span class="mono text-muted">BẠN ĐÃ CHỌN</span><p style="margin-top:2px;">' + esc(cleanLearnerText(m.predicted || "—")) + "</p></div>" +
                    '<div class="mismatch-diff__box"><span class="mono" style="color:var(--c-success);">ĐÁP ÁN ĐÚNG</span><p style="margin-top:2px;">' + esc(cleanLearnerText(m.actual || "—")) + "</p></div>" +
                  "</div>" +
                  (m.explain ? '<p class="text-secondary" style="font-size:var(--fs-xs);"><strong>Giải thích:</strong> ' + techText(m.explain) + "</p>" : "") +
                  '<a class="text-secondary" style="font-size:var(--fs-xs);" href="student-lesson-view.html?lesson=' + encodeURIComponent(m.lessonId || "") + '">Xem lại bài giảng</a>' +
                  '<div class="d-flex justify-content-between align-items-center flex-wrap" style="gap:8px; margin-top:4px;">' +
                    '<div class="d-flex" style="gap:6px; flex:1; min-width:220px;">' +
                      '<input type="text" class="field__input" hidden data-mismatch-note="' + esc(m.id) + '">' +
                      '<button type="button" class="btn btn--secondary btn--sm" data-open-note="' + esc(m.id) + '">+ Ghi chú riêng</button>' +
                    "</div>" +
                    '<button type="button" class="btn btn--sm ' + (m.resolved ? "btn--secondary" : "btn--primary") + '" data-resolve-mismatch="' + esc(m.id) + '" data-resolved="' + (m.resolved ? "1" : "0") + '"' + (route.lockUnderstood ? " disabled" : "") + '>' +
                      (m.resolved ? "Đã hiểu rõ" : "Đánh dấu đã hiểu") +
                    "</button>" +
                  "</div>" +
                "</article>"
              );
            }).join("") +
          "</div>"
        : '<div class="empty-state"><p class="empty-state__title">Chưa có câu dễ nhầm nào cần xem lại</p><p class="empty-state__desc">Khi bạn làm Thử đoán trong bài giảng hoặc làm bài kiểm tra kèm mức tự tin (1–5), các câu sai sẽ tự động được gom về đây để bạn ôn đúng trọng tâm.</p><a class="btn btn--primary btn--sm" href="student-lesson-view.html" style="margin-top:10px;">Vào bài giảng</a></div>';

      // 3) Điểm cốt lõi & bản chất thật đã mở (chỉ nâng lên "Đã nắm vững" khi vượt qua câu ôn nhanh 60 giây!)
      var breakpointsHtml = breakpoints.length
        ? '<div class="breakpoint-atlas">' +
            breakpoints.map(function (bp) {
              var mastered = bp.status === "mastered";
              return (
                '<article class="breakpoint-card">' +
                  '<div class="breakpoint-card__head">' +
                    '<div class="d-flex align-items-center flex-wrap" style="gap:8px;">' +
                      '<span class="editor-chip mono">' + esc(bp.lessonId) + "</span>" +
                      '<strong style="font-size:var(--fs-sm);">' + esc(cleanLearnerText(bp.lessonTitle || bp.lessonId)) + "</strong>" +
                      '<span class="badge ' + (mastered ? "badge--success" : "badge--info") + '">' + (mastered ? "Đã nắm vững" : "Đã xem") + "</span>" +
                    "</div>" +
                    (!mastered
                      ? '<button type="button" class="btn btn--secondary btn--sm" data-bp-verify="' + esc(bp.lessonId) + '" data-bp-ch="' + esc(bp.chapterId || "") + '" data-bp-title="' + esc(bp.lessonTitle || bp.lessonId) + '">Ôn nhanh để xác nhận nắm vững</button>'
                      : "") +
                  "</div>" +
                  '<div class="breakpoint-card__grid">' +
                    '<div class="breakpoint-stage breakpoint-stage--metaphor">' +
                      '<span class="breakpoint-stage__label">1. Cách hiểu phổ biến</span>' +
                      '<p class="breakpoint-stage__text">' + esc(cleanLearnerText(bp.surfaceMetaphor)) + "</p>" +
                    "</div>" +
                    '<div class="breakpoint-stage breakpoint-stage--break">' +
                      '<span class="breakpoint-stage__label">2. Điểm dễ hiểu nhầm</span>' +
                      '<p class="breakpoint-stage__text">' + esc(cleanLearnerText(bp.breakpointScenario)) + "</p>" +
                    "</div>" +
                    '<div class="breakpoint-stage breakpoint-stage--machine">' +
                      '<span class="breakpoint-stage__label">3. Bản chất thật</span>' +
                      '<p class="breakpoint-stage__text">' + esc(cleanLearnerText(bp.notionalMachine)) + "</p>" +
                    "</div>" +
                  "</div>" +
                "</article>"
              );
            }).join("") +
          "</div>"
        : '<div class="empty-state"><p class="empty-state__title">Chưa có điểm cốt lõi nào được lưu</p><p class="empty-state__desc">Mở mục <strong>Điểm dễ hiểu nhầm &amp; Bản chất thật</strong> trong bất kỳ bài giảng nào để lưu lại các kiến thức cốt lõi tại đây.</p><a class="btn btn--primary btn--sm" href="student-lesson-view.html" style="margin-top:10px;">Mở bài giảng</a></div>';

      // 4) Hàng đợi ôn nhanh 60 giây (Mini-game .rg-* nếu có trong REVIEW_BANK, ngược lại fallback A–B–C–D cũ)
      var recallHtml = recallQueue.length
        ? '<div class="recall-queue">' +
            recallQueue.map(function (item) {
              var useGame = hasReviewGameCards(item.lessonId);
              var rgSummary = useGame ? window.ReviewEngine.getLessonSummary(item.lessonId) : null;
              var isDueOrHaze = rgSummary ? (rgSummary.isDue || rgSummary.hasHypercorrection) : (item.isDue || item.hazeActive);
              var retPct = rgSummary
                ? rgSummary.mastery
                : (typeof item.retentionPct === "number" ? item.retentionPct : Math.round((item.retention || 1) * 100));
              var displayInterval = rgSummary ? rgSummary.intervalDays : (item.intervalDays || 1);
              var displayReviews = rgSummary ? rgSummary.reviewCount : (item.reviewCount || 0);
              var displayCycle = rgSummary ? rgSummary.intervalDays : (item.stabilityS || 1);
              var isOpen = openRecallLessonId === item.lessonId;
              var stageBadge = "Mốc +" + displayInterval + " ngày";

              var microCheckHtml = "";
              if (isOpen && useGame) {
                var lessonCards = window.ReviewEngine.getCardsForLesson(item.lessonId);
                var activeCard = getActiveCardForLesson(item.lessonId);
                var activeMode = getActiveModeForCard(activeCard);
                var supportedModes = window.ReviewGames.getSupportedModesForCard(activeCard);
                var confKey = activeCard.cardId;
                var curConfGame = recallConfMap[confKey] || null;
                var gradedGame = gameGradedMap[activeCard.cardId] || null;

                var headerLeftHtml = "";
                if (lessonCards.length > 1) {
                  var cardTabsHtml = lessonCards.map(function (c) {
                    var st = window.ReviewEngine.getCardState(c.cardId);
                    var isAct = c.cardId === activeCard.cardId;
                    return (
                      '<button type="button" class="rg-tab-btn' + (isAct ? " is-active" : "") + '"' +
                      ' data-rg-card="' + esc(c.cardId) + '" data-rg-lesson="' + esc(item.lessonId) + '"' +
                      ' aria-pressed="' + (isAct ? "true" : "false") + '">' +
                        '<span class="rg-tab-code">' + esc(c.cardId) + "</span>" +
                        '<span class="rg-tab-pct" data-rg-tab-pct="' + esc(c.cardId) + '">' + st.mastery + "%</span>" +
                      "</button>"
                    );
                  }).join("");
                  headerLeftHtml = '<div class="rg-card-tabs" role="group" aria-label="Chọn thẻ kiến thức con">' + cardTabsHtml + "</div>";
                } else {
                  var singleSt = window.ReviewEngine.getCardState(activeCard.cardId);
                  headerLeftHtml =
                    '<div class="rg-card-tabs">' +
                      '<span class="rg-pill">' + esc(activeCard.cardId) + ' • <span data-rg-tab-pct="' + esc(activeCard.cardId) + '">' + singleSt.mastery + "%</span></span>" +
                    "</div>";
                }

                var modePickerHtml = buildModePickerHtml(item.lessonId, supportedModes, activeMode);
                var confFieldsetHtml = buildConfidenceFieldsetHtml(item.lessonId, confKey, curConfGame, Boolean(gradedGame));

                microCheckHtml =
                  '<div class="deepcs-beat-panel stack" style="width:100%; margin-top:8px; gap:10px;" data-rg-panel="' + esc(item.lessonId) + '">' +
                    '<span class="deepcs-beat-panel__eyebrow">ÔN TẬP TƯƠNG TÁC • ' + esc(activeCard.cardId.toUpperCase()) + "</span>" +
                    '<div class="rg-wrap">' +
                      '<div class="rg-topbar">' +
                        headerLeftHtml +
                        modePickerHtml +
                      "</div>" +
                      '<div class="rg-concept">' +
                        '<span class="rg-concept-label">Ý lõi cần nhớ</span>' +
                        '<p class="rg-concept-title">' + esc(activeCard.concept) + "</p>" +
                      "</div>" +
                      '<div data-rg-stage="' + esc(item.lessonId) + '"></div>' +
                    "</div>" +
                    '<div class="cr-check-bar">' +
                      confFieldsetHtml +
                      '<div class="d-flex align-items-center flex-wrap" style="gap:8px;" data-rg-actions="' + esc(item.lessonId) + '">' +
                        (!gradedGame
                          ? '<button type="button" class="btn btn--primary btn--sm" data-rc-grade="' + esc(item.lessonId) + '" disabled>' +
                              esc(window.ReviewGames.getGradeLabel(activeMode)) +
                            "</button>"
                          : '<button type="button" class="btn btn--secondary btn--sm" data-rg-replay="' + esc(item.lessonId) + '">Làm lại thẻ này</button>') +
                        '<button type="button" class="btn btn--secondary btn--sm" data-rc-close="' + esc(item.lessonId) + '">Đóng thẻ ôn</button>' +
                      "</div>" +
                    "</div>" +
                    '<div data-rg-feedback="' + esc(item.lessonId) + '" aria-live="polite">' +
                      (gradedGame ? window.ReviewGames.renderFeedbackHtml(gradedGame, activeCard) : "") +
                    "</div>" +
                  "</div>";
              } else if (isOpen) {
                var checkQ = buildTransferMiniCheck(item);
                var pickedOpt = recallPickMap[item.lessonId] || null;
                var curConf = recallConfMap[item.lessonId] || null;
                var gradedInfo = recallGradedMap[item.lessonId] || null;

                var optsHtml = ["A", "B", "C", "D"].map(function (letter) {
                  if (!checkQ.options || !checkQ.options[letter]) return "";
                  var cls = "cr-check-opt";
                  if (gradedInfo) {
                    if (letter === checkQ.correct) cls += " is-correct";
                    else if (letter === pickedOpt && letter !== checkQ.correct) cls += " is-wrong";
                  } else if (pickedOpt === letter) {
                    cls += " is-selected";
                  }
                  return (
                    '<button type="button" class="' + cls + '" data-rc-opt="' + esc(item.lessonId) + '" data-letter="' + letter + '"' + (gradedInfo ? " disabled" : "") + ">" +
                      '<span class="cr-check-opt__key mono">' + letter + "</span>" +
                      '<span class="cr-check-opt__txt">' + esc(cleanLearnerText(checkQ.options[letter])) + "</span>" +
                    "</button>"
                  );
                }).join("");

                var confBtnsHtml = [1, 2, 3, 4, 5].map(function (c) {
                  return (
                    '<button type="button" class="cr-conf-btn' + (curConf === c ? " is-selected" : "") + '" data-rc-conf="' + esc(item.lessonId) + '" data-val="' + c + '"' + (gradedInfo ? " disabled" : "") + ">" +
                      c +
                    "</button>"
                  );
                }).join("");

                var resultHtml = "";
                if (gradedInfo) {
                  resultHtml =
                    '<div class="cr-check-feedback ' + (gradedInfo.isRight ? "is-correct" : "is-wrong") + '">' +
                      '<p class="cr-check-feedback__title">' +
                        (gradedInfo.isRight
                          ? ("Chính xác! Đã kéo dài chu kỳ ôn tập sang +" + gradedInfo.nextInterval + " ngày và xác nhận nắm vững điểm cốt lõi.")
                          : ("Chưa chính xác (Đáp án đúng: " + checkQ.correct + ") — Đã đặt lịch ôn sớm sau 1 ngày.")) +
                      "</p>" +
                      '<p class="cr-check-feedback__body">' + esc(checkQ.explain) + "</p>" +
                    "</div>";
                }

                microCheckHtml =
                  '<div class="deepcs-beat-panel stack" style="width:100%; margin-top:8px; gap:10px;">' +
                    '<span class="deepcs-beat-panel__eyebrow">ÔN NHANH 60 GIÂY • KIỂM TRA VẬN DỤNG</span>' +
                    (checkQ.transferPrompt
                      ? '<p class="text-secondary" style="font-size:var(--fs-xs); line-height:1.5;">Gợi nhớ tình huống: ' + esc(checkQ.transferPrompt) + "</p>"
                      : "") +
                    '<p style="font-size:var(--fs-sm); font-weight:600; line-height:1.55;">' + esc(checkQ.question) + "</p>" +
                    '<div class="cr-check-opts">' + optsHtml + "</div>" +
                    '<div class="cr-check-bar">' +
                      '<div class="cr-conf-group">' +
                        '<span class="cr-conf-group__label">Mức tự tin (1–5):</span>' +
                        '<div class="cr-conf-pills">' + confBtnsHtml + "</div>" +
                      "</div>" +
                      (!gradedInfo
                        ? '<button type="button" class="btn btn--primary btn--sm" data-rc-grade="' + esc(item.lessonId) + '"' + (!pickedOpt || !curConf ? " disabled" : "") + ">Kiểm tra câu trả lời</button>"
                        : '<button type="button" class="btn btn--secondary btn--sm" data-rc-close="' + esc(item.lessonId) + '">Đóng thẻ ôn</button>') +
                    "</div>" +
                    resultHtml +
                  "</div>";
              }

              var statusBadgeHtml = "";
              if (rgSummary && rgSummary.hasHypercorrection) {
                statusBadgeHtml = '<span class="badge badge--error" data-rc-status-badge>Bẫy tự tin!</span>';
              } else if (rgSummary ? rgSummary.isDue : item.hazeActive) {
                statusBadgeHtml = '<span class="haze-badge" data-rc-status-badge>Đến hạn ôn tập</span>';
              } else if (useGame) {
                statusBadgeHtml = '<span class="haze-badge" data-rc-status-badge hidden>Đến hạn ôn tập</span>';
              }

              return (
                '<article class="recall-card' + (isDueOrHaze ? " recall-card--due" : "") + '" data-lesson-id="' + esc(item.lessonId) + '">' +
                  '<div class="stack" style="gap:4px; flex:1; min-width:220px;">' +
                    '<div class="d-flex align-items-center flex-wrap" style="gap:6px;">' +
                      '<span class="editor-chip mono">' + esc(item.lessonId) + "</span>" +
                      '<span class="badge ' + ((rgSummary ? rgSummary.hasHypercorrection : item.priority === "high") ? "badge--error" : "badge--info") + '" data-rc-stage>' + esc(stageBadge) + "</span>" +
                      statusBadgeHtml +
                    "</div>" +
                    '<strong style="font-size:var(--fs-sm);">' + esc(cleanLearnerText(item.lessonTitle || item.lessonId)) + "</strong>" +
                    '<span class="text-secondary" style="font-size:11px;" data-rc-meta>Đã ôn ' + displayReviews + " lần • Chu kỳ " + displayCycle + " ngày</span>" +
                  "</div>" +
                  '<div class="recall-retention">' +
                    '<div class="recall-retention__track"><div class="recall-retention__fill" style="width:' + retPct + '%;"></div></div>' +
                    '<span class="mono" style="font-size:12px;" data-rc-pct>Ghi nhớ ' + retPct + "%</span>" +
                  "</div>" +
                  '<button type="button" class="btn btn--sm ' + (isDueOrHaze ? "btn--primary" : "btn--secondary") + '" data-rc-open="' + esc(item.lessonId) + '">' +
                    (isOpen ? "Đóng thẻ ôn" : "Ôn nhanh 60 giây") +
                  "</button>" +
                  microCheckHtml +
                "</article>"
              );
            }).join("") +
          "</div>"
        : '<div class="empty-state"><p class="empty-state__title">Chưa có bài nào trong lịch ôn tập</p><p class="empty-state__desc">Hoàn thành bài giảng để hệ thống tự động nhắc bạn ôn nhanh sau 1, 3, 7 và 21 ngày.</p><a class="btn btn--primary btn--sm" href="student-lesson-view.html" style="margin-top:10px;">Vào bài giảng</a></div>';

      // Thanh Ôn nhanh 2 phút (Trộn 3 bài đến hạn)
      var quickBannerHtml = "";
      if (window.ReviewEngine && window.ReviewGames && window.ReviewEngine.getBank().length > 0 && !quickSession) {
        var totalBankCards = window.ReviewEngine.getBank().length;
        var mixLabel = Math.min(3, totalBankCards);
        quickBannerHtml =
          '<div class="rg-quick-banner">' +
            '<div class="rg-quick-banner__text">' +
              '<p class="rg-quick-banner__title">' + (isOcean ? "Lặn nhanh 60 giây" : "Ôn tập 60 giây") + ' (Trộn ' + mixLabel + ' thẻ ưu tiên)</p>' +
              '<p class="rg-quick-banner__desc">Xen kẽ các thẻ và dạng bài khác nhau giúp chống nhầm lẫn khái niệm.</p>' +
            "</div>" +
            '<button type="button" class="rg-quick-trigger" data-rg-quick-start>Bắt đầu ôn 60 giây (' + mixLabel + ' thẻ)</button>' +
          "</div>";
      }

      var quickPanelHtml = "";
      if (quickSession) {
        if (quickSession.done) {
          quickPanelHtml =
            '<section class="rg-quick-panel" aria-label="Tổng kết lượt Ôn tập 60 giây">' +
              '<div class="rg-quick-head">' +
                '<div>' +
                  '<span class="rg-concept-label">HOÀN TẤT LƯỢT ÔN NHANH</span>' +
                  '<h3 style="margin:2px 0 0; font-size:18px; color:var(--c-text);">Tổng kết phiên ôn tập</h3>' +
                "</div>" +
                '<button type="button" class="btn btn--secondary btn--sm" data-rg-quick-close>Quay lại danh sách</button>' +
              "</div>" +
              '<div class="rg-quick-summary-grid">' +
                '<div class="rg-quick-stat">' +
                  '<span class="rg-quick-stat__label">Lượt đã hoàn thành</span>' +
                  '<span class="rg-quick-stat__value">' + quickSession.completedCount + "</span>" +
                "</div>" +
                '<div class="rg-quick-stat rg-quick-stat--ok">' +
                  '<span class="rg-quick-stat__label">Số lượt đúng</span>' +
                  '<span class="rg-quick-stat__value">✓ ' + quickSession.correctCount + "</span>" +
                "</div>" +
                '<div class="rg-quick-stat rg-quick-stat--trap">' +
                  '<span class="rg-quick-stat__label">Dính Bẫy tự tin!</span>' +
                  '<span class="rg-quick-stat__value">⚠ ' + quickSession.hyperCount + "</span>" +
                "</div>" +
              "</div>" +
              '<div class="d-flex align-items-center flex-wrap" style="gap:8px;">' +
                '<button type="button" class="btn btn--primary btn--sm" data-rg-quick-start>Ôn lượt mới</button>' +
                '<button type="button" class="btn btn--secondary btn--sm" data-rg-quick-close>Đóng &amp; về danh sách</button>' +
              "</div>" +
            "</section>";
        } else {
          var qCard = quickSession.queue[quickSession.index];
          var qKey = "__quick__";
          var qMode = window.ReviewEngine && typeof window.ReviewEngine.resolveGameModeForCard === "function"
            ? window.ReviewEngine.resolveGameModeForCard(qCard)
            : getActiveModeForCard(qCard);
          if (qMode === "cloze_free") qMode = "cloze";
          var qSupported = window.ReviewGames.getSupportedModesForCard(qCard);
          var qConf = recallConfMap[qCard.cardId] || null;
          var qGraded = gameGradedMap[qCard.cardId] || null;
          var qHasNext = quickSession.index + 1 < quickSession.queue.length;
          var qModePicker = buildModePickerHtml(qKey, qSupported, qMode);
          var qConfFieldset = buildConfidenceFieldsetHtml(qKey, qCard.cardId, qConf, Boolean(qGraded));

          quickPanelHtml =
            '<section class="rg-quick-panel" aria-label="Phiên Ôn tập 60 giây" data-rg-panel="__quick__">' +
              '<div class="rg-quick-head">' +
                '<div class="d-flex align-items-center flex-wrap" style="gap:8px;">' +
                  '<span class="rg-pill rg-pill--accent">Ôn nhanh ' + (quickSession.index + 1) + "/" + quickSession.queue.length + "</span>" +
                  '<span class="rg-pill">' + esc(qCard.cardId) + "</span>" +
                "</div>" +
                qModePicker +
              "</div>" +
              '<div class="rg-concept">' +
                '<span class="rg-concept-label">Ý lõi cần nhớ</span>' +
                '<p class="rg-concept-title">' + esc(qCard.concept) + "</p>" +
              "</div>" +
              '<div data-rg-stage="__quick__"></div>' +
              '<div class="cr-check-bar">' +
                qConfFieldset +
                '<div class="d-flex align-items-center flex-wrap" style="gap:8px;" data-rg-actions="__quick__">' +
                  (!qGraded
                    ? '<button type="button" class="btn btn--primary btn--sm" data-rc-grade="__quick__" disabled>' +
                        esc(window.ReviewGames.getGradeLabel(qMode)) +
                      "</button>"
                    : '<button type="button" class="btn btn--primary btn--sm" data-rg-quick-next>' +
                        (qHasNext ? "Thẻ tiếp theo →" : "Xem tổng kết") +
                      "</button>") +
                  '<button type="button" class="btn btn--secondary btn--sm" data-rc-close="__quick__">Đóng thẻ ôn</button>' +
                "</div>" +
              "</div>" +
              '<div data-rg-feedback="__quick__" aria-live="polite">' +
                (qGraded ? window.ReviewGames.renderFeedbackHtml(qGraded, qCard) : "") +
              "</div>" +
            "</section>";
        }
      }

      var bodyHtml = "";
      if (activeTab === "overview") {
        bodyHtml =
          diagnosticsHtml +
          matrixHtml +
          chipsSummaryHtml +
          (mismatches.length ? ('<div class="stack" style="gap:var(--sp-3);"><h3 style="font-size:var(--fs-base);">Câu dễ nhầm gần nhất</h3>' + mismatchesHtml + "</div>") : "") +
          (recallQueue.length ? ('<div class="stack" style="gap:var(--sp-3);"><h3 style="font-size:var(--fs-base);">Lịch ôn nhanh 60 giây</h3>' + quickBannerHtml + quickPanelHtml + recallHtml + "</div>") : (quickBannerHtml + quickPanelHtml));
      } else if (activeTab === "mismatches") {
        bodyHtml = mismatchesHtml;
      } else if (activeTab === "breakpoints") {
        bodyHtml = breakpointsHtml;
      } else {
        bodyHtml = quickBannerHtml + quickPanelHtml + recallHtml;
      }

      mount.innerHTML =
        '<div class="divelog-panel__head">' +
          '<div class="stack" style="gap:4px;">' +
            '<span class="badge ' + (isOcean ? "badge--teal" : "badge--info") + '">NHẬT KÝ ÔN TẬP</span>' +
            '<h2 style="font-size:var(--fs-lg);">' + esc(panelTitle) + "</h2>" +
            '<p class="text-secondary" style="font-size:var(--fs-xs);">' + esc(panelSub) + "</p>" +
          "</div>" +
          '<a class="btn btn--secondary btn--sm" href="student-lesson-view.html">Vào phòng học</a>' +
        "</div>" +
        tabsHtml +
        '<div role="tabpanel" id="panel-review" aria-labelledby="tab-review"' + (activeTab === "recall" ? "" : " hidden") + '>' + (activeTab === "recall" ? quickBannerHtml + quickPanelHtml + recallHtml : "") + '</div>' +
        '<div role="tabpanel" id="panel-scores" aria-labelledby="tab-scores"' + (activeTab === "overview" ? "" : " hidden") + '>' + (activeTab === "overview" ? diagnosticsHtml + matrixHtml + chipsSummaryHtml + (mismatches.length ? mismatchesHtml : "") : "") + '</div>' +
        '<div role="tabpanel" id="panel-competency" aria-labelledby="tab-competency"' + (activeTab === "breakpoints" || activeTab === "mismatches" ? "" : " hidden") + '>' + (activeTab === "breakpoints" ? breakpointsHtml : (activeTab === "mismatches" ? mismatchesHtml : "")) + '</div>';

      // Bind interactions
      mount.querySelectorAll("[data-dl-tab]").forEach(function (btn) {
        function activateTab() {
          activeTab = btn.getAttribute("data-dl-tab");
          render();
          var active = mount.querySelector('[data-dl-tab="' + activeTab + '"]');
          if (active) active.focus();
        }
        btn.addEventListener("click", activateTab);
        btn.addEventListener("keydown", function (ev) {
          var tabs = Array.prototype.slice.call(mount.querySelectorAll('[role="tab"]'));
          var idx = tabs.indexOf(btn);
          if (ev.key === "ArrowRight" || ev.key === "ArrowLeft" || ev.key === "Home" || ev.key === "End") {
            ev.preventDefault();
            var next = ev.key === "Home" ? 0 : (ev.key === "End" ? tabs.length - 1 : (idx + (ev.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length);
            tabs[next].click();
          } else if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            activateTab();
          }
        });
      });

      mount.querySelectorAll("[data-open-note]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var input = mount.querySelector('[data-mismatch-note="' + btn.getAttribute("data-open-note") + '"]');
          if (input) { input.hidden = false; input.focus(); }
        });
      });

      mount.querySelectorAll("[data-microfix]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          btn.classList.add("is-fixed");
          btn.textContent = mount.querySelector('[data-microfix-right="' + btn.getAttribute("data-microfix") + '"]').textContent;
          var resolveBtn = btn.closest("article").querySelector("[data-resolve-mismatch]");
          if (resolveBtn) resolveBtn.disabled = false;
        });
      });
      mount.querySelectorAll("[data-reason]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (window.ReviewEngine && typeof window.ReviewEngine.saveCardReason === "function") window.ReviewEngine.saveCardReason(btn.getAttribute("data-card-id"), btn.getAttribute("data-reason"));
        });
      });
      mount.querySelectorAll("[data-pin-card]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (window.ReviewEngine && typeof window.ReviewEngine.toggleCheatSheetPin === "function") window.ReviewEngine.toggleCheatSheetPin(btn.getAttribute("data-pin-card"));
        });
      });
      mount.querySelectorAll("[data-save-note]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-save-note");
          var inp = mount.querySelector('[data-mismatch-note="' + id + '"]');
          if (D && inp) {
            D.updateMismatchReflection(id, inp.value);
            if (window.THPStore) window.THPStore.toast("Đã lưu ghi chú", "Ghi chú của bạn đã được lưu vào Nhật ký ôn tập.");
          }
        });
      });

      mount.querySelectorAll("[data-resolve-mismatch]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-resolve-mismatch");
          var nextVal = btn.getAttribute("data-resolved") !== "1";
          if (D) {
            D.resolveMismatch(id, nextVal);
            render();
          }
        });
      });

      // Bind mini-game tương tác (Ôn nhanh 2 phút hoặc thẻ bài học có trong REVIEW_BANK)
      activeGameSession = null;
      activeGameStatus = null;
      var activeMountKey = null;
      var activeGameCard = null;
      if (quickSession && !quickSession.done && quickSession.queue[quickSession.index]) {
        activeMountKey = "__quick__";
        activeGameCard = quickSession.queue[quickSession.index];
      } else if (openRecallLessonId && hasReviewGameCards(openRecallLessonId)) {
        activeMountKey = openRecallLessonId;
        activeGameCard = getActiveCardForLesson(openRecallLessonId);
      }
      if (activeMountKey && activeGameCard) {
        var stageMount = mount.querySelector('[data-rg-stage="' + activeMountKey + '"]');
        var gameMode = getActiveModeForCard(activeGameCard);
        if (stageMount) {
          var cardStNow = window.ReviewEngine.getCardState(activeGameCard.cardId);
          activeGameSession = window.ReviewGames.mount(stageMount, activeGameCard, gameMode, {
            onStateChange: function (status) {
              activeGameStatus = status;
              syncGameGradeBar(activeMountKey, activeGameCard.cardId);
            },
            onSubmitShortcut: function () {
              if (!activeGameStatus || !activeGameStatus.canGrade) return;
              if (!recallConfMap[activeGameCard.cardId] || gameGradedMap[activeGameCard.cardId]) return;
              var gBtn = mount.querySelector('[data-rc-grade="' + activeMountKey + '"]');
              if (gBtn && !gBtn.disabled) gBtn.click();
            }
          }, { intervalDays: cardStNow.intervalDays, hideWordBank: gameMode === "cloze_free" });
          if (gameGradedMap[activeGameCard.cardId] && activeGameSession) {
            activeGameSession.revealResult();
          }
        }
      }

      mount.querySelectorAll("[data-rg-quick-start]").forEach(function (btn) {
        btn.addEventListener("click", startQuickReview);
      });
      mount.querySelectorAll("[data-rg-quick-close]").forEach(function (btn) {
        btn.addEventListener("click", closeQuickReview);
      });
      mount.querySelectorAll("[data-rg-quick-next]").forEach(function (btn) {
        btn.addEventListener("click", advanceQuickReview);
      });

      mount.querySelectorAll("[data-rg-mode-toggle]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          modeMenuOpen = !modeMenuOpen;
          var popId = btn.getAttribute("aria-controls");
          var pop = popId ? mount.querySelector("#" + popId) : null;
          btn.setAttribute("aria-expanded", modeMenuOpen ? "true" : "false");
          if (pop) pop.hidden = !modeMenuOpen;
        });
      });

      mount.querySelectorAll("[data-rg-card]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var lid = btn.getAttribute("data-rg-lesson");
          var cid = btn.getAttribute("data-rg-card");
          if (activeCardIdMap[lid] === cid) return;
          activeCardIdMap[lid] = cid;
          modeMenuOpen = false;
          delete gameGradedMap[cid];
          delete recallConfMap[cid];
          render();
        });
      });

      mount.querySelectorAll("[data-rg-mode]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var lid = btn.getAttribute("data-rg-lesson");
          var nextMode = btn.getAttribute("data-rg-mode");
          var cardObj = (lid === "__quick__" && quickSession && !quickSession.done)
            ? quickSession.queue[quickSession.index]
            : getActiveCardForLesson(lid);
          if (!cardObj) return;
          // Đổi kiểu chơi giữa chừng: reset bản nháp/trạng thái chấm UI, KHÔNG đụng localStorage
          activeGameModeMap[cardObj.cardId] = nextMode;
          modeMenuOpen = false;
          delete gameGradedMap[cardObj.cardId];
          delete recallConfMap[cardObj.cardId];
          render();
        });
      });

      mount.querySelectorAll("[data-rg-replay]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var lid = btn.getAttribute("data-rg-replay");
          var cardObj = getActiveCardForLesson(lid);
          if (!cardObj) return;
          modeMenuOpen = false;
          delete gameGradedMap[cardObj.cardId];
          delete recallConfMap[cardObj.cardId];
          delete activeGameModeMap[cardObj.cardId];
          render();
        });
      });

      mount.querySelectorAll("[data-bp-verify]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var lid = btn.getAttribute("data-bp-verify");
          var chId = btn.getAttribute("data-bp-ch");
          var title = btn.getAttribute("data-bp-title");
          if (D && typeof D.scheduleRecall === "function") {
            D.scheduleRecall(lid, { chapterId: chId, lessonTitle: title });
          }
          activeTab = "recall";
          openRecallLessonId = lid;
          delete recallPickMap[lid];
          delete recallConfMap[lid];
          delete recallGradedMap[lid];
          if (hasReviewGameCards(lid)) {
            var bpCard = getActiveCardForLesson(lid);
            if (bpCard) {
              delete gameGradedMap[bpCard.cardId];
              delete recallConfMap[bpCard.cardId];
            }
          }
          render();
        });
      });

      mount.querySelectorAll("[data-rc-open]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var lid = btn.getAttribute("data-rc-open");
          quickSession = null;
          modeMenuOpen = false;
          if (openRecallLessonId === lid) {
            openRecallLessonId = null;
          } else {
            openRecallLessonId = lid;
            delete recallPickMap[lid];
            delete recallConfMap[lid];
            delete recallGradedMap[lid];
            if (hasReviewGameCards(lid)) {
              var openCard = getActiveCardForLesson(lid);
              if (openCard) {
                delete gameGradedMap[openCard.cardId];
                delete recallConfMap[openCard.cardId];
                delete activeGameModeMap[openCard.cardId];
              }
            }
          }
          render();
        });
      });

      mount.querySelectorAll("[data-rc-close]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var lid = btn.getAttribute("data-rc-close");
          modeMenuOpen = false;
          if (lid === "__quick__") {
            closeQuickReview();
            return;
          }
          openRecallLessonId = null;
          render();
        });
      });

      mount.querySelectorAll("[data-rc-opt]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var lid = btn.getAttribute("data-rc-opt");
          if (recallGradedMap[lid]) return;
          recallPickMap[lid] = btn.getAttribute("data-letter");
          render();
        });
      });

      mount.querySelectorAll("[data-rc-conf]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var lid = btn.getAttribute("data-rc-conf");
          var confKey = btn.getAttribute("data-rc-conf-key") || lid;
          var val = Number(btn.getAttribute("data-val"));
          if (lid === "__quick__" || hasReviewGameCards(lid)) {
            if (gameGradedMap[confKey]) return;
            recallConfMap[confKey] = val;
            mount.querySelectorAll('[data-rc-conf="' + lid + '"]').forEach(function (p) {
              var match = Number(p.getAttribute("data-val")) === val;
              p.classList.toggle("is-selected", match);
              p.setAttribute("aria-pressed", match ? "true" : "false");
            });
            syncGameGradeBar(lid, confKey);
            return;
          }
          if (recallGradedMap[lid]) return;
          recallConfMap[lid] = val;
          render();
        });
      });

      mount.querySelectorAll("[data-rc-grade]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var lid = btn.getAttribute("data-rc-grade");
          var isQuick = lid === "__quick__";
          if (isQuick || hasReviewGameCards(lid)) {
            var activeCard = isQuick
              ? (quickSession && !quickSession.done ? quickSession.queue[quickSession.index] : null)
              : getActiveCardForLesson(lid);
            if (!activeCard || !activeGameSession) return;
            var confVal = recallConfMap[activeCard.cardId];
            if (!confVal || gameGradedMap[activeCard.cardId]) return;
            var evalRes = activeGameSession.evaluate();
            if (!evalRes || !evalRes.ready) return;

            var realLessonId = activeCard.lessonCode || lid;
            var itemObj = recallQueue.find(function (x) { return x.lessonId === realLessonId; }) || { lessonId: realLessonId };
            var reviewRes = window.ReviewEngine.recordReview(activeCard.cardId, {
              confidence: confVal,
              isCorrect: evalRes.isCorrect,
              hintLevel: evalRes.hintLevel,
              hintFactor: evalRes.hintFactor,
              mode: activeGameSession.mode
            });
            gameGradedMap[activeCard.cardId] = reviewRes;
            activeGameSession.revealResult();

            if (isQuick && quickSession) {
              quickSession.completedCount += 1;
              if (reviewRes.isCorrect) quickSession.correctCount += 1;
              if (reviewRes.outcome === "hypercorrection") {
                quickSession.hyperCount += 1;
                // Xếp lại thẻ dính Bẫy tự tin! vào cuối phiên (tối đa 1 lần mỗi thẻ)
                if (!quickSession.requeuedIds[activeCard.cardId]) {
                  quickSession.requeuedIds[activeCard.cardId] = true;
                  quickSession.queue.push(activeCard);
                }
              }
            }

            isSyncingReview = true;
            try {
              window.ReviewEngine.syncLessonToDeepCS(realLessonId, reviewRes, {
                cardId: activeCard.cardId,
                chapterId: itemObj.chapterId,
                lessonTitle: itemObj.lessonTitle || activeCard.lessonTitle,
                concept: activeCard.concept,
                explanation: activeCard.explanation
              });
            } finally {
              isSyncingReview = false;
            }

            // Cập nhật trực tiếp feedback, header thẻ & nút thao tác (giữ nguyên màu đỏ/xanh ở ô input & cặp nối!)
            var fbSlot = mount.querySelector('[data-rg-feedback="' + lid + '"]');
            if (fbSlot) fbSlot.innerHTML = window.ReviewGames.renderFeedbackHtml(reviewRes, activeCard);
            var actSlot = mount.querySelector('[data-rg-actions="' + lid + '"]');
            if (actSlot) {
              if (isQuick && quickSession) {
                var hasNext = quickSession.index + 1 < quickSession.queue.length;
                actSlot.innerHTML =
                  '<button type="button" class="btn btn--primary btn--sm" data-rg-quick-next>' +
                    (hasNext ? "Thẻ tiếp theo →" : "Xem tổng kết") +
                  "</button>" +
                  '<button type="button" class="btn btn--secondary btn--sm" data-rc-close="__quick__">Đóng thẻ ôn</button>';
                var nxt = actSlot.querySelector("[data-rg-quick-next]");
                if (nxt) nxt.addEventListener("click", advanceQuickReview);
                var qCls = actSlot.querySelector('[data-rc-close="__quick__"]');
                if (qCls) qCls.addEventListener("click", closeQuickReview);
              } else {
                actSlot.innerHTML =
                  '<button type="button" class="btn btn--secondary btn--sm" data-rg-replay="' + esc(lid) + '">Làm lại thẻ này</button>' +
                  '<button type="button" class="btn btn--secondary btn--sm" data-rc-close="' + esc(lid) + '">Đóng thẻ ôn</button>';
                var rpl = actSlot.querySelector('[data-rg-replay="' + lid + '"]');
                if (rpl) {
                  rpl.addEventListener("click", function () {
                    modeMenuOpen = false;
                    delete gameGradedMap[activeCard.cardId];
                    delete recallConfMap[activeCard.cardId];
                    delete activeGameModeMap[activeCard.cardId];
                    render();
                  });
                }
                var clsBtn = actSlot.querySelector('[data-rc-close="' + lid + '"]');
                if (clsBtn) {
                  clsBtn.addEventListener("click", function () {
                    modeMenuOpen = false;
                    openRecallLessonId = null;
                    render();
                  });
                }
              }
            }
            mount.querySelectorAll('[data-rc-conf="' + lid + '"]').forEach(function (p) {
              p.disabled = true;
            });
            syncOuterRecallCardHeader(realLessonId);

            if (window.THPStore) {
              var toastTone = reviewRes.outcome === "hypercorrection"
                ? "warning"
                : (reviewRes.isCorrect ? "success" : "info");
              window.THPStore.toast(
                reviewRes.badgeLabel,
                reviewRes.headline,
                toastTone
              );
            }
            return;
          }

          var picked = recallPickMap[lid];
          var conf = recallConfMap[lid];
          if (!picked || !conf) return;
          var item = recallQueue.find(function (x) { return x.lessonId === lid; }) || { lessonId: lid };
          var checkQ = buildTransferMiniCheck(item);
          var isRight = picked === checkQ.correct;

          if (D && typeof D.completeRecallReview === "function") {
            var res = D.completeRecallReview(lid, conf, isRight, {
              chapterId: item.chapterId,
              lessonTitle: item.lessonTitle,
              transferPrompt: checkQ.transferPrompt || item.transferPrompt,
              predicted: picked + ". " + cleanLearnerText(checkQ.options[picked] || ""),
              actual: checkQ.correct + ". " + cleanLearnerText(checkQ.options[checkQ.correct] || ""),
              prompt: checkQ.question,
              explain: checkQ.explain,
              schulteLevel: checkQ.schulteLevel
            });
            // Chỉ tự động đánh dấu nắm vững Điểm cốt lõi khi trả lời đúng tình huống vận dụng
            if (isRight && typeof D.masterBreakpoint === "function") {
              D.masterBreakpoint(lid);
            }
            var nextInt = res && res.recall ? res.recall.intervalDays : (isRight ? 3 : 1);
            recallGradedMap[lid] = { isRight: isRight, nextInterval: nextInt };
            if (window.THPStore) {
              window.THPStore.toast(
                "Đã cập nhật lịch ôn tập",
                isRight
                  ? ("Trả lời đúng “" + cleanLearnerText(item.lessonTitle || lid) + "” — hẹn ôn lại sau " + nextInt + " ngày.")
                  : ("Đã đặt lịch ôn sớm sau 1 ngày để củng cố “" + cleanLearnerText(item.lessonTitle || lid) + "”."),
                isRight ? "success" : "info"
              );
            }
            render();
          }
        });
      });
    }

    render();
    loadCurriculumOnce();
    document.addEventListener("keydown", function (ev) {
      var isQuickActive = Boolean(quickSession && !quickSession.done && quickSession.queue[quickSession.index]);
      var targetKey = isQuickActive ? "__quick__" : (openRecallLessonId && hasReviewGameCards(openRecallLessonId) ? openRecallLessonId : null);
      if (!targetKey) return;

      if (ev.key === "Escape") {
        // Khi đang mở popover Đổi kiểu chơi thì đóng menu tại chỗ (giữ nguyên bản nháp); ngược lại đóng thẻ ôn
        if (modeMenuOpen) {
          modeMenuOpen = false;
          var tBtn = mount.querySelector('[data-rg-mode-toggle="' + targetKey + '"]');
          var tPop = mount.querySelector("#rg-mode-pop-" + targetKey);
          if (tBtn) tBtn.setAttribute("aria-expanded", "false");
          if (tPop) tPop.hidden = true;
          return;
        }
        if (isQuickActive) {
          closeQuickReview();
        } else {
          openRecallLessonId = null;
          render();
        }
        return;
      }

      if (window.ReviewGames && window.ReviewGames.isTypingTarget(ev.target)) return;

      if (activeGameSession && typeof activeGameSession.handleKeydown === "function") {
        if (activeGameSession.handleKeydown(ev)) return;
      }

      var curCard = isQuickActive ? quickSession.queue[quickSession.index] : getActiveCardForLesson(targetKey);
      if (!curCard) return;

      if (ev.key === "Enter") {
        if (isQuickActive && gameGradedMap[curCard.cardId]) {
          ev.preventDefault();
          advanceQuickReview();
          return;
        }
        if (!gameGradedMap[curCard.cardId] && recallConfMap[curCard.cardId] && activeGameStatus && activeGameStatus.canGrade) {
          var enterBtn = mount.querySelector('[data-rc-grade="' + targetKey + '"]');
          if (enterBtn && !enterBtn.disabled) {
            ev.preventDefault();
            enterBtn.click();
          }
        }
        return;
      }

      if (/^[1-5]$/.test(ev.key)) {
        if (gameGradedMap[curCard.cardId]) return;
        var btn = mount.querySelector('[data-rc-conf="' + targetKey + '"][data-val="' + ev.key + '"]');
        if (btn && !btn.disabled) btn.click();
      }
    });
    window.addEventListener("thp:modechange", function () {
      loadCurriculumOnce();
      render();
    });
    window.addEventListener("thp:deepcschange", function () {
      if (isSyncingReview) return;
      render();
    });
  }

  function initResultsList() {
    var listEl = document.getElementById("results-list-body");
    if (!listEl) return;

    var S = window.THPStore;
    var loadedCurriculum = (S && typeof S.getCurrentCurriculum === "function") ? S.getCurrentCurriculum() : null;
    var searchInput = document.getElementById("results-search");
    var emptyEl = document.getElementById("results-empty");
    var emptyTitleEl = document.getElementById("results-empty-title");
    var emptyDescEl = document.getElementById("results-empty-desc");
    var emptyCtaEl = document.getElementById("results-empty-cta");
    var tabBtns = document.querySelectorAll("[data-result-filter]");
    var currentFilter = "all";
    var currentModel = null;

    function avgOf(arr) {
      if (!arr || !arr.length) return null;
      return arr.reduce(function (a, b) { return a + b; }, 0) / arr.length;
    }

    function computeSkillGroups(model) {
      var chapters = [
        { id: "ch1", label: "Chương 1: Tin học văn phòng", color: "sky" },
        { id: "ch2", label: "Chương 2: Hệ điều hành & Máy tính", color: "teal" },
        { id: "ch3", label: "Chương 3: Mạng & Internet", color: "blue" },
        { id: "ch4", label: "Chương 4: An toàn & Bảo mật", color: "purple" },
        { id: "ch5", label: "Chương 5: Tư duy thuật toán", color: "teal" }
      ];
      return chapters.map(function (chapter) {
        var scores = [];
        model.gradedPractices.forEach(function (gp) {
          var practice = gp.sub || {};
          var practiceId = String(gp.practiceId || "").toUpperCase();
          var chapterId = practice.chapterId || (practice.chapter && String(practice.chapter).match(/Chương\\s*(\\d)/i) ? "ch" + String(practice.chapter).match(/Chương\\s*(\\d)/i)[1] : "");
          if (!chapterId) chapterId = inferChapterId(practiceId, practice);
          if (chapterId === chapter.id) scores.push(gp.score);
        });
        Object.keys(model.bestQuizById || {}).forEach(function (key) {
          var quiz = model.bestQuizById[key];
          if (normStr(quiz.chapterId) === chapter.id || normStr(quiz.quizId) === "quiz-" + chapter.id) scores.push(quiz.norm10);
        });
        return { key: chapter.id, shortLabel: "Chương " + chapter.id.slice(-1), label: chapter.label, color: chapter.color, avg: avgOf(scores) };
      });
    }

    function renderHeroAndKpis(model, skillGroups) {
      var hasGrades = model.totalGradedItems > 0 && model.avg !== null;
      var avgStr = hasGrades ? model.avg.toFixed(1) : "—";

      // Topbar progress
      var topbarProg = document.getElementById("results-topbar-progress");
      if (topbarProg) {
        topbarProg.innerHTML = '<b class="mono-sky">' + model.lessonPct + "%</b> • " + model.doneCount + "/" + model.totalLessons + " bài";
      }

      // Hero banner
      var bannerBadge = document.getElementById("results-banner-badge");
      var bannerTitle = document.getElementById("results-banner-title");
      var bannerDesc = document.getElementById("results-banner-desc");
      var bannerChips = document.getElementById("results-banner-chips");
      var gaugeWrap = document.getElementById("results-gauge");
      var gaugeVal = document.getElementById("results-gauge-value") || document.querySelector(".results-gauge__value");
      var gaugeCircle = document.getElementById("results-gauge-fill") || document.querySelector(".results-gauge__fill");

      if (gaugeVal) gaugeVal.textContent = avgStr;
      if (gaugeWrap) {
        gaugeWrap.setAttribute(
          "aria-label",
          hasGrades ? ("Điểm trung bình " + avgStr + " trên 10") : "Chưa có điểm trung bình"
        );
      }
      if (gaugeCircle) {
        var offset = hasGrades ? (314.16 * (1 - Math.min(1, Math.max(0, model.avg / 10)))) : 314.16;
        gaugeCircle.setAttribute("stroke-dashoffset", offset.toFixed(2));
      }

      if (hasGrades) {
        var rankLabel = "CẦN CỦNG CỐ • HỌC KỲ HIỆN TẠI";
        var rankCls = "badge badge--error";
        if (model.avg >= 8.5) {
          rankLabel = "XẾP LOẠI GIỎI • HỌC KỲ HIỆN TẠI";
          rankCls = "badge badge--success";
        } else if (model.avg >= 7.0) {
          rankLabel = "XẾP LOẠI KHÁ • HỌC KỲ HIỆN TẠI";
          rankCls = "badge badge--info";
        } else if (model.avg >= 5.0) {
          rankLabel = "ĐẠT YÊU CẦU • HỌC KỲ HIỆN TẠI";
          rankCls = "badge badge--warning";
        }
        if (bannerBadge) {
          bannerBadge.className = rankCls;
          bannerBadge.textContent = rankLabel;
        }
        if (bannerTitle) {
          bannerTitle.textContent = "Điểm trung bình hiện tại " + avgStr + "/10 (" + model.totalGradedItems + " bài đã có điểm)";
        }
        if (bannerDesc) {
          bannerDesc.textContent =
            "Bạn đã hoàn thành " + model.doneCount + "/" + model.totalLessons + " bài giảng, có " +
            model.gradedPracticesCount + " bài thực hành đã chấm và " +
            model.completedQuizzesCount + " bài kiểm tra trắc nghiệm đã ghi nhận điểm.";
        }
        if (bannerChips) {
          var chips = skillGroups
            .filter(function (g) { return g.avg !== null; })
            .map(function (g) {
              return '<span class="editor-chip">' + esc(g.shortLabel) + ": " + g.avg.toFixed(1) + "/10</span>";
            });
          if (!chips.length) {
            chips.push('<span class="editor-chip">Bài đã có điểm: ' + model.totalGradedItems + "</span>");
          }
          bannerChips.innerHTML = chips.join("");
        }
      } else {
        if (bannerBadge) {
          bannerBadge.className = "badge badge--info";
          bannerBadge.textContent = "CHƯA CÓ ĐIỂM • HỌC KỲ HIỆN TẠI";
        }
        if (bannerTitle) {
          bannerTitle.textContent = model.doneCount > 0
            ? ("Đã học " + model.doneCount + "/" + model.totalLessons + " bài giảng — hãy nộp bài đầu tiên")
            : "Sẵn sàng bắt đầu hành trình học tập CSE122";
        }
        if (bannerDesc) {
          bannerDesc.textContent =
            "Tài khoản của bạn hiện chưa có bài thực hành được chấm hoặc bài kiểm tra nào. Hãy bắt đầu từ Thực hành Chương 1 hoặc Kiểm tra Chương 1 để hệ thống ghi nhận điểm.";
        }
        if (bannerChips) {
          bannerChips.innerHTML =
            '<span class="editor-chip">Thực hành đã chấm: 0</span>' +
            '<span class="editor-chip">Trắc nghiệm đã làm: 0</span>' +
            '<span class="editor-chip">Bài giảng: ' + model.doneCount + "/" + model.totalLessons + "</span>";
        }
      }

      // 4 KPI Cards
      var kpiAvg = document.getElementById("res-kpi-avg");
      var kpiAvgMeta = document.getElementById("res-kpi-avg-meta");
      var kpiGraded = document.getElementById("res-kpi-graded");
      var kpiGradedMeta = document.getElementById("res-kpi-graded-meta");
      var kpiTodo = document.getElementById("res-kpi-todo");
      var kpiTodoMeta = document.getElementById("res-kpi-todo-meta");
      var kpiLessons = document.getElementById("res-kpi-lessons");
      var kpiLessonsMeta = document.getElementById("res-kpi-lessons-meta");

      if (kpiAvg) kpiAvg.textContent = avgStr;
      if (kpiAvgMeta) {
        kpiAvgMeta.textContent = hasGrades
          ? ("Tính từ " + model.totalGradedItems + " bài đã có điểm")
          : "Chưa có bài được chấm điểm";
      }
      if (kpiGraded) kpiGraded.textContent = String(model.totalGradedItems).padStart(2, "0");
      if (kpiGradedMeta) {
        kpiGradedMeta.textContent = model.gradedPracticesCount + " thực hành • " + model.completedQuizzesCount + " trắc nghiệm";
      }
      var totalTodo = model.todoPracticesCount + model.todoQuizzesCount;
      if (kpiTodo) kpiTodo.textContent = String(totalTodo).padStart(2, "0");
      if (kpiTodoMeta) {
        kpiTodoMeta.textContent = model.todoPracticesCount + " thực hành • " + model.todoQuizzesCount + " kiểm tra";
      }
      if (kpiLessons) kpiLessons.textContent = model.lessonPct + "%";
      if (kpiLessonsMeta) {
        kpiLessonsMeta.textContent = model.doneCount + "/" + model.totalLessons + " bài đã hoàn thành";
      }
    }

    function renderCompetencyAndHistory(model, skillGroups) {
      var compList = document.getElementById("results-competency-list");
      var compAdvice = document.getElementById("results-competency-advice");

      if (compList) {
        compList.innerHTML = skillGroups.map(function (g) {
          var hasVal = g.avg !== null;
          var pct = hasVal ? Math.min(100, Math.max(0, Math.round(g.avg * 10))) : 0;
          var valTxt = hasVal ? (g.avg.toFixed(1) + " / 10") : "Chưa có điểm";
          var valCls = hasVal ? ("prog-row__value value--" + g.color) : "prog-row__value text-secondary";
          return (
            '<div class="prog-row">' +
              '<div class="prog-row__head"><span>' + esc(g.label) + '</span><span class="' + valCls + '">' + esc(valTxt) + "</span></div>" +
              '<div class="prog-row__track"><span class="prog-row__fill prog-row__fill--' + g.color + '" style="width: ' + pct + '%;"></span></div>' +
            "</div>"
          );
        }).join("");
      }

      if (compAdvice) {
        if (model.totalGradedItems === 0) {
          compAdvice.innerHTML =
            '<p class="alert__title">Gợi ý bước tiếp theo</p>' +
            '<p class="alert__desc">Chưa có dữ liệu điểm số cho tài khoản hiện tại. Hãy bắt đầu từ <strong>Thực hành Chương 1</strong> hoặc làm <strong>Kiểm tra Chương 1</strong> để hệ thống phân tích năng lực từng nhóm kỹ năng.</p>';
        } else {
          var missing = skillGroups.filter(function (g) { return g.avg === null; });
          var scored = skillGroups.filter(function (g) { return g.avg !== null; }).sort(function (a, b) { return a.avg - b.avg; });
          var desc = "";
          if (scored.length && scored[0].avg < 7.0) {
            desc = "Nhóm <strong>" + esc(scored[0].shortLabel) + "</strong> đang ở mức " + scored[0].avg.toFixed(1) + "/10 — bạn nên ôn lại bài giảng liên quan và làm thêm bài thực hành trước khi kiểm tra tiếp.";
          } else if (missing.length) {
            desc = "Bạn đã có điểm tốt ở nhóm đã làm. Tiếp theo hãy bổ sung bài ở nhóm <strong>" + esc(missing[0].shortLabel) + "</strong> để hoàn thiện hồ sơ năng lực.";
          } else {
            desc = "Các nhóm kỹ năng của bạn đang đồng đều (nhóm thấp nhất: <strong>" + esc(scored[0].shortLabel) + "</strong> — " + scored[0].avg.toFixed(1) + "/10). Hãy tiếp tục duy trì tiến độ các chương tiếp theo.";
          }
          compAdvice.innerHTML =
            '<p class="alert__title">Gợi ý cải thiện</p>' +
            '<p class="alert__desc">' + desc + "</p>";
        }
      }

      var historyEl = document.getElementById("results-history-timeline");
      var historyCta = document.getElementById("results-history-cta");
      if (historyEl) {
        var events = [];
        model.mySubs.forEach(function (sub) {
          var pid = sub.practiceId || "TH";
          var ts = parseSubmissionTimestamp(sub);
          if (sub.status === "graded") {
            var scTxt = isValidScore(sub.score) ? (formatScoreDisplay(sub.score) + "/10") : "Đã chấm";
            events.push({
              done: true,
              title: pid + " đã chấm • " + scTxt,
              meta: (sub.gradedAt || sub.submittedAt || "Gần đây") + (sub.grader ? (" • GV " + sub.grader) : ""),
              ts: ts + 1
            });
          } else if (sub.status === "rejected") {
            events.push({
              done: false,
              title: pid + " yêu cầu chỉnh sửa",
              meta: (sub.gradedAt || sub.submittedAt || "Gần đây") + (sub.grader ? (" • GV " + sub.grader) : ""),
              ts: ts + 1
            });
          }
          events.push({
            done: true,
            title: "Nộp bài " + pid + (sub.stepsTotal ? (" (" + (sub.stepsDone || 0) + "/" + sub.stepsTotal + " bước)") : ""),
            meta: (sub.submittedAt || "Gần đây") + (sub.id ? (" • Mã " + sub.id) : ""),
            ts: ts
          });
        });

        model.myQuizzes.forEach(function (att) {
          var chNum = att.chapterId.replace(/\D/g, "") || "1";
          var label = att.isFinal ? "Thi cuối kỳ" : ("Kiểm tra Ch." + chNum);
          events.push({
            done: att.passed,
            title: label + " (Lần " + String(att.attemptNo).padStart(2, "0") + ") • " + att.score + "/" + att.total,
            meta: att.date || "Gần đây",
            ts: att.timestamp || 0
          });
        });

        events.sort(function (a, b) { return b.ts - a.ts; });

        if (!events.length) {
          historyEl.innerHTML =
            '<div class="timeline__item">' +
              '<span class="timeline__num" aria-hidden="true">01</span>' +
              '<div>' +
                '<p class="timeline__title">Chưa có bài nộp nào — hãy bắt đầu từ Thực hành Chương 1</p>' +
                '<p class="timeline__meta">Lịch sử nộp thực hành và kiểm tra của bạn sẽ hiển thị tự động tại đây.</p>' +
              "</div>" +
            "</div>";
        } else {
          historyEl.innerHTML = events.slice(0, 5).map(function (ev, idx) {
            return (
              '<div class="timeline__item' + (ev.done ? " timeline__item--done" : "") + '">' +
                '<span class="timeline__num" aria-hidden="true">' + String(idx + 1).padStart(2, "0") + "</span>" +
                '<div>' +
                  '<p class="timeline__title">' + esc(ev.title) + "</p>" +
                  '<p class="timeline__meta">' + esc(ev.meta) + "</p>" +
                "</div>" +
              "</div>"
            );
          }).join("");
        }
      }

      if (historyCta) {
        if (model.mySubs.length) {
          var latestSub = model.mySubs[0];
          var qs = [];
          if (latestSub.id) qs.push("sub=" + encodeURIComponent(latestSub.id));
          if (latestSub.practiceId) qs.push("id=" + encodeURIComponent(latestSub.practiceId));
          historyCta.setAttribute("href", "student-submission-result.html" + (qs.length ? ("?" + qs.join("&")) : ""));
          historyCta.textContent = "Xem chi tiết bài nộp " + (latestSub.practiceId || "");
        } else if (model.myQuizzes.length) {
          historyCta.setAttribute("href", "student-quiz-list.html");
          historyCta.textContent = "Xem trung tâm kiểm tra";
        } else {
          historyCta.setAttribute("href", "student-my-assignments.html");
          historyCta.textContent = "Bắt đầu Thực hành Chương 1";
        }
      }
    }

    function renderTable() {
      if (!currentModel) return;
      var itemsAll = currentModel.items;
      var q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      var items = itemsAll.filter(function (item) {
        if (currentFilter === "practice" && item.category !== "practice") return false;
        if (currentFilter === "quiz" && item.category !== "quiz") return false;
        if (currentFilter === "todo" && item.status !== "todo" && item.status !== "rejected") return false;
        if (q) {
          var hay = (item.code + " " + item.title + " " + item.software + " " + item.feedback).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      if (emptyEl) {
        emptyEl.hidden = items.length > 0;
        if (items.length === 0) {
          var isCompletelyEmpty = itemsAll.length === 0;
          if (emptyTitleEl) {
            emptyTitleEl.textContent = isCompletelyEmpty
              ? "Chưa có bài nộp nào — hãy bắt đầu từ Thực hành Chương 1"
              : "Không tìm thấy bài phù hợp";
          }
          if (emptyDescEl) {
            emptyDescEl.textContent = isCompletelyEmpty
              ? "Khi bạn nộp bài thực hành hoặc hoàn thành bài kiểm tra trắc nghiệm, điểm số và nhận xét sẽ hiển thị tại đây."
              : 'Thử xóa từ khóa tìm kiếm hoặc chọn tab "Tất cả".';
          }
          if (emptyCtaEl) {
            emptyCtaEl.hidden = !isCompletelyEmpty;
          }
        }
      }

      if (items.length === 0) {
        listEl.innerHTML = "";
        return;
      }

      listEl.innerHTML = items.map(function (item) {
        var scoreText = item.score !== null ? item.score.toFixed(1).replace(/\.0$/, "") + "/" + item.maxScore : "—";
        var btnCls = item.actionVariant === "primary" ? "btn btn--primary btn--sm" : "btn btn--secondary btn--sm";
        return (
          '<article class="res-item">' +
            '<div class="res-item__main">' +
              '<div class="res-item__tags">' +
                '<span class="editor-chip mono">' + esc(item.code) + "</span>" +
                '<span class="badge badge--neutral">' + esc(item.software) + "</span>" +
                '<span class="badge ' + badgeClass(item.status) + '">' + esc(item.statusLabel) + "</span>" +
              "</div>" +
              '<h3 class="res-item__title">' + esc(item.title) + "</h3>" +
              '<p class="res-item__desc">' + esc(item.feedback) + "</p>" +
            "</div>" +
            '<div class="res-item__side">' +
              '<div class="res-item__score-wrap">' +
                '<span class="score-pill mono ' + scoreClass(item.score, item.maxScore) + '">' + scoreText + "</span>" +
                '<span class="res-item__date">' + esc(item.dateLabel) + "</span>" +
              "</div>" +
              '<a class="' + btnCls + '" href="' + esc(item.actionHref) + '">' + esc(item.actionLabel) + "</a>" +
            "</div>" +
          "</article>"
        );
      }).join("");
    }

    function renderAll() {
      currentModel = buildLearningResultsModel(loadedCurriculum);
      var skillGroups = computeSkillGroups(currentModel);
      renderHeroAndKpis(currentModel, skillGroups);
      renderCompetencyAndHistory(currentModel, skillGroups);

      var itemsAll = currentModel.items;
      var todoInList = itemsAll.filter(function (i) { return i.status === "todo" || i.status === "rejected"; }).length;
      var counts = {
        all: itemsAll.length,
        practice: itemsAll.filter(function (i) { return i.category === "practice"; }).length,
        quiz: itemsAll.filter(function (i) { return i.category === "quiz"; }).length,
        todo: todoInList
      };
      tabBtns.forEach(function (btn) {
        var k = btn.getAttribute("data-result-filter");
        if (k === "all") btn.textContent = "Tất cả (" + counts.all + ")";
        else if (k === "practice") btn.textContent = "Thực hành (" + counts.practice + ")";
        else if (k === "quiz") btn.textContent = "Kiểm tra (" + counts.quiz + ")";
        else if (k === "todo") btn.textContent = "Cần hoàn thành (" + counts.todo + ")";
      });

      renderTable();
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentFilter = btn.getAttribute("data-result-filter") || "all";
        tabBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-on", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        renderTable();
      });
    });

    if (searchInput) searchInput.addEventListener("input", renderTable);

    renderAll();

    function loadCurr() {
      if (S && typeof S.loadCurriculumForMode === "function") {
        S.loadCurriculumForMode(getMode()).then(function (curr) {
          loadedCurriculum = curr;
          renderAll();
        });
      }
    }
    loadCurr();
    window.addEventListener("thp:modechange", loadCurr);
  }

  function parseSubmissionTimestamp(sub) {
    if (!sub) return 0;
    var iso = sub.submittedAtIso || sub.updatedAt || sub.createdAt;
    if (iso) {
      var t = Date.parse(iso);
      if (!isNaN(t)) return t;
    }
    var raw = String(sub.submittedAt || "");
    var m = raw.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);
    if (m) {
      var d = new Date(
        Number(m[3]),
        Number(m[2]) - 1,
        Number(m[1]),
        m[4] ? Number(m[4]) : 0,
        m[5] ? Number(m[5]) : 0
      );
      if (!isNaN(d.getTime())) return d.getTime();
    }
    return 0;
  }

  function formatScoreDisplay(score) {
    if (score === null || score === undefined || score === "") return "";
    var n = Number(score);
    if (isNaN(n)) return "";
    return n.toFixed(1).replace(/\.0$/, "");
  }

  function formatFileSize(bytes) {
    var n = Number(bytes);
    if (!n || isNaN(n) || n < 0) return "";
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1).replace(/\.0$/, "") + " KB";
    return (n / (1024 * 1024)).toFixed(2).replace(/\.?0+$/, "") + " MB";
  }

  function getAttachmentInfo(sub) {
    if (!sub) return { name: "", sizeText: "" };
    var name = "";
    var size = 0;
    if (sub.attachmentName) name = String(sub.attachmentName);
    else if (sub.fileName) name = String(sub.fileName);
    else if (typeof sub.attachedFile === "string") name = sub.attachedFile;
    else if (sub.attachedFile && sub.attachedFile.name) {
      name = String(sub.attachedFile.name);
      size = sub.attachedFile.size || 0;
    } else if (sub.attachment && sub.attachment.name) {
      name = String(sub.attachment.name);
      size = sub.attachment.size || 0;
    }
    if (!size) size = sub.attachmentSize || sub.fileSize || 0;
    return {
      name: name.trim(),
      sizeText: formatFileSize(size)
    };
  }

  function inferChapterId(practiceId, practiceObj) {
    if (practiceObj && practiceObj.chapterId) return String(practiceObj.chapterId);
    var pid = String(practiceId || "").toUpperCase();
    if (/^TH-(OS|SYS|HW|CLI)/.test(pid)) return "ch2";
    if (/^TH-(NET|WEB|CLD|DNS|IP)/.test(pid)) return "ch3";
    if (/^TH-(SEC|AT|BM|PHI)/.test(pid)) return "ch4";
    if (/^TH-(ALG|TT|PY|FL|SCR)/.test(pid)) return "ch5";
    var chMatch = String((practiceObj && practiceObj.chapter) || "").match(/Chương\s*(\d)/i);
    if (chMatch) return "ch" + chMatch[1];
    return "ch1";
  }

  function isOwnSubmission(sub, session) {
    if (!sub) return false;
    if (!session) return true;
    if (session.id && sub.studentId && sub.studentId === session.id) return true;
    if (session.name && sub.studentName && sub.studentName === session.name) return true;
    return false;
  }

  function pickNewestSubmission(list) {
    if (!list || !list.length) return null;
    var best = list[0];
    var bestTs = parseSubmissionTimestamp(best);
    var bestIdx = 0;
    for (var i = 1; i < list.length; i++) {
      var ts = parseSubmissionTimestamp(list[i]);
      if (ts > bestTs) {
        best = list[i];
        bestTs = ts;
        bestIdx = i;
      } else if (ts === bestTs && i < bestIdx) {
        best = list[i];
        bestIdx = i;
      }
    }
    return best;
  }

  function resolveActiveSubmission(subs, session, reqSubId, reqPracticeId) {
    var list = Array.isArray(subs) ? subs.filter(Boolean) : [];
    if (!list.length) return null;

    // 1. Khớp chính xác ?sub=
    if (reqSubId) {
      var qSub = reqSubId.trim().toLowerCase();
      var bySub = list.find(function (x) {
        return String(x.id || "").trim().toLowerCase() === qSub;
      });
      if (bySub) return bySub;
    }

    // 2. Khớp ?id= (mã bài thực hành) — ưu tiên bài nộp của sinh viên hiện tại
    if (reqPracticeId) {
      var qPid = reqPracticeId.trim().toLowerCase();
      var ownByPid = list.filter(function (x) {
        return String(x.practiceId || "").trim().toLowerCase() === qPid && isOwnSubmission(x, session);
      });
      if (ownByPid.length) return pickNewestSubmission(ownByPid);

      var anyByPid = list.filter(function (x) {
        return String(x.practiceId || "").trim().toLowerCase() === qPid;
      });
      if (anyByPid.length) return pickNewestSubmission(anyByPid);
      // Nếu ?id= được chỉ định nhưng chưa có bản ghi nộp nào cho mã đó, không rơi nhầm về bài khác
      return null;
    }

    // 3. Bài nộp mới nhất của sinh viên hiện tại
    var ownList = list.filter(function (x) { return isOwnSubmission(x, session); });
    if (ownList.length) return pickNewestSubmission(ownList);

    // 4. Fallback bản ghi mới nhất trong kho
    return pickNewestSubmission(list);
  }

  function initSubmissionDetail() {
    var titleEl = document.getElementById("subres-title");
    var heroEl = document.querySelector(".result-hero");
    if (!titleEl && !heroEl) return;

    var S = window.THPStore;
    var session = window.THPAuth ? window.THPAuth.getSession() : null;
    var params = new URLSearchParams(window.location.search);
    var reqSubId = params.get("sub") || "";
    var reqPracticeId = params.get("id") || "";

    var dlBtn = document.getElementById("btn-download-submission");
    var activeSub = null;
    var activePractice = null;
    var curriculumPractices = [];

    function findPracticeMeta(practiceId) {
      if (!practiceId) return null;
      var q = String(practiceId).trim().toLowerCase();
      var hit = curriculumPractices.find(function (p) {
        return p && String(p.id || "").trim().toLowerCase() === q;
      });
      if (hit) return hit;
      var storePractices = S ? (S.load("practices") || []) : [];
      return storePractices.find(function (p) {
        return p && String(p.id || "").trim().toLowerCase() === q;
      }) || null;
    }

    function findNextPractice(currentId, chapterId) {
      var pool = curriculumPractices.length
        ? curriculumPractices
        : (S ? (S.load("practices") || []).filter(function (p) { return p.status !== "archived"; }) : []);
      if (!pool.length) return null;
      var sameCh = pool.filter(function (p) {
        return inferChapterId(p.id, p) === chapterId;
      });
      var list = sameCh.length ? sameCh : pool;
      var idx = list.findIndex(function (p) {
        return String(p.id || "").toLowerCase() === String(currentId || "").toLowerCase();
      });
      if (idx >= 0 && idx < list.length - 1) return list[idx + 1];
      return null;
    }

    function buildQueryString(sub, practiceId) {
      var parts = [];
      if (sub && sub.id) parts.push("sub=" + encodeURIComponent(sub.id));
      if (practiceId) parts.push("id=" + encodeURIComponent(practiceId));
      return parts.length ? ("?" + parts.join("&")) : "";
    }

    function syncChapterMilestones() {
      if (!S) return;
      var slots = document.querySelectorAll(".badge-shelf .badge-slot");
      if (!slots.length) return;
      var chIds = ["ch1", "ch2", "ch3", "ch4", "ch5"];
      var prevPassed = true;
      chIds.forEach(function (chId, idx) {
        var slot = slots[idx];
        if (!slot) return;
        var passed = typeof S.hasPassedChapter === "function"
          ? S.hasPassedChapter(chId)
          : (chId === "ch1" && typeof S.hasPassedChapter1 === "function" && S.hasPassedChapter1());
        var b = slot.querySelector(".badge");
        if (passed) {
          slot.classList.add("badge-slot--unlocked");
          if (b) { b.className = "badge badge--success"; b.textContent = "ĐÃ ĐẠT"; }
        } else if (prevPassed) {
          slot.classList.add("badge-slot--unlocked");
          if (b) { b.className = "badge badge--warning"; b.textContent = idx === 0 ? "SẴN SÀNG" : "ĐANG MỞ"; }
        } else {
          slot.classList.remove("badge-slot--unlocked");
          if (b) { b.className = "badge badge--neutral"; b.textContent = "KHÓA"; }
        }
        prevPassed = passed;
      });
    }

    function renderRubric(sub, practiceObj, stepsDone, stepsTotal) {
      var rubricHost = document.getElementById("subres-rubric-list");
      if (!rubricHost) return;

      var isGraded = sub && sub.status === "graded" && sub.score !== null && sub.score !== undefined && sub.score !== "";
      var scoreNum = isGraded ? Number(sub.score) : null;
      var rubricItems = (practiceObj && Array.isArray(practiceObj.rubric) && practiceObj.rubric.length)
        ? practiceObj.rubric
        : [];

      if (rubricItems.length) {
        var totalMax = rubricItems.reduce(function (acc, r) { return acc + (Number(r.points) || 0); }, 0) || 10;
        var ratio = isGraded ? Math.max(0, Math.min(1, scoreNum / 10)) : 0;
        var colors = ["sky", "teal", "blue", "purple"];

        rubricHost.innerHTML = rubricItems.map(function (r, idx) {
          var maxPts = Number(r.points) || Math.round((totalMax / rubricItems.length) * 10) / 10;
          var color = colors[idx % colors.length];
          if (isGraded) {
            var earned = Math.round(maxPts * ratio * 10) / 10;
            var pct = Math.round(ratio * 100);
            return (
              '<div class="prog-row">' +
                '<div class="prog-row__head">' +
                  "<span>" + esc(r.criterion) + " (" + esc(maxPts) + " điểm)</span>" +
                  '<span class="prog-row__value value--' + color + '">' + pct + "% • " + earned.toFixed(1).replace(/\.0$/, "") + "/" + esc(maxPts) + "</span>" +
                "</div>" +
                '<div class="prog-row__track"><span class="prog-row__fill prog-row__fill--' + color + '" style="width: ' + pct + '%;"></span></div>' +
              "</div>"
            );
          }
          var stepPct = stepsTotal ? Math.round((stepsDone / stepsTotal) * 100) : 0;
          return (
            '<div class="prog-row">' +
              '<div class="prog-row__head">' +
                "<span>" + esc(r.criterion) + " (" + esc(maxPts) + " điểm)</span>" +
                '<span class="prog-row__value text-secondary">' + (sub && sub.status === "rejected" ? "Cần rà soát" : "Chờ giảng viên chấm") + "</span>" +
              "</div>" +
              '<div class="prog-row__track"><span class="prog-row__fill prog-row__fill--' + color + '" style="width: ' + (sub ? Math.round(stepPct * 0.35) : 0) + '%; opacity: 0.45;"></span></div>' +
            "</div>"
          );
        }).join("");
        return;
      }

      var pctSteps = stepsTotal ? Math.round((stepsDone / stepsTotal) * 100) : 0;
      var scorePct = isGraded ? Math.max(0, Math.min(100, Math.round(scoreNum * 10))) : 0;
      rubricHost.innerHTML =
        '<div class="prog-row">' +
          '<div class="prog-row__head">' +
            "<span>Tiến độ hoàn thành các bước thực hành</span>" +
            '<span class="prog-row__value value--sky">' + pctSteps + "% • " + stepsDone + "/" + stepsTotal + " bước</span>" +
          "</div>" +
          '<div class="prog-row__track"><span class="prog-row__fill prog-row__fill--sky" style="width: ' + pctSteps + '%;"></span></div>' +
        "</div>" +
        '<div class="prog-row">' +
          '<div class="prog-row__head">' +
            "<span>Đánh giá tổng hợp của giảng viên</span>" +
            '<span class="prog-row__value ' + (isGraded ? "value--teal" : "text-secondary") + '">' + (isGraded ? (scorePct + "% • " + formatScoreDisplay(scoreNum) + "/10") : (sub && sub.status === "rejected" ? "Cần sửa & nộp lại" : "Đang chờ chấm")) + "</span>" +
          "</div>" +
          '<div class="prog-row__track"><span class="prog-row__fill prog-row__fill--teal" style="width: ' + scorePct + '%;"></span></div>' +
        "</div>";
    }

    function renderTimeline(sub, practiceId, stepsDone, stepsTotal, attachInfo) {
      var tl = document.getElementById("subres-timeline");
      if (!tl) return;

      if (!sub) {
        tl.innerHTML =
          '<div class="timeline__item">' +
            '<span class="timeline__num" aria-hidden="true">01</span>' +
            '<div><p class="timeline__title">Chưa có lịch sử nộp bài</p><p class="timeline__meta">Hoàn thành các bước thực hành và gửi bài cho giảng viên.</p></div>' +
          "</div>";
        return;
      }

      var status = sub.status || "waiting";
      var grader = sub.grader || "Trần Thu Hà";
      var scoreStr = formatScoreDisplay(sub.score);
      var subMeta = (sub.submittedAt || "Vừa nộp") + (attachInfo.name ? (" • Tệp: " + attachInfo.name) : "");

      var step1 =
        '<div class="timeline__item timeline__item--done">' +
          '<span class="timeline__num" aria-hidden="true">01</span>' +
          '<div>' +
            '<p class="timeline__title">' + (status === "resubmitted" ? "Đã nộp lại bài" : "Đã nộp bài") + " (" + stepsDone + "/" + stepsTotal + " bước)</p>" +
            '<p class="timeline__meta">' + esc(subMeta) + "</p>" +
          "</div>" +
        "</div>";

      var step2 = "";
      var step3 = "";
      if (status === "graded") {
        step2 =
          '<div class="timeline__item timeline__item--done">' +
            '<span class="timeline__num" aria-hidden="true">02</span>' +
            '<div>' +
              '<p class="timeline__title">Giảng viên ' + esc(grader) + " đã chấm bài</p>" +
              '<p class="timeline__meta">' + esc(sub.gradedAt || sub.submittedAt || "Đã hoàn tất") + "</p>" +
            "</div>" +
          "</div>";
        step3 =
          '<div class="timeline__item timeline__item--done">' +
            '<span class="timeline__num" aria-hidden="true">03</span>' +
            '<div>' +
              '<p class="timeline__title">Đã chấm • ' + esc(scoreStr ? (scoreStr + "/10") : "Hoàn thành") + "</p>" +
              '<p class="timeline__meta">' + esc(sub.gradedAt || "Đã công bố điểm") + "</p>" +
            "</div>" +
          "</div>";
      } else if (status === "rejected") {
        step2 =
          '<div class="timeline__item timeline__item--done">' +
            '<span class="timeline__num" aria-hidden="true">02</span>' +
            '<div>' +
              '<p class="timeline__title">Giảng viên ' + esc(grader) + " yêu cầu chỉnh sửa</p>" +
              '<p class="timeline__meta">' + esc(sub.gradedAt || "Đã gửi nhận xét") + "</p>" +
            "</div>" +
          "</div>";
        step3 =
          '<div class="timeline__item">' +
            '<span class="timeline__num" aria-hidden="true">03</span>' +
            '<div>' +
              '<p class="timeline__title">Chờ sinh viên sửa &amp; nộp lại</p>' +
              '<p class="timeline__meta">Mở lại bài ' + esc(practiceId) + " để hoàn thiện</p>" +
            "</div>" +
          "</div>";
      } else {
        step2 =
          '<div class="timeline__item">' +
            '<span class="timeline__num" aria-hidden="true">02</span>' +
            '<div>' +
              '<p class="timeline__title">Đang chờ giảng viên tiếp nhận</p>' +
              '<p class="timeline__meta">Phản hồi dự kiến trong 48 giờ</p>' +
            "</div>" +
          "</div>";
        step3 =
          '<div class="timeline__item">' +
            '<span class="timeline__num" aria-hidden="true">03</span>' +
            '<div>' +
              '<p class="timeline__title">Công bố điểm &amp; nhận xét</p>' +
              '<p class="timeline__meta">Chưa có điểm</p>' +
            "</div>" +
          "</div>";
      }

      tl.innerHTML = step1 + step2 + step3;
    }

    function renderAll() {
      var subs = S ? (S.load("submissions") || []) : [];
      activeSub = resolveActiveSubmission(subs, session, reqSubId, reqPracticeId);
      var practiceId = (activeSub && activeSub.practiceId) || reqPracticeId || "";
      activePractice = findPracticeMeta(practiceId);

      var displayCode = practiceId || (activePractice && activePractice.id) || "TH";
      var displayTitle = (activeSub && activeSub.practiceTitle)
        || (activePractice && activePractice.title)
        || (practiceId ? ("Bài thực hành " + practiceId) : "Chưa có bài nộp thực hành");
      var displaySoftware = (activeSub && activeSub.software)
        || (activePractice && activePractice.software)
        || "Thực hành";
      var studentName = (activeSub && activeSub.studentName)
        || (session && session.name)
        || "Sinh viên";
      var grader = (activeSub && activeSub.grader) || "Trần Thu Hà";
      var subId = (activeSub && activeSub.id) || "Chưa tạo mã";
      var submittedAt = (activeSub && activeSub.submittedAt) || "Chưa nộp";
      var stepsTotal = (activeSub && Number(activeSub.stepsTotal))
        || (activePractice && Array.isArray(activePractice.steps) ? activePractice.steps.length : 0);
      var stepsDone = activeSub && activeSub.stepsDone !== undefined && activeSub.stepsDone !== null
        ? Number(activeSub.stepsDone)
        : 0;
      var attachInfo = getAttachmentInfo(activeSub);
      var status = activeSub ? (activeSub.status || "waiting") : "none";
      var scoreStr = activeSub ? formatScoreDisplay(activeSub.score) : "";
      var chId = inferChapterId(displayCode, activePractice);
      var chNum = chId.replace(/\D/g, "") || "1";
      var qs = buildQueryString(activeSub, displayCode);

      // 1. Tiêu đề trang, topbar, breadcrumb, header
      document.title = "Kết quả " + displayCode + " • " + displayTitle + " • TinHocPortal";
      var railEl = document.getElementById("subres-topbar-rail");
      if (railEl) railEl.textContent = "CHƯƠNG " + chNum + "/5 • KẾT QUẢ " + displayCode;

      var bcCode = document.getElementById("subres-breadcrumb-code");
      if (bcCode) bcCode.textContent = displayCode;

      if (titleEl) titleEl.textContent = displayTitle;

      var metaEl = document.getElementById("subres-meta");
      if (metaEl) {
        metaEl.textContent = activeSub
          ? (displayCode + " • " + subId + " • Nộp lúc " + submittedAt + " • " + stepsDone + "/" + stepsTotal + " bước")
          : (displayCode + " • Chưa có bản ghi bài nộp trên hệ thống");
      }

      var attachRow = document.getElementById("subres-attachment-row");
      if (attachRow) {
        if (attachInfo.name) {
          attachRow.hidden = false;
          attachRow.innerHTML =
            'Tệp đính kèm: <strong>' + esc(attachInfo.name) + "</strong>" +
            (attachInfo.sizeText ? (" (" + esc(attachInfo.sizeText) + ")") : "");
        } else {
          attachRow.hidden = true;
          attachRow.textContent = "";
        }
      }

      // 2. Hero trạng thái + điểm số
      var statusBadge = document.getElementById("subres-status-badge");
      var heroTitle = document.getElementById("subres-hero-title");
      var heroSub = document.getElementById("subres-hero-sub");
      var scoreVal = document.getElementById("subres-score-value");
      var scoreLbl = document.getElementById("subres-score-label");

      if (status === "graded") {
        if (statusBadge) { statusBadge.className = "badge badge--success"; statusBadge.textContent = "ĐÃ CHẤM"; }
        if (heroTitle) heroTitle.textContent = "Bài làm đã được chấm";
        if (heroSub) heroSub.textContent = "Giảng viên " + grader + " đã chấm" + (activeSub.gradedAt ? (" lúc " + activeSub.gradedAt) : "") + ".";
        if (scoreVal) scoreVal.textContent = scoreStr ? (scoreStr + "/10") : "—";
        if (scoreLbl) scoreLbl.textContent = scoreStr ? (Number(activeSub.score) >= 5 ? "Đạt yêu cầu" : "Cần cải thiện") : "Đã chấm";
      } else if (status === "rejected") {
        if (statusBadge) { statusBadge.className = "badge badge--error"; statusBadge.textContent = "CẦN SỬA"; }
        if (heroTitle) heroTitle.textContent = "Giảng viên yêu cầu sửa và nộp lại";
        if (heroSub) heroSub.textContent = "Phản hồi từ giảng viên " + grader + (activeSub.gradedAt ? (" lúc " + activeSub.gradedAt) : "") + ". Hãy chỉnh sửa và nộp lại bài " + displayCode + ".";
        if (scoreVal) scoreVal.textContent = "—";
        if (scoreLbl) scoreLbl.textContent = "Cần sửa bài";
      } else if (status === "waiting" || status === "resubmitted") {
        if (statusBadge) { statusBadge.className = "badge badge--warning"; statusBadge.textContent = status === "resubmitted" ? "ĐÃ NỘP LẠI • CHỜ CHẤM" : "CHỜ CHẤM"; }
        if (heroTitle) heroTitle.textContent = "Bài làm đang chờ giảng viên chấm";
        if (heroSub) heroSub.textContent = "Đã nộp lúc " + submittedAt + " (" + stepsDone + "/" + stepsTotal + " bước). Giảng viên sẽ phản hồi trong 48 giờ.";
        if (scoreVal) scoreVal.textContent = "—";
        if (scoreLbl) scoreLbl.textContent = "Chờ chấm điểm";
      } else {
        if (statusBadge) { statusBadge.className = "badge badge--neutral"; statusBadge.textContent = "CHƯA NỘP"; }
        if (heroTitle) heroTitle.textContent = "Chưa có bài nộp nào được ghi nhận";
        if (heroSub) heroSub.textContent = "Hãy mở phòng thực hành " + displayCode + ", hoàn thành các bước và nhấn Xác nhận nộp bài.";
        if (scoreVal) scoreVal.textContent = "—";
        if (scoreLbl) scoreLbl.textContent = "Chưa nộp bài";
      }

      // 3. Nhận xét & tiêu chí chấm & timeline
      var quoteEl = document.getElementById("subres-feedback-quote");
      if (quoteEl) {
        if (activeSub && activeSub.feedback) {
          quoteEl.textContent = "“" + activeSub.feedback + "”";
        } else if (status === "waiting" || status === "resubmitted") {
          quoteEl.textContent = "Bài làm " + displayCode + " đã được gửi thành công và đang chờ giảng viên đánh giá. Nhận xét chi tiết sẽ hiển thị ngay khi có điểm.";
        } else if (status === "rejected") {
          quoteEl.textContent = "Giảng viên yêu cầu bạn kiểm tra lại các bước thực hiện của bài " + displayCode + " và nộp lại bản hoàn chỉnh.";
        } else if (status === "graded") {
          quoteEl.textContent = "Bài làm đạt yêu cầu bài thực hành.";
        } else {
          quoteEl.textContent = "Chưa có nhận xét nào cho bài thực hành này.";
        }
      }

      renderRubric(activeSub, activePractice, stepsDone, stepsTotal);
      renderTimeline(activeSub, displayCode, stepsDone, stepsTotal, attachInfo);

      // 4. Liên kết hành động & chuyển trạng thái (giữ nguyên ?sub=&id=)
      var nextBtn = document.getElementById("subres-next-btn");
      if (nextBtn) {
        if (status === "rejected") {
          nextBtn.textContent = "Sửa & nộp lại " + displayCode;
          nextBtn.setAttribute("href", "student-practice-do.html?id=" + encodeURIComponent(displayCode));
        } else if (!activeSub && practiceId) {
          nextBtn.textContent = "Làm bài " + displayCode;
          nextBtn.setAttribute("href", "student-practice-do.html?id=" + encodeURIComponent(displayCode));
        } else {
          var nextPrac = findNextPractice(displayCode, chId);
          if (nextPrac) {
            nextBtn.textContent = "Làm bài tiếp (" + nextPrac.id + ")";
            nextBtn.setAttribute("href", "student-practice-do.html?id=" + encodeURIComponent(nextPrac.id));
          } else {
            nextBtn.textContent = "Mở lại phòng thực hành";
            nextBtn.setAttribute("href", "student-practice-do.html?id=" + encodeURIComponent(displayCode));
          }
        }
      }

      var quizBtn = document.getElementById("subres-quiz-btn");
      if (quizBtn) {
        quizBtn.textContent = "Làm kiểm tra chương " + chNum;
        quizBtn.setAttribute("href", "student-quiz.html?quiz=quiz-" + encodeURIComponent(chId));
      }

      var waitLink = document.querySelector('[data-state-link="waiting"]');
      var rejLink = document.querySelector('[data-state-link="rejected"]');
      var waitBack = document.getElementById("waiting-back-link");
      var rejBack = document.getElementById("rejected-back-link");
      if (waitLink) waitLink.setAttribute("href", qs + "#state-waiting");
      if (rejLink) rejLink.setAttribute("href", qs + "#state-rejected");
      if (waitBack) waitBack.setAttribute("href", qs || "#");
      if (rejBack) rejBack.setAttribute("href", qs || "#");

      // 5. Cập nhật động #state-waiting
      var wSub = document.getElementById("waiting-sub");
      var wBadge = document.getElementById("waiting-badge");
      var wTitle = document.getElementById("waiting-panel-title");
      var wBody = document.getElementById("waiting-body");
      var wAttach = document.getElementById("waiting-attachment");
      var wAlertTitle = document.getElementById("waiting-alert-title");
      var wAlertDesc = document.getElementById("waiting-alert-desc");

      if (wSub) wSub.textContent = displayCode + " • " + displayTitle;
      if (wBadge) {
        if (status === "graded") { wBadge.className = "badge badge--success"; wBadge.textContent = "ĐÃ CHẤM"; }
        else if (status === "rejected") { wBadge.className = "badge badge--error"; wBadge.textContent = "CẦN SỬA"; }
        else if (status === "resubmitted") { wBadge.className = "badge badge--warning"; wBadge.textContent = "ĐÃ NỘP LẠI • CHỜ CHẤM"; }
        else if (status === "none") { wBadge.className = "badge badge--neutral"; wBadge.textContent = "CHƯA NỘP"; }
        else { wBadge.className = "badge badge--warning"; wBadge.textContent = "CHỜ CHẤM"; }
      }
      if (wAlertTitle) {
        wAlertTitle.textContent = status === "graded"
          ? "Bài nộp đã được chấm điểm"
          : status === "rejected"
            ? "Bài nộp đang có yêu cầu chỉnh sửa"
            : status === "none"
              ? "Chưa tìm thấy bản ghi nộp bài"
              : "Nộp bài thành công";
      }
      if (wAlertDesc) {
        wAlertDesc.textContent = status === "graded"
          ? ("Điểm số: " + (scoreStr ? scoreStr + "/10" : "Đã chấm") + ". Xem chi tiết nhận xét bên dưới.")
          : status === "none"
            ? ("Hãy quay lại phòng thực hành để hoàn tất và nộp bài " + displayCode + ".")
            : "Bài làm đã được lưu trên hệ thống. Bạn có thể rời trang.";
      }
      if (wTitle) {
        wTitle.textContent = status === "graded"
          ? ("Giảng viên " + grader + " đã hoàn tất chấm bài")
          : status === "rejected"
            ? ("Giảng viên " + grader + " yêu cầu điều chỉnh bài làm")
            : "Giảng viên sẽ phản hồi trong 48 giờ";
      }
      if (wBody) {
        if (activeSub) {
          var scoreNote = status === "graded"
            ? ("Điểm: " + (scoreStr ? scoreStr + "/10" : "Đã chấm"))
            : status === "rejected"
              ? "Trạng thái: Cần sửa & nộp lại"
              : "Chưa có điểm";
          var lines = [
            "Mã bài nộp: " + subId,
            "Bài thực hành: " + displayCode + " (" + displaySoftware + ")",
            "Đã nộp: " + submittedAt,
            stepsDone + "/" + stepsTotal + " bước đã gửi • " + scoreNote
          ];
          if (attachInfo.name) {
            lines.push("Tệp đính kèm: " + attachInfo.name + (attachInfo.sizeText ? (" (" + attachInfo.sizeText + ")") : ""));
          }
          wBody.textContent = lines.join("\n");
        } else {
          wBody.textContent = "Chưa có dữ liệu nộp bài cho " + displayCode + ".";
        }
      }
      if (wAttach) {
        if (attachInfo.name) {
          wAttach.hidden = false;
          wAttach.textContent = "Tệp đính kèm đã ghi nhận: " + attachInfo.name + (attachInfo.sizeText ? (" (" + attachInfo.sizeText + ")") : "");
        } else {
          wAttach.hidden = true;
          wAttach.textContent = "";
        }
      }

      // 6. Cập nhật động #state-rejected
      var rSub = document.getElementById("rejected-sub");
      var rBadge = document.getElementById("rejected-badge");
      var rFeedback = document.getElementById("rejected-feedback");
      var rChecklist = document.getElementById("rejected-checklist");
      var rRedoBtn = document.getElementById("rejected-redo-btn");

      if (rSub) rSub.textContent = displayCode + " • " + displayTitle + " • " + studentName;
      if (rBadge) {
        rBadge.className = "badge " + (status === "rejected" ? "badge--error" : "badge--warning");
        rBadge.textContent = "CẦN SỬA";
      }
      if (rFeedback) {
        var fbText = (activeSub && activeSub.feedback)
          ? activeSub.feedback
          : ("Vui lòng rà soát lại yêu cầu đề bài " + displayCode + " và hoàn thiện đầy đủ các bước thực hành trước khi nộp lại.");
        rFeedback.textContent = "Nhận xét từ " + grader + ":\n“" + fbText + "”";
      }
      if (rChecklist) {
        var steps = (activePractice && Array.isArray(activePractice.steps) && activePractice.steps.length)
          ? activePractice.steps
          : [];
        if (steps.length) {
          var stepLines = ["Các bước cần rà soát lại:"];
          steps.slice(0, 5).forEach(function (st, idx) {
            var txt = typeof st === "string" ? st : (st.instruction || st.text || st.actionType || ("Bước " + (idx + 1)));
            stepLines.push((idx + 1) + ". " + txt);
          });
          rChecklist.textContent = stepLines.join("\n");
        } else {
          rChecklist.textContent = "Việc cần làm:\n1. Mở lại bài thực hành " + displayCode + " và kiểm tra từng bước.\n2. Đối chiếu với tiêu chí chấm điểm của bài.\n3. Lưu tiến độ và xác nhận nộp lại bài.";
        }
      }
      if (rRedoBtn) {
        rRedoBtn.setAttribute("href", "student-practice-do.html?id=" + encodeURIComponent(displayCode));
      }

      syncChapterMilestones();
    }

    if (dlBtn) {
      dlBtn.addEventListener("click", function (e) {
        e.preventDefault();
        var sub = activeSub;
        var pid = (sub && sub.practiceId) || reqPracticeId || "TH";
        var sid = (sub && sub.id) || "CHUA-NOP";
        var attach = getAttachmentInfo(sub);
        var statusLabel = !sub ? "Chưa nộp"
          : sub.status === "graded" ? "Đã chấm"
          : sub.status === "rejected" ? "Cần sửa"
          : sub.status === "resubmitted" ? "Đã nộp lại (Chờ chấm)"
          : "Chờ chấm";
        var content =
          "TinHocPortal — Biên nhận bài nộp thực hành " + pid + "\n" +
          "Tên bài: " + ((sub && sub.practiceTitle) || (activePractice && activePractice.title) || pid) + "\n" +
          "Mã bài nộp: " + sid + "\n" +
          "Sinh viên: " + ((sub && sub.studentName) || (session && session.name) || "Sinh viên") + "\n" +
          "Thời gian nộp: " + ((sub && sub.submittedAt) || "Chưa nộp") + "\n" +
          "Tiến độ bước: " + (sub ? (sub.stepsDone + "/" + sub.stepsTotal) : "0/0") + "\n" +
          (attach.name ? ("Tệp đính kèm: " + attach.name + (attach.sizeText ? (" (" + attach.sizeText + ")") : "") + "\n") : "") +
          "Trạng thái: " + statusLabel + "\n" +
          "Điểm: " + (sub && sub.score !== null && sub.score !== undefined ? (formatScoreDisplay(sub.score) + "/10") : "Chưa có điểm") + "\n" +
          "Nhận xét: " + (sub && sub.feedback ? sub.feedback : "Đang chờ phản hồi.") + "\n";
        var blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = pid + "-" + sid + ".txt";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        if (S) S.toast("Đang tải biên nhận", "Tệp " + a.download + " đã được tạo.");
      });
    }

    renderAll();

    function loadCurr() {
      if (S && typeof S.loadCurriculumForMode === "function") {
        S.loadCurriculumForMode(getMode()).then(function (curr) {
          curriculumPractices = (curr && Array.isArray(curr.practices)) ? curr.practices : [];
          renderAll();
        });
      }
    }
    loadCurr();
    window.addEventListener("thp:modechange", loadCurr);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initDeepCsDiveLog();
    initResultsList();
    initSubmissionDetail();
  });
})();

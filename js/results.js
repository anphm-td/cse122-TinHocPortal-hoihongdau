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

  function buildLiveItems() {
    var items = [];
    var S = window.THPStore;
    var session = window.THPAuth ? window.THPAuth.getSession() : null;

    if (!S) return items;

    var practices = S.load("practices").filter(function (p) { return p.status !== "archived"; });
    var subs = S.load("submissions") || [];
    var attempts = S.load("quizAttempts") || [];
    var seenPracticeIds = {};

    function subHref(sub, practiceId, hash) {
      var qs = [];
      if (sub && sub.id) qs.push("sub=" + encodeURIComponent(sub.id));
      if (practiceId) qs.push("id=" + encodeURIComponent(practiceId));
      return "student-submission-result.html" + (qs.length ? ("?" + qs.join("&")) : "") + (hash || "");
    }

    function pushPracticeItem(p, sub) {
      if (sub && sub.status === "graded") {
        items.push({
          code: p.id,
          category: "practice",
          software: p.software || sub.software || "Thực hành",
          title: p.title || sub.practiceTitle || p.id,
          feedback: sub.feedback || "Đạt yêu cầu bài thực hành.",
          score: sub.score !== null && sub.score !== undefined ? Number(sub.score) : null,
          maxScore: 10,
          status: "graded",
          statusLabel: "Đã chấm",
          dateLabel: "Chấm " + (sub.gradedAt || sub.submittedAt || "Gần đây"),
          actionLabel: "Xem nhận xét",
          actionHref: subHref(sub, p.id, ""),
          actionVariant: "primary"
        });
      } else if (sub && (sub.status === "waiting" || sub.status === "resubmitted")) {
        items.push({
          code: p.id,
          category: "practice",
          software: p.software || sub.software || "Thực hành",
          title: p.title || sub.practiceTitle || p.id,
          feedback: "Đã nộp " + (sub.submittedAt || "gần đây") + " • Đang chờ giảng viên chấm điểm.",
          score: null,
          maxScore: 10,
          status: "pending",
          statusLabel: sub.status === "resubmitted" ? "Đã nộp lại" : "Chờ chấm",
          dateLabel: "Nộp " + (sub.submittedAt || "gần đây"),
          actionLabel: "Xem trạng thái",
          actionHref: subHref(sub, p.id, "#state-waiting"),
          actionVariant: "secondary"
        });
      } else if (sub && sub.status === "rejected") {
        items.push({
          code: p.id,
          category: "practice",
          software: p.software || sub.software || "Thực hành",
          title: p.title || sub.practiceTitle || p.id,
          feedback: "Yêu cầu sửa: “" + (sub.feedback || "Kiểm tra lại định dạng trước khi nộp lại.") + "”",
          score: null,
          maxScore: 10,
          status: "rejected",
          statusLabel: "Cần sửa",
          dateLabel: "Yêu cầu nộp lại",
          actionLabel: "Sửa & nộp lại",
          actionHref: "student-practice-do.html?id=" + encodeURIComponent(p.id),
          actionVariant: "primary"
        });
      } else {
        items.push({
          code: p.id,
          category: "practice",
          software: p.software || "Thực hành",
          title: p.title || p.id,
          feedback: "Chưa nộp bài" + (p.due ? (" • Hạn " + p.due) : ""),
          score: null,
          maxScore: 10,
          status: "todo",
          statusLabel: "Chưa nộp",
          dateLabel: p.due ? ("Hạn " + p.due.split("•")[0].trim()) : "Chưa nộp",
          actionLabel: "Làm bài ngay",
          actionHref: "student-practice-do.html?id=" + encodeURIComponent(p.id),
          actionVariant: "primary"
        });
      }
    }

    // Các bài thực hành từ kho dữ liệu
    practices.forEach(function (p) {
      seenPracticeIds[p.id] = true;
      var sub = subs.find(function (x) {
        return x.practiceId === p.id && (!session || x.studentId === session.id || x.studentName === session.name);
      });
      pushPracticeItem(p, sub);
    });

    // Bổ sung các bài nộp thực tế thuộc giáo trình mở rộng (ví dụ TH-E01, TH-W03, TH-AI01...)
    subs.forEach(function (sub) {
      if (!sub || !sub.practiceId || seenPracticeIds[sub.practiceId]) return;
      if (session && sub.studentId && sub.studentId !== session.id && sub.studentName !== session.name) return;
      seenPracticeIds[sub.practiceId] = true;
      pushPracticeItem({
        id: sub.practiceId,
        software: sub.software || "Thực hành",
        title: sub.practiceTitle || sub.practiceId,
        due: ""
      }, sub);
    });

    // Các lần kiểm tra trắc nghiệm thực tế (hỗ trợ cả 5 chương + bài thi cuối kỳ)
    attempts.forEach(function (att) {
      var chId = att.chapterId || "ch1";
      var isFinal = chId === "final" || att.quizId === "quiz-final";
      var chNum = chId.replace(/\D/g, "") || "1";
      var codePrefix = isFinal ? "KT-CK" : ("KT-C" + chNum);
      var titleBase = att.title || (isFinal ? "Bài thi Tổng kết Cuối kỳ" : ("Kiểm tra cuối chương " + chNum));
      var total = att.total || (isFinal ? 25 : 10);
      var passMark = isFinal ? 18 : 7;
      var quizHref = isFinal ? "student-quiz.html?quiz=quiz-final" : ("student-quiz.html?quiz=quiz-" + encodeURIComponent(chId));

      items.push({
        code: codePrefix + "-L" + att.attemptNo,
        category: "quiz",
        software: isFinal ? "Tổng kết" : "Trắc nghiệm",
        title: titleBase + " — Lần " + String(att.attemptNo).padStart(2, "0"),
        feedback: att.passed
          ? ("Đạt yêu cầu (" + att.score + "/" + total + ") • Đã ghi nhận hoàn thành chương.")
          : ("Đạt " + att.score + "/" + total + " điểm • Cần đạt từ " + passMark + "/" + total + " để đạt yêu cầu."),
        score: Number(att.score),
        maxScore: total,
        status: att.passed ? "graded" : "todo",
        statusLabel: att.passed ? "Đạt yêu cầu" : "Cần cải thiện",
        dateLabel: att.date || "Gần đây",
        actionLabel: att.passed ? "Xem bài giảng" : "Làm lại kiểm tra",
        actionHref: att.passed ? "student-lesson-view.html" : quizHref,
        actionVariant: att.passed ? "secondary" : "primary"
      });
    });

    if (!S.hasPassedChapter1()) {
      items.push({
        code: "KT-C1",
        category: "quiz",
        software: "Trắc nghiệm",
        title: "Kiểm tra tổng kết chương 1 (mở chương 2)",
        feedback: "Yêu cầu đạt từ 7/10 điểm trong 15 phút để mở khóa Chương 2 • Hệ điều hành & Máy tính.",
        score: null,
        maxScore: 10,
        status: "todo",
        statusLabel: "Cần hoàn thành",
        dateLabel: "15 phút • 10 câu",
        actionLabel: "Làm kiểm tra",
        actionHref: "student-quiz.html?quiz=quiz-ch1",
        actionVariant: "primary"
      });
    }

    return items;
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
    var loadedCurriculum = null;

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
        '<div class="filter-row" role="group" aria-label="Mục Nhật ký ôn tập">' +
          '<button type="button" class="btn btn--secondary btn--sm' + (activeTab === "overview" ? " is-on" : "") + '" data-dl-tab="overview">Tổng quan</button>' +
          '<button type="button" class="btn btn--secondary btn--sm' + (activeTab === "mismatches" ? " is-on" : "") + '" data-dl-tab="mismatches">Câu dễ nhầm (' + mismatches.length + ")</button>" +
          '<button type="button" class="btn btn--secondary btn--sm' + (activeTab === "breakpoints" ? " is-on" : "") + '" data-dl-tab="breakpoints">Điểm cốt lõi (' + breakpoints.length + ")</button>" +
          '<button type="button" class="btn btn--secondary btn--sm' + (activeTab === "recall" ? " is-on" : "") + '" data-dl-tab="recall">Lịch ôn tập (' + recallQueue.length + ")</button>" +
        "</div>";

      // 0) Gợi ý tự nhận thức & khoảng trống kỹ năng (tiếng Việt dễ hiểu, không thuật ngữ học thuật)
      var skillRowsHtml = (diag.skillBreakdown || []).map(function (sk) {
        var hasData = sk.total > 0;
        var pctVal = hasData ? sk.accuracyPct : 0;
        var statusTxt = hasData ? (sk.correct + "/" + sk.total + " câu đúng (" + pctVal + "%)") : "Chưa có dữ liệu";
        return (
          '<div class="stack" style="gap:4px;">' +
            '<div class="row" style="justify-content:space-between; gap:8px; font-size:var(--fs-xs);">' +
              "<strong>" + esc(cleanLearnerText(sk.label)) + "</strong>" +
              '<span class="mono text-secondary">' + esc(statusTxt) + "</span>" +
            "</div>" +
            '<div class="prog-row__track"><span class="prog-row__fill ' + (sk.needsPractice ? "prog-row__fill--warning" : "prog-row__fill--sky") + '" style="width:' + pctVal + '%;"></span></div>' +
          "</div>"
        );
      }).join("");

      var diagnosticsHtml =
        '<section class="card stack" style="gap:var(--sp-3);" aria-label="Đánh giá mức hiểu bài và gợi ý luyện tập">' +
          '<div class="row" style="justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">' +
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
        '<div class="row" style="gap:8px; flex-wrap:wrap;">' +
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
              return (
                '<article class="mismatch-card' + (isHigh ? " mismatch-card--high" : "") + '">' +
                  '<div class="row" style="justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">' +
                    '<div class="row" style="gap:6px; align-items:center; flex-wrap:wrap;">' +
                      '<span class="badge ' + (isHigh ? "badge--error" : "badge--warning") + '">' +
                        (isHigh ? "Ưu tiên ôn lại • Tự tin " + m.confidence + "/5" : "Cần xem lại • Tự tin " + m.confidence + "/5") +
                      "</span>" +
                      '<strong style="font-size:var(--fs-sm);">' + esc(cleanLearnerText(m.lessonTitle || m.lessonId)) + "</strong>" +
                    "</div>" +
                    '<span class="mono text-muted">' + esc(formatShortDate(m.timestamp)) + "</span>" +
                  "</div>" +
                  (m.prompt ? '<p style="font-size:var(--fs-sm);">' + esc(cleanLearnerText(m.prompt)) + "</p>" : "") +
                  '<div class="mismatch-diff">' +
                    '<div class="mismatch-diff__box"><span class="mono text-muted">BẠN ĐÃ CHỌN</span><p style="margin-top:2px;">' + esc(cleanLearnerText(m.predicted || "—")) + "</p></div>" +
                    '<div class="mismatch-diff__box"><span class="mono" style="color:var(--c-success);">ĐÁP ÁN ĐÚNG</span><p style="margin-top:2px;">' + esc(cleanLearnerText(m.actual || "—")) + "</p></div>" +
                  "</div>" +
                  (m.explain ? '<p class="text-secondary" style="font-size:var(--fs-xs);"><strong>Giải thích:</strong> ' + esc(cleanLearnerText(m.explain)) + "</p>" : "") +
                  '<div class="row" style="justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-top:4px;">' +
                    '<div class="row" style="gap:6px; flex:1; min-width:220px;">' +
                      '<input type="text" class="field__input" style="height:34px; font-size:var(--fs-xs);" placeholder="Mình vừa nhầm ở điểm nào?" value="' + esc(m.selfExplanation || "") + '" data-mismatch-note="' + esc(m.id) + '">' +
                      '<button type="button" class="btn btn--secondary btn--sm" data-save-note="' + esc(m.id) + '">Lưu ghi chú</button>' +
                    "</div>" +
                    '<button type="button" class="btn btn--sm ' + (m.resolved ? "btn--secondary" : "btn--primary") + '" data-resolve-mismatch="' + esc(m.id) + '" data-resolved="' + (m.resolved ? "1" : "0") + '">' +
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
                    '<div class="row" style="gap:8px; align-items:center; flex-wrap:wrap;">' +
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

      // 4) Hàng đợi ôn nhanh 60 giây (Câu hỏi tình huống vận dụng có chấm điểm thật)
      var recallHtml = recallQueue.length
        ? '<div class="recall-queue">' +
            recallQueue.map(function (item) {
              var isDueOrHaze = item.isDue || item.hazeActive;
              var retPct = typeof item.retentionPct === "number" ? item.retentionPct : Math.round((item.retention || 1) * 100);
              var isOpen = openRecallLessonId === item.lessonId;
              var stageBadge = "Mốc +" + (item.intervalDays || 1) + " ngày";

              var microCheckHtml = "";
              if (isOpen) {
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

              return (
                '<article class="recall-card' + (isDueOrHaze ? " recall-card--due" : "") + '">' +
                  '<div class="stack" style="gap:4px; flex:1; min-width:220px;">' +
                    '<div class="row" style="gap:6px; align-items:center; flex-wrap:wrap;">' +
                      '<span class="editor-chip mono">' + esc(item.lessonId) + "</span>" +
                      '<span class="badge ' + (item.priority === "high" ? "badge--error" : "badge--info") + '">' + esc(stageBadge) + "</span>" +
                      (item.hazeActive
                        ? '<span class="haze-badge">Đến hạn ôn tập</span>'
                        : "") +
                    "</div>" +
                    '<strong style="font-size:var(--fs-sm);">' + esc(cleanLearnerText(item.lessonTitle || item.lessonId)) + "</strong>" +
                    '<span class="text-secondary" style="font-size:11px;">Đã ôn ' + (item.reviewCount || 0) + " lần • Chu kỳ " + (item.stabilityS || 1) + " ngày</span>" +
                  "</div>" +
                  '<div class="recall-retention">' +
                    '<div class="recall-retention__track"><div class="recall-retention__fill" style="width:' + retPct + '%;"></div></div>' +
                    '<span class="mono" style="font-size:12px;">Ghi nhớ ' + retPct + "%</span>" +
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

      var bodyHtml = "";
      if (activeTab === "overview") {
        bodyHtml =
          diagnosticsHtml +
          matrixHtml +
          chipsSummaryHtml +
          (mismatches.length ? ('<div class="stack" style="gap:var(--sp-3);"><h3 style="font-size:var(--fs-base);">Câu dễ nhầm gần nhất</h3>' + mismatchesHtml + "</div>") : "") +
          (recallQueue.length ? ('<div class="stack" style="gap:var(--sp-3);"><h3 style="font-size:var(--fs-base);">Lịch ôn nhanh 60 giây</h3>' + recallHtml + "</div>") : "");
      } else if (activeTab === "mismatches") {
        bodyHtml = mismatchesHtml;
      } else if (activeTab === "breakpoints") {
        bodyHtml = breakpointsHtml;
      } else {
        bodyHtml = recallHtml;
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
        bodyHtml;

      // Bind interactions
      mount.querySelectorAll("[data-dl-tab]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeTab = btn.getAttribute("data-dl-tab");
          render();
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
          render();
        });
      });

      mount.querySelectorAll("[data-rc-open]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var lid = btn.getAttribute("data-rc-open");
          if (openRecallLessonId === lid) {
            openRecallLessonId = null;
          } else {
            openRecallLessonId = lid;
            delete recallPickMap[lid];
            delete recallConfMap[lid];
            delete recallGradedMap[lid];
          }
          render();
        });
      });

      mount.querySelectorAll("[data-rc-close]").forEach(function (btn) {
        btn.addEventListener("click", function () {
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
          if (recallGradedMap[lid]) return;
          recallConfMap[lid] = Number(btn.getAttribute("data-val"));
          render();
        });
      });

      mount.querySelectorAll("[data-rc-grade]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var lid = btn.getAttribute("data-rc-grade");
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
    window.addEventListener("thp:modechange", function () {
      loadCurriculumOnce();
      render();
    });
    window.addEventListener("thp:deepcschange", render);
  }

  function initResultsList() {
    var listEl = document.getElementById("results-list-body");
    if (!listEl) return;

    var itemsAll = buildLiveItems();
    var gradedScores = itemsAll
      .filter(function (i) { return i.score !== null; })
      .map(function (i) {
        return i.maxScore && i.maxScore !== 10 ? (i.score / i.maxScore) * 10 : i.score;
      });
    var avg = gradedScores.length
      ? (gradedScores.reduce(function (a, b) { return a + b; }, 0) / gradedScores.length)
      : 8.6;
    var avgStr = avg.toFixed(1);
    var gradedCount = itemsAll.filter(function (i) { return i.status === "graded"; }).length;
    var todoCount = itemsAll.filter(function (i) { return i.status === "todo" || i.status === "rejected"; }).length;

    // Cập nhật đồng hồ vòng tròn SVG & 4 thẻ KPI
    var gaugeVal = document.querySelector(".results-gauge__value");
    var gaugeCircle = document.querySelector(".results-gauge__fill");
    if (gaugeVal) gaugeVal.textContent = avgStr;
    if (gaugeCircle) {
      var offset = 314.16 * (1 - Math.min(1, avg / 10));
      gaugeCircle.setAttribute("stroke-dashoffset", offset.toFixed(2));
    }

    var kpis = document.querySelectorAll('section[aria-label="Tóm tắt số liệu kết quả"] .stat-card');
    if (kpis[0]) kpis[0].querySelector(".stat-card__value").textContent = avgStr;
    if (kpis[1]) kpis[1].querySelector(".stat-card__value").textContent = String(gradedCount).padStart(2, "0");
    if (kpis[2]) kpis[2].querySelector(".stat-card__value").textContent = String(todoCount).padStart(2, "0");

    var tabBtns = document.querySelectorAll("[data-result-filter]");
    var counts = {
      all: itemsAll.length,
      practice: itemsAll.filter(function (i) { return i.category === "practice"; }).length,
      quiz: itemsAll.filter(function (i) { return i.category === "quiz"; }).length,
      todo: todoCount
    };
    tabBtns.forEach(function (btn) {
      var k = btn.getAttribute("data-result-filter");
      if (k === "all") btn.textContent = "Tất cả (" + counts.all + ")";
      else if (k === "practice") btn.textContent = "Thực hành (" + counts.practice + ")";
      else if (k === "quiz") btn.textContent = "Kiểm tra (" + counts.quiz + ")";
      else if (k === "todo") btn.textContent = "Cần hoàn thành (" + counts.todo + ")";
    });

    var searchInput = document.getElementById("results-search");
    var emptyEl = document.getElementById("results-empty");
    var currentFilter = "all";

    function render() {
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

      if (emptyEl) emptyEl.hidden = items.length > 0;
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

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentFilter = btn.getAttribute("data-result-filter") || "all";
        tabBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-on", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        render();
      });
    });

    if (searchInput) searchInput.addEventListener("input", render);
    render();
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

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
    var subs = S.load("submissions");
    var attempts = S.load("quizAttempts") || [];

    // Các bài thực hành từ kho dữ liệu
    practices.forEach(function (p) {
      var sub = subs.find(function (x) {
        return x.practiceId === p.id && (!session || x.studentId === session.id || x.studentName === session.name);
      });
      if (sub && sub.status === "graded") {
        items.push({
          code: p.id,
          category: "practice",
          software: p.software,
          title: p.title,
          feedback: sub.feedback || "Đạt yêu cầu bài thực hành.",
          score: Number(sub.score),
          maxScore: 10,
          status: "graded",
          statusLabel: "Đã chấm",
          dateLabel: "Chấm " + (sub.gradedAt || sub.submittedAt),
          actionLabel: "Xem nhận xét",
          actionHref: "student-submission-result.html",
          actionVariant: "primary"
        });
      } else if (sub && (sub.status === "waiting" || sub.status === "resubmitted")) {
        items.push({
          code: p.id,
          category: "practice",
          software: p.software,
          title: p.title,
          feedback: "Đã nộp " + sub.submittedAt + " • Đang chờ giảng viên chấm điểm.",
          score: null,
          maxScore: 10,
          status: "pending",
          statusLabel: "Chờ chấm",
          dateLabel: "Nộp " + sub.submittedAt,
          actionLabel: "Xem trạng thái",
          actionHref: "student-submission-result.html#state-waiting",
          actionVariant: "secondary"
        });
      } else if (sub && sub.status === "rejected") {
        items.push({
          code: p.id,
          category: "practice",
          software: p.software,
          title: p.title,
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
          software: p.software,
          title: p.title,
          feedback: "Chưa nộp bài • Hạn " + p.due,
          score: null,
          maxScore: 10,
          status: "todo",
          statusLabel: "Chưa nộp",
          dateLabel: "Hạn " + p.due.split("•")[0].trim(),
          actionLabel: "Làm bài ngay",
          actionHref: "student-practice-do.html?id=" + encodeURIComponent(p.id),
          actionVariant: "primary"
        });
      }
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
        actionHref: att.passed
          ? (isFinal ? "student-lesson-view.html#state-chapter-list" : ("student-lesson-view.html?chapter=" + encodeURIComponent(chId)))
          : quizHref,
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

  function initSubmissionDetail() {
    var dlBtn = document.getElementById("btn-download-submission");
    var S = window.THPStore;
    var session = window.THPAuth ? window.THPAuth.getSession() : null;
    var sub = null;

    if (S) {
      var subs = S.load("submissions");
      sub = subs.find(function (x) {
        return x.practiceId === "TH-W02" && (!session || x.studentId === session.id || x.studentName === session.name);
      }) || subs[0];

      if (sub) {
        var scoreVal = document.querySelector(".result-hero__score-value");
        var scoreLbl = document.querySelector(".result-hero__score-label");
        var heroSub = document.querySelector(".result-hero__sub");
        var quoteEl = document.querySelector(".feedback-quote");
        if (scoreVal && sub.score !== null) scoreVal.textContent = Number(sub.score).toFixed(1).replace(/\.0$/, "") + "/10";
        if (scoreLbl && sub.score !== null) scoreLbl.textContent = Number(sub.score) >= 5 ? "Đạt yêu cầu" : "Cần cải thiện";
        if (heroSub && sub.gradedAt) heroSub.textContent = "Giảng viên " + (sub.grader || "Trần Thu Hà") + " đã chấm lúc " + sub.gradedAt + ".";
        if (quoteEl && sub.feedback) quoteEl.textContent = "“" + sub.feedback + "”";
      }

      if (S.hasPassedChapter1()) {
        var slots = document.querySelectorAll(".badge-shelf .badge-slot");
        if (slots[0]) {
          var b0 = slots[0].querySelector(".badge");
          if (b0) { b0.className = "badge badge--success"; b0.textContent = "ĐÃ ĐẠT"; }
        }
        if (slots[1]) {
          slots[1].classList.add("badge-slot--unlocked");
          var b1 = slots[1].querySelector(".badge");
          if (b1) { b1.className = "badge badge--info"; b1.textContent = "ĐANG MỞ"; }
        }
      }
    }

    if (dlBtn) {
      dlBtn.addEventListener("click", function (e) {
        e.preventDefault();
        var content =
          "TinHocPortal — Bài nộp thực hành " + (sub ? sub.practiceId : "TH-W02") + "\n" +
          "Mã bài nộp: " + (sub ? sub.id : "SUB-023") + "\n" +
          "Sinh viên: " + (sub ? sub.studentName : "Nguyễn Minh An") + "\n" +
          "Điểm: " + (sub && sub.score !== null ? sub.score + "/10" : "Chờ chấm") + "\n" +
          "Nhận xét: " + (sub && sub.feedback ? sub.feedback : "Đang chờ phản hồi.") + "\n";
        var blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = (sub ? sub.practiceId + "-" + sub.id : "TH-W02-SUB-023") + ".txt";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        if (S) S.toast("Đang tải bài nộp", "Tệp " + a.download + " đã được tạo.");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initDeepCsDiveLog();
    initResultsList();
    initSubmissionDetail();
  });
})();

/* ============================================================
   TinHocPortal — quiz-capstone.js
   Phần 2 Bài thi Cuối kỳ: Thực hành Capstone liên chương (40%)
   Xuất API công khai:
     window.THPQuizCapstone = {
       mount,
       getSavedScore,
       computeCombinedScore
     }
   ============================================================ */
(function () {
  "use strict";

  var STORAGE_PREFIX = "thp_capstone_sub_v1:";
  var DEFAULT_PRACTICE_ID = "TH-FINAL-01";
  var DEFAULT_THEORY_WEIGHT = 0.6;
  var DEFAULT_PRACTICAL_WEIGHT = 0.4;
  var DEFAULT_PASS_SCORE_10 = 7.0;

  var CHAPTER_LABELS_STD = {
    ch1: "Ch.1 • Word/Excel/PPT",
    ch2: "Ch.2 • Hệ điều hành",
    ch3: "Ch.3 • Mạng & Internet",
    ch4: "Ch.4 • Bảo mật & AI",
    ch5: "Ch.5 • Thuật toán"
  };

  var CHAPTER_LABELS_OCEAN = {
    ch1: "Tầng 1 • Office",
    ch2: "Tầng 2 • Hệ thống",
    ch3: "Tầng 3 • Mạng",
    ch4: "Tầng 4 • Bảo mật & AI",
    ch5: "Tầng 5 • Thuật toán"
  };

  /* ---------- Tiện ích chung ---------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(str) {
    return esc(str).replace(/`([^`]+)`/g, '<code class="capstone-code">$1</code>');
  }

  function clamp(num, min, max) {
    if (typeof num !== "number" || isNaN(num)) return min;
    return Math.min(max, Math.max(min, num));
  }

  function round1(num) {
    return Math.round(num * 10) / 10;
  }

  function round2(num) {
    return Math.round(num * 100) / 100;
  }

  function fmt1(num) {
    if (typeof num !== "number" || isNaN(num)) return "—";
    return round1(num).toFixed(1);
  }

  function fmt2(num) {
    if (typeof num !== "number" || isNaN(num)) return "—";
    return round2(num).toFixed(2);
  }

  function formatBytes(bytes) {
    var b = Number(bytes || 0);
    if (!b || b <= 0) return "";
    if (b < 1024) return b + " B";
    if (b < 1024 * 1024) return (b / 1024).toFixed(1) + " KB";
    return (b / (1024 * 1024)).toFixed(2) + " MB";
  }

  function getNowDateTime() {
    try {
      if (window.THPStore && typeof window.THPStore.nowDateTime === "function") {
        return window.THPStore.nowDateTime();
      }
    } catch (e) {}
    var d = new Date();
    var pad = function (n) { return String(n).padStart(2, "0"); };
    return (
      pad(d.getDate()) + "/" + pad(d.getMonth() + 1) + "/" + d.getFullYear() +
      " • " + pad(d.getHours()) + ":" + pad(d.getMinutes())
    );
  }

  function getLearningMode(opts) {
    if (opts && (opts.mode === "ocean" || opts.mode === "standard")) return opts.mode;
    try {
      if (window.THPTheme && typeof window.THPTheme.getLearningMode === "function") {
        return window.THPTheme.getLearningMode();
      }
      var attr = document.documentElement.getAttribute("data-learning-mode");
      if (attr === "ocean" || attr === "standard") return attr;
    } catch (e) {}
    return "standard";
  }

  function getCurrentUser(userOrOpts) {
    if (userOrOpts && typeof userOrOpts === "object") {
      if (userOrOpts.user && typeof userOrOpts.user === "object") return userOrOpts.user;
      if (userOrOpts.id || userOrOpts.email || userOrOpts.name) return userOrOpts;
    }
    try {
      if (window.THPAuth && typeof window.THPAuth.getSession === "function") {
        var sess = window.THPAuth.getSession();
        if (sess) return sess;
      }
    } catch (e) {}
    return {
      id: "sv-01",
      code: "CSE12201",
      name: "Nguyễn Minh An",
      email: "minhan@example.com",
      unit: "CSE122.01",
      role: "student"
    };
  }

  function resolveUserKey(userOrKey) {
    if (typeof userOrKey === "string" && userOrKey.trim()) {
      return userOrKey.trim().toLowerCase();
    }
    var u = getCurrentUser(userOrKey);
    return String((u && (u.id || u.email || u.code || u.name)) || "guest").trim().toLowerCase();
  }

  function getStorageKey(userOrKey) {
    return STORAGE_PREFIX + resolveUserKey(userOrKey);
  }

  function readRawStorage(userOrKey) {
    try {
      var raw = localStorage.getItem(getStorageKey(userOrKey));
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function writeRawStorage(userOrKey, payload) {
    try {
      localStorage.setItem(getStorageKey(userOrKey), JSON.stringify(payload));
      return true;
    } catch (e) {
      return false;
    }
  }

  function findStoreCapstoneSubmission(userOrKey, practiceId) {
    var pid = practiceId || DEFAULT_PRACTICE_ID;
    var u = typeof userOrKey === "string" ? null : getCurrentUser(userOrKey);
    var uKey = resolveUserKey(userOrKey);
    try {
      if (!window.THPStore || typeof window.THPStore.load !== "function") return null;
      var subs = window.THPStore.load("submissions") || [];
      if (!Array.isArray(subs)) return null;
      return subs.find(function (sub) {
        if (!sub || sub.practiceId !== pid) return false;
        if (u) {
          if (sub.studentId && u.id && sub.studentId === u.id) return true;
          if (sub.studentName && u.name && sub.studentName === u.name) return true;
        }
        return String(sub.studentId || "").toLowerCase() === uKey;
      }) || null;
    } catch (e) {
      return null;
    }
  }

  function findLatestFinalTheoryScore10() {
    try {
      if (!window.THPStore || typeof window.THPStore.load !== "function") return null;
      var attempts = window.THPStore.load("quizAttempts") || [];
      if (!Array.isArray(attempts)) return null;
      var best = null;
      attempts.forEach(function (a) {
        if (!a) return;
        if (a.quizId !== "quiz-final" && a.chapterId !== "final") return;
        var total = Number(a.total || 25);
        var score = Number(a.score);
        if (!total || isNaN(score)) return;
        var s10 = clamp((score / total) * 10, 0, 10);
        if (best === null || s10 > best) best = s10;
      });
      return best !== null ? round2(best) : null;
    } catch (e) {
      return null;
    }
  }

  /* ---------- Ánh xạ nhiệm vụ <-> tiêu chí Rubric ---------- */
  function matchRubricToTaskIndex(criterionText, tasks) {
    var text = String(criterionText || "").toLowerCase();
    var ch1Re = /excel|word|slide|powerpoint|pdf|xlookup|pivot|slicer|styles|document inspector|action title|scqa/;
    var ch234Re = /cli|thư mục|mạng|ipconfig|ping|nslookup|tracert|sha-256|mã băm|sao lưu|3-2-1|ransomware|ai|pii|redaction|nghị định|email|bluf|to\/cc\/bcc/;
    var ch5Re = /lưu đồ|flowchart|giả mã|python|trace table|bảng vết|big-o|test case|off-by-one|thuật toán|sắp xếp/;

    var targetCh = null;
    if (ch1Re.test(text)) targetCh = "ch1";
    else if (ch234Re.test(text)) targetCh = "ch2";
    else if (ch5Re.test(text)) targetCh = "ch5";

    if (targetCh) {
      for (var i = 0; i < tasks.length; i++) {
        var cids = Array.isArray(tasks[i].chapterIds) ? tasks[i].chapterIds : [];
        if (cids.indexOf(targetCh) !== -1) return i;
        if (targetCh === "ch2" && (cids.indexOf("ch3") !== -1 || cids.indexOf("ch4") !== -1)) return i;
      }
    }
    return -1;
  }

  function buildTaskRubricMapping(tasks, rubric) {
    var taskToRubrics = tasks.map(function () { return []; });
    var rubricToTask = rubric.map(function () { return -1; });
    if (!tasks.length || !rubric.length) {
      return { taskToRubrics: taskToRubrics, rubricToTask: rubricToTask };
    }
    rubric.forEach(function (item, rIdx) {
      var tIdx = matchRubricToTaskIndex(item && item.criterion, tasks);
      if (tIdx < 0 || tIdx >= tasks.length) {
        tIdx = Math.min(tasks.length - 1, Math.floor((rIdx * tasks.length) / rubric.length));
      }
      taskToRubrics[tIdx].push(rIdx);
      rubricToTask[rIdx] = tIdx;
    });
    return { taskToRubrics: taskToRubrics, rubricToTask: rubricToTask };
  }

  function calcEstimatedScore10(checkedTasks, checkedRubric, rubric) {
    var totalTasks = checkedTasks.length;
    var tasksDone = checkedTasks.filter(Boolean).length;
    var rubricMax = 0;
    var rubricPts = 0;
    var rubricCheckedCount = 0;

    if (Array.isArray(rubric) && rubric.length) {
      rubric.forEach(function (r, idx) {
        var pts = Number(r && r.points);
        if (isNaN(pts) || pts < 0) pts = 0;
        rubricMax += pts;
        if (checkedRubric[idx]) {
          rubricPts += pts;
          rubricCheckedCount++;
        }
      });
    }

    var est10 = 0;
    if (rubricMax > 0 && (rubricCheckedCount > 0 || tasksDone === 0)) {
      est10 = round1(clamp((rubricPts / rubricMax) * 10, 0, 10));
    } else if (totalTasks > 0) {
      est10 = round1(clamp((tasksDone / totalTasks) * 10, 0, 10));
    }

    return {
      tasksDone: tasksDone,
      tasksTotal: totalTasks,
      rubricCheckedCount: rubricCheckedCount,
      rubricPoints: round1(rubricPts),
      rubricMax: round1(rubricMax || 10),
      capstoneEst10: est10
    };
  }

  /* ---------- API Công khai 1: getSavedScore ---------- */
  function getSavedScore(userOrKey) {
    var saved = readRawStorage(userOrKey);
    var practiceId = (saved && saved.practiceId) || DEFAULT_PRACTICE_ID;
    var storeSub = findStoreCapstoneSubmission(userOrKey, practiceId);

    var checkedTasks = (saved && Array.isArray(saved.checkedTasks)) ? saved.checkedTasks.map(Boolean) : [];
    var checkedRubric = (saved && Array.isArray(saved.checkedRubric)) ? saved.checkedRubric.map(Boolean) : [];
    var tasksDone = saved && typeof saved.tasksDone === "number"
      ? saved.tasksDone
      : checkedTasks.filter(Boolean).length;
    var tasksTotal = saved && typeof saved.tasksTotal === "number"
      ? saved.tasksTotal
      : (storeSub && typeof storeSub.stepsTotal === "number" ? storeSub.stepsTotal : checkedTasks.length);
    var rubricPoints = saved && typeof saved.rubricPoints === "number" ? round1(saved.rubricPoints) : 0;
    var rubricMax = saved && typeof saved.rubricMax === "number" && saved.rubricMax > 0 ? round1(saved.rubricMax) : 10;

    var est10 = 0;
    if (saved && typeof saved.capstoneEst10 === "number" && !isNaN(saved.capstoneEst10)) {
      est10 = round1(clamp(saved.capstoneEst10, 0, 10));
    } else if (storeSub && typeof storeSub.capstoneEst10 === "number" && !isNaN(storeSub.capstoneEst10)) {
      est10 = round1(clamp(storeSub.capstoneEst10, 0, 10));
    } else if (rubricMax > 0 && rubricPoints > 0) {
      est10 = round1(clamp((rubricPoints / rubricMax) * 10, 0, 10));
    } else if (tasksTotal > 0 && tasksDone > 0) {
      est10 = round1(clamp((tasksDone / tasksTotal) * 10, 0, 10));
    }

    var gradedScore10 = null;
    if (storeSub && storeSub.status === "graded" && typeof storeSub.score === "number" && !isNaN(storeSub.score)) {
      gradedScore10 = round1(clamp(storeSub.score, 0, 10));
    }

    var submitted = Boolean((saved && saved.submitted) || storeSub);
    var status = "not_started";
    if (gradedScore10 !== null) {
      status = "graded";
    } else if (storeSub && storeSub.status) {
      status = storeSub.status;
    } else if (saved && saved.submitted) {
      status = "waiting";
    } else if (saved && (tasksDone > 0 || checkedRubric.some(Boolean) || saved.fileName || saved.note)) {
      status = "draft";
    }

    var effectiveScore10 = gradedScore10 !== null
      ? gradedScore10
      : (submitted ? est10 : null);

    var isEstimated = gradedScore10 === null;
    var score10 = effectiveScore10 !== null ? effectiveScore10 : est10;

    return {
      submitted: submitted,
      status: status,
      practiceId: practiceId,
      submissionId: (storeSub && storeSub.id) || (saved && saved.submissionId) || "",
      capstoneEst10: est10,
      gradedScore10: gradedScore10,
      effectiveScore10: effectiveScore10,
      score10: score10,
      isEstimated: isEstimated,
      checkedTasks: checkedTasks,
      checkedRubric: checkedRubric,
      tasksDone: tasksDone,
      tasksTotal: tasksTotal,
      rubricPoints: rubricPoints,
      rubricMax: rubricMax,
      fileName: (saved && saved.fileName) || (storeSub && storeSub.attachmentName) || "",
      fileSize: (saved && saved.fileSize) || (storeSub && storeSub.attachmentSize) || 0,
      note: (saved && saved.note) || (storeSub && storeSub.note) || "",
      submittedAt: (storeSub && storeSub.submittedAt) || (saved && saved.submittedAt) || "",
      submittedAtIso: (storeSub && storeSub.submittedAtIso) || (saved && saved.submittedAtIso) || "",
      updatedAtIso: (saved && saved.updatedAtIso) || "",
      grader: (storeSub && storeSub.grader) || "",
      feedback: (storeSub && storeSub.feedback) || ""
    };
  }

  /* ---------- API Công khai 2: computeCombinedScore ---------- */
  function computeCombinedScore(theoryInput, capstoneInput, opts) {
    var options = opts || {};
    var theoryWeight = typeof options.theoryWeight === "number" && !isNaN(options.theoryWeight)
      ? options.theoryWeight
      : (typeof options.theoryWeightPercent === "number" ? options.theoryWeightPercent / 100 : DEFAULT_THEORY_WEIGHT);
    var practicalWeight = typeof options.practicalWeight === "number" && !isNaN(options.practicalWeight)
      ? options.practicalWeight
      : (typeof options.practicalWeightPercent === "number" ? options.practicalWeightPercent / 100 : DEFAULT_PRACTICAL_WEIGHT);

    // Chuẩn hóa nếu tổng trọng số khác 1
    var wSum = theoryWeight + practicalWeight;
    if (wSum > 0 && Math.abs(wSum - 1) > 0.001) {
      theoryWeight = theoryWeight / wSum;
      practicalWeight = practicalWeight / wSum;
    }

    var theoryScore10 = null;
    if (theoryInput !== null && theoryInput !== undefined) {
      if (typeof theoryInput === "object") {
        if (typeof theoryInput.score10 === "number" && !isNaN(theoryInput.score10)) {
          theoryScore10 = clamp(theoryInput.score10, 0, 10);
        } else if (typeof theoryInput.score === "number" && typeof theoryInput.total === "number" && theoryInput.total > 0) {
          theoryScore10 = clamp((theoryInput.score / theoryInput.total) * 10, 0, 10);
        }
      } else if (typeof theoryInput === "number" && !isNaN(theoryInput)) {
        if (typeof options.theoryMax === "number" && options.theoryMax > 0) {
          theoryScore10 = clamp((theoryInput / options.theoryMax) * 10, 0, 10);
        } else {
          theoryScore10 = clamp(theoryInput, 0, 10);
        }
      }
    }
    if (theoryScore10 !== null) theoryScore10 = round2(theoryScore10);

    var capstoneScore10 = null;
    var isEstimated = true;
    var capstoneSubmitted = false;

    if (capstoneInput === undefined) {
      var autoSaved = getSavedScore(options.user);
      capstoneSubmitted = autoSaved.submitted;
      isEstimated = autoSaved.isEstimated;
      capstoneScore10 = autoSaved.effectiveScore10 !== null
        ? autoSaved.effectiveScore10
        : (autoSaved.capstoneEst10 > 0 ? autoSaved.capstoneEst10 : null);
    } else if (capstoneInput !== null) {
      if (typeof capstoneInput === "object") {
        capstoneSubmitted = Boolean(capstoneInput.submitted);
        isEstimated = capstoneInput.isEstimated !== undefined ? Boolean(capstoneInput.isEstimated) : (capstoneInput.gradedScore10 == null);
        if (typeof capstoneInput.gradedScore10 === "number" && !isNaN(capstoneInput.gradedScore10)) {
          capstoneScore10 = clamp(capstoneInput.gradedScore10, 0, 10);
          isEstimated = false;
        } else if (typeof capstoneInput.effectiveScore10 === "number" && !isNaN(capstoneInput.effectiveScore10)) {
          capstoneScore10 = clamp(capstoneInput.effectiveScore10, 0, 10);
        } else if (typeof capstoneInput.capstoneEst10 === "number" && !isNaN(capstoneInput.capstoneEst10)) {
          capstoneScore10 = clamp(capstoneInput.capstoneEst10, 0, 10);
        } else if (typeof capstoneInput.score10 === "number" && !isNaN(capstoneInput.score10)) {
          capstoneScore10 = clamp(capstoneInput.score10, 0, 10);
        }
      } else if (typeof capstoneInput === "number" && !isNaN(capstoneInput)) {
        capstoneScore10 = clamp(capstoneInput, 0, 10);
        capstoneSubmitted = true;
      }
    }
    if (capstoneScore10 !== null) capstoneScore10 = round2(capstoneScore10);

    var hasTheory = theoryScore10 !== null;
    var hasCapstone = capstoneScore10 !== null;
    var theoryWeighted = hasTheory ? round2(theoryScore10 * theoryWeight) : 0;
    var capstoneWeighted = hasCapstone ? round2(capstoneScore10 * practicalWeight) : 0;
    var combined10 = round2(theoryWeighted + capstoneWeighted);
    var passThreshold10 = typeof options.passScore10 === "number" && !isNaN(options.passScore10)
      ? options.passScore10
      : DEFAULT_PASS_SCORE_10;

    var theoryPct = Math.round(theoryWeight * 100);
    var practicalPct = Math.round(practicalWeight * 100);
    var formulaText =
      theoryPct + "% × " + (hasTheory ? fmt1(theoryScore10) : "—") +
      " + " + practicalPct + "% × " + (hasCapstone ? fmt1(capstoneScore10) : "—") +
      " = " + ((hasTheory || hasCapstone) ? fmt2(combined10) : "—") + " / 10";

    return {
      theoryScore10: theoryScore10,
      capstoneScore10: capstoneScore10,
      theoryWeight: theoryWeight,
      practicalWeight: practicalWeight,
      theoryWeightPercent: theoryPct,
      practicalWeightPercent: practicalPct,
      theoryWeighted: theoryWeighted,
      capstoneWeighted: capstoneWeighted,
      combined10: combined10,
      hasTheory: hasTheory,
      hasCapstone: hasCapstone,
      capstoneSubmitted: capstoneSubmitted,
      isComplete: hasTheory && capstoneSubmitted,
      isEstimated: isEstimated,
      passThreshold10: passThreshold10,
      passed: (hasTheory || hasCapstone) && combined10 >= passThreshold10,
      formulaText: formulaText
    };
  }

  /* ---------- Kiểu CSS nội bộ dùng đúng Design Tokens của TinHocPortal ---------- */
  function ensureStyles() {
    if (typeof document === "undefined") return;
    if (document.getElementById("thp-capstone-styles")) return;
    var style = document.createElement("style");
    style.id = "thp-capstone-styles";
    style.textContent =
      ".capstone-card{" +
        "background:var(--c-panel);" +
        "border:1px solid var(--c-border-sky,var(--c-border));" +
        "border-radius:var(--r-card);" +
        "padding:var(--sp-5);" +
        "display:flex;flex-direction:column;gap:var(--sp-5);" +
      "}" +
      ".capstone-head{display:flex;flex-direction:column;gap:var(--sp-3);}" +
      ".capstone-head__top{display:flex;align-items:center;justify-content:space-between;gap:var(--sp-3);flex-wrap:wrap;}" +
      ".capstone-head__badges{display:flex;align-items:center;gap:var(--sp-2);flex-wrap:wrap;}" +
      ".capstone-eyebrow{" +
        "display:inline-flex;align-items:center;gap:6px;" +
        "padding:5px 12px;border-radius:var(--r-pill);" +
        "background:var(--tint-sky);border:1px solid var(--c-border-sky,var(--c-border));" +
        "color:var(--c-accent);font-size:var(--fs-2xs);font-weight:700;letter-spacing:.06em;text-transform:uppercase;" +
      "}" +
      ".capstone-status{" +
        "display:inline-flex;align-items:center;gap:6px;" +
        "padding:4px 10px;border-radius:var(--r-pill);" +
        "font-size:var(--fs-2xs);font-weight:600;" +
      "}" +
      ".capstone-status--idle{background:var(--c-panel-2);color:var(--c-text-secondary);border:1px solid var(--c-border);}" +
      ".capstone-status--waiting{background:var(--tint-warning);color:var(--c-warning);border:1px solid var(--c-warning);}" +
      ".capstone-status--graded{background:var(--tint-success);color:var(--c-success);border:1px solid var(--c-success);}" +
      ".capstone-title{font-size:var(--fs-lg);line-height:var(--lh-lg);font-weight:700;color:var(--c-text);}" +
      ".capstone-desc{font-size:var(--fs-sm);line-height:1.65;color:var(--c-text-secondary);}" +
      ".capstone-meta{display:flex;flex-wrap:wrap;gap:var(--sp-2);}" +
      ".capstone-chip{" +
        "display:inline-flex;align-items:center;gap:6px;" +
        "padding:4px 10px;border-radius:var(--r-pill);" +
        "background:var(--c-surface);border:1px solid var(--c-border);" +
        "font-size:var(--fs-xs);color:var(--c-text-secondary);" +
      "}" +
      ".capstone-score-bar{" +
        "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--sp-3);" +
        "background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-control);padding:var(--sp-4);" +
      "}" +
      ".capstone-metric{display:flex;flex-direction:column;gap:4px;min-width:0;}" +
      ".capstone-metric__lbl{font-size:var(--fs-2xs);font-weight:600;color:var(--c-text-muted);text-transform:uppercase;letter-spacing:.04em;}" +
      ".capstone-metric__val{font-size:var(--fs-lg);font-weight:700;color:var(--c-text);line-height:1.25;}" +
      ".capstone-metric__val--accent{color:var(--c-accent);}" +
      ".capstone-metric__val--teal{color:var(--c-teal-hover,var(--c-teal));}" +
      ".capstone-metric__sub{font-size:var(--fs-xs);color:var(--c-text-secondary);}" +
      ".capstone-formula{" +
        "grid-column:1 / -1;padding-top:var(--sp-3);border-top:1px solid var(--c-border);" +
        "display:flex;align-items:center;justify-content:space-between;gap:var(--sp-3);flex-wrap:wrap;" +
        "font-size:var(--fs-xs);color:var(--c-text-secondary);" +
      "}" +
      ".capstone-sec{display:flex;flex-direction:column;gap:var(--sp-3);}" +
      ".capstone-sec__head{display:flex;align-items:baseline;justify-content:space-between;gap:var(--sp-3);flex-wrap:wrap;}" +
      ".capstone-sec__title{font-size:var(--fs-base);font-weight:700;color:var(--c-text);}" +
      ".capstone-sec__meta{font-size:var(--fs-xs);color:var(--c-text-secondary);}" +
      ".capstone-task-list{display:flex;flex-direction:column;gap:var(--sp-3);}" +
      ".capstone-task{" +
        "background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-control);" +
        "padding:var(--sp-4);display:flex;flex-direction:column;gap:var(--sp-2);transition:border-color .15s ease;" +
      "}" +
      ".capstone-task.is-checked{border-color:var(--c-success);background:var(--tint-success);}" +
      ".capstone-task__row{display:flex;align-items:flex-start;gap:var(--sp-3);cursor:pointer;}" +
      ".capstone-check{" +
        "width:18px;height:18px;margin-top:3px;flex:none;accent-color:var(--c-primary);cursor:pointer;" +
      "}" +
      ".capstone-task__body{display:flex;flex-direction:column;gap:6px;min-width:0;flex:1;}" +
      ".capstone-task__head{display:flex;align-items:center;justify-content:space-between;gap:var(--sp-2);flex-wrap:wrap;}" +
      ".capstone-task__title{font-size:var(--fs-sm);font-weight:700;color:var(--c-text);}" +
      ".capstone-task__tags{display:flex;flex-wrap:wrap;gap:6px;}" +
      ".capstone-tag{" +
        "font-size:var(--fs-2xs);font-weight:600;padding:2px 8px;border-radius:var(--r-pill);" +
        "background:var(--tint-teal);color:var(--c-teal-hover,var(--c-teal));" +
      "}" +
      ".capstone-task__inst{font-size:var(--fs-sm);line-height:1.6;color:var(--c-text-secondary);}" +
      ".capstone-code{" +
        "font-family:var(--font-code);font-size:.9em;padding:1px 6px;border-radius:5px;" +
        "background:var(--c-panel-2);color:var(--c-text);border:1px solid var(--c-border);" +
      "}" +
      ".capstone-deliverables{" +
        "background:var(--c-surface);border:1px dashed var(--c-border);border-radius:var(--r-control);" +
        "padding:var(--sp-3) var(--sp-4);display:flex;flex-direction:column;gap:var(--sp-2);" +
      "}" +
      ".capstone-deliverables__title{font-size:var(--fs-xs);font-weight:700;color:var(--c-text);}" +
      ".capstone-deliverables__ul{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px;font-size:var(--fs-xs);color:var(--c-text-secondary);}" +
      ".capstone-rubric-wrap{overflow-x:auto;border:1px solid var(--c-border);border-radius:var(--r-control);background:var(--c-surface);}" +
      ".capstone-rubric{width:100%;border-collapse:collapse;font-size:var(--fs-sm);}" +
      ".capstone-rubric th,.capstone-rubric td{padding:var(--sp-3);border-bottom:1px solid var(--c-border);text-align:left;vertical-align:top;}" +
      ".capstone-rubric th{font-size:var(--fs-2xs);text-transform:uppercase;letter-spacing:.05em;color:var(--c-text-muted);background:var(--c-panel-2);}" +
      ".capstone-rubric tbody tr.is-checked{background:var(--tint-success);}" +
      ".capstone-rubric tfoot td{font-weight:700;border-bottom:0;background:var(--c-panel-2);color:var(--c-text);}" +
      ".capstone-rubric__pts{white-space:nowrap;text-align:right !important;font-weight:600;color:var(--c-accent);}" +
      ".capstone-submit-box{" +
        "background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-control);" +
        "padding:var(--sp-4);display:flex;flex-direction:column;gap:var(--sp-3);" +
      "}" +
      ".capstone-field{display:flex;flex-direction:column;gap:6px;}" +
      ".capstone-field label{font-size:var(--fs-xs);font-weight:600;color:var(--c-text);}" +
      ".capstone-file-row{display:flex;align-items:center;gap:var(--sp-3);flex-wrap:wrap;}" +
      ".capstone-file-input{" +
        "font-size:var(--fs-xs);color:var(--c-text-secondary);max-width:100%;" +
        "padding:8px 10px;border-radius:var(--r-control);border:1px solid var(--c-border);background:var(--c-panel);" +
      "}" +
      ".capstone-file-badge{" +
        "display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:var(--r-pill);" +
        "background:var(--tint-sky);color:var(--c-accent);font-size:var(--fs-xs);font-weight:600;" +
      "}" +
      ".capstone-textarea{" +
        "width:100%;min-height:84px;resize:vertical;padding:10px 12px;" +
        "border-radius:var(--r-control);border:1px solid var(--c-border);" +
        "background:var(--c-panel);color:var(--c-text);font-family:inherit;font-size:var(--fs-sm);line-height:1.5;" +
      "}" +
      ".capstone-textarea:focus{outline:2px solid var(--c-primary);outline-offset:1px;border-color:var(--c-primary);}" +
      ".capstone-actions{display:flex;align-items:center;justify-content:space-between;gap:var(--sp-3);flex-wrap:wrap;}" +
      ".capstone-receipt{" +
        "border-radius:var(--r-control);padding:var(--sp-3) var(--sp-4);" +
        "background:var(--tint-success);border:1px solid var(--c-success);" +
        "display:flex;flex-direction:column;gap:4px;font-size:var(--fs-xs);color:var(--c-text);" +
      "}" +
      "@media (max-width:720px){" +
        ".capstone-card{padding:var(--sp-4);}" +
        ".capstone-score-bar{grid-template-columns:1fr;}" +
      "}";
    (document.head || document.documentElement).appendChild(style);
  }

  /* ---------- Đồng bộ TH-FINAL-01 vào THPStore (submissions) ---------- */
  function upsertStoreSubmission(params) {
    var S = window.THPStore;
    if (!S || typeof S.load !== "function" || typeof S.save !== "function") {
      return { id: params.existingId || ("SUB-CAP-" + String(Date.now()).slice(-6)) };
    }
    var user = params.user;
    var subs = S.load("submissions") || [];
    if (!Array.isArray(subs)) subs = [];

    var existingIdx = subs.findIndex(function (sub) {
      return sub && sub.practiceId === params.practiceId &&
        (sub.studentId === user.id || sub.studentName === user.name);
    });

    var subId = (existingIdx !== -1 && subs[existingIdx].id)
      ? subs[existingIdx].id
      : (params.existingId || ("SUB-CAP-" + String(Date.now()).slice(-6)));

    var summaryParts = [];
    summaryParts.push("Tự kiểm chứng: " + params.tasksDone + "/" + params.tasksTotal + " nhiệm vụ (" + fmt1(params.capstoneEst10) + "/10 dự kiến)");
    if (params.fileName) summaryParts.push("Tệp: " + params.fileName);
    if (params.note) summaryParts.push("Ghi chú: " + params.note);

    var record = {
      id: subId,
      studentId: user.id || "sv-01",
      studentName: user.name || "Nguyễn Minh An",
      classCode: user.unit || "CSE122.01",
      practiceId: params.practiceId,
      practiceTitle: params.title,
      software: "Capstone liên chương",
      chapter: "Tổng kết 5 chương • CSE122",
      submittedAt: params.submittedAt,
      submittedAtIso: params.submittedAtIso,
      gradedAt: "",
      grader: "",
      stepsDone: params.tasksDone,
      stepsTotal: params.tasksTotal,
      doneSteps: params.tasksDone,
      totalSteps: params.tasksTotal,
      attachmentName: params.fileName || "",
      attachmentSize: params.fileSize || 0,
      sandboxSummary: summaryParts.join(" • "),
      capstoneEst10: params.capstoneEst10,
      capstoneWeightPercent: params.practicalWeightPercent,
      note: params.note || "",
      status: "waiting",
      score: null,
      feedback: ""
    };

    if (existingIdx !== -1) subs.splice(existingIdx, 1);
    subs.unshift(record);
    S.save("submissions", subs);

    try {
      if (typeof S.pushNotification === "function") {
        S.pushNotification(
          "Đã nộp gói bài Capstone " + params.practiceId,
          params.title + " (" + params.tasksDone + "/" + params.tasksTotal + " nhiệm vụ • Tự đánh giá " + fmt1(params.capstoneEst10) + "/10) • Chờ giảng viên chấm",
          "student-learning-results.html"
        );
      }
      if (typeof S.pushActivity === "function") {
        S.pushActivity(
          (user.name || "Sinh viên") + " đã nộp gói bài Capstone " + params.practiceId +
          " (" + params.tasksDone + "/" + params.tasksTotal + " nhiệm vụ)"
        );
      }
      if (typeof S.toast === "function") {
        S.toast(
          "Đã nộp gói bài Capstone (40%)",
          "Mã bài nộp " + subId + " đang chờ giảng viên chấm điểm.",
          "success"
        );
      }
    } catch (e) {}

    return record;
  }

  /* ---------- API Công khai 3: mount ---------- */
  function mount(containerOrSelector, finalExam, opts) {
    var container = typeof containerOrSelector === "string"
      ? document.querySelector(containerOrSelector)
      : containerOrSelector;

    if (!container) return null;

    if (typeof container.__thpCapstoneCleanup === "function") {
      try { container.__thpCapstoneCleanup(); } catch (e) {}
      container.__thpCapstoneCleanup = null;
    }

    var capstone = (finalExam && finalExam.practicalCapstone)
      ? finalExam.practicalCapstone
      : (finalExam && Array.isArray(finalExam.tasks) ? finalExam : null);

    if (!capstone) {
      container.hidden = true;
      container.innerHTML = "";
      return null;
    }

    ensureStyles();

    var options = opts || {};
    var rules = (finalExam && finalExam.rules) || {};
    var practicalWeightPercent = Number(rules.practicalWeightPercent || 40);
    var theoryWeightPercent = Number(rules.theoryWeightPercent || (100 - practicalWeightPercent));
    var practicalWeight = practicalWeightPercent / 100;
    var theoryWeight = theoryWeightPercent / 100;

    var user = getCurrentUser(options);
    var userKey = resolveUserKey(user);
    var practiceId = capstone.id || DEFAULT_PRACTICE_ID;
    var tasks = Array.isArray(capstone.tasks) ? capstone.tasks : [];
    var deliverables = Array.isArray(capstone.deliverables) ? capstone.deliverables : [];
    var rubric = Array.isArray(capstone.rubric) ? capstone.rubric : [];
    var mapping = buildTaskRubricMapping(tasks, rubric);
    var mode = getLearningMode(options);
    var chapterLabelMap = mode === "ocean" ? CHAPTER_LABELS_OCEAN : CHAPTER_LABELS_STD;

    // Xác định điểm Phần 1 hiện có
    var currentTheoryScore10 = null;
    if (typeof options.theoryScore10 === "number" && !isNaN(options.theoryScore10)) {
      currentTheoryScore10 = round2(clamp(options.theoryScore10, 0, 10));
    } else if (typeof options.theoryRawScore === "number" && typeof options.theoryTotal === "number" && options.theoryTotal > 0) {
      currentTheoryScore10 = round2(clamp((options.theoryRawScore / options.theoryTotal) * 10, 0, 10));
    } else {
      currentTheoryScore10 = findLatestFinalTheoryScore10();
    }

    // Khởi tạo trạng thái từ bộ nhớ đã lưu
    var initialSaved = getSavedScore(user);
    var checkedTasks = tasks.map(function (_, idx) {
      return Boolean(initialSaved.checkedTasks[idx]);
    });
    var checkedRubric = rubric.map(function (_, idx) {
      return Boolean(initialSaved.checkedRubric[idx]);
    });
    // Nếu có task đã tick nhưng chưa có rubric lưu tương ứng -> đồng bộ sang rubric
    if (checkedTasks.some(Boolean) && !checkedRubric.some(Boolean) && rubric.length) {
      checkedTasks.forEach(function (isOn, tIdx) {
        if (!isOn) return;
        (mapping.taskToRubrics[tIdx] || []).forEach(function (rIdx) {
          checkedRubric[rIdx] = true;
        });
      });
    }

    var fileName = initialSaved.fileName || "";
    var fileSize = initialSaved.fileSize || 0;
    var note = initialSaved.note || "";
    var submitted = initialSaved.submitted;
    var submissionId = initialSaved.submissionId || "";
    var submittedAt = initialSaved.submittedAt || "";
    var submittedAtIso = initialSaved.submittedAtIso || "";

    function computeCurrentMetrics() {
      return calcEstimatedScore10(checkedTasks, checkedRubric, rubric);
    }

    function persistDraft(isSubmitAction) {
      var metrics = computeCurrentMetrics();
      var nowIso = new Date().toISOString();
      var nowDisplay = getNowDateTime();
      if (isSubmitAction) {
        submitted = true;
        submittedAt = nowDisplay;
        submittedAtIso = nowIso;
      }

      var storeRec = null;
      if (isSubmitAction) {
        storeRec = upsertStoreSubmission({
          user: user,
          practiceId: practiceId,
          title: capstone.title || "Thực hành Capstone liên chương (40%)",
          tasksDone: metrics.tasksDone,
          tasksTotal: metrics.tasksTotal,
          capstoneEst10: metrics.capstoneEst10,
          practicalWeightPercent: practicalWeightPercent,
          fileName: fileName,
          fileSize: fileSize,
          note: note,
          submittedAt: submittedAt,
          submittedAtIso: submittedAtIso,
          existingId: submissionId
        });
        if (storeRec && storeRec.id) submissionId = storeRec.id;
      }

      var payload = {
        version: 1,
        userKey: userKey,
        studentId: user.id || "",
        studentName: user.name || "",
        practiceId: practiceId,
        title: capstone.title || "",
        submitted: submitted,
        status: submitted ? "waiting" : (metrics.tasksDone > 0 || metrics.rubricCheckedCount > 0 || fileName || note ? "draft" : "not_started"),
        checkedTasks: checkedTasks.slice(),
        checkedRubric: checkedRubric.slice(),
        tasksDone: metrics.tasksDone,
        tasksTotal: metrics.tasksTotal,
        rubricPoints: metrics.rubricPoints,
        rubricMax: metrics.rubricMax,
        capstoneEst10: metrics.capstoneEst10,
        fileName: fileName,
        fileSize: fileSize,
        note: note,
        submissionId: submissionId,
        submittedAt: submittedAt,
        submittedAtIso: submittedAtIso,
        updatedAtIso: nowIso
      };

      writeRawStorage(user, payload);
      return getSavedScore(user);
    }

    function getCurrentCombined(stateObj) {
      var st = stateObj || getSavedScore(user);
      var capInput = st.gradedScore10 !== null
        ? st
        : {
            submitted: st.submitted,
            isEstimated: st.isEstimated,
            gradedScore10: st.gradedScore10,
            effectiveScore10: st.submitted ? st.capstoneEst10 : (st.capstoneEst10 > 0 ? st.capstoneEst10 : null),
            capstoneEst10: st.capstoneEst10
          };
      return computeCombinedScore(currentTheoryScore10, capInput, {
        theoryWeight: theoryWeight,
        practicalWeight: practicalWeight,
        passScore10: rules.passPercent ? round1(rules.passPercent / 10) : DEFAULT_PASS_SCORE_10,
        user: user
      });
    }

    function emitChange(stateObj) {
      var st = stateObj || getSavedScore(user);
      var combined = getCurrentCombined(st);
      if (typeof options.onCapstoneChange === "function") {
        try { options.onCapstoneChange(st, combined); } catch (e) {}
      }
      try {
        window.dispatchEvent(new CustomEvent("thp:capstonechange", {
          detail: { state: st, combined: combined }
        }));
      } catch (e) {}
      return { state: st, combined: combined };
    }

    /* ---------- Render lần đầu toàn bộ cấu trúc DOM ---------- */
    container.hidden = false;

    var tasksHtml = tasks.map(function (t, idx) {
      var cids = Array.isArray(t.chapterIds) ? t.chapterIds : [];
      var tagsHtml = cids.map(function (cid) {
        return '<span class="capstone-tag">' + esc(chapterLabelMap[cid] || cid.toUpperCase()) + "</span>";
      }).join("");
      var isChecked = Boolean(checkedTasks[idx]);
      return (
        '<div class="capstone-task' + (isChecked ? " is-checked" : "") + '" data-capstone-task-card="' + idx + '">' +
          '<label class="capstone-task__row" for="capstone-task-check-' + idx + '">' +
            '<input type="checkbox" class="capstone-check" id="capstone-task-check-' + idx + '" data-capstone-task="' + idx + '"' + (isChecked ? " checked" : "") + ">" +
            '<div class="capstone-task__body">' +
              '<div class="capstone-task__head">' +
                '<span class="capstone-task__title">' + esc(t.title || ("Nhiệm vụ " + (idx + 1))) + "</span>" +
                '<span class="capstone-task__tags">' + tagsHtml + "</span>" +
              "</div>" +
              '<p class="capstone-task__inst">' + formatRichText(t.instruction || "") + "</p>" +
            "</div>" +
          "</label>" +
        "</div>"
      );
    }).join("");

    var deliverablesHtml = deliverables.length
      ? (
        '<div class="capstone-deliverables" id="capstone-deliverables-list">' +
          '<p class="capstone-deliverables__title">Danh mục tệp &amp; cấu trúc gói sản phẩm cần nộp (' + deliverables.length + ' mục)</p>' +
          '<ul class="capstone-deliverables__ul">' +
            deliverables.map(function (d) {
              return "<li>" + formatRichText(d) + "</li>";
            }).join("") +
          "</ul>" +
        "</div>"
      )
      : "";

    var rubricTotalMax = rubric.reduce(function (acc, r) { return acc + (Number(r && r.points) || 0); }, 0) || 10;
    var rubricRowsHtml = rubric.map(function (r, idx) {
      var isChecked = Boolean(checkedRubric[idx]);
      var pts = Number(r && r.points) || 0;
      return (
        '<tr class="' + (isChecked ? "is-checked" : "") + '" data-capstone-rubric-row="' + idx + '">' +
          '<td style="width:44px;text-align:center;">' +
            '<input type="checkbox" class="capstone-check" id="capstone-rubric-check-' + idx + '" data-capstone-rubric="' + idx + '" aria-label="Xác nhận tiêu chí ' + (idx + 1) + '"' + (isChecked ? " checked" : "") + ">" +
          "</td>" +
          '<td class="mono" style="width:48px;">' + String(idx + 1).padStart(2, "0") + "</td>" +
          '<td><label for="capstone-rubric-check-' + idx + '" style="cursor:pointer;">' + formatRichText(r.criterion || "") + "</label></td>" +
          '<td class="capstone-rubric__pts mono">' + fmt1(pts) + " đ</td>" +
        "</tr>"
      );
    }).join("");

    container.innerHTML =
      '<div class="capstone-head" id="capstone-header">' +
        '<div class="capstone-head__top">' +
          '<div class="capstone-head__badges">' +
            '<span class="capstone-eyebrow">PHẦN 2 • THỰC HÀNH CAPSTONE LIÊN CHƯƠNG (' + practicalWeightPercent + '%)</span>' +
            '<span class="capstone-status capstone-status--idle" id="capstone-status-badge">Chưa nộp</span>' +
          "</div>" +
          '<span class="capstone-chip mono">' + esc(practiceId) + " • " + esc(capstone.estimatedMinutes || 90) + " phút</span>" +
        "</div>" +
        '<h2 class="capstone-title" id="capstone-title">' + esc(capstone.title || "Thực hành Capstone liên chương") + "</h2>" +
        '<p class="capstone-desc" id="capstone-description">' + formatRichText(capstone.description || "") + "</p>" +
        '<div class="capstone-meta">' +
          '<span class="capstone-chip">Trọng số cuối kỳ: <strong>' + theoryWeightPercent + '% Trắc nghiệm + ' + practicalWeightPercent + '% Capstone</strong></span>' +
          '<span class="capstone-chip">Gồm ' + tasks.length + ' nhiệm vụ liên chương</span>' +
          '<span class="capstone-chip">Thang chấm Rubric: ' + fmt1(rubricTotalMax) + ' điểm</span>' +
        "</div>" +
      "</div>" +

      '<div class="capstone-score-bar" id="capstone-score-bar" aria-live="polite">' +
        '<div class="capstone-metric">' +
          '<span class="capstone-metric__lbl">Phần 1 • Trắc nghiệm (' + theoryWeightPercent + '%)</span>' +
          '<strong class="capstone-metric__val mono" id="capstone-theory-val">— / 10</strong>' +
          '<span class="capstone-metric__sub" id="capstone-theory-sub">Chưa ghi nhận điểm Phần 1</span>' +
        "</div>" +
        '<div class="capstone-metric">' +
          '<span class="capstone-metric__lbl">Phần 2 • Capstone (' + practicalWeightPercent + '%)</span>' +
          '<strong class="capstone-metric__val capstone-metric__val--teal mono" id="capstone-part2-val">0.0 / 10</strong>' +
          '<span class="capstone-metric__sub" id="capstone-part2-sub">Tự đánh giá dự kiến • Chưa nộp</span>' +
        "</div>" +
        '<div class="capstone-metric">' +
          '<span class="capstone-metric__lbl">Điểm tổng kết hợp (' + theoryWeightPercent + '% + ' + practicalWeightPercent + '%)</span>' +
          '<strong class="capstone-metric__val capstone-metric__val--accent mono" id="capstone-combined-val">— / 10</strong>' +
          '<span class="capstone-metric__sub" id="capstone-combined-sub">Hoàn thành cả 2 phần để chốt điểm cuối kỳ</span>' +
        "</div>" +
        '<div class="capstone-formula">' +
          '<span class="mono" id="capstone-formula-text"></span>' +
          '<span id="capstone-checklist-progress" class="mono">0/' + tasks.length + ' nhiệm vụ đã kiểm chứng</span>' +
        "</div>" +
      "</div>" +

      '<div class="capstone-sec">' +
        '<div class="capstone-sec__head">' +
          '<h3 class="capstone-sec__title">1. Danh sách nhiệm vụ thực hành &amp; tự kiểm chứng</h3>' +
          '<span class="capstone-sec__meta">Đánh dấu từng nhiệm vụ đã hoàn thiện để đồng bộ điểm tự đánh giá</span>' +
        "</div>" +
        '<div class="capstone-task-list" id="capstone-tasks-list">' + tasksHtml + "</div>" +
        deliverablesHtml +
      "</div>" +

      '<div class="capstone-sec">' +
        '<div class="capstone-sec__head">' +
          '<h3 class="capstone-sec__title">2. Bảng tiêu chí chấm điểm (Rubric ' + fmt1(rubricTotalMax) + ' điểm)</h3>' +
          '<span class="capstone-sec__meta" id="capstone-rubric-summary">Tự đánh giá dự kiến: 0.0 / ' + fmt1(rubricTotalMax) + ' điểm</span>' +
        "</div>" +
        '<div class="capstone-rubric-wrap">' +
          '<table class="capstone-rubric" id="capstone-rubric-table" aria-label="Bảng Rubric chấm điểm Capstone 10 điểm">' +
            "<thead><tr>" +
              '<th style="width:44px;text-align:center;">Chọn</th>' +
              '<th style="width:48px;">STT</th>' +
              "<th>Tiêu chí đánh giá chi tiết</th>" +
              '<th style="text-align:right;width:90px;">Điểm</th>' +
            "</tr></thead>" +
            "<tbody>" + rubricRowsHtml + "</tbody>" +
            "<tfoot><tr>" +
              '<td colspan="3">Tổng điểm Rubric tự kiểm chứng (dự kiến cho Phần 2 — ' + practicalWeightPercent + '%)</td>' +
              '<td class="capstone-rubric__pts mono" id="capstone-rubric-total">0.0 / ' + fmt1(rubricTotalMax) + " đ</td>" +
            "</tr></tfoot>" +
          "</table>" +
        "</div>" +
      "</div>" +

      '<form class="capstone-submit-box" id="capstone-submit-form" novalidate>' +
        '<div class="capstone-sec__head">' +
          '<h3 class="capstone-sec__title">3. Nộp gói bài thực hành Capstone (' + practicalWeightPercent + '%)</h3>' +
          '<span class="capstone-sec__meta">Hỗ trợ tệp .zip, .docx, .xlsx, .pptx, .pdf</span>' +
        "</div>" +
        '<div class="capstone-field">' +
          '<label for="capstone-file-input">Chọn tệp sản phẩm Capstone (.zip / .docx / .xlsx / .pptx / .pdf)</label>' +
          '<div class="capstone-file-row">' +
            '<input type="file" id="capstone-file-input" class="capstone-file-input" accept=".zip,.docx,.xlsx,.pptx,.pdf">' +
            '<span class="capstone-file-badge" id="capstone-file-badge" hidden></span>' +
          "</div>" +
        "</div>" +
        '<div class="capstone-field">' +
          '<label for="capstone-note-input">Ghi chú kiểm chứng / Link sản phẩm (Google Drive, OneDrive, GitHub hoặc mã SHA-256)</label>' +
          '<textarea id="capstone-note-input" class="capstone-textarea" rows="3" placeholder="Ví dụ: Đã nén đủ 3 thư mục 01_Office, 02_System_Net_Sec, 03_Algorithm; mã SHA-256 trong checksum-sha256.txt; link dự phòng...">' + esc(note) + "</textarea>" +
        "</div>" +
        '<div class="alert alert--error" id="capstone-validation-msg" role="alert" hidden></div>' +
        '<div class="capstone-receipt" id="capstone-receipt" hidden></div>' +
        '<div class="capstone-actions">' +
          '<span class="capstone-sec__meta">Lưu cục bộ theo tài khoản và đồng bộ mã <strong>' + esc(practiceId) + '</strong> sang Kết quả học tập.</span>' +
          '<button type="submit" id="capstone-submit-btn" class="btn btn--primary">Nộp gói bài Capstone (' + practicalWeightPercent + '%)</button>' +
        "</div>" +
      "</form>";

    /* ---------- Tham chiếu phần tử để cập nhật mượt không mất focus ---------- */
    var statusBadgeEl = container.querySelector("#capstone-status-badge");
    var theoryValEl = container.querySelector("#capstone-theory-val");
    var theorySubEl = container.querySelector("#capstone-theory-sub");
    var part2ValEl = container.querySelector("#capstone-part2-val");
    var part2SubEl = container.querySelector("#capstone-part2-sub");
    var combinedValEl = container.querySelector("#capstone-combined-val");
    var combinedSubEl = container.querySelector("#capstone-combined-sub");
    var formulaTextEl = container.querySelector("#capstone-formula-text");
    var checklistProgEl = container.querySelector("#capstone-checklist-progress");
    var rubricSummaryEl = container.querySelector("#capstone-rubric-summary");
    var rubricTotalEl = container.querySelector("#capstone-rubric-total");
    var fileInputEl = container.querySelector("#capstone-file-input");
    var fileBadgeEl = container.querySelector("#capstone-file-badge");
    var noteInputEl = container.querySelector("#capstone-note-input");
    var validationEl = container.querySelector("#capstone-validation-msg");
    var receiptEl = container.querySelector("#capstone-receipt");
    var submitBtnEl = container.querySelector("#capstone-submit-btn");
    var formEl = container.querySelector("#capstone-submit-form");

    function syncUI(stateOverride) {
      var metrics = computeCurrentMetrics();
      var st = stateOverride || getSavedScore(user);
      // Ưu tiên giá trị trực tiếp đang chọn trên form khi chưa chấm điểm
      var effectiveEst = metrics.capstoneEst10;
      var combined = computeCombinedScore(
        currentTheoryScore10,
        st.gradedScore10 !== null
          ? st
          : {
              submitted: submitted,
              isEstimated: true,
              gradedScore10: null,
              effectiveScore10: (submitted || effectiveEst > 0) ? effectiveEst : null,
              capstoneEst10: effectiveEst
            },
        {
          theoryWeight: theoryWeight,
          practicalWeight: practicalWeight,
          passScore10: rules.passPercent ? round1(rules.passPercent / 10) : DEFAULT_PASS_SCORE_10,
          user: user
        }
      );

      // Cập nhật checkbox nhiệm vụ & highlight
      tasks.forEach(function (_, idx) {
        var cb = container.querySelector('[data-capstone-task="' + idx + '"]');
        var card = container.querySelector('[data-capstone-task-card="' + idx + '"]');
        if (cb) cb.checked = Boolean(checkedTasks[idx]);
        if (card) card.classList.toggle("is-checked", Boolean(checkedTasks[idx]));
      });

      // Cập nhật checkbox rubric & highlight
      rubric.forEach(function (_, idx) {
        var cb = container.querySelector('[data-capstone-rubric="' + idx + '"]');
        var row = container.querySelector('[data-capstone-rubric-row="' + idx + '"]');
        if (cb) cb.checked = Boolean(checkedRubric[idx]);
        if (row) row.classList.toggle("is-checked", Boolean(checkedRubric[idx]));
      });

      // Huy hiệu trạng thái
      if (statusBadgeEl) {
        if (st.gradedScore10 !== null) {
          statusBadgeEl.className = "capstone-status capstone-status--graded";
          statusBadgeEl.textContent = "Đã chấm • " + fmt1(st.gradedScore10) + "/10";
        } else if (submitted) {
          statusBadgeEl.className = "capstone-status capstone-status--waiting";
          statusBadgeEl.textContent = "Đã nộp • Chờ giảng viên chấm";
        } else if (metrics.tasksDone > 0 || metrics.rubricCheckedCount > 0 || fileName || note.trim()) {
          statusBadgeEl.className = "capstone-status capstone-status--idle";
          statusBadgeEl.textContent = "Đang tự kiểm chứng (chưa nộp)";
        } else {
          statusBadgeEl.className = "capstone-status capstone-status--idle";
          statusBadgeEl.textContent = "Chưa nộp";
        }
      }

      // Cột 1: Trắc nghiệm (60%)
      if (theoryValEl) {
        theoryValEl.textContent = combined.hasTheory ? (fmt1(combined.theoryScore10) + " / 10") : "— / 10";
      }
      if (theorySubEl) {
        theorySubEl.textContent = combined.hasTheory
          ? ("Đóng góp " + fmt2(combined.theoryWeighted) + " / " + fmt1(theoryWeight * 10) + " điểm (" + theoryWeightPercent + "%)")
          : "Nộp Phần 1 (25 câu) để cộng điểm tự động";
      }

      // Cột 2: Capstone (40%)
      var displayCap10 = st.gradedScore10 !== null ? st.gradedScore10 : effectiveEst;
      if (part2ValEl) {
        part2ValEl.textContent = fmt1(displayCap10) + " / 10";
      }
      if (part2SubEl) {
        if (st.gradedScore10 !== null) {
          part2SubEl.textContent = "GV đã chấm • Đóng góp " + fmt2(combined.capstoneWeighted) + " / " + fmt1(practicalWeight * 10) + " điểm";
        } else if (submitted) {
          part2SubEl.textContent = "Dự kiến (chờ chấm) • Đóng góp " + fmt2(combined.capstoneWeighted) + " / " + fmt1(practicalWeight * 10) + " điểm";
        } else {
          part2SubEl.textContent = "Tự đánh giá dự kiến • Bấm nộp để ghi nhận";
        }
      }

      // Cột 3: Tổng kết hợp
      if (combinedValEl) {
        combinedValEl.textContent = (combined.hasTheory || combined.hasCapstone)
          ? (fmt2(combined.combined10) + " / 10")
          : "— / 10";
      }
      if (combinedSubEl) {
        if (combined.hasTheory && submitted) {
          combinedSubEl.textContent = (st.gradedScore10 !== null ? "Điểm chính thức" : "Điểm kết hợp dự kiến") +
            (combined.passed ? " • Đạt yêu cầu" : " • Cần đạt ≥ " + fmt1(combined.passThreshold10));
        } else if (combined.hasTheory) {
          combinedSubEl.textContent = "Đã có Phần 1 • Cần nộp Phần 2 Capstone để hoàn tất";
        } else if (submitted) {
          combinedSubEl.textContent = "Đã nộp Capstone • Cần hoàn thành Phần 1 (25 câu)";
        } else {
          combinedSubEl.textContent = "Công thức: 0.6 × Trắc nghiệm + 0.4 × Capstone";
        }
      }

      if (formulaTextEl) {
        formulaTextEl.textContent = combined.formulaText;
      }
      if (checklistProgEl) {
        checklistProgEl.textContent = metrics.tasksDone + "/" + metrics.tasksTotal + " nhiệm vụ • " + metrics.rubricCheckedCount + "/" + rubric.length + " tiêu chí Rubric";
      }
      if (rubricSummaryEl) {
        rubricSummaryEl.textContent = "Tự đánh giá dự kiến: " + fmt1(metrics.rubricPoints) + " / " + fmt1(metrics.rubricMax) + " điểm";
      }
      if (rubricTotalEl) {
        rubricTotalEl.textContent = fmt1(metrics.rubricPoints) + " / " + fmt1(metrics.rubricMax) + " đ";
      }

      // Tệp đã chọn
      if (fileBadgeEl) {
        if (fileName) {
          fileBadgeEl.hidden = false;
          fileBadgeEl.textContent = fileName + (fileSize ? (" • " + formatBytes(fileSize)) : "");
        } else {
          fileBadgeEl.hidden = true;
          fileBadgeEl.textContent = "";
        }
      }

      // Biên nhận đã nộp
      if (receiptEl) {
        if (submitted) {
          receiptEl.hidden = false;
          var receiptLines = [
            "<strong>" + (st.gradedScore10 !== null ? "Gói bài Capstone đã được giảng viên chấm điểm" : "Đã ghi nhận gói bài Capstone • Trạng thái: Chờ giảng viên chấm") + "</strong>",
            "Mã bài nộp: <span class=\"mono\">" + esc(submissionId || st.submissionId || practiceId) + "</span>" +
              (submittedAt ? (" • Thời gian: " + esc(submittedAt)) : "") +
              (fileName ? (" • Tệp: <span class=\"mono\">" + esc(fileName) + "</span>") : ""),
            st.gradedScore10 !== null
              ? ("Điểm chính thức: <strong>" + fmt1(st.gradedScore10) + "/10</strong>" + (st.grader ? (" • Giảng viên: " + esc(st.grader)) : "") + (st.feedback ? (" • Nhận xét: " + esc(st.feedback)) : ""))
              : ("Điểm tự đánh giá dự kiến: <strong>" + fmt1(effectiveEst) + "/10</strong> (" + metrics.tasksDone + "/" + metrics.tasksTotal + " nhiệm vụ). Bạn có thể cập nhật lại gói nộp trước khi giảng viên chấm.")
          ];
          receiptEl.innerHTML = receiptLines.map(function (line) { return "<p>" + line + "</p>"; }).join("");
        } else {
          receiptEl.hidden = true;
          receiptEl.innerHTML = "";
        }
      }

      if (submitBtnEl) {
        submitBtnEl.textContent = submitted
          ? ("Cập nhật gói bài Capstone (" + practicalWeightPercent + "%)")
          : ("Nộp gói bài Capstone (" + practicalWeightPercent + "%)");
      }

      return combined;
    }

    function clearValidation() {
      if (!validationEl) return;
      validationEl.hidden = true;
      validationEl.innerHTML = "";
    }

    function showValidation(msg) {
      if (!validationEl) return;
      validationEl.hidden = false;
      validationEl.innerHTML =
        '<p class="alert__title">Chưa đủ thông tin để nộp gói bài Capstone</p>' +
        '<p class="alert__desc">' + esc(msg) + "</p>";
    }

    /* ---------- Sự kiện tương tác ---------- */
    function handleContainerChange(e) {
      var target = e.target;
      if (!target) return;

      if (target.hasAttribute("data-capstone-task")) {
        var tIdx = Number(target.getAttribute("data-capstone-task"));
        if (!isNaN(tIdx) && tIdx >= 0 && tIdx < checkedTasks.length) {
          checkedTasks[tIdx] = Boolean(target.checked);
          var mappedRubrics = mapping.taskToRubrics[tIdx] || [];
          mappedRubrics.forEach(function (rIdx) {
            if (rIdx >= 0 && rIdx < checkedRubric.length) {
              checkedRubric[rIdx] = checkedTasks[tIdx];
            }
          });
          clearValidation();
          var st = persistDraft(false);
          syncUI(st);
          emitChange(st);
        }
        return;
      }

      if (target.hasAttribute("data-capstone-rubric")) {
        var rIdx = Number(target.getAttribute("data-capstone-rubric"));
        if (!isNaN(rIdx) && rIdx >= 0 && rIdx < checkedRubric.length) {
          checkedRubric[rIdx] = Boolean(target.checked);
          var parentTaskIdx = mapping.rubricToTask[rIdx];
          if (parentTaskIdx >= 0 && parentTaskIdx < checkedTasks.length) {
            var siblings = mapping.taskToRubrics[parentTaskIdx] || [];
            if (siblings.length) {
              checkedTasks[parentTaskIdx] = siblings.every(function (idx) { return Boolean(checkedRubric[idx]); });
            }
          }
          clearValidation();
          var st2 = persistDraft(false);
          syncUI(st2);
          emitChange(st2);
        }
        return;
      }

      if (target === fileInputEl) {
        var f = target.files && target.files[0];
        if (f) {
          fileName = f.name || "";
          fileSize = Number(f.size || 0);
        }
        clearValidation();
        var st3 = persistDraft(false);
        syncUI(st3);
        emitChange(st3);
      }
    }

    function handleNoteInput() {
      note = noteInputEl ? String(noteInputEl.value || "") : "";
      clearValidation();
      var st = persistDraft(false);
      syncUI(st);
    }

    function handleFormSubmit(e) {
      e.preventDefault();
      if (noteInputEl) note = String(noteInputEl.value || "");
      var metrics = computeCurrentMetrics();
      var hasAnyCheck = metrics.tasksDone > 0 || metrics.rubricCheckedCount > 0;
      var hasFile = Boolean(fileName && fileName.trim());
      var hasNote = Boolean(note && note.trim());

      if (!hasAnyCheck && !hasFile && !hasNote) {
        showValidation("Vui lòng đánh dấu ít nhất 1 nhiệm vụ hoặc tiêu chí Rubric đã thực hiện, chọn tệp sản phẩm hoặc nhập ghi chú kiểm chứng trước khi nộp.");
        if (noteInputEl) noteInputEl.focus();
        return;
      }

      clearValidation();
      var st = persistDraft(true);
      syncUI(st);
      emitChange(st);
    }

    container.addEventListener("change", handleContainerChange);
    if (noteInputEl) noteInputEl.addEventListener("input", handleNoteInput);
    if (formEl) formEl.addEventListener("submit", handleFormSubmit);

    container.__thpCapstoneCleanup = function () {
      container.removeEventListener("change", handleContainerChange);
      if (noteInputEl) noteInputEl.removeEventListener("input", handleNoteInput);
      if (formEl) formEl.removeEventListener("submit", handleFormSubmit);
    };

    syncUI(initialSaved);

    return {
      updateTheoryScore: function (scoreOrRaw, total) {
        if (scoreOrRaw === null || scoreOrRaw === undefined) {
          currentTheoryScore10 = null;
        } else if (typeof total === "number" && total > 0) {
          currentTheoryScore10 = round2(clamp((Number(scoreOrRaw) / total) * 10, 0, 10));
        } else {
          currentTheoryScore10 = round2(clamp(Number(scoreOrRaw), 0, 10));
        }
        var st = getSavedScore(user);
        syncUI(st);
        return getCurrentCombined(st);
      },
      refresh: function () {
        var st = getSavedScore(user);
        syncUI(st);
        return st;
      },
      getState: function () {
        return getSavedScore(user);
      },
      getCombined: function () {
        return getCurrentCombined();
      },
      unmount: function () {
        if (typeof container.__thpCapstoneCleanup === "function") {
          container.__thpCapstoneCleanup();
          container.__thpCapstoneCleanup = null;
        }
        container.hidden = true;
        container.innerHTML = "";
      }
    };
  }

  window.THPQuizCapstone = {
    mount: mount,
    getSavedScore: getSavedScore,
    computeCombinedScore: computeCombinedScore
  };
})();

/* ============================================================
   TinHocPortal — results.js
   Đồng bộ kết quả học tập trực tiếp từ THPStore (bài thực hành đã nộp/chấm
   + lịch sử bài kiểm tra) và hỗ trợ lọc, tìm kiếm, tải bài nộp.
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

  function scoreClass(score) {
    if (score === null || score === undefined) return "score-pill--muted";
    if (score >= 8.5) return "score-pill--success";
    if (score >= 7.0) return "score-pill--sky";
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
    var attempts = S.load("quizAttempts");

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

    // Các lần kiểm tra trắc nghiệm thực tế
    attempts.forEach(function (att) {
      items.push({
        code: "KT-C1-L" + att.attemptNo,
        category: "quiz",
        software: "Trắc nghiệm",
        title: "Kiểm tra cuối chương 1 — Lần " + String(att.attemptNo).padStart(2, "0"),
        feedback: att.passed
          ? "Đạt yêu cầu (" + att.score + "/" + att.total + ") • Đã đủ điều kiện mở khóa Chương 2."
          : "Đạt " + att.score + "/" + att.total + " điểm • Cần đạt từ 7/10 để mở khóa Chương 2.",
        score: Number(att.score),
        maxScore: att.total || 10,
        status: att.passed ? "graded" : "todo",
        statusLabel: att.passed ? "Đạt yêu cầu" : "Cần cải thiện",
        dateLabel: att.date || "Gần đây",
        actionLabel: att.passed ? "Xem bài giảng" : "Làm lại kiểm tra",
        actionHref: att.passed ? "student-lesson-view.html" : "student-quiz.html",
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
        actionHref: "student-quiz.html",
        actionVariant: "primary"
      });
    }

    return items;
  }

  function initResultsList() {
    var listEl = document.getElementById("results-list-body");
    if (!listEl) return;

    var itemsAll = buildLiveItems();
    var gradedScores = itemsAll.filter(function (i) { return i.score !== null; }).map(function (i) { return i.score; });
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
        var scoreText = item.score !== null ? item.score.toFixed(1) + "/" + item.maxScore : "—";
        var btnCls = item.actionVariant === "primary" ? "btn btn--primary btn--sm" : "btn btn--secondary btn--sm";
        return (
          '<article class="res-item">' +
            '<div class="res-item__main">' +
              '<div class="res-item__tags">' +
                '<span class="editor-chip mono">' + esc(item.code) + '</span>' +
                '<span class="badge badge--neutral">' + esc(item.software) + '</span>' +
                '<span class="badge ' + badgeClass(item.status) + '">' + esc(item.statusLabel) + '</span>' +
              '</div>' +
              '<h3 class="res-item__title">' + esc(item.title) + '</h3>' +
              '<p class="res-item__desc">' + esc(item.feedback) + '</p>' +
            '</div>' +
            '<div class="res-item__side">' +
              '<div class="res-item__score-wrap">' +
                '<span class="score-pill mono ' + scoreClass(item.score) + '">' + scoreText + '</span>' +
                '<span class="res-item__date">' + esc(item.dateLabel) + '</span>' +
              '</div>' +
              '<a class="' + btnCls + '" href="' + esc(item.actionHref) + '">' + esc(item.actionLabel) + '</a>' +
            '</div>' +
          '</article>'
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

      // Cập nhật chứng nhận chương 1 nếu đã vượt kiểm tra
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
    initResultsList();
    initSubmissionDetail();
  });
})();

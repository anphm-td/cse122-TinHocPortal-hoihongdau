/* ============================================================
   TinHocPortal — app-teacher.js
   Tương tác toàn bộ luồng Giảng viên:
   Tổng quan • Bài thực hành • Bài giảng • Chấm bài • Giao bài • Ngân hàng câu hỏi • Phân tích
   ============================================================ */
(function () {
  "use strict";

  function fileName() {
    var p = window.location.pathname.replace(/\\/g, "/");
    if (p.length > 1 && p.charAt(p.length - 1) === "/") {
      var trimmed = p.replace(/\/+$/, "");
      var seg = trimmed.split("/").pop() || "";
      if (/\/pages\/[^/]+$/i.test(trimmed) && seg.indexOf(".") === -1) {
        return seg + ".html";
      }
      return "index.html";
    }
    var name = p.split("/").pop() || "index.html";
    if (name.indexOf(".") === -1) name += ".html";
    return name;
  }

  function syncTeacherTopbar() {
    var S = window.THPStore;
    if (!S) return;
    var pending = S.load("submissions").filter(function (s) {
      return s.status === "waiting" || s.status === "resubmitted";
    }).length;
    var badge = document.querySelector(".topbar__context .mono-sky");
    if (badge) badge.textContent = pending + " bài";
  }

  /* ---------- 1. Tổng quan giảng viên (teacher-dashboard.html) ---------- */
  function initTeacherDashboard() {
    var S = window.THPStore;
    var A = window.THPAuth;
    if (!S || !A) return;

    var classTabsEl = document.getElementById("tdash-class-tabs");
    var subtitleEl = document.getElementById("tdash-subtitle");
    var activeScopeEl = document.getElementById("tdash-active-scope");
    var gpaLabelEl = document.getElementById("tdash-gpa-label");
    var pendingBadgeEl = document.getElementById("tdash-pending-badge");
    var gradedSummaryEl = document.getElementById("tdash-graded-summary");
    var progressPctEl = document.getElementById("tdash-progress-pct");
    var progressBarEl = document.getElementById("tdash-progress-bar");
    var progressTrackEl = document.getElementById("tdash-progress-track");
    var statGradedEl = document.getElementById("tdash-stat-graded");
    var statWaitingEl = document.getElementById("tdash-stat-waiting");
    var statResubEl = document.getElementById("tdash-stat-resub");
    var classListEl = document.getElementById("tdash-class-list");
    var queueFilterWrap = document.querySelector(".tdash-queue-filters");
    var queueSearchEl = document.getElementById("tdash-queue-search");
    var tbody = document.querySelector("#teacher-grading-tbody, .table--light tbody");
    var stats = document.querySelectorAll("#teacher-stats-grid .stat-card, .grid--4 .stat-card");
    var chartCanvasEl = document.getElementById("tdash-overview-chart");
    var chartTitleEl = document.getElementById("tdash-chart-title");
    var chartBadgeEl = document.getElementById("tdash-chart-badge");
    var rosterSubEl = document.getElementById("tdash-roster-sub");
    var rosterSearchEl = document.getElementById("tdash-roster-search");
    var rosterStatusEl = document.getElementById("tdash-roster-status");
    var rosterTbodyEl = document.getElementById("tdash-roster-tbody");
    var overviewChart = null;
    var clsFilter = "all";
    var statusFilter = "all";
    var searchQuery = "";
    var rosterSearch = "";
    var rosterStatus = "all";

    function getAcademicStatus(st) {
      var gpa = Number(st.gpa || 0);
      if (st.trackingType === "support" || (gpa > 0 && gpa < 6.0)) return "Cần hỗ trợ";
      if (gpa >= 8.5) return "Xuất sắc";
      return "Đạt";
    }

    function renderAcademicBadge(label) {
      if (label === "Xuất sắc") return '<span class="badge text-bg-success">Xuất sắc</span>';
      if (label === "Cần hỗ trợ") return '<span class="badge text-bg-danger">Cần hỗ trợ</span>';
      return '<span class="badge text-bg-primary">Đạt</span>';
    }

    function getClassesData() {
      var allStudents = A.getStudentsByClass("all");
      var storedClasses = S.load("classes") || [];
      var seen = {};
      var list = [];

      storedClasses.forEach(function (c) {
        if (!c || !c.code) return;
        var stList = A.getStudentsByClass(c.code);
        if (c.status === "archived" && stList.length === 0) return;
        seen[c.code] = true;
        list.push({
          code: c.code,
          title: c.code,
          subtitle: [c.schedule, c.room].filter(Boolean).join(" • ") || (c.name || "Tin học đại cương"),
          term: c.term || "HK1 2026–2027",
          count: stList.length
        });
      });

      allStudents.forEach(function (st) {
        if (!st.unit || seen[st.unit]) return;
        seen[st.unit] = true;
        list.push({
          code: st.unit,
          title: st.unit,
          subtitle: "Tin học đại cương",
          term: "HK1 2026–2027",
          count: A.getStudentsByClass(st.unit).length
        });
      });

      return {
        all: {
          code: "all",
          title: "Tất cả lớp",
          subtitle: "Tổng hợp " + list.length + " lớp đang giảng dạy",
          term: "HK1 2026–2027",
          count: allStudents.length
        },
        classes: list
      };
    }

    function render() {
      var classData = getClassesData();
      var allItems = [classData.all].concat(classData.classes);
      var activeClass = allItems.find(function (c) { return c.code === clsFilter; }) || classData.all;

      var students = A.getStudentsByClass(clsFilter);
      var allSubs = S.load("submissions") || [];
      var scopedSubs = clsFilter === "all"
        ? allSubs
        : allSubs.filter(function (s) { return s.classCode === clsFilter; });
      var pendingSubs = scopedSubs
        .filter(function (s) { return s.status === "waiting" || s.status === "resubmitted"; })
        .sort(function (a, b) {
          if (a.status === b.status) return 0;
          return a.status === "resubmitted" ? -1 : 1;
        });
      var gradedSubsCount = scopedSubs.filter(function (s) { return s.status === "graded"; }).length;

      var allOpenPractices = (S.load("practices") || []).filter(function (p) { return p.status !== "archived"; });
      var openPractices = clsFilter === "all"
        ? allOpenPractices
        : allOpenPractices.filter(function (p) { return !p.classCode || p.classCode === clsFilter; });

      var gradedStudents = students.filter(function (s) { return s.gpa && Number(s.gpa) > 0; });
      var avgGpa = gradedStudents.length
        ? (gradedStudents.reduce(function (sum, s) { return sum + Number(s.gpa); }, 0) / gradedStudents.length).toFixed(1)
        : "—";

      if (subtitleEl) {
        subtitleEl.textContent = clsFilter === "all"
          ? "Tổng quan " + classData.classes.length + " lớp đang giảng dạy và các bài nộp cần xử lý hôm nay."
          : "Tổng quan lớp " + clsFilter + " và các bài nộp cần xử lý hôm nay.";
      }
      if (activeScopeEl) {
        activeScopeEl.textContent = clsFilter === "all"
          ? "Tất cả lớp (" + classData.classes.length + ")"
          : "Lớp " + clsFilter;
      }

      var waitingCountAll = pendingSubs.filter(function (s) { return s.status === "waiting"; }).length;
      var resubCountAll = pendingSubs.filter(function (s) { return s.status === "resubmitted"; }).length;
      var totalScoped = scopedSubs.length;
      var gradedPct = totalScoped ? Math.round((gradedSubsCount / totalScoped) * 100) : 100;

      if (progressPctEl) progressPctEl.textContent = gradedPct + "%";
      if (progressBarEl) progressBarEl.style.width = gradedPct + "%";
      if (progressTrackEl) progressTrackEl.setAttribute("aria-valuenow", String(gradedPct));
      if (statGradedEl) statGradedEl.textContent = String(gradedSubsCount);
      if (statWaitingEl) statWaitingEl.textContent = String(waitingCountAll);
      if (statResubEl) statResubEl.textContent = String(resubCountAll);

      if (classListEl) {
        classListEl.innerHTML = classData.classes.map(function (c) {
          var isSelected = clsFilter === c.code;
          var clsPending = allSubs.filter(function (s) {
            return s.classCode === c.code && (s.status === "waiting" || s.status === "resubmitted");
          }).length;
          return (
            '<button type="button" class="tdash-class-item' + (isSelected ? " is-active" : "") + '" data-tdash-cls="' + S.esc(c.code) + '" role="listitem">' +
              '<div class="tdash-class-item__info">' +
                '<span class="tdash-class-item__code">' + S.esc(c.title) + '</span>' +
                '<span class="tdash-class-item__meta">' + S.esc(c.subtitle) + '</span>' +
              '</div>' +
              '<div class="tdash-class-item__right">' +
                '<span class="tdash-class-item__count">' + c.count + ' SV</span>' +
                (clsPending > 0 ? '<span class="tdash-class-item__badge">' + clsPending + ' chờ</span>' : '') +
              '</div>' +
            '</button>'
          );
        }).join("");
      }

      if (classTabsEl) {
        classTabsEl.innerHTML = allItems.map(function (item) {
          var isActive = clsFilter === item.code;
          var isAll = item.code === "all";
          return (
            '<button type="button" role="tab" class="analysis-class-tab' + (isActive ? " is-active" : "") + (isAll ? " analysis-class-tab--all" : "") + '"' +
            ' data-tdash-cls="' + S.esc(item.code) + '" aria-selected="' + (isActive ? "true" : "false") + '">' +
              '<span class="analysis-class-tab__name">' + S.esc(item.title) + '</span>' +
              '<span class="analysis-class-tab__count">' + item.count + ' SV</span>' +
            '</button>'
          );
        }).join("");
      }
      if (stats[0]) {
        stats[0].querySelector(".stat-card__value").textContent = String(students.length);
        stats[0].querySelector(".stat-card__meta").textContent = clsFilter === "all"
          ? classData.classes.length + " lớp đang giảng dạy"
          : "Thuộc lớp " + clsFilter;
      }
      if (stats[1]) {
        stats[1].querySelector(".stat-card__value").textContent = String(pendingSubs.length).padStart(2, "0");
        var waitingCount = pendingSubs.filter(function (s) { return s.status === "waiting"; }).length;
        var resubCount = pendingSubs.filter(function (s) { return s.status === "resubmitted"; }).length;
        var meta1 = stats[1].querySelector(".stat-card__meta");
        if (meta1) {
          meta1.textContent = pendingSubs.length === 0
            ? "Đã chấm hết bài nộp"
            : (resubCount > 0 ? waitingCount + " chờ chấm • " + resubCount + " nộp lại" : waitingCount + " bài cần phản hồi");
        }
      }
      if (stats[2]) {
        stats[2].querySelector(".stat-card__value").textContent = String(openPractices.length).padStart(2, "0");
        var meta2 = stats[2].querySelector(".stat-card__meta");
        if (meta2) {
          meta2.textContent = openPractices.length ? "Đang mở cho sinh viên nộp" : "Chưa có bài đang mở";
        }
      }
      if (stats[3]) {
        if (gpaLabelEl) {
          gpaLabelEl.textContent = clsFilter === "all" ? "Điểm TB chung" : "Điểm TB lớp";
        }
        stats[3].querySelector(".stat-card__value").textContent = avgGpa;
        var meta3 = stats[3].querySelector(".stat-card__meta");
        if (meta3) {
          if (!students.length) {
            meta3.textContent = "Chưa có sinh viên";
          } else if (gradedStudents.length < students.length) {
            meta3.textContent = "Tính trên " + gradedStudents.length + "/" + students.length + " SV có điểm";
          } else {
            meta3.textContent = "Tính trên " + gradedStudents.length + " sinh viên";
          }
        }
      }

      var totalPendingAll = allSubs.filter(function (s) {
        return s.status === "waiting" || s.status === "resubmitted";
      }).length;
      var topbarPending = document.querySelector(".topbar__context .mono-sky");
      if (topbarPending) {
        topbarPending.textContent = totalPendingAll + " bài";
      }

      if (pendingBadgeEl) {
        pendingBadgeEl.textContent = pendingSubs.length + " chờ chấm";
        pendingBadgeEl.className = "tdash-count-pill " + (pendingSubs.length > 0 ? "tdash-count-pill--warn" : "tdash-count-pill--ok");
      }
      if (gradedSummaryEl) {
        gradedSummaryEl.textContent = scopedSubs.length
          ? "Đã chấm " + gradedSubsCount + "/" + scopedSubs.length + " bài nộp"
          : "Chưa có bài nộp nào";
      }

      var visibleSubs = statusFilter === "all"
        ? pendingSubs
        : pendingSubs.filter(function (s) { return s.status === statusFilter; });
      if (searchQuery) {
        var q = searchQuery.toLowerCase();
        visibleSubs = visibleSubs.filter(function (s) {
          return String(s.studentName || "").toLowerCase().indexOf(q) !== -1 ||
            String(s.practiceId || "").toLowerCase().indexOf(q) !== -1 ||
            String(s.classCode || "").toLowerCase().indexOf(q) !== -1;
        });
      }

      if (tbody) {
        if (visibleSubs.length) {
          tbody.innerHTML = visibleSubs.slice(0, 6).map(function (sub) {
            var isResub = sub.status === "resubmitted";
            var stLabel = isResub ? "Đã nộp lại" : "Chờ chấm";
            var stClass = isResub ? "tdash-status--info" : "tdash-status--warn";
            var clsTag = clsFilter === "all" && sub.classCode
              ? '<span class="tdash-cls-tag">' + S.esc(sub.classCode) + "</span>"
              : "";
            var nameParts = String(sub.studentName || "SV").trim().split(/\s+/);
            var initials = nameParts.length > 1
              ? (nameParts[nameParts.length - 2].charAt(0) + nameParts[nameParts.length - 1].charAt(0)).toUpperCase()
              : nameParts[0].slice(0, 2).toUpperCase();
            return (
              "<tr>" +
                '<td data-label="Sinh viên"><div class="tdash-student-cell">' +
                  '<span class="tdash-student-avatar" aria-hidden="true">' + S.esc(initials) + '</span>' +
                  '<div class="tdash-student-info">' +
                    '<span class="tdash-student-name">' + S.esc(sub.studentName) + "</span>" +
                    clsTag +
                  "</div>" +
                "</div></td>" +
                '<td data-label="Bài thực hành" class="text-nowrap"><span class="tdash-practice-pill mono" title="' + S.esc(sub.practiceTitle || "") + '">' + S.esc(sub.practiceId) + "</span></td>" +
                '<td data-label="Thời gian nộp" class="text-nowrap text-body-secondary">' + S.esc(sub.submittedAt) + "</td>" +
                '<td data-label="Trạng thái" class="text-nowrap"><span class="tdash-status ' + stClass + '"><span class="tdash-status__dot" aria-hidden="true"></span>' + stLabel + "</span></td>" +
                '<td data-label="Hành động" class="text-nowrap text-end"><a class="tdash-action-btn" href="teacher-grading.html?sub=' + encodeURIComponent(sub.id) + '">Chấm bài <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a></td>' +
              "</tr>"
            );
          }).join("");
        } else {
          tbody.innerHTML =
            '<tr><td colspan="5" class="tdash-empty-cell">' +
              (statusFilter !== "all"
                ? "Không có bài nộp nào thuộc trạng thái đang lọc."
                : (clsFilter === "all"
                  ? "Tất cả bài nộp đã được chấm xong."
                  : "Lớp " + S.esc(clsFilter) + " hiện không có bài nộp nào đang chờ chấm.")) +
            "</td></tr>";
        }
      }

      /* --- Biểu đồ Chart.js + Bảng danh sách SV --- */
      var weakStudents = students.filter(function (st) { return getAcademicStatus(st) === "Cần hỗ trợ"; });

      if (chartBadgeEl) {
        chartBadgeEl.textContent = clsFilter === "all" ? "Tất cả " + classData.classes.length + " lớp" : "Lớp " + clsFilter;
      }
      if (chartCanvasEl && typeof window.Chart === "function") {
        if (overviewChart) {
          overviewChart.destroy();
          overviewChart = null;
        }
        var isLight = document.documentElement.getAttribute("data-theme") === "light" ||
          document.documentElement.getAttribute("data-bs-theme") === "light";
        var tickColor = isLight ? "#334155" : "#e2e8f0";
        var gridColor = isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(148, 163, 184, 0.16)";
        var tooltipBg = isLight ? "#0f172a" : "#1e293b";

        if (clsFilter === "all" && classData.classes.length > 0) {
          if (chartTitleEl) chartTitleEl.textContent = "Điểm trung bình theo từng lớp học phần";
          var labels = classData.classes.map(function (c) { return c.code; });
          var avgData = classData.classes.map(function (c) {
            var list = A.getStudentsByClass(c.code).filter(function (s) { return Number(s.gpa) > 0; });
            if (!list.length) return 0;
            return Number((list.reduce(function (acc, s) { return acc + Number(s.gpa); }, 0) / list.length).toFixed(2));
          });
          var barPalette = ["#38bdf8", "#2dd4bf", "#818cf8", "#fbbf24", "#34d399", "#f472b6"];
          overviewChart = new window.Chart(chartCanvasEl, {
            type: "bar",
            data: {
              labels: labels,
              datasets: [{
                label: "Điểm TB lớp",
                data: avgData,
                backgroundColor: labels.map(function (_, i) { return barPalette[i % barPalette.length]; }),
                borderRadius: 8,
                borderSkipped: false,
                maxBarThickness: 56
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              layout: { padding: { top: 10, right: 12, bottom: 4, left: 4 } },
              plugins: {
                legend: { display: false },
                tooltip: {
                  backgroundColor: tooltipBg,
                  titleColor: "#f8fafc",
                  bodyColor: "#e2e8f0",
                  padding: 10,
                  cornerRadius: 8,
                  callbacks: {
                    label: function (ctx) { return " Điểm TB: " + ctx.parsed.y + " / 10"; }
                  }
                }
              },
              scales: {
                x: {
                  grid: { display: false },
                  ticks: { color: tickColor, font: { size: 13, weight: "600" } }
                },
                y: {
                  beginAtZero: true,
                  max: 10,
                  grid: { color: gridColor },
                  ticks: { stepSize: 2, color: tickColor, font: { size: 12 } }
                }
              }
            }
          });
        } else {
          if (chartTitleEl) chartTitleEl.textContent = "Phân bố học lực lớp " + clsFilter;
          var excCnt = students.filter(function (s) { return getAcademicStatus(s) === "Xuất sắc"; }).length;
          var okCnt = students.filter(function (s) { return getAcademicStatus(s) === "Đạt"; }).length;
          var weakCnt = weakStudents.length;
          overviewChart = new window.Chart(chartCanvasEl, {
            type: "bar",
            data: {
              labels: ["Xuất sắc (≥ 8.5)", "Đạt (6.0 – 8.4)", "Cần hỗ trợ (< 6.0)"],
              datasets: [{
                label: "Số sinh viên",
                data: [excCnt, okCnt, weakCnt],
                backgroundColor: ["#22c55e", "#38bdf8", "#f87171"],
                borderRadius: 8,
                borderSkipped: false,
                maxBarThickness: 64
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              layout: { padding: { top: 10, right: 12, bottom: 4, left: 4 } },
              plugins: {
                legend: { display: false },
                tooltip: {
                  backgroundColor: tooltipBg,
                  titleColor: "#f8fafc",
                  bodyColor: "#e2e8f0",
                  padding: 10,
                  cornerRadius: 8,
                  callbacks: {
                    label: function (ctx) { return " " + ctx.parsed.y + " sinh viên"; }
                  }
                }
              },
              scales: {
                x: {
                  grid: { display: false },
                  ticks: { color: tickColor, font: { size: 13, weight: "600" } }
                },
                y: {
                  beginAtZero: true,
                  grid: { color: gridColor },
                  ticks: { precision: 0, color: tickColor, font: { size: 12 } }
                }
              }
            }
          });
        }
      }

      if (rosterTbodyEl) {
        var rq = rosterSearch.toLowerCase();
        var filteredRoster = students.filter(function (st) {
          var stLabel = getAcademicStatus(st);
          if (rosterStatus !== "all" && stLabel !== rosterStatus) return false;
          if (rq) {
            var hay = ((st.name || "") + " " + (st.code || "") + " " + (st.unit || "")).toLowerCase();
            if (hay.indexOf(rq) === -1) return false;
          }
          return true;
        });
        if (rosterSubEl) {
          rosterSubEl.textContent = "Hiển thị " + filteredRoster.length + " / " + students.length + " sinh viên";
        }
        if (filteredRoster.length === 0) {
          rosterTbodyEl.innerHTML = '<tr><td colspan="6" class="text-center text-body-secondary py-4">Không tìm thấy sinh viên phù hợp.</td></tr>';
        } else {
          rosterTbodyEl.innerHTML = filteredRoster.map(function (st) {
            var stLabel = getAcademicStatus(st);
            var prog = Math.max(0, Math.min(100, Number(st.progress) || 0));
            return (
              "<tr>" +
                '<td><div class="fw-semibold">' + S.esc(st.name) + '</div><div class="text-body-secondary small mono">' + S.esc(st.code || "") + "</div></td>" +
                '<td class="text-nowrap"><span class="mono">' + S.esc(st.unit || "—") + "</span></td>" +
                '<td style="min-width:140px;"><div class="d-flex align-items-center gap-2"><div class="progress flex-grow-1" style="height:6px;"><div class="progress-bar" style="width:' + prog + '%"></div></div><span class="small mono">' + prog + "%</span></div></td>" +
                '<td class="fw-semibold mono">' + (st.gpa ? Number(st.gpa).toFixed(1) : "—") + "</td>" +
                "<td>" + renderAcademicBadge(stLabel) + "</td>" +
                '<td class="text-end text-nowrap"><a class="btn btn-sm btn-outline-secondary" href="' + S.esc(st.actionHref || "teacher-grading.html") + '">' + S.esc(st.actionLabel || "Chi tiết") + "</a></td>" +
              "</tr>"
            );
          }).join("");
        }
      }

    }

    if (classTabsEl) {
      classTabsEl.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-tdash-cls]");
        if (!btn) return;
        clsFilter = btn.getAttribute("data-tdash-cls");
        render();
      });
    }

    if (classListEl) {
      classListEl.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-tdash-cls]");
        if (!btn) return;
        var nextCls = btn.getAttribute("data-tdash-cls");
        clsFilter = clsFilter === nextCls ? "all" : nextCls;
        render();
      });
    }

    if (queueFilterWrap) {
      queueFilterWrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-tdash-status]");
        if (!btn) return;
        statusFilter = btn.getAttribute("data-tdash-status") || "all";
        queueFilterWrap.querySelectorAll("[data-tdash-status]").forEach(function (el) {
          el.classList.toggle("is-active", el === btn);
        });
        render();
      });
    }

    if (queueSearchEl) {
      queueSearchEl.addEventListener("input", function () {
        searchQuery = queueSearchEl.value.trim();
        render();
      });
    }

    if (rosterSearchEl) {
      rosterSearchEl.addEventListener("input", function () {
        rosterSearch = rosterSearchEl.value.trim();
        render();
      });
    }

    if (rosterStatusEl) {
      rosterStatusEl.addEventListener("change", function () {
        rosterStatus = rosterStatusEl.value || "all";
        render();
      });
    }

    render();
  }

  /* ---------- 2. Quản lý bài thực hành (teacher-practice-manage.html) ---------- */
  function initPracticeManage() {
    var plistEl = document.querySelector(".plist");
    var editor = document.querySelector(".editor-card");
    if (!plistEl || !editor) return;

    var S = window.THPStore;
    var swFilter = "all";
    var selectedId = null;

    var filterWrap = document.querySelector(".filter-badges");
    var countHeading = document.querySelector("#pm-count-heading, .manage-layout .card__title");
    var newBtn = document.querySelector(".page-head__actions a.btn-primary, .page-head__actions a.btn--primary");
    var editHeading = document.getElementById("edit-practice-title");
    var editSub = editor.querySelector(".editor-card__sub");
    var savedBadge = editor.querySelector(".editor-card__head .badge");
    var nameInput = document.getElementById("practice-name");
    var swInput = document.getElementById("practice-software");
    var chInput = document.getElementById("practice-chapter");
    var descInput = document.getElementById("practice-desc");
    var stepsWrap = editor.querySelector(".step-tiles");
    var addStepBtn = editor.querySelector("button.btn-secondary.w-100, button.btn--secondary.w-full");
    var actionLinks = editor.querySelectorAll(".editor-card__actions a");

    var draftSteps = [];

    function renderFilterBadges() {
      if (!filterWrap) return;
      var opts = [
        { k: "all", l: "Tất cả", t: "Tất cả bài thực hành" },
        { k: "Chương 1", l: "Chương 1", t: "Tin học văn phòng" },
        { k: "Chương 2", l: "Chương 2", t: "Hệ điều hành & Máy tính" },
        { k: "Chương 3", l: "Chương 3", t: "Mạng & Internet" },
        { k: "Chương 4", l: "Chương 4", t: "An toàn & Bảo mật" },
        { k: "Chương 5", l: "Chương 5", t: "Tư duy thuật toán" }
      ];
      filterWrap.innerHTML = opts.map(function (o) {
        return '<button type="button" class="badge ' + (swFilter === o.k ? "badge--info" : "badge--neutral") + '" data-pm-filter="' + S.esc(o.k) + '" title="' + S.esc(o.t) + '">' + S.esc(o.l) + "</button>";
      }).join("");
    }

    function renderSteps() {
      if (!stepsWrap) return;
      stepsWrap.innerHTML = draftSteps.map(function (st, idx) {
        return (
          '<div class="step-tile">' +
            '<span class="step-tile__num">BƯỚC ' + (idx + 1) + '</span>' +
            '<input class="field__input step-inline-input" type="text" data-step-text="' + idx + '" value="' + S.esc(st.text) + '" aria-label="Nội dung bước ' + (idx + 1) + '">' +
            '<button type="button" class="btn btn--ghost btn--sm" data-step-del="' + idx + '" aria-label="Xóa bước">×</button>' +
          "</div>"
        );
      }).join("");
    }

    function loadIntoEditor(p) {
      if (!p) {
        selectedId = null;
        if (editHeading) editHeading.textContent = "Tạo bài thực hành mới";
        if (editSub) editSub.textContent = "Trạng thái: Đang soạn mới";
        if (savedBadge) { savedBadge.textContent = "Mới"; savedBadge.className = "badge badge--info"; }
        if (nameInput) nameInput.value = "";
        if (swInput) swInput.value = "Word";
        if (chInput) chInput.value = "Chương 1 • Tin học văn phòng";
        if (descInput) descInput.value = "";
        draftSteps = [{ type: "Thao tác", text: "Bước 1: Mở tệp thực hành mẫu và kiểm tra yêu cầu." }];
      } else {
        selectedId = p.id;
        if (editHeading) editHeading.textContent = "Chỉnh sửa " + p.id;
        if (editSub) editSub.textContent = "Trạng thái: " + (p.status === "archived" ? "Đã lưu trữ" : p.status === "draft" ? "Bản nháp" : "Đang mở cho sinh viên");
        if (savedBadge) {
          savedBadge.textContent = p.status === "archived" ? "Lưu trữ" : p.status === "draft" ? "Bản nháp" : "Đang mở";
          savedBadge.className = "badge " + (p.status === "archived" ? "badge--warning" : p.status === "draft" ? "badge--neutral" : "badge--success");
        }
        if (nameInput) nameInput.value = p.title;
        if (swInput) swInput.value = p.software;
        if (chInput) chInput.value = p.chapter;
        if (descInput) descInput.value = p.desc;
        draftSteps = (p.steps || []).map(function (st) { return Object.assign({}, st); });
      }
      renderSteps();
    }

    function renderList() {
      var list = S.load("practices");
      var filtered = list.filter(function (p) {
        return swFilter === "all" || String(p.chapter || "").toLowerCase().indexOf(swFilter.toLowerCase()) !== -1;
      });
      if (countHeading) countHeading.textContent = filtered.length + " bài thực hành";
      if (!selectedId && filtered.length) {
        loadIntoEditor(filtered[0]);
      }

      plistEl.innerHTML = filtered.map(function (p) {
        var isSel = p.id === selectedId;
        var badge = p.status === "archived"
          ? '<span class="badge badge--warning">Lưu trữ</span>'
          : p.status === "draft"
            ? '<span class="badge badge--neutral">Nháp</span>'
            : '<span class="badge badge--info">' + S.esc(p.software) + "</span>";
        return (
          '<article class="plist-card' + (isSel ? " plist-card--selected" : "") + '" data-select-practice="' + S.esc(p.id) + '" style="cursor:pointer;">' +
            '<div class="plist-card__badges">' +
              '<span class="editor-chip mono">' + S.esc(p.id) + "</span>" +
              badge +
            "</div>" +
            '<h3 class="plist-card__title">' + S.esc(p.title) + "</h3>" +
            '<p class="plist-card__meta">' + (p.steps ? p.steps.length : 0) + " bước • " + S.esc(p.classCode || "CSE122.01") + "</p>" +
          "</article>"
        );
      }).join("");
    }

    function savePractice(nextStatus) {
      var title = nameInput ? nameInput.value.trim() : "";
      var sw = swInput ? swInput.value.trim() : "Word";
      var ch = chInput ? chInput.value.trim() : "Chương 1 • Tin học văn phòng";
      var desc = descInput ? descInput.value.trim() : "";

      // Đồng bộ nội dung bước từ input
      stepsWrap.querySelectorAll("[data-step-text]").forEach(function (inp) {
        var idx = Number(inp.getAttribute("data-step-text"));
        if (draftSteps[idx]) draftSteps[idx].text = inp.value.trim();
      });
      var validSteps = draftSteps.filter(function (st) { return st.text.length > 0; });

      if (!title) {
        S.toast("Thiếu tên bài thực hành", "Vui lòng nhập tên bài trước khi lưu.", "error");
        return;
      }
      if (!validSteps.length) {
        S.toast("Thiếu bước thao tác", "Mỗi bài thực hành cần ít nhất 1 bước thao tác.", "error");
        return;
      }

      var list = S.load("practices");
      if (selectedId) {
        var idx = list.findIndex(function (p) { return p.id === selectedId; });
        if (idx !== -1) {
          list[idx] = Object.assign({}, list[idx], {
            title: title, software: sw, chapter: ch, desc: desc,
            status: nextStatus, steps: validSteps
          });
        }
      } else {
        var prefix = sw.toLowerCase().indexOf("excel") !== -1 ? "TH-E" : sw.toLowerCase().indexOf("power") !== -1 ? "TH-P" : "TH-W";
        var newId = prefix + String(list.length + 1).padStart(2, "0");
        list.unshift({
          id: newId, software: sw, chapter: ch, title: title, desc: desc,
          classCode: "CSE122.01", due: "05/12/2026 • 23:59 (GMT+7)",
          status: nextStatus, steps: validSteps
        });
        selectedId = newId;
      }

      S.save("practices", list);
      S.pushActivity("Giảng viên cập nhật bài thực hành " + selectedId + " (" + title + ")");
      renderList();
      var saved = list.find(function (p) { return p.id === selectedId; });
      if (saved) loadIntoEditor(saved);

      var msg = nextStatus === "archived" ? "Đã lưu trữ bài thực hành." : nextStatus === "draft" ? "Đã lưu bản nháp." : "Đã lưu và mở bài cho sinh viên!";
      S.toast("Cập nhật thành công (" + selectedId + ")", msg);
    }

    if (filterWrap) {
      filterWrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-pm-filter]");
        if (!btn) return;
        swFilter = btn.getAttribute("data-pm-filter");
        renderFilterBadges();
        renderList();
      });
    }

    plistEl.addEventListener("click", function (e) {
      var card = e.target.closest("[data-select-practice]");
      if (!card) return;
      var pid = card.getAttribute("data-select-practice");
      var found = S.load("practices").find(function (p) { return p.id === pid; });
      if (found) {
        loadIntoEditor(found);
        renderList();
      }
    });

    if (newBtn) {
      newBtn.addEventListener("click", function (e) {
        e.preventDefault();
        loadIntoEditor(null);
        renderList();
        if (nameInput) nameInput.focus();
      });
    }

    if (addStepBtn) {
      addStepBtn.addEventListener("click", function () {
        draftSteps.push({ type: "Thao tác", text: "Bước " + (draftSteps.length + 1) + ": Nhập hướng dẫn thao tác..." });
        renderSteps();
      });
    }

    if (stepsWrap) {
      stepsWrap.addEventListener("click", function (e) {
        var del = e.target.closest("[data-step-del]");
        if (!del) return;
        var idx = Number(del.getAttribute("data-step-del"));
        if (draftSteps.length <= 1) {
          S.toast("Không thể xóa", "Bài thực hành cần tối thiểu 1 bước thao tác.", "warning");
          return;
        }
        draftSteps.splice(idx, 1);
        renderSteps();
      });
    }

    if (actionLinks[0]) {
      actionLinks[0].addEventListener("click", function (e) { e.preventDefault(); savePractice("archived"); });
    }
    if (actionLinks[1]) {
      actionLinks[1].addEventListener("click", function (e) { e.preventDefault(); savePractice("draft"); });
    }
    if (actionLinks[2]) {
      actionLinks[2].addEventListener("click", function (e) { e.preventDefault(); savePractice("open"); });
    }

    renderFilterBadges();
    renderList();
  }

  /* ---------- 3. Soạn bài giảng (teacher-lesson-manage.html) ---------- */
  function initLessonManage() {
    var listWrap = document.querySelector(".lesson-manage-layout .card .stack");
    var editor = document.querySelector(".lesson-manage-layout .editor-card");
    if (!listWrap || !editor) return;

    var S = window.THPStore;
    var chapterSelect = document.getElementById("lesson-chapter-select");
    var chapterHeading = document.getElementById("chapter-title");
    var metaDesc = document.querySelector(".lesson-manage-layout .card .card__desc");
    var searchInput = document.getElementById("lesson-search-input");
    var statusFilter = document.getElementById("lesson-status-filter");
    var addLessonBtn = document.getElementById("btn-add-lesson");

    var codeBadge = document.getElementById("lesson-code-badge");
    var stateBadge = document.getElementById("lesson-state-badge");
    var dirtyBadge = document.getElementById("lesson-dirty-badge");
    var resetBtn = document.getElementById("btn-reset-lesson");
    var deleteBtn = document.getElementById("btn-delete-lesson");

    var titleInput = document.getElementById("lesson-title");
    var badgeInput = document.getElementById("lesson-badge");
    var readingTimeInput = document.getElementById("lesson-reading-time");
    var descInput = document.getElementById("lesson-desc");
    var rememberInput = document.getElementById("lesson-remember-note");

    var toolbar = editor.querySelector(".editor-toolbar");
    var bodyEditor = document.getElementById("lesson-body-editor");
    var htmlSource = document.getElementById("lesson-html-source");
    var toggleHtmlBtn = document.getElementById("btn-toggle-html");
    var imgFileInput = document.getElementById("lesson-img-file");
    var wordCountEl = document.getElementById("lesson-word-count");
    var saveStatusEl = document.getElementById("lesson-save-status");

    var previewBtn = document.getElementById("btn-preview-lesson");
    var topPublishBtn = document.getElementById("btn-top-publish");
    var draftBtn = document.getElementById("btn-save-draft");
    var saveBtn = document.getElementById("btn-save-publish");

    var chapters = [];
    var allLessons = [];
    var currentChapterId = "ch1";
    var selectedId = null;
    var isHtmlMode = false;
    var isDirty = false;
    var savedRange = null;

    function sanitizeHtml(html) {
      var temp = document.createElement("div");
      temp.innerHTML = String(html || "");
      temp.querySelectorAll("script, iframe, object, embed, form").forEach(function (el) {
        el.remove();
      });
      temp.querySelectorAll("*").forEach(function (el) {
        Array.prototype.slice.call(el.attributes || []).forEach(function (attr) {
          var name = attr.name.toLowerCase();
          var val = String(attr.value || "").trim().toLowerCase();
          if (name.indexOf("on") === 0) {
            el.removeAttribute(attr.name);
          } else if ((name === "href" || name === "src") && val.indexOf("javascript:") === 0) {
            el.removeAttribute(attr.name);
          }
        });
      });
      return temp.innerHTML;
    }

    function buildLessonBodyHtml(lesson) {
      if (!lesson) return "<p></p>";
      if (lesson.contentHtml && String(lesson.contentHtml).trim()) {
        return lesson.contentHtml;
      }
      var parts = [];
      if (lesson.heading) parts.push("<h2>" + S.esc(lesson.heading) + "</h2>");
      if (lesson.intro || lesson.summary || lesson.shortDesc) {
        parts.push("<p>" + S.esc(lesson.intro || lesson.summary || lesson.shortDesc) + "</p>");
      }
      if (Array.isArray(lesson.bullets) && lesson.bullets.length) {
        parts.push("<h3>Nội dung chính</h3><ol>" + lesson.bullets.map(function (b) {
          return "<li>" + b + "</li>";
        }).join("") + "</ol>");
      }
      return parts.length ? parts.join("\n") : "<h2>Nội dung bài học</h2><p>Nhập nội dung bài giảng tại đây...</p>";
    }

    function getCurrentBodyHtml() {
      if (isHtmlMode && htmlSource) return htmlSource.value;
      return bodyEditor ? bodyEditor.innerHTML : "";
    }

    function updateWordCount() {
      if (!wordCountEl) return;
      var text = "";
      if (isHtmlMode && htmlSource) {
        var tmp = document.createElement("div");
        tmp.innerHTML = htmlSource.value;
        text = (tmp.textContent || "").trim();
      } else if (bodyEditor) {
        text = (bodyEditor.textContent || "").trim();
      }
      var words = text ? text.split(/\s+/).filter(Boolean).length : 0;
      wordCountEl.textContent = words + " từ";
    }

    function setDirty(dirty) {
      isDirty = !!dirty;
      if (dirtyBadge) dirtyBadge.hidden = !isDirty;
    }

    function getChapterLessons(chId) {
      return allLessons
        .filter(function (l) { return l && l.chapterId === chId; })
        .sort(function (a, b) {
          var oa = Number(a.order || a.num || 999);
          var ob = Number(b.order || b.num || 999);
          if (oa !== ob) return oa - ob;
          return String(a.id || "").localeCompare(String(b.id || ""));
        });
    }

    function findLesson(id) {
      return allLessons.find(function (l) { return l && l.id === id; }) || null;
    }

    function updatePreviewLink() {
      if (!previewBtn) return;
      previewBtn.href = selectedId
        ? ("student-lesson-view.html?lesson=" + encodeURIComponent(selectedId))
        : "student-lesson-view.html";
    }

    function updateToolbarStates() {
      if (!toolbar || isHtmlMode) return;
      toolbar.querySelectorAll("[data-cmd]").forEach(function (btn) {
        var cmd = btn.getAttribute("data-cmd");
        var val = btn.getAttribute("data-val");
        var active = false;
        try {
          if (cmd === "formatBlock" && val) {
            var curBlock = String(document.queryCommandValue("formatBlock") || "").replace(/[<>]/g, "").toUpperCase();
            active = curBlock === val.toUpperCase();
          } else if (cmd !== "undo" && cmd !== "redo") {
            active = !!document.queryCommandState(cmd);
          }
        } catch (_) {}
        btn.classList.toggle("editor-chip--on", active);
      });
    }

    function saveSelectionRange() {
      if (!bodyEditor) return;
      var sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        var range = sel.getRangeAt(0);
        if (bodyEditor.contains(range.commonAncestorContainer)) {
          savedRange = range.cloneRange();
        }
      }
    }

    function restoreSelectionRange() {
      if (!bodyEditor) return;
      bodyEditor.focus();
      if (savedRange) {
        var sel = window.getSelection();
        if (sel) {
          sel.removeAllRanges();
          sel.addRange(savedRange);
        }
      }
    }

    function renderChapterOptions() {
      if (!chapterSelect) return;
      chapterSelect.innerHTML = chapters.map(function (ch) {
        var cnt = getChapterLessons(ch.id).length;
        return '<option value="' + S.esc(ch.id) + '">' + S.esc(ch.title) + " (" + cnt + " bài)</option>";
      }).join("");
      chapterSelect.value = currentChapterId;
    }

    function renderList() {
      var chObj = chapters.find(function (c) { return c.id === currentChapterId; });
      if (chapterHeading && chObj) chapterHeading.textContent = chObj.title;

      var chLessons = getChapterLessons(currentChapterId);
      var pubCount = chLessons.filter(function (l) { return l.status !== "draft"; }).length;
      var draftCount = chLessons.length - pubCount;
      var modCount = chLessons.filter(function (l) { return l._isModified || l._isCustom; }).length;

      if (metaDesc) {
        metaDesc.textContent =
          chLessons.length + " bài • " + pubCount + " đã đăng • " + draftCount + " nháp" +
          (modCount ? (" • " + modCount + " đã chỉnh sửa") : "");
      }

      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var stFilter = statusFilter ? statusFilter.value : "all";

      var filtered = chLessons.filter(function (l) {
        if (stFilter === "published" && l.status === "draft") return false;
        if (stFilter === "draft" && l.status !== "draft") return false;
        if (stFilter === "modified" && !l._isModified && !l._isCustom) return false;
        if (q) {
          var hay = ((l.title || "") + " " + (l.summary || l.shortDesc || "") + " " + (l.badge || "") + " " + (l.id || "")).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      if (!filtered.length) {
        listWrap.innerHTML =
          '<div class="p-3 text-center text-body-secondary small border rounded">' +
          "Không tìm thấy bài giảng phù hợp trong chương này." +
          "</div>";
        return;
      }

      listWrap.innerHTML = filtered.map(function (l, idx) {
        var isCur = l.id === selectedId;
        var isDraft = l.status === "draft";
        var numLabel = String(l.order || l.num || (idx + 1)).padStart(2, "0");
        var modBadge = l._isCustom
          ? '<span class="badge badge--info">Bài mới</span>'
          : (l._isModified ? '<span class="badge badge--info">Đã sửa</span>' : "");
        return (
          '<button type="button" class="lesson-tile' + (isCur ? " lesson-tile--current" : "") + '" data-select-lesson="' + S.esc(l.id) + '" style="text-align:left;">' +
            '<span class="lesson-tile__title"><span class="mono" style="color: var(--c-text-muted);">' + S.esc(numLabel) + "</span> • " + S.esc(l.title || "Chưa đặt tiêu đề") + "</span>" +
            '<span class="d-flex flex-wrap align-items-center gap-1">' +
              '<span class="badge ' + (isDraft ? "badge--warning" : "badge--success") + '">' + (isDraft ? "Bản nháp" : "Đã đăng") + "</span>" +
              (l.badge ? '<span class="badge badge--neutral">' + S.esc(l.badge) + "</span>" : "") +
              modBadge +
            "</span>" +
          "</button>"
        );
      }).join("");
    }

    function setEditorDisabled(disabled) {
      [titleInput, badgeInput, readingTimeInput, descInput, rememberInput, draftBtn, saveBtn, topPublishBtn, deleteBtn, toggleHtmlBtn].forEach(function (el) {
        if (el) el.disabled = !!disabled;
      });
      if (bodyEditor) bodyEditor.contentEditable = disabled ? "false" : "true";
      if (htmlSource) htmlSource.disabled = !!disabled;
    }

    function loadLesson(id, force) {
      if (!force && isDirty && id !== selectedId) {
        if (!window.confirm("Bạn có thay đổi chưa lưu ở bài giảng hiện tại. Chuyển bài và bỏ qua thay đổi?")) {
          return;
        }
      }
      var chLessons = getChapterLessons(currentChapterId);
      var found = findLesson(id) || chLessons[0] || allLessons[0] || null;
      if (!found) {
        selectedId = null;
        setEditorDisabled(true);
        if (codeBadge) codeBadge.textContent = "—";
        if (titleInput) titleInput.value = "";
        if (badgeInput) badgeInput.value = "";
        if (readingTimeInput) readingTimeInput.value = "";
        if (descInput) descInput.value = "";
        if (rememberInput) rememberInput.value = "";
        if (bodyEditor) bodyEditor.innerHTML = "<p>Chưa có bài giảng nào trong chương này. Nhấn <b>+ Thêm bài mới</b> để bắt đầu soạn.</p>";
        if (htmlSource) htmlSource.value = "";
        if (resetBtn) resetBtn.hidden = true;
        setDirty(false);
        updateWordCount();
        updatePreviewLink();
        renderList();
        return;
      }

      setEditorDisabled(false);
      selectedId = found.id;
      if (found.chapterId && found.chapterId !== currentChapterId) {
        currentChapterId = found.chapterId;
        if (chapterSelect) chapterSelect.value = currentChapterId;
      }

      var isDraft = found.status === "draft";
      if (codeBadge) codeBadge.textContent = found.id;
      if (stateBadge) {
        stateBadge.className = "badge " + (isDraft ? "badge--warning" : "badge--success");
        stateBadge.textContent = isDraft ? "Bản nháp" : "Đã đăng";
      }
      if (resetBtn) resetBtn.hidden = !found._isModified || !!found._isCustom;

      if (titleInput) titleInput.value = found.title || "";
      if (badgeInput) badgeInput.value = found.badge || "";
      if (readingTimeInput) readingTimeInput.value = found.readingTime || found.duration || "";
      if (descInput) descInput.value = found.summary || found.shortDesc || found.intro || "";
      if (rememberInput) {
        rememberInput.value = (found.rememberNote && found.rememberNote.text) || found.note || "";
      }

      var html = buildLessonBodyHtml(found);
      if (bodyEditor) bodyEditor.innerHTML = html;
      if (htmlSource) htmlSource.value = html;

      setDirty(false);
      updateWordCount();
      updatePreviewLink();
      renderList();
      if (saveStatusEl) {
        saveStatusEl.textContent = found.updatedAt
          ? ("Cập nhật lần cuối: " + new Date(found.updatedAt).toLocaleString("vi-VN"))
          : "Mẹo: Nhấn Ctrl+S để lưu nhanh.";
      }
    }

    function reloadCurriculumAndSelect(targetId) {
      var mode = (window.THPTheme && typeof window.THPTheme.getLearningMode === "function")
        ? window.THPTheme.getLearningMode()
        : "standard";
      return S.loadCurriculumForMode(mode, { forceReload: true }).then(function (payload) {
        chapters = (payload && Array.isArray(payload.chapters) && payload.chapters.length)
          ? payload.chapters
          : S.load("chapters");
        allLessons = (payload && Array.isArray(payload.lessons))
          ? payload.lessons
          : S.load("lessons");
        renderChapterOptions();
        loadLesson(targetId || selectedId, true);
      });
    }

    function saveLesson(status, silent) {
      if (!selectedId) return false;
      var t = titleInput ? titleInput.value.trim() : "";
      if (!t) {
        S.toast("Thiếu tiêu đề bài giảng", "Vui lòng nhập tiêu đề trước khi lưu.", "error");
        if (titleInput) titleInput.focus();
        return false;
      }
      var cur = findLesson(selectedId);
      if (!cur) return false;

      var d = descInput ? descInput.value.trim() : "";
      var b = badgeInput ? badgeInput.value.trim() : "";
      var rt = readingTimeInput ? readingTimeInput.value.trim() : "";
      var rem = rememberInput ? rememberInput.value.trim() : "";
      var rawHtml = getCurrentBodyHtml();
      var cleanHtml = sanitizeHtml(rawHtml);

      if (bodyEditor && !isHtmlMode) bodyEditor.innerHTML = cleanHtml;
      if (htmlSource) htmlSource.value = cleanHtml;

      var patch = {
        id: cur.id,
        chapterId: cur.chapterId || currentChapterId,
        order: cur.order,
        num: cur.num,
        title: t,
        shortTitle: t.length > 42 ? t.slice(0, 42) + "…" : t,
        summary: d,
        shortDesc: d,
        intro: d,
        badge: b || cur.badge || "Bài giảng",
        readingTime: rt || cur.readingTime || "10 phút",
        duration: rt || cur.duration || "10:00",
        status: status || cur.status || "published",
        rememberNote: { title: "Ghi nhớ nhanh", text: rem },
        note: rem,
        contentHtml: cleanHtml
      };

      S.saveLessonEdit(patch);
      S.pushActivity("Giảng viên " + (patch.status === "draft" ? "lưu nháp" : "cập nhật") + " bài giảng: " + t);
      if (patch.status === "published" && !silent) {
        var chObj = chapters.find(function (c) { return c.id === patch.chapterId; });
        S.pushNotification(
          "Bài giảng vừa được cập nhật",
          t + " • " + (chObj ? chObj.shortTitle || chObj.title : patch.chapterId.toUpperCase()),
          "student-lesson-view.html?lesson=" + encodeURIComponent(cur.id)
        );
      }

      reloadCurriculumAndSelect(cur.id).then(function () {
        if (saveStatusEl) {
          saveStatusEl.textContent = (patch.status === "draft" ? "Đã lưu nháp" : "Đã lưu & đăng") + " lúc " + S.nowTime();
        }
        if (!silent) {
          S.toast(
            patch.status === "draft" ? "Đã lưu nháp bài giảng" : "Đã lưu và đăng bài giảng",
            "Nội dung mới đã được lưu và đồng bộ trực tiếp sang trang Sinh viên."
          );
        }
      });
      return true;
    }

    function createNewLesson() {
      if (isDirty && !window.confirm("Bạn có thay đổi chưa lưu. Tạo bài giảng mới và bỏ qua thay đổi?")) {
        return;
      }
      var chLessons = getChapterLessons(currentChapterId);
      var nextOrder = chLessons.reduce(function (m, l) { return Math.max(m, Number(l.order || l.num || 0)); }, 0) + 1;
      var chObj = chapters.find(function (c) { return c.id === currentChapterId; });
      var created = S.createCustomLesson({
        chapterId: currentChapterId,
        order: nextOrder,
        num: String(nextOrder).padStart(2, "0"),
        title: "Bài " + nextOrder + ": Bài giảng mới",
        shortTitle: "Bài giảng mới",
        summary: "Mô tả ngắn mục tiêu và nội dung bài học...",
        badge: chObj && chObj.shortTitle ? chObj.shortTitle.split(" ")[0] : "Bài giảng",
        readingTime: "10 phút",
        status: "draft",
        rememberNote: { title: "Ghi nhớ nhanh", text: "Điểm mấu chốt cần ghi nhớ sau bài học này." },
        contentHtml:
          "<h2>Mục tiêu bài học</h2>" +
          "<p>Trình bày mục tiêu kiến thức và kỹ năng sinh viên cần đạt được sau bài giảng này.</p>" +
          "<h3>1. Nội dung trọng tâm</h3>" +
          "<ul><li>Ý chính thứ nhất</li><li>Ý chính thứ hai</li></ul>" +
          "<h3>2. Ví dụ minh họa</h3>" +
          "<p>Nhập ví dụ hoặc hướng dẫn từng bước tại đây...</p>"
      });
      S.pushActivity("Giảng viên tạo bài giảng mới: " + created.title);
      reloadCurriculumAndSelect(created.id).then(function () {
        if (titleInput) {
          titleInput.focus();
          titleInput.select();
        }
        S.toast("Đã tạo bài giảng mới", "Bạn có thể soạn nội dung trực tiếp và nhấn Lưu & đăng.");
      });
    }

    function insertHtmlAtCursor(html) {
      if (isHtmlMode && htmlSource) {
        var start = htmlSource.selectionStart || 0;
        var end = htmlSource.selectionEnd || 0;
        htmlSource.value = htmlSource.value.slice(0, start) + html + htmlSource.value.slice(end);
        htmlSource.selectionStart = htmlSource.selectionEnd = start + html.length;
        htmlSource.focus();
        setDirty(true);
        updateWordCount();
        return;
      }
      restoreSelectionRange();
      try {
        document.execCommand("insertHTML", false, html);
      } catch (_) {
        if (bodyEditor) bodyEditor.innerHTML += html;
      }
      saveSelectionRange();
      setDirty(true);
      updateWordCount();
    }

    function handleImageFileUpload(file) {
      if (!file || !file.type || file.type.indexOf("image/") !== 0) {
        S.toast("Tệp không hợp lệ", "Vui lòng chọn một tệp hình ảnh (PNG, JPG, WebP...).", "error");
        return;
      }
      var reader = new FileReader();
      reader.onload = function (ev) {
        var dataUrl = ev.target && ev.target.result ? String(ev.target.result) : "";
        if (!dataUrl) return;
        var finalizeInsert = function (srcUrl) {
          var caption = file.name.replace(/\.[^.]+$/, "");
          insertHtmlAtCursor(
            '<figure class="lesson-figure"><img src="' + srcUrl + '" alt="' + S.esc(caption) + '"><figcaption>' + S.esc(caption) + "</figcaption></figure><p></p>"
          );
          S.toast("Đã chèn hình ảnh", "Hình ảnh đã được chèn vào vị trí con trỏ.");
        };

        if (dataUrl.length > 400000) {
          var img = new Image();
          img.onload = function () {
            var maxW = 960;
            var scale = img.width > maxW ? (maxW / img.width) : 1;
            var canvas = document.createElement("canvas");
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            var ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            finalizeInsert(canvas.toDataURL("image/jpeg", 0.82));
          };
          img.onerror = function () { finalizeInsert(dataUrl); };
          img.src = dataUrl;
        } else {
          finalizeInsert(dataUrl);
        }
      };
      reader.readAsDataURL(file);
    }

    /* --- Event Listeners --- */
    if (chapterSelect) {
      chapterSelect.addEventListener("change", function () {
        if (isDirty && !window.confirm("Bạn có thay đổi chưa lưu. Chuyển chương và bỏ qua thay đổi?")) {
          chapterSelect.value = currentChapterId;
          return;
        }
        currentChapterId = chapterSelect.value;
        var chLessons = getChapterLessons(currentChapterId);
        loadLesson(chLessons[0] ? chLessons[0].id : null, true);
      });
    }

    if (searchInput) searchInput.addEventListener("input", renderList);
    if (statusFilter) statusFilter.addEventListener("change", renderList);
    if (addLessonBtn) addLessonBtn.addEventListener("click", createNewLesson);

    listWrap.addEventListener("click", function (e) {
      var tile = e.target.closest("[data-select-lesson]");
      if (!tile) return;
      loadLesson(tile.getAttribute("data-select-lesson"));
    });

    [titleInput, badgeInput, readingTimeInput, descInput, rememberInput].forEach(function (inp) {
      if (!inp) return;
      inp.addEventListener("input", function () { setDirty(true); });
    });

    if (bodyEditor) {
      bodyEditor.addEventListener("input", function () {
        setDirty(true);
        updateWordCount();
      });
      bodyEditor.addEventListener("keyup", function () {
        saveSelectionRange();
        updateToolbarStates();
      });
      bodyEditor.addEventListener("mouseup", function () {
        saveSelectionRange();
        updateToolbarStates();
      });
      bodyEditor.addEventListener("blur", saveSelectionRange);
    }

    if (htmlSource) {
      htmlSource.addEventListener("input", function () {
        setDirty(true);
        updateWordCount();
      });
    }

    if (toggleHtmlBtn) {
      toggleHtmlBtn.addEventListener("click", function () {
        isHtmlMode = !isHtmlMode;
        toggleHtmlBtn.classList.toggle("editor-chip--on", isHtmlMode);
        if (isHtmlMode) {
          if (htmlSource && bodyEditor) htmlSource.value = bodyEditor.innerHTML;
          if (bodyEditor) bodyEditor.hidden = true;
          if (htmlSource) {
            htmlSource.hidden = false;
            htmlSource.focus();
          }
        } else {
          if (bodyEditor && htmlSource) bodyEditor.innerHTML = sanitizeHtml(htmlSource.value);
          if (htmlSource) htmlSource.hidden = true;
          if (bodyEditor) {
            bodyEditor.hidden = false;
            bodyEditor.focus();
          }
        }
        updateWordCount();
      });
    }

    if (toolbar) {
      toolbar.addEventListener("mousedown", function (e) {
        if (e.target.closest("button")) e.preventDefault();
      });

      toolbar.addEventListener("click", function (e) {
        var btn = e.target.closest("button");
        if (!btn) return;
        var cmd = btn.getAttribute("data-cmd");
        var val = btn.getAttribute("data-val");
        var action = btn.getAttribute("data-action");

        if (cmd) {
          if (isHtmlMode) {
            S.toast("Đang ở chế độ Mã HTML", "Hãy tắt chế độ Mã HTML để dùng thanh định dạng trực quan.", "info");
            return;
          }
          restoreSelectionRange();
          document.execCommand(cmd, false, val || null);
          saveSelectionRange();
          updateToolbarStates();
          setDirty(true);
          updateWordCount();
          return;
        }

        if (action === "code") {
          if (isHtmlMode) {
            insertHtmlAtCursor("<code>=SUM(A1:A10)</code>");
            return;
          }
          restoreSelectionRange();
          var sel = window.getSelection();
          var selText = sel ? sel.toString() : "";
          if (selText && selText.indexOf("\n") === -1) {
            insertHtmlAtCursor("<code>" + S.esc(selText) + "</code>");
          } else {
            var codeContent = selText || "=IF(A2>=5, \"Đạt\", \"Chưa đạt\")";
            insertHtmlAtCursor("<pre><code>" + S.esc(codeContent) + "</code></pre><p></p>");
          }
        } else if (action === "image-url") {
          saveSelectionRange();
          var url = window.prompt("Nhập đường dẫn (URL) hình ảnh:", "https://");
          if (!url || url === "https://") return;
          var alt = window.prompt("Chú thích hình ảnh (không bắt buộc):", "Minh họa bài giảng") || "";
          insertHtmlAtCursor(
            '<figure class="lesson-figure"><img src="' + S.esc(url.trim()) + '" alt="' + S.esc(alt) + '">' +
            (alt ? "<figcaption>" + S.esc(alt) + "</figcaption>" : "") +
            "</figure><p></p>"
          );
        } else if (action === "image-upload") {
          saveSelectionRange();
          if (imgFileInput) {
            imgFileInput.value = "";
            imgFileInput.click();
          }
        } else if (action === "link") {
          saveSelectionRange();
          var href = window.prompt("Nhập địa chỉ liên kết (URL):", "https://");
          if (!href || href === "https://") return;
          restoreSelectionRange();
          var curSel = window.getSelection();
          var linkText = (curSel && curSel.toString().trim()) || href.trim();
          insertHtmlAtCursor('<a href="' + S.esc(href.trim()) + '" target="_blank" rel="noopener">' + S.esc(linkText) + "</a>");
        }
      });
    }

    if (imgFileInput) {
      imgFileInput.addEventListener("change", function () {
        if (imgFileInput.files && imgFileInput.files[0]) {
          handleImageFileUpload(imgFileInput.files[0]);
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (!selectedId) return;
        if (!window.confirm("Khôi phục bài giảng này về nội dung gốc ban đầu? Mọi chỉnh sửa trên bài này sẽ bị xóa.")) return;
        S.resetLessonEdit(selectedId);
        reloadCurriculumAndSelect(selectedId).then(function () {
          S.toast("Đã khôi phục bài giảng gốc", "Nội dung gốc của giáo trình đã được phục hồi.");
        });
      });
    }

    if (deleteBtn) {
      deleteBtn.addEventListener("click", function () {
        var cur = findLesson(selectedId);
        if (!cur) return;
        if (!window.confirm('Xóa bài giảng "' + (cur.title || cur.id) + '" khỏi chương này?')) return;
        S.deleteLessonById(cur.id);
        S.pushActivity("Giảng viên đã xóa bài giảng: " + (cur.title || cur.id));
        selectedId = null;
        reloadCurriculumAndSelect(null).then(function () {
          S.toast("Đã xóa bài giảng", "Danh sách bài giảng đã được cập nhật.");
        });
      });
    }

    if (draftBtn) draftBtn.addEventListener("click", function (e) { e.preventDefault(); saveLesson("draft"); });
    if (saveBtn) saveBtn.addEventListener("click", function (e) { e.preventDefault(); saveLesson("published"); });
    if (topPublishBtn) topPublishBtn.addEventListener("click", function (e) { e.preventDefault(); saveLesson("published"); });

    if (previewBtn) {
      previewBtn.addEventListener("click", function () {
        if (isDirty && selectedId) {
          var cur = findLesson(selectedId);
          saveLesson(cur ? cur.status : "published", true);
        }
      });
    }

    editor.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && String(e.key || "").toLowerCase() === "s") {
        e.preventDefault();
        var cur = findLesson(selectedId);
        saveLesson(cur ? cur.status : "published");
      }
    });

    /* Initial load from full curriculum */
    var urlParams = new URLSearchParams(window.location.search);
    var initLessonId = urlParams.get("lesson");
    var initChapterId = urlParams.get("chapter");
    if (initChapterId) currentChapterId = initChapterId;

    reloadCurriculumAndSelect(initLessonId).catch(function () {
      chapters = S.load("chapters");
      allLessons = S.load("lessons");
      renderChapterOptions();
      loadLesson(initLessonId || (allLessons[0] && allLessons[0].id), true);
    });
  }

  /* ---------- 4. Chấm bài thực hành (teacher-grading.html) ---------- */
  function initTeacherGrading() {
    var plist = document.querySelector(".grading-layout .plist");
    var editor = document.querySelector(".grading-layout .editor-card");
    if (!plist || !editor) return;

    var S = window.THPStore;
    var A = window.THPAuth;
    var filterWrap = document.querySelector(".filter-badges");
    var pageDesc = document.querySelector(".page-head__desc");
    var codeChip = editor.querySelector(".editor-chip");
    var stuHeading = document.getElementById("grading-detail-title");
    var statusBadge = editor.querySelector(".editor-card__head .badge");
    var subMeta = editor.querySelector(".editor-card__sub");
    var scoreInput = document.getElementById("grade-score");
    var sandboxScoreInput = document.getElementById("grade-sandbox-score");
    var sandboxMetaEl = document.getElementById("grade-sandbox-meta");
    var fileScoreInput = document.getElementById("grade-file-score");
    var attachMetaEl = document.getElementById("grade-attachment-meta");
    var totalBadgeEl = document.getElementById("grade-total-badge");
    var statusSelect = document.getElementById("grade-status");
    var feedbackInput = document.getElementById("grade-feedback");
    var rejectBtn = editor.querySelector(".editor-card__actions a.btn-danger, .editor-card__actions a.btn--danger");
    var saveBtn = editor.querySelector(".editor-card__actions a.btn-primary, .editor-card__actions a.btn--primary");
    var submStepsEl = document.getElementById("grade-subm-steps");
    var fileFormatBadgeEl = document.getElementById("grade-file-format-badge");
    var fileInfoEl = document.getElementById("grade-file-info");
    var fileOpenBtn = document.getElementById("grade-file-open-btn");
    var fileDownloadBtn = document.getElementById("grade-file-download-btn");
    var filePreviewEl = document.getElementById("grade-file-preview-body");

    var activeBlobUrls = [];
    var previewRenderToken = 0;

    function revokeBlobUrls() {
      activeBlobUrls.forEach(function (u) { try { URL.revokeObjectURL(u); } catch (_) {} });
      activeBlobUrls = [];
    }

    function dataUrlToUint8(dataUrl) {
      var parts = String(dataUrl || "").split(",");
      if (parts.length < 2) return null;
      var mimeMatch = parts[0].match(/data:([^;]+)/i);
      var mime = mimeMatch ? mimeMatch[1] : "application/octet-stream";
      var bin = atob(parts[1]);
      var len = bin.length;
      var bytes = new Uint8Array(len);
      for (var i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
      return { bytes: bytes, mime: mime };
    }

    function formatBytes(n) {
      var v = Number(n || 0);
      if (!v) return "";
      if (v < 1024) return v + " B";
      if (v < 1024 * 1024) return (v / 1024).toFixed(1) + " KB";
      return (v / (1024 * 1024)).toFixed(2) + " MB";
    }

    function inflateRawBytes(compressed) {
      if (typeof DecompressionStream === "undefined") {
        return Promise.reject(new Error("Trình duyệt không hỗ trợ DecompressionStream"));
      }
      var ds = new DecompressionStream("deflate-raw");
      var writer = ds.writable.getWriter();
      writer.write(compressed);
      writer.close();
      return new Response(ds.readable).arrayBuffer().then(function (buf) {
        return new Uint8Array(buf);
      });
    }

    function parseZipDirectory(bytes) {
      var dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      var eocd = -1;
      for (var i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
        if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
      }
      if (eocd === -1) return [];
      var cdSize = dv.getUint32(eocd + 12, true);
      var cdOffset = dv.getUint32(eocd + 16, true);
      var decoder = new TextDecoder("utf-8");
      var entries = [];
      var pos = cdOffset;
      var end = Math.min(bytes.length, cdOffset + cdSize);
      while (pos + 46 <= end && dv.getUint32(pos, true) === 0x02014b50) {
        var method = dv.getUint16(pos + 10, true);
        var compSize = dv.getUint32(pos + 20, true);
        var uncompSize = dv.getUint32(pos + 24, true);
        var nameLen = dv.getUint16(pos + 28, true);
        var extraLen = dv.getUint16(pos + 30, true);
        var commentLen = dv.getUint16(pos + 32, true);
        var localOff = dv.getUint32(pos + 42, true);
        var name = decoder.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
        entries.push({ name: name, method: method, compSize: compSize, uncompSize: uncompSize, localOff: localOff });
        pos += 46 + nameLen + extraLen + commentLen;
      }
      return entries;
    }

    function extractZipEntry(bytes, entry) {
      var dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      var off = entry.localOff;
      if (off + 30 > bytes.length || dv.getUint32(off, true) !== 0x04034b50) {
        return Promise.reject(new Error("Invalid zip entry"));
      }
      var nameLen = dv.getUint16(off + 26, true);
      var extraLen = dv.getUint16(off + 28, true);
      var dataStart = off + 30 + nameLen + extraLen;
      var slice = bytes.subarray(dataStart, dataStart + entry.compSize);
      if (entry.method === 0) return Promise.resolve(slice);
      if (entry.method === 8) return inflateRawBytes(slice);
      return Promise.reject(new Error("Unsupported compression method: " + entry.method));
    }

    function renderDocxPreview(bytes) {
      var entries = parseZipDirectory(bytes);
      var docEntry = entries.find(function (e) { return e.name === "word/document.xml"; });
      if (!docEntry) return Promise.resolve('<p class="small text-danger mb-0">Không đọc được cấu trúc <code>word/document.xml</code> trong tệp .docx.</p>');
      return extractZipEntry(bytes, docEntry).then(function (xmlBytes) {
        var xmlStr = new TextDecoder("utf-8").decode(xmlBytes);
        var doc = new DOMParser().parseFromString(xmlStr, "application/xml");
        var body = doc.getElementsByTagNameNS("*", "body")[0] || doc.documentElement;
        var htmlParts = [];
        Array.prototype.forEach.call(body.childNodes, function (node) {
          var ln = node.localName;
          if (ln === "p") {
            var pStyleNode = node.getElementsByTagNameNS("*", "pStyle")[0];
            var pStyle = pStyleNode ? (pStyleNode.getAttribute("w:val") || pStyleNode.getAttribute("val") || "") : "";
            var runs = node.getElementsByTagNameNS("*", "r");
            var lineHtml = "";
            Array.prototype.forEach.call(runs, function (r) {
              var tNodes = r.getElementsByTagNameNS("*", "t");
              var txt = "";
              Array.prototype.forEach.call(tNodes, function (t) { txt += t.textContent || ""; });
              if (!txt) return;
              var safe = S.esc(txt);
              var rPr = r.getElementsByTagNameNS("*", "rPr")[0];
              if (rPr && rPr.getElementsByTagNameNS("*", "b").length) safe = "<b>" + safe + "</b>";
              if (rPr && rPr.getElementsByTagNameNS("*", "i").length) safe = "<i>" + safe + "</i>";
              if (rPr && rPr.getElementsByTagNameNS("*", "u").length) safe = "<u>" + safe + "</u>";
              lineHtml += safe;
            });
            if (!lineHtml.trim()) return;
            if (/heading\s*1|title/i.test(pStyle)) htmlParts.push('<h3 style="font-size:16px;font-weight:700;color:#0f172a;margin:10px 0 6px;">' + lineHtml + "</h3>");
            else if (/heading\s*2/i.test(pStyle)) htmlParts.push('<h4 style="font-size:14.5px;font-weight:700;color:#1e3a8a;margin:8px 0 4px;">' + lineHtml + "</h4>");
            else htmlParts.push('<p style="margin:0 0 6px;line-height:1.55;">' + lineHtml + "</p>");
          } else if (ln === "tbl") {
            var rows = node.getElementsByTagNameNS("*", "tr");
            var trs = Array.prototype.map.call(rows, function (tr) {
              var cells = tr.getElementsByTagNameNS("*", "tc");
              var tds = Array.prototype.map.call(cells, function (tc) {
                var txt = Array.prototype.map.call(tc.getElementsByTagNameNS("*", "t"), function (t) { return t.textContent || ""; }).join("");
                return '<td style="border:1px solid #cbd5e1;padding:5px 8px;font-size:12.5px;">' + S.esc(txt) + "</td>";
              }).join("");
              return "<tr>" + tds + "</tr>";
            }).join("");
            htmlParts.push('<table style="width:100%;border-collapse:collapse;margin:8px 0;">' + trs + "</table>");
          }
        });
        return '<div style="max-width:720px;margin:0 auto;padding:18px 22px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;font-family:\'Times New Roman\',Georgia,serif;font-size:14px;color:#111827;">' +
          (htmlParts.length ? htmlParts.join("") : '<p class="small text-muted mb-0">(Tài liệu Word trống)</p>') +
        "</div>";
      });
    }

    function colLettersToIdx(ref) {
      var m = String(ref || "").match(/^([A-Z]+)/i);
      if (!m) return 0;
      var s = m[1].toUpperCase();
      var n = 0;
      for (var i = 0; i < s.length; i++) n = n * 26 + (s.charCodeAt(i) - 64);
      return n - 1;
    }

    function idxToColLetters(idx) {
      var s = "";
      var n = idx + 1;
      while (n > 0) {
        var rem = (n - 1) % 26;
        s = String.fromCharCode(65 + rem) + s;
        n = Math.floor((n - 1) / 26);
      }
      return s;
    }

    function renderXlsxPreview(bytes) {
      var entries = parseZipDirectory(bytes);
      var ssEntry = entries.find(function (e) { return e.name === "xl/sharedStrings.xml"; });
      var wbEntry = entries.find(function (e) { return e.name === "xl/workbook.xml"; });
      var sheetEntries = entries.filter(function (e) { return /^xl\/worksheets\/sheet\d+\.xml$/i.test(e.name); })
        .sort(function (a, b) {
          var na = Number((a.name.match(/sheet(\d+)/i) || [])[1] || 0);
          var nb = Number((b.name.match(/sheet(\d+)/i) || [])[1] || 0);
          return na - nb;
        });
      if (!sheetEntries.length) return Promise.resolve('<p class="small text-danger mb-0">Không tìm thấy trang tính trong tệp .xlsx.</p>');

      var pStrings = ssEntry ? extractZipEntry(bytes, ssEntry).then(function (b) {
        var doc = new DOMParser().parseFromString(new TextDecoder("utf-8").decode(b), "application/xml");
        return Array.prototype.map.call(doc.getElementsByTagNameNS("*", "si"), function (si) {
          return Array.prototype.map.call(si.getElementsByTagNameNS("*", "t"), function (t) { return t.textContent || ""; }).join("");
        });
      }).catch(function () { return []; }) : Promise.resolve([]);

      var pNames = wbEntry ? extractZipEntry(bytes, wbEntry).then(function (b) {
        var doc = new DOMParser().parseFromString(new TextDecoder("utf-8").decode(b), "application/xml");
        return Array.prototype.map.call(doc.getElementsByTagNameNS("*", "sheet"), function (sh) {
          return sh.getAttribute("name") || "Sheet";
        });
      }).catch(function () { return []; }) : Promise.resolve([]);

      return Promise.all([pStrings, pNames, Promise.all(sheetEntries.map(function (se) {
        return extractZipEntry(bytes, se).then(function (b) { return new TextDecoder("utf-8").decode(b); });
      }))]).then(function (res) {
        var shared = res[0];
        var names = res[1];
        var sheetXmls = res[2];
        var sheetsHtml = sheetXmls.map(function (xmlStr, sIdx) {
          var doc = new DOMParser().parseFromString(xmlStr, "application/xml");
          var rows = doc.getElementsByTagNameNS("*", "row");
          var grid = [];
          var maxCol = 0;
          Array.prototype.forEach.call(rows, function (rNode) {
            var rNum = Math.max(1, Number(rNode.getAttribute("r") || (grid.length + 1)));
            var cells = rNode.getElementsByTagNameNS("*", "c");
            var rowMap = {};
            Array.prototype.forEach.call(cells, function (cNode) {
              var ref = cNode.getAttribute("r") || "";
              var cIdx = colLettersToIdx(ref);
              if (cIdx > maxCol) maxCol = cIdx;
              var tAttr = cNode.getAttribute("t") || "";
              var fNode = cNode.getElementsByTagNameNS("*", "f")[0];
              var vNode = cNode.getElementsByTagNameNS("*", "v")[0];
              var isNode = cNode.getElementsByTagNameNS("*", "is")[0];
              var val = "";
              if (tAttr === "s" && vNode) val = shared[Number(vNode.textContent)] || "";
              else if (tAttr === "inlineStr" && isNode) val = isNode.textContent || "";
              else if (vNode) val = vNode.textContent || "";
              var formula = fNode && fNode.textContent ? ("=" + fNode.textContent) : "";
              rowMap[cIdx] = { val: val, formula: formula };
            });
            grid.push({ rNum: rNum, cells: rowMap });
          });
          maxCol = Math.min(maxCol, 14);
          var headCols = '<th style="background:#f1f5f9;border:1px solid #cbd5e1;padding:4px 6px;width:32px;text-align:center;">#</th>';
          for (var c = 0; c <= maxCol; c++) {
            headCols += '<th style="background:#f1f5f9;border:1px solid #cbd5e1;padding:4px 8px;text-align:center;font-size:11.5px;">' + idxToColLetters(c) + "</th>";
          }
          var bodyRows = grid.slice(0, 40).map(function (gr) {
            var tds = '<td style="background:#f8fafc;border:1px solid #cbd5e1;padding:4px 6px;text-align:center;font-size:11px;color:#64748b;">' + gr.rNum + "</td>";
            for (var c2 = 0; c2 <= maxCol; c2++) {
              var cell = gr.cells[c2];
              var txt = cell ? S.esc(cell.val || cell.formula) : "";
              var titleAttr = cell && cell.formula ? (' title="Công thức: ' + S.esc(cell.formula) + '"') : "";
              var bg = cell && cell.formula ? "background:#ecfdf5;color:#065f46;font-weight:600;" : "";
              tds += '<td' + titleAttr + ' style="border:1px solid #e2e8f0;padding:4px 7px;font-size:12px;white-space:nowrap;' + bg + '">' +
                txt + (cell && cell.formula ? ' <span style="font-size:10px;color:#107c41;">ƒx</span>' : "") +
              "</td>";
            }
            return "<tr>" + tds + "</tr>";
          }).join("");
          var shName = names[sIdx] || ("Sheet" + (sIdx + 1));
          return (
            '<div style="margin-bottom:12px;">' +
              '<div style="font-size:12px;font-weight:700;color:#107c41;margin-bottom:4px;">📄 Sheet: ' + S.esc(shName) + (grid.length > 40 ? " (hiển thị 40 dòng đầu)" : "") + "</div>" +
              '<div style="overflow:auto;"><table style="width:100%;border-collapse:collapse;background:#fff;"><thead><tr>' + headCols + "</tr></thead><tbody>" + bodyRows + "</tbody></table></div>" +
            "</div>"
          );
        });
        return sheetsHtml.join("");
      });
    }

    function renderPptxPreview(bytes) {
      var entries = parseZipDirectory(bytes);
      var slideEntries = entries.filter(function (e) { return /^ppt\/slides\/slide\d+\.xml$/i.test(e.name); })
        .sort(function (a, b) {
          var na = Number((a.name.match(/slide(\d+)/i) || [])[1] || 0);
          var nb = Number((b.name.match(/slide(\d+)/i) || [])[1] || 0);
          return na - nb;
        });
      if (!slideEntries.length) return Promise.resolve('<p class="small text-danger mb-0">Không tìm thấy slide trong tệp .pptx.</p>');
      return Promise.all(slideEntries.map(function (se, idx) {
        return extractZipEntry(bytes, se).then(function (b) {
          var doc = new DOMParser().parseFromString(new TextDecoder("utf-8").decode(b), "application/xml");
          var paras = Array.prototype.map.call(doc.getElementsByTagNameNS("*", "p"), function (p) {
            return Array.prototype.map.call(p.getElementsByTagNameNS("*", "t"), function (t) { return t.textContent || ""; }).join("").trim();
          }).filter(Boolean);
          return (
            '<div style="border:1px solid #cbd5e1;border-radius:8px;padding:12px 14px;background:#f8fafc;margin-bottom:10px;">' +
              '<div style="font-size:11px;font-weight:700;color:#b45309;margin-bottom:6px;">SLIDE ' + (idx + 1) + " / " + slideEntries.length + "</div>" +
              (paras.length
                ? paras.map(function (t, pi) { return pi === 0 ? '<div style="font-size:15px;font-weight:700;color:#0f172a;margin-bottom:4px;">' + S.esc(t) + "</div>" : '<p style="margin:2px 0;font-size:13px;color:#334155;">• ' + S.esc(t) + "</p>"; }).join("")
                : '<p class="small text-muted mb-0">(Slide chỉ chứa hình ảnh / đồ họa)</p>') +
            "</div>"
          );
        });
      })).then(function (cards) { return cards.join(""); });
    }

    function renderFileContent(fileName, bytes, mime, targetEl, token) {
      var extMatch = String(fileName || "").match(/(\.[a-z0-9]+)$/i);
      var ext = extMatch ? extMatch[1].toLowerCase() : "";

      if (ext === ".pdf") {
        var pdfBlob = new Blob([bytes], { type: "application/pdf" });
        var pdfUrl = URL.createObjectURL(pdfBlob);
        activeBlobUrls.push(pdfUrl);
        targetEl.innerHTML = '<iframe src="' + pdfUrl + '" title="Xem trước PDF" style="width:100%;height:460px;border:0;border-radius:4px;background:#fff;"></iframe>';
        return;
      }

      if (/\.(png|jpe?g|gif|webp|svg)$/i.test(ext)) {
        var imgBlob = new Blob([bytes], { type: mime || "image/png" });
        var imgUrl = URL.createObjectURL(imgBlob);
        activeBlobUrls.push(imgUrl);
        targetEl.innerHTML = '<div style="text-align:center;"><img src="' + imgUrl + '" alt="' + S.esc(fileName) + '" style="max-width:100%;max-height:440px;border-radius:6px;border:1px solid #e2e8f0;"></div>';
        return;
      }

      if (/\.(txt|md|py|csv|json|html|css|js|xml|log)$/i.test(ext)) {
        var txt = new TextDecoder("utf-8").decode(bytes);
        targetEl.innerHTML = '<pre style="margin:0;white-space:pre-wrap;word-break:break-word;font-family:Consolas,monospace;font-size:12.5px;line-height:1.5;color:#0f172a;background:#f8fafc;padding:10px;border-radius:6px;">' + S.esc(txt) + "</pre>";
        return;
      }

      if (ext === ".docx") {
        targetEl.innerHTML = '<p class="small text-muted mb-0">Đang dựng bản xem trước Word (.docx)...</p>';
        renderDocxPreview(bytes).then(function (html) {
          if (token !== previewRenderToken) return;
          targetEl.innerHTML = html;
        }).catch(function () {
          if (token !== previewRenderToken) return;
          targetEl.innerHTML = '<p class="small text-muted mb-0">Không thể dựng xem trước .docx trên trình duyệt này — hãy bấm "Tải tệp gốc" để mở bằng Word.</p>';
        });
        return;
      }

      if (ext === ".xlsx") {
        targetEl.innerHTML = '<p class="small text-muted mb-0">Đang đọc trang tính Excel (.xlsx)...</p>';
        renderXlsxPreview(bytes).then(function (html) {
          if (token !== previewRenderToken) return;
          targetEl.innerHTML = html;
        }).catch(function () {
          if (token !== previewRenderToken) return;
          targetEl.innerHTML = '<p class="small text-muted mb-0">Không thể dựng xem trước .xlsx — hãy bấm "Tải tệp gốc" để mở bằng Excel.</p>';
        });
        return;
      }

      if (ext === ".pptx") {
        targetEl.innerHTML = '<p class="small text-muted mb-0">Đang đọc các slide PowerPoint (.pptx)...</p>';
        renderPptxPreview(bytes).then(function (html) {
          if (token !== previewRenderToken) return;
          targetEl.innerHTML = html;
        }).catch(function () {
          if (token !== previewRenderToken) return;
          targetEl.innerHTML = '<p class="small text-muted mb-0">Không thể dựng xem trước .pptx — hãy bấm "Tải tệp gốc" để mở bằng PowerPoint.</p>';
        });
        return;
      }

      if (ext === ".zip") {
        var entries = parseZipDirectory(bytes).filter(function (e) { return !/\/$/.test(e.name) && e.name.indexOf("__MACOSX/") !== 0; });
        if (!entries.length) {
          targetEl.innerHTML = '<p class="small text-muted mb-0">Tệp .zip trống hoặc không đọc được danh mục tệp bên trong.</p>';
          return;
        }
        targetEl.innerHTML =
          '<div style="font-size:12px;font-weight:700;color:#0f172a;margin-bottom:6px;">📦 Nội dung gói nén (' + entries.length + ' tệp — bấm vào từng tệp để xem trực tiếp):</div>' +
          '<div data-zip-list style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">' +
            entries.map(function (en, idx) {
              return '<button type="button" class="btn btn-secondary btn-sm" data-zip-idx="' + idx + '" style="font-size:11.5px;">📄 ' + S.esc(en.name) + ' (' + formatBytes(en.uncompSize) + ")</button>";
            }).join("") +
          "</div>" +
          '<div data-zip-inner style="border-top:1px dashed #cbd5e1;padding-top:10px;"><p class="small text-muted mb-0">Chọn một tệp phía trên để xem nội dung trực tiếp.</p></div>';

        var innerBox = targetEl.querySelector("[data-zip-inner]");
        targetEl.querySelector("[data-zip-list]").addEventListener("click", function (ev) {
          var btn = ev.target.closest("[data-zip-idx]");
          if (!btn || !innerBox) return;
          var en = entries[Number(btn.getAttribute("data-zip-idx"))];
          if (!en) return;
          innerBox.innerHTML = '<p class="small text-muted mb-0">Đang giải nén ' + S.esc(en.name) + "...</p>";
          extractZipEntry(bytes, en).then(function (u8) {
            if (token !== previewRenderToken) return;
            renderFileContent(en.name, u8, "", innerBox, token);
          }).catch(function () {
            if (token !== previewRenderToken) return;
            innerBox.innerHTML = '<p class="small text-danger mb-0">Không thể xem trực tiếp tệp này trong gói .zip.</p>';
          });
        });
        return;
      }

      targetEl.innerHTML = '<p class="small text-muted mb-0">Định dạng <code>' + S.esc(ext || "không xác định") + '</code> chưa hỗ trợ xem trực tiếp — hãy bấm "Tải tệp gốc".</p>';
    }

    function renderSubmissionFilePreview(sub) {
      if (!filePreviewEl) return;
      revokeBlobUrls();
      var token = ++previewRenderToken;
      var spec = S.getPracticeFileSpec ? S.getPracticeFileSpec(sub.practiceId) : { label: ".docx, .xlsx, .pptx, .pdf, .zip" };
      var hasName = !!sub.attachmentName;

      if (fileOpenBtn) fileOpenBtn.hidden = true;
      if (fileDownloadBtn) fileDownloadBtn.hidden = true;

      if (!hasName) {
        if (fileFormatBadgeEl) {
          fileFormatBadgeEl.className = "badge badge--warning";
          fileFormatBadgeEl.textContent = "Chưa có tệp • Yêu cầu: " + spec.label;
        }
        if (fileInfoEl) fileInfoEl.textContent = "Sinh viên chưa đính kèm tệp bài làm (định dạng quy định cho " + sub.practiceId + ": " + spec.label + ").";
        filePreviewEl.innerHTML = '<p class="small text-muted mb-0">Chưa có tệp đính kèm để xem trước.</p>';
        return;
      }

      var check = S.validateSubmissionFile ? S.validateSubmissionFile(sub.practiceId, sub.attachmentName) : { ok: true, spec: spec };
      if (fileFormatBadgeEl) {
        fileFormatBadgeEl.className = "badge " + (check.ok ? "badge--success" : "badge--error");
        fileFormatBadgeEl.textContent = check.ok ? ("✓ Đúng định dạng (" + check.ext + ")") : ("⚠ Sai định dạng (yêu cầu " + spec.label + ")");
      }
      if (fileInfoEl) {
        fileInfoEl.textContent = sub.attachmentName + (sub.attachmentSize ? (" • " + formatBytes(sub.attachmentSize)) : "") + " • Quy định " + sub.practiceId + ": " + spec.label;
      }

      filePreviewEl.innerHTML = '<p class="small text-muted mb-0">Đang nạp tệp bài nộp của sinh viên...</p>';

      var pFile = (sub.attachmentDataUrl)
        ? Promise.resolve({ name: sub.attachmentName, size: sub.attachmentSize, type: sub.attachmentType, dataUrl: sub.attachmentDataUrl })
        : (typeof S.getSubmissionFile === "function" ? S.getSubmissionFile(sub.id) : Promise.resolve(null));

      pFile.then(function (rec) {
        if (token !== previewRenderToken) return;
        if (!rec || !rec.dataUrl) {
          filePreviewEl.innerHTML =
            '<div style="padding:10px;border-radius:6px;background:#f8fafc;border:1px dashed #cbd5e1;font-size:12.5px;color:#475569;">' +
              '<b>Tệp: ' + S.esc(sub.attachmentName) + "</b><br>" +
              "Bản ghi mẫu này chưa có dữ liệu tệp nhị phân trong trình duyệt. Khi sinh viên nộp tệp thật từ trang Thực hành (đúng định dạng <code>" + S.esc(spec.label) + "</code>), nội dung Word / Excel / PowerPoint / PDF / Code / ZIP sẽ hiển thị trực tiếp tại đây để giảng viên chấm điểm." +
            "</div>";
          return;
        }
        var parsed = dataUrlToUint8(rec.dataUrl);
        if (!parsed) {
          filePreviewEl.innerHTML = '<p class="small text-danger mb-0">Dữ liệu tệp không hợp lệ.</p>';
          return;
        }
        var blob = new Blob([parsed.bytes], { type: rec.type || parsed.mime });
        var blobUrl = URL.createObjectURL(blob);
        activeBlobUrls.push(blobUrl);
        if (fileOpenBtn) {
          fileOpenBtn.href = blobUrl;
          fileOpenBtn.hidden = false;
        }
        if (fileDownloadBtn) {
          fileDownloadBtn.href = blobUrl;
          fileDownloadBtn.download = sub.attachmentName;
          fileDownloadBtn.hidden = false;
        }
        renderFileContent(sub.attachmentName, parsed.bytes, rec.type || parsed.mime, filePreviewEl, token);
      });
    }

    var statusFilter = "all";
    var params = new URLSearchParams(window.location.search);
    var selectedSubId = params.get("sub") || null;

    function renderFilters() {
      if (!filterWrap) return;
      var opts = [
        { k: "all", l: "Tất cả bài nộp" },
        { k: "pending", l: "Chờ chấm" },
        { k: "graded", l: "Đã chấm" },
        { k: "rejected", l: "Yêu cầu sửa" }
      ];
      filterWrap.innerHTML = opts.map(function (o) {
        return '<button type="button" class="badge ' + (statusFilter === o.k ? "badge--info" : "badge--neutral") + '" data-gr-filter="' + o.k + '">' + o.l + "</button>";
      }).join("");
    }

    function statusMeta(st) {
      if (st === "graded") return { cls: "badge--success", text: "Đã chấm" };
      if (st === "rejected") return { cls: "badge--error", text: "Yêu cầu sửa" };
      if (st === "resubmitted") return { cls: "badge--info", text: "Đã nộp lại" };
      return { cls: "badge--warning", text: "Chờ chấm" };
    }

    function computeSandboxScore5(sub) {
      if (!sub) return 0;
      if (sub.sandboxScore !== null && sub.sandboxScore !== undefined && !isNaN(Number(sub.sandboxScore))) {
        return Math.max(0, Math.min(5, Math.round(Number(sub.sandboxScore) * 10) / 10));
      }
      var done = Number(sub.stepsDone || sub.doneSteps || 0);
      var tot = Number(sub.stepsTotal || sub.totalSteps || 5) || 5;
      return Math.max(0, Math.min(5, Math.round((done / tot) * 50) / 10));
    }

    function syncTotalPreview(sbScore5) {
      var raw = fileScoreInput ? String(fileScoreInput.value || "").trim().replace(",", ".") : "";
      var fNum = parseFloat(raw);
      if (!isNaN(fNum) && fNum >= 0 && fNum <= 5) {
        var total = Math.round((sbScore5 + fNum) * 10) / 10;
        if (scoreInput) scoreInput.value = total.toFixed(1);
        if (totalBadgeEl) totalBadgeEl.textContent = "Tổng: " + total.toFixed(1) + " / 10";
      } else {
        if (scoreInput) scoreInput.value = "";
        if (totalBadgeEl) totalBadgeEl.textContent = "Sandbox: " + sbScore5.toFixed(1) + "/5.0 • Chờ chấm tệp";
      }
    }

    function loadDetail(sub) {
      if (!sub) return;
      selectedSubId = sub.id;
      var sm = statusMeta(sub.status);
      var sbScore5 = computeSandboxScore5(sub);
      var done = Number(sub.stepsDone || sub.doneSteps || 0);
      var tot = Number(sub.stepsTotal || sub.totalSteps || 5) || 5;
      if (codeChip) codeChip.textContent = sub.id;
      if (stuHeading) stuHeading.textContent = sub.studentName;
      if (statusBadge) { statusBadge.textContent = sm.text; statusBadge.className = "badge " + sm.cls; }
      if (subMeta) subMeta.textContent = sub.practiceId + " • Nộp " + sub.submittedAt + " • " + (sub.classCode || "CSE122.01");
      if (submStepsEl) {
        var pracTitle = sub.practiceTitle ? (" — " + sub.practiceTitle) : "";
        var summaryLine = sub.sandboxSummary
          ? '<p class="subm-step"><span class="subm-step__check" aria-hidden="true">✓</span> ' + S.esc(sub.sandboxSummary) + "</p>"
          : '<p class="subm-step"><span class="subm-step__check" aria-hidden="true">✓</span> Sinh viên đã hoàn thành ' + done + "/" + tot + " mốc thao tác trên Sandbox.</p>";
        submStepsEl.innerHTML =
          '<p class="subm-steps__title">Bài làm của sinh viên • ' + S.esc(sub.practiceId + pracTitle) + " (" + done + "/" + tot + " bước)</p>" +
          summaryLine;
      }
      if (sandboxScoreInput) sandboxScoreInput.value = sbScore5.toFixed(1) + " / 5.0";
      if (sandboxMetaEl) sandboxMetaEl.textContent = "Tự động từ " + done + "/" + tot + " mốc hoàn thành.";
      if (attachMetaEl) {
        var reqS = S.getPracticeFileSpec ? S.getPracticeFileSpec(sub.practiceId) : null;
        attachMetaEl.textContent = sub.attachmentName
          ? ("Tệp: " + sub.attachmentName + (reqS ? (" • Yêu cầu: " + reqS.label) : ""))
          : ("Sinh viên chưa đính kèm tệp" + (reqS ? (" (yêu cầu " + reqS.label + ").") : "."));
      }
      renderSubmissionFilePreview(sub);
      if (fileScoreInput) {
        if (sub.fileScore !== null && sub.fileScore !== undefined && !isNaN(Number(sub.fileScore))) {
          fileScoreInput.value = Number(sub.fileScore).toFixed(1);
        } else if (sub.score !== null && sub.score !== undefined && !isNaN(Number(sub.score))) {
          fileScoreInput.value = Math.max(0, Math.min(5, Math.round((Number(sub.score) - sbScore5) * 10) / 10)).toFixed(1);
        } else {
          fileScoreInput.value = "";
        }
      }
      syncTotalPreview(sbScore5);
      if (statusSelect) statusSelect.selectedIndex = sub.status === "rejected" ? 1 : 0;
      if (feedbackInput) feedbackInput.value = sub.feedback || "";
    }

    function renderQueue() {
      var subs = S.load("submissions");
      var pendingCount = subs.filter(function (s) { return s.status === "waiting" || s.status === "resubmitted"; }).length;
      if (pageDesc) pageDesc.textContent = pendingCount + " bài chờ chấm • CSE122.01 • Phản hồi trong 48 giờ.";
      syncTeacherTopbar();

      var shown = subs.filter(function (s) {
        if (statusFilter === "pending") return s.status === "waiting" || s.status === "resubmitted";
        if (statusFilter === "graded") return s.status === "graded";
        if (statusFilter === "rejected") return s.status === "rejected";
        return true;
      });

      if (!selectedSubId && shown.length) loadDetail(shown[0]);
      else {
        var cur = subs.find(function (s) { return s.id === selectedSubId; });
        if (cur) loadDetail(cur);
      }

      if (!shown.length) {
        plist.innerHTML = '<div class="empty-state"><p class="empty-state__title">Không có bài nộp nào</p><p class="empty-state__desc">Chuyển bộ lọc để xem các bài đã chấm.</p></div>';
        return;
      }

      plist.innerHTML = shown.map(function (sub) {
        var sm = statusMeta(sub.status);
        var isSel = sub.id === selectedSubId;
        return (
          '<article class="plist-card' + (isSel ? " plist-card--selected" : "") + '" data-select-sub="' + S.esc(sub.id) + '" style="cursor:pointer;">' +
            '<div class="plist-card__badges">' +
              '<span class="editor-chip mono">' + S.esc(sub.practiceId) + "</span>" +
              '<span class="badge ' + sm.cls + '">' + sm.text + (sub.score !== null ? " • " + sub.score : "") + "</span>" +
            "</div>" +
            '<h3 class="plist-card__title">' + S.esc(sub.studentName) + "</h3>" +
            '<p class="plist-card__meta">' + S.esc(sub.submittedAt) + " • " + sub.stepsDone + "/" + sub.stepsTotal + " bước</p>" +
          "</article>"
        );
      }).join("");
    }

    function gradeCurrent(isReject) {
      var subs = S.load("submissions");
      var idx = subs.findIndex(function (s) { return s.id === selectedSubId; });
      if (idx === -1) return;

      var feedback = feedbackInput ? feedbackInput.value.trim() : "";
      var session = A ? A.getSession() : null;
      var graderName = session ? session.name : "Trần Thu Hà";

      if (isReject) {
        if (!feedback) {
          S.toast("Thiếu nhận xét sửa bài", "Vui lòng ghi rõ lý do yêu cầu sinh viên nộp lại.", "error");
          return;
        }
        subs[idx].status = "rejected";
        subs[idx].score = null;
        subs[idx].feedback = feedback;
        subs[idx].gradedAt = S.nowDateTime();
        subs[idx].grader = graderName;
        S.save("submissions", subs);
        S.pushNotification("Yêu cầu sửa bài " + subs[idx].practiceId, "GV " + graderName + ": “" + feedback + "”", "student-submission-result.html#state-rejected");
        S.pushActivity(graderName + " yêu cầu " + subs[idx].studentName + " sửa bài " + subs[idx].practiceId);
        renderQueue();
        S.toast("Đã gửi yêu cầu nộp lại", "Thông báo đã gửi tới " + subs[idx].studentName + ".", "warning");
        return;
      }

      var sbScore5 = computeSandboxScore5(subs[idx]);
      var fScoreRaw = fileScoreInput ? String(fileScoreInput.value || "").replace(",", ".") : "";
      var fileScoreNum = parseFloat(fScoreRaw);
      if (isNaN(fileScoreNum) || fileScoreNum < 0 || fileScoreNum > 5) {
        S.toast("Điểm tệp nộp chưa hợp lệ", "Vui lòng nhập điểm phần tệp bài nộp (50%) từ 0 đến 5.0.", "error");
        return;
      }
      fileScoreNum = Math.round(fileScoreNum * 10) / 10;
      var totalScore = Math.round((sbScore5 + fileScoreNum) * 10) / 10;

      subs[idx].status = "graded";
      subs[idx].scoringModel = "50-50";
      subs[idx].sandboxScore = sbScore5;
      subs[idx].fileScore = fileScoreNum;
      subs[idx].score = totalScore;
      subs[idx].feedback = feedback || "Bài làm đạt yêu cầu.";
      subs[idx].gradedAt = S.nowDateTime();
      subs[idx].grader = graderName;
      S.save("submissions", subs);

      // Cập nhật trạng thái theo dõi sinh viên trong THPAuth
      if (A && subs[idx].studentId) {
        A.updateAccount(subs[idx].studentId, {
          gpa: subs[idx].score,
          tracking: subs[idx].practiceId + " • Đã chấm " + subs[idx].score + "/10",
          trackingType: subs[idx].score < 6 ? "support" : "done"
        });
      }

      S.pushNotification("Đã có điểm " + subs[idx].practiceId + " (" + subs[idx].score + "/10)", "Sandbox " + sbScore5.toFixed(1) + "/5.0 + Tệp nộp " + fileScoreNum.toFixed(1) + "/5.0 • GV " + graderName, "student-submission-result.html");
      S.pushActivity(graderName + " chấm " + subs[idx].studentName + " (" + subs[idx].practiceId + ": " + subs[idx].score + "/10 = " + sbScore5.toFixed(1) + "+" + fileScoreNum.toFixed(1) + ")");
      renderQueue();
      S.toast("Đã lưu tổng điểm " + subs[idx].score + "/10", "Sandbox " + sbScore5.toFixed(1) + "/5.0 + Tệp nộp " + fileScoreNum.toFixed(1) + "/5.0 đã đồng bộ.");
    }

    if (filterWrap) {
      filterWrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-gr-filter]");
        if (!btn) return;
        statusFilter = btn.getAttribute("data-gr-filter");
        renderFilters();
        renderQueue();
      });
    }

    plist.addEventListener("click", function (e) {
      var card = e.target.closest("[data-select-sub]");
      if (!card) return;
      selectedSubId = card.getAttribute("data-select-sub");
      renderQueue();
    });

    if (fileScoreInput) {
      fileScoreInput.addEventListener("input", function () {
        var subs = S.load("submissions");
        var cur = subs.find(function (s) { return s.id === selectedSubId; });
        syncTotalPreview(computeSandboxScore5(cur));
      });
    }

    if (rejectBtn) rejectBtn.addEventListener("click", function (e) { e.preventDefault(); gradeCurrent(true); });
    if (saveBtn) saveBtn.addEventListener("click", function (e) { e.preventDefault(); gradeCurrent(false); });

    renderFilters();
    renderQueue();
  }

  /* ---------- 5. Giao bài cho lớp (teacher-assign-practice.html & teacher-assigned-list.html) ---------- */
  function initAssignPractice() {
    var selClass = document.getElementById("assign-class");
    var classCardsEl = document.getElementById("assign-class-cards");
    var selectAllBtn = document.getElementById("assign-select-all-cls");
    var dueInput = document.getElementById("assign-due");
    var dueDateEl = document.getElementById("assign-due-date");
    var dueTimeEl = document.getElementById("assign-due-time");
    var selMat = document.getElementById("assign-material");
    var matMetaEl = document.getElementById("assign-mat-meta");
    var noteInput = document.getElementById("assign-note");
    var submitLink = document.getElementById("assign-submit-btn") || document.querySelector(".class-actions a.btn-primary, .class-actions a.btn--primary");
    var submitLabel = document.getElementById("assign-submit-label");
    if (!selClass || !submitLink) return;

    var S = window.THPStore;
    var A = window.THPAuth;
    var classList = (S.load("classes") || []).filter(function (c) {
      return c && c.code && c.status !== "archived";
    });
    if (!classList.length) {
      classList = [{ code: "CSE122.01", schedule: "Thứ 2 • Tiết 1–3", room: "P.302-C5" }, { code: "CSE122.02", schedule: "Thứ 4 • Tiết 4–6", room: "P.205-C5" }];
    }

    var selectedClasses = [classList[0].code];

    selClass.innerHTML = classList.map(function (c, idx) {
      var cnt = A ? A.getStudentsByClass(c.code).length : 0;
      return '<option value="' + S.esc(c.code) + '"' + (idx === 0 ? " selected" : "") + ">" + S.esc(c.code) + " • " + cnt + " sinh viên</option>";
    }).join("");

    var practices = (S.load("practices") || []).filter(function (p) { return p.status !== "archived"; });
    if (selMat && practices.length) {
      selMat.innerHTML = practices.map(function (p) {
        return '<option value="' + S.esc(p.id) + '">' + S.esc(p.id) + " • " + S.esc(p.title) + " (" + (p.steps ? p.steps.length : 0) + " bước)</option>";
      }).join("");
    }

    function pad2(n) { return String(n).padStart(2, "0"); }
    function setDueOffset(days) {
      var d = new Date();
      d.setDate(d.getDate() + days);
      if (dueDateEl) dueDateEl.value = d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
      if (dueTimeEl) dueTimeEl.value = "23:59";
      syncAll();
    }
    function formatDueDisplay() {
      if (dueDateEl && dueDateEl.value) {
        var parts = dueDateEl.value.split("-");
        var t = (dueTimeEl && dueTimeEl.value) ? dueTimeEl.value : "23:59";
        return parts[2] + "/" + parts[1] + "/" + parts[0] + " • " + t + " (GMT+7)";
      }
      return "25/11/2026 • 23:59 (GMT+7)";
    }

    function renderClassCards() {
      if (!classCardsEl) return;
      classCardsEl.innerHTML = classList.map(function (c) {
        var cnt = A ? A.getStudentsByClass(c.code).length : 0;
        var isOn = selectedClasses.indexOf(c.code) !== -1;
        var meta = [c.schedule, c.room].filter(Boolean).join(" • ") || "Tin học đại cương";
        return (
          '<button type="button" class="tassign-class-card' + (isOn ? " is-selected" : "") + '" data-cls-code="' + S.esc(c.code) + '" aria-pressed="' + (isOn ? "true" : "false") + '">' +
            '<div class="tassign-class-card__top">' +
              '<span class="tassign-class-card__code">' + S.esc(c.code) + '</span>' +
              '<span class="tassign-class-card__check" aria-hidden="true">' + (isOn ? "✓" : "") + '</span>' +
            '</div>' +
            '<span class="tassign-class-card__meta">' + S.esc(meta) + '</span>' +
            '<span class="tassign-class-card__count">' + cnt + ' sinh viên</span>' +
          '</button>'
        );
      }).join("");
      if (selectAllBtn) {
        selectAllBtn.textContent = selectedClasses.length === classList.length ? "Bỏ chọn bớt" : "Chọn tất cả lớp";
      }
    }

    function syncAll() {
      var pid = selMat ? selMat.value : (practices[0] ? practices[0].id : "TH-W02");
      var p = practices.find(function (x) { return x.id === pid; }) || practices[0] || { id: pid, title: "Bài thực hành", software: "Word", steps: [] };
      var stepsCount = p.steps ? p.steps.length : 0;
      var dueText = formatDueDisplay();
      if (dueInput) dueInput.value = dueText;
      if (selectedClasses.length) selClass.value = selectedClasses[0];

      var totalSv = selectedClasses.reduce(function (sum, code) {
        return sum + (A ? A.getStudentsByClass(code).length : 0);
      }, 0);

      var labelText = selectedClasses.length > 1
        ? "Giao bài cho " + totalSv + " sinh viên (" + selectedClasses.length + " lớp)"
        : "Giao bài cho " + totalSv + " sinh viên";
      if (submitLabel) submitLabel.textContent = labelText;
      else submitLink.textContent = labelText;

      var heroBadge = document.getElementById("assign-hero-badge");
      if (heroBadge) heroBadge.textContent = p.id;

      if (matMetaEl) {
        matMetaEl.innerHTML =
          '<span class="tassign-mat-pill"><strong>Phần mềm:</strong> ' + S.esc(p.software || "Tin học") + '</span>' +
          '<span class="tassign-mat-pill"><strong>Số bước:</strong> ' + stepsCount + ' bước thực hành</span>' +
          (p.chapter ? '<span class="tassign-mat-pill"><strong>Chương:</strong> ' + S.esc(p.chapter) + '</span>' : '');
      }

      var prevId = document.getElementById("preview-mat-id");
      var prevSw = document.getElementById("preview-sw-badge");
      var prevSteps = document.getElementById("preview-steps-badge");
      var prevTitle = document.getElementById("assign-preview-title");
      var prevNote = document.getElementById("preview-note");
      var prevCls = document.getElementById("preview-classes");
      var prevDue = document.getElementById("preview-due");
      var prevTotal = document.getElementById("preview-total-sv");
      var prevRules = document.getElementById("preview-rules");

      if (prevId) prevId.textContent = p.id;
      if (prevSw) prevSw.textContent = p.software || "Thực hành";
      if (prevSteps) prevSteps.textContent = stepsCount + " bước";
      if (prevTitle) prevTitle.textContent = p.title;
      if (prevNote) prevNote.textContent = (noteInput && noteInput.value.trim()) ? noteInput.value.trim() : "Không có ghi chú thêm.";
      if (prevCls) prevCls.textContent = selectedClasses.length ? selectedClasses.join(", ") : "Chưa chọn lớp";
      if (prevDue) prevDue.textContent = dueText.replace(" (GMT+7)", "");
      if (prevTotal) prevTotal.textContent = totalSv + " sinh viên";

      if (prevRules) {
        var rules = [];
        var rLate = document.getElementById("rule-late");
        var rRemind = document.getElementById("rule-remind");
        var rDraft = document.getElementById("rule-draft");
        var rResub = document.getElementById("rule-resubmit");
        if (rLate && rLate.checked) rules.push("Cho phép nộp muộn");
        if (rRemind && rRemind.checked) rules.push("Nhắc hạn 24h");
        if (rDraft && rDraft.checked) rules.push("Lưu nháp");
        if (rResub && rResub.checked) rules.push("Mở nộp lại");
        prevRules.innerHTML = rules.map(function (r) {
          return '<span class="tassign-rule-badge">' + S.esc(r) + '</span>';
        }).join("");
      }
    }

    if (classCardsEl) {
      classCardsEl.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-cls-code]");
        if (!btn) return;
        var code = btn.getAttribute("data-cls-code");
        var idx = selectedClasses.indexOf(code);
        if (idx === -1) {
          selectedClasses.push(code);
        } else if (selectedClasses.length > 1) {
          selectedClasses.splice(idx, 1);
        }
        renderClassCards();
        syncAll();
      });
    }

    if (selectAllBtn) {
      selectAllBtn.addEventListener("click", function () {
        if (selectedClasses.length === classList.length) {
          selectedClasses = [classList[0].code];
        } else {
          selectedClasses = classList.map(function (c) { return c.code; });
        }
        renderClassCards();
        syncAll();
      });
    }

    document.querySelectorAll("[data-due-days]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-due-days]").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        setDueOffset(Number(btn.getAttribute("data-due-days") || 7));
      });
    });

    document.querySelectorAll("[data-note-tpl]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!noteInput) return;
        var tpl = btn.getAttribute("data-note-tpl") || "";
        var cur = noteInput.value.trim();
        noteInput.value = cur ? (cur + " " + tpl) : tpl;
        syncAll();
      });
    });

    [selMat, dueDateEl, dueTimeEl, noteInput].forEach(function (el) {
      if (el) {
        el.addEventListener("input", syncAll);
        el.addEventListener("change", syncAll);
      }
    });
    ["rule-late", "rule-remind", "rule-draft", "rule-resubmit"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("change", syncAll);
    });

    renderClassCards();
    setDueOffset(7);

    submitLink.addEventListener("click", function () {
      var pid = selMat ? selMat.value : "TH-W02";
      var p = practices.find(function (x) { return x.id === pid; }) || practices[0];
      var list = S.load("assignments");
      var dueVal = dueInput ? dueInput.value.trim() : p.due;
      var noteVal = noteInput ? noteInput.value.trim() : "";
      selectedClasses.forEach(function (cls) {
        var cnt = A ? A.getStudentsByClass(cls).length : 0;
        list.unshift({
          id: "asg-" + Date.now() + "-" + cls,
          classCode: cls,
          studentCount: cnt,
          practiceId: p.id,
          practiceTitle: p.title,
          due: dueVal,
          note: noteVal,
          stepsCount: p.steps ? p.steps.length : 0,
          assignedAt: S.nowDateTime()
        });
        S.pushActivity("Giảng viên giao " + p.id + " cho lớp " + cls);
      });
      S.save("assignments", list);
      S.pushNotification("Bài thực hành mới: " + p.id, p.title + " • Hạn " + dueVal, "student-my-assignments.html");
    });
  }

  function initAssignedList() {
    var S = window.THPStore;
    if (!S) return;
    var list = S.load("assignments");
    var latest = list[0];
    if (!latest) return;

    var sub = document.querySelector(".page-default .page-sub, .page-default #assigned-sub");
    var alertTitle = document.querySelector(".alert-success .alert-heading, .alert--success .alert__title");
    var cardTitle = document.getElementById("assigned-summary-title");
    var ul = document.querySelector(".class-summary-list");
    if (sub) sub.textContent = latest.classCode + " • " + (latest.studentCount || 12) + " sinh viên";
    if (alertTitle) alertTitle.textContent = "Đã giao " + latest.practiceId;
    if (cardTitle) cardTitle.textContent = latest.practiceTitle;
    if (ul) {
      ul.innerHTML =
        "<li>Lớp: " + S.esc(latest.classCode) + "</li>" +
        "<li>Hạn nộp: " + S.esc(latest.due) + "</li>" +
        "<li>Số bước thực hành: " + latest.stepsCount + "</li>" +
        "<li>Thông báo: Đã gửi tới lớp lúc " + S.esc(latest.assignedAt || S.nowDateTime()) + "</li>";
    }
  }

  /* ---------- 6. Ngân hàng câu hỏi theo Chương → Bài học con + List CRUD (teacher-question-bank.html) ---------- */
  function initQuestionBank() {
    var chSelect = document.getElementById("qbank-chapter");
    var topicSelect = document.getElementById("qbank-topic");
    var listTitle = document.getElementById("qbank-list-title");
    var listMeta = document.getElementById("qbank-list-meta");
    var listEl = document.getElementById("qbank-list");
    var emptyEl = document.getElementById("qbank-empty");

    var btnCreate = document.getElementById("qbank-btn-create");
    var btnEdit = document.getElementById("qbank-btn-edit");
    var btnDelete = document.getElementById("qbank-btn-delete");

    var editorCard = document.getElementById("qbank-editor-card");
    var editorTitle = document.getElementById("qbank-editor-title");
    var editorSub = document.getElementById("qbank-editor-sub");
    var editChapterSel = document.getElementById("qbank-edit-chapter");
    var editTopicSel = document.getElementById("qbank-edit-topic");
    var qInput = document.getElementById("qbank-question");
    var optA = document.getElementById("qbank-opt-a");
    var optB = document.getElementById("qbank-opt-b");
    var optC = document.getElementById("qbank-opt-c");
    var optD = document.getElementById("qbank-opt-d");
    var correctSel = document.getElementById("qbank-correct");
    var explainInput = document.getElementById("qbank-explain");
    var btnSave = document.getElementById("qbank-btn-save");
    var btnCancel = document.getElementById("qbank-btn-cancel");
    var btnCloseEditor = document.getElementById("qbank-editor-close");

    var delModal = document.getElementById("modal-delete-question");
    var delText = document.getElementById("modal-del-q-text");
    var btnConfirmDel = document.getElementById("qbank-confirm-delete");
    var delCloseBtns = document.querySelectorAll("[data-close-del-q]");

    if (!chSelect || !topicSelect || !listEl) return;

    var S = window.THPStore;
    var state = {
      chapter: chSelect.value || "ch1",
      topic: "all",
      selectedId: null,
      editingId: null
    };

    function chapterLabel(chId) {
      var opt = Array.prototype.find.call(chSelect.options, function (o) { return o.value === chId; });
      return opt ? opt.textContent : chId;
    }

    function topicTitleOf(chId, topicId) {
      var topics = S.getChapterTopics(chId);
      var found = topics.find(function (t) { return t.id === topicId; });
      return found ? ("Bài " + found.num + " • " + found.title) : topicId;
    }

    function populateFilterTopics() {
      var topics = S.getChapterTopics(state.chapter);
      var allQ = S.load("questions");
      var chQ = allQ.filter(function (q) { return q.chapter === state.chapter; });

      topicSelect.innerHTML =
        '<option value="all">Tất cả bài trong ' + S.esc(chapterLabel(state.chapter).split("•")[0].trim()) + " (" + chQ.length + " câu)</option>" +
        topics.map(function (t) {
          var count = chQ.filter(function (q) { return q.topic === t.id; }).length;
          return '<option value="' + S.esc(t.id) + '">Bài ' + S.esc(t.num) + " • " + S.esc(t.title) + " (" + count + " câu)</option>";
        }).join("");

      if (state.topic !== "all" && !topics.some(function (t) { return t.id === state.topic; })) {
        state.topic = "all";
      }
      topicSelect.value = state.topic;
    }

    function populateEditorTopics(chId, preferredTopicId) {
      if (!editTopicSel) return;
      var topics = S.getChapterTopics(chId);
      editTopicSel.innerHTML = topics.map(function (t) {
        return '<option value="' + S.esc(t.id) + '">Bài ' + S.esc(t.num) + " • " + S.esc(t.title) + "</option>";
      }).join("");
      if (preferredTopicId && topics.some(function (t) { return t.id === preferredTopicId; })) {
        editTopicSel.value = preferredTopicId;
      } else if (topics.length) {
        editTopicSel.value = topics[0].id;
      }
    }

    function syncCorrectDropdown() {
      var curVal = correctSel.value || "A";
      correctSel.options[0].text = "A • " + (optA.value.trim() || "Đáp án A");
      correctSel.options[1].text = "B • " + (optB.value.trim() || "Đáp án B");
      correctSel.options[2].text = "C • " + (optC.value.trim() || "Đáp án C");
      correctSel.options[3].text = "D • " + (optD.value.trim() || "Đáp án D");
      correctSel.value = curVal;
    }

    function getFilteredQuestions() {
      return S.load("questions").filter(function (q) {
        if (q.chapter !== state.chapter) return false;
        if (state.topic !== "all" && q.topic !== state.topic) return false;
        return true;
      });
    }

    function syncToolbarButtons(filtered) {
      var hasSelection = filtered.some(function (q) { return q.id === state.selectedId; });
      if (!hasSelection) {
        state.selectedId = filtered.length ? filtered[0].id : null;
        hasSelection = !!state.selectedId;
      }
      if (btnEdit) btnEdit.disabled = !hasSelection;
      if (btnDelete) btnDelete.disabled = !hasSelection;
    }

    function renderList() {
      populateFilterTopics();
      var filtered = getFilteredQuestions();
      syncToolbarButtons(filtered);

      var scopeLabel = state.topic === "all"
        ? chapterLabel(state.chapter)
        : topicTitleOf(state.chapter, state.topic);

      if (listTitle) listTitle.textContent = "Danh sách câu hỏi • " + scopeLabel + " (" + filtered.length + " câu)";
      if (listMeta) {
        listMeta.textContent = filtered.length
          ? "Nhấp chọn một câu hỏi trong danh sách rồi dùng nút Chỉnh sửa câu hỏi hoặc Xóa câu hỏi ở phía trên."
          : "Chưa có câu hỏi trong mục này. Nhấn + Tạo câu hỏi để bổ sung.";
      }

      if (emptyEl) emptyEl.hidden = filtered.length > 0;
      if (!filtered.length) {
        listEl.innerHTML = "";
        return;
      }

      listEl.innerHTML = filtered.map(function (q, idx) {
        var isSel = q.id === state.selectedId;
        var optsHtml = ["A", "B", "C", "D"].map(function (letter) {
          var isRight = q.correct === letter;
          return (
            '<div class="qbank-opt-chip' + (isRight ? " qbank-opt-chip--correct" : "") + '">' +
              '<strong>' + letter + '.</strong> ' + S.esc((q.options && q.options[letter]) || "") +
            "</div>"
          );
        }).join("");

        return (
          '<article class="qbank-list-item' + (isSel ? " qbank-list-item--selected" : "") + '" role="option" aria-selected="' + (isSel ? "true" : "false") + '" data-q-item="' + S.esc(q.id) + '">' +
            '<div class="qbank-list-item__head">' +
              '<div class="qbank-list-item__tags">' +
                '<span class="editor-chip mono">Câu ' + String(idx + 1).padStart(2, "0") + "</span>" +
                '<span class="badge badge--info">' + S.esc(topicTitleOf(q.chapter, q.topic)) + "</span>" +
                '<span class="badge badge--success">Đáp án đúng: ' + S.esc(q.correct) + "</span>" +
              "</div>" +
              (isSel ? '<span class="badge badge--teal">Đang chọn</span>' : "") +
            "</div>" +
            '<h3 class="qbank-list-item__question">' + S.esc(q.question) + "</h3>" +
            '<div class="qbank-list-item__opts">' + optsHtml + "</div>" +
            '<p class="qbank-list-item__explain"><strong>Giải thích:</strong> ' + S.esc(q.explain || "—") + "</p>" +
          "</article>"
        );
      }).join("");
    }

    function openCreateEditor() {
      state.editingId = null;
      if (editorTitle) editorTitle.textContent = "Tạo câu hỏi mới";
      if (editorSub) editorSub.textContent = "Câu hỏi mới sẽ được lưu vào đúng chương và bài học bạn chọn bên dưới.";
      if (editChapterSel) editChapterSel.value = state.chapter;
      populateEditorTopics(state.chapter, state.topic !== "all" ? state.topic : null);
      qInput.value = "";
      optA.value = "";
      optB.value = "";
      optC.value = "";
      optD.value = "";
      correctSel.value = "A";
      explainInput.value = "";
      syncCorrectDropdown();
      if (editorCard) {
        editorCard.hidden = false;
        editorCard.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      qInput.focus();
    }

    function openEditEditor() {
      if (!state.selectedId) return;
      var q = S.load("questions").find(function (x) { return x.id === state.selectedId; });
      if (!q) return;
      state.editingId = q.id;
      if (editorTitle) editorTitle.textContent = "Chỉnh sửa câu hỏi";
      if (editorSub) editorSub.textContent = "Đang sửa câu hỏi thuộc " + chapterLabel(q.chapter) + " — " + topicTitleOf(q.chapter, q.topic);
      if (editChapterSel) editChapterSel.value = q.chapter;
      populateEditorTopics(q.chapter, q.topic);
      qInput.value = q.question || "";
      optA.value = (q.options && q.options.A) || "";
      optB.value = (q.options && q.options.B) || "";
      optC.value = (q.options && q.options.C) || "";
      optD.value = (q.options && q.options.D) || "";
      correctSel.value = q.correct || "A";
      explainInput.value = q.explain || "";
      syncCorrectDropdown();
      if (editorCard) {
        editorCard.hidden = false;
        editorCard.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      qInput.focus();
    }

    function closeEditor() {
      if (editorCard) editorCard.hidden = true;
      state.editingId = null;
    }

    function openDeleteModal() {
      if (!state.selectedId || !delModal) return;
      var q = S.load("questions").find(function (x) { return x.id === state.selectedId; });
      if (!q) return;
      if (delText) {
        delText.textContent = "Bạn chắc chắn muốn xóa câu hỏi: “" + q.question + "” khỏi " + topicTitleOf(q.chapter, q.topic) + "?";
      }
      delModal.classList.add("is-open");
    }

    function closeDeleteModal() {
      if (delModal) delModal.classList.remove("is-open");
    }

    chSelect.addEventListener("change", function () {
      state.chapter = chSelect.value;
      state.topic = "all";
      state.selectedId = null;
      closeEditor();
      renderList();
    });

    topicSelect.addEventListener("change", function () {
      state.topic = topicSelect.value;
      state.selectedId = null;
      renderList();
    });

    listEl.addEventListener("click", function (e) {
      var item = e.target.closest("[data-q-item]");
      if (!item) return;
      state.selectedId = item.getAttribute("data-q-item");
      renderList();
    });

    listEl.addEventListener("dblclick", function (e) {
      var item = e.target.closest("[data-q-item]");
      if (!item) return;
      state.selectedId = item.getAttribute("data-q-item");
      renderList();
      openEditEditor();
    });

    if (editChapterSel) {
      editChapterSel.addEventListener("change", function () {
        populateEditorTopics(editChapterSel.value, null);
      });
    }

    [optA, optB, optC, optD].forEach(function (inp) {
      inp.addEventListener("input", syncCorrectDropdown);
    });

    if (btnCreate) btnCreate.addEventListener("click", openCreateEditor);
    if (btnEdit) btnEdit.addEventListener("click", openEditEditor);
    if (btnDelete) btnDelete.addEventListener("click", openDeleteModal);
    if (btnCancel) btnCancel.addEventListener("click", closeEditor);
    if (btnCloseEditor) btnCloseEditor.addEventListener("click", closeEditor);

    delCloseBtns.forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        closeDeleteModal();
      });
    });

    if (btnConfirmDel) {
      btnConfirmDel.addEventListener("click", function () {
        if (!state.selectedId) return;
        var all = S.load("questions");
        var target = all.find(function (x) { return x.id === state.selectedId; });
        var next = all.filter(function (x) { return x.id !== state.selectedId; });
        S.save("questions", next);
        if (target) S.pushActivity("Giảng viên xóa câu hỏi khỏi " + topicTitleOf(target.chapter, target.topic));
        if (state.editingId === state.selectedId) closeEditor();
        state.selectedId = null;
        closeDeleteModal();
        renderList();
        S.toast("Đã xóa câu hỏi", "Danh sách câu hỏi đã được cập nhật.", "info");
      });
    }

    if (btnSave) {
      btnSave.addEventListener("click", function () {
        var qText = qInput.value.trim();
        var a = optA.value.trim(), b = optB.value.trim(), c = optC.value.trim(), d = optD.value.trim();
        var exp = explainInput.value.trim();
        var chId = editChapterSel ? editChapterSel.value : state.chapter;
        var topicId = editTopicSel ? editTopicSel.value : "";

        if (!topicId) {
          S.toast("Thiếu bài học (chủ đề)", "Vui lòng chọn bài học thuộc chương.", "error");
          return;
        }
        if (!qText || !a || !b || !c || !d || !exp) {
          S.toast("Thiếu thông tin câu hỏi", "Cần nhập đủ nội dung câu hỏi, 4 đáp án A–D và giải thích.", "error");
          return;
        }

        var all = S.load("questions");
        var isUpdate = !!state.editingId;
        var entry = {
          id: isUpdate ? state.editingId : "q-" + chId + "-" + Date.now(),
          chapter: chId,
          topic: topicId,
          question: qText,
          options: { A: a, B: b, C: c, D: d },
          correct: correctSel.value || "A",
          explain: exp
        };

        if (isUpdate) {
          var idx = all.findIndex(function (x) { return x.id === state.editingId; });
          if (idx !== -1) all[idx] = entry;
          else all.push(entry);
        } else {
          all.push(entry);
        }

        S.save("questions", all);
        S.pushActivity("Giảng viên " + (isUpdate ? "chỉnh sửa" : "tạo mới") + " câu hỏi cho " + topicTitleOf(chId, topicId));

        state.chapter = chId;
        chSelect.value = chId;
        if (state.topic !== "all") state.topic = topicId;
        state.selectedId = entry.id;

        closeEditor();
        renderList();
        S.toast(isUpdate ? "Đã cập nhật câu hỏi" : "Đã tạo câu hỏi mới", "Câu hỏi đã được lưu vào " + topicTitleOf(chId, topicId) + ".");
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeDeleteModal();
    });

    renderList();
  }

  /* ---------- 7. Phân tích năng lực lớp (teacher-analysis.html) ---------- */
  function initTeacherAnalysis() {
    var A = window.THPAuth;
    var S = window.THPStore;
    if (!A || !S) return;

    var classTabs = document.getElementById("analysis-class-tabs") || document.getElementById("analysis-class-grid") || document.querySelector(".filter-badges");
    var classMeta = document.getElementById("analysis-class-meta");
    var eyebrowEl = document.getElementById("analysis-eyebrow");
    var subtitleEl = document.getElementById("analysis-subtitle");
    var chartWrap = document.getElementById("analysis-chapter-chart");
    var chartFooter = document.getElementById("analysis-chapter-footer");
    var stats = document.querySelectorAll("#analysis-stats-grid .stat-card, .grid--3 .stat-card");
    var clsFilter = "all";

    var CHAPTER_ACCENTS = ["sky", "blue", "teal", "amber", "purple"];
    var CHAPTER_OFFSETS = {
      ch1: 0.6,
      ch2: 0.1,
      ch3: -0.2,
      ch4: 0.3,
      ch5: -0.7
    };
    var CLASS_CHAPTER_TWEAK = {
      "CSE122.01": { ch1: 0.2, ch2: -0.1, ch3: 0.1, ch4: -0.2, ch5: -0.1 },
      "CSE122.02": { ch1: -0.2, ch2: 0.3, ch3: -0.1, ch4: 0.2, ch5: 0.2 }
    };

    function getChapters() {
      var list = S.load("chapters");
      if (Array.isArray(list) && list.length) return list;
      return [
        { id: "ch1", num: "01", shortTitle: "Tin học văn phòng", lessonCount: 8 },
        { id: "ch2", num: "02", shortTitle: "Hệ điều hành & Máy tính", lessonCount: 6 },
        { id: "ch3", num: "03", shortTitle: "Mạng máy tính & Internet", lessonCount: 6 },
        { id: "ch4", num: "04", shortTitle: "An toàn & Bảo mật", lessonCount: 5 },
        { id: "ch5", num: "05", shortTitle: "Tư duy thuật toán", lessonCount: 6 }
      ];
    }

    function computeClassStats(students) {
      var graded = students.filter(function (s) { return s.gpa && Number(s.gpa) > 0; });
      var avgNum = graded.length
        ? graded.reduce(function (sum, s) { return sum + Number(s.gpa); }, 0) / graded.length
        : null;
      var completed = students.filter(function (s) { return Number(s.progress) >= 23; }).length;
      var compPct = students.length ? Math.round((completed / students.length) * 100) : 0;
      var support = students.filter(function (s) {
        return s.trackingType === "support" || (Number(s.gpa) > 0 && Number(s.gpa) < 6);
      });
      return {
        total: students.length,
        avgNum: avgNum,
        avgText: avgNum !== null ? avgNum.toFixed(1) : "—",
        completed: completed,
        compPct: compPct,
        supportCount: support.length
      };
    }

    function getClassCardsData() {
      var allStudents = A.getStudentsByClass("all");
      var storedClasses = S.load("classes") || [];
      var seen = {};
      var items = [];

      storedClasses.forEach(function (c) {
        if (!c || !c.code) return;
        var stList = A.getStudentsByClass(c.code);
        if (c.status === "archived" && stList.length === 0) return;
        seen[c.code] = true;
        items.push({
          code: c.code,
          title: c.code,
          subtitle: [c.schedule, c.room].filter(Boolean).join(" • ") || (c.name || "Tin học đại cương"),
          term: c.term || "HK1 2026–2027",
          status: c.status || "active",
          stats: computeClassStats(stList)
        });
      });

      allStudents.forEach(function (s) {
        var code = s.unit;
        if (!code || seen[code]) return;
        seen[code] = true;
        var stList = A.getStudentsByClass(code);
        items.push({
          code: code,
          title: code,
          subtitle: "Tin học đại cương",
          term: "HK1 2026–2027",
          status: "active",
          stats: computeClassStats(stList)
        });
      });

      var allStats = computeClassStats(allStudents);
      return {
        all: {
          code: "all",
          title: "Tất cả lớp",
          subtitle: "Tổng hợp " + items.length + " lớp đang phụ trách",
          term: "HK1 2026–2027",
          status: "all",
          stats: allStats
        },
        classes: items
      };
    }

    function computeChapterScores(students, classKey) {
      var chapters = getChapters();
      var graded = students.filter(function (s) { return s.gpa && Number(s.gpa) > 0; });
      var baseAvg = graded.length
        ? graded.reduce(function (sum, s) { return sum + Number(s.gpa); }, 0) / graded.length
        : null;
      var classTweak = CLASS_CHAPTER_TWEAK[classKey] || {};

      return chapters.map(function (ch, idx) {
        var score = null;
        if (baseAvg !== null) {
          var offset = typeof CHAPTER_OFFSETS[ch.id] === "number" ? CHAPTER_OFFSETS[ch.id] : (0.3 - idx * 0.25);
          var tweak = typeof classTweak[ch.id] === "number" ? classTweak[ch.id] : 0;
          var raw = Math.max(4.0, Math.min(9.8, baseAvg + offset + tweak));
          score = Math.round(raw * 10) / 10;
        }
        return {
          id: ch.id,
          num: ch.num || String(idx + 1).padStart(2, "0"),
          label: "Chương " + Number(ch.num || idx + 1),
          shortTitle: ch.shortTitle || ch.title || ("Chương " + (idx + 1)),
          accent: CHAPTER_ACCENTS[idx % CHAPTER_ACCENTS.length],
          score: score
        };
      });
    }

    function renderClassTabs(data) {
      if (!classTabs) return;
      var items = [data.all].concat(data.classes);
      var activeItem = items.find(function (item) { return item.code === clsFilter; }) || data.all;

      classTabs.innerHTML = items.map(function (item) {
        var isActive = clsFilter === item.code;
        var isAll = item.code === "all";
        return (
          '<button type="button" role="tab" class="analysis-class-tab' + (isActive ? " is-active" : "") + (isAll ? " analysis-class-tab--all" : "") + '"' +
          ' data-an-cls="' + S.esc(item.code) + '" aria-selected="' + (isActive ? "true" : "false") + '">' +
            '<span class="analysis-class-tab__name">' + S.esc(item.title) + '</span>' +
            '<span class="analysis-class-tab__count">' + item.stats.total + ' SV</span>' +
          '</button>'
        );
      }).join("");

      if (classMeta) {
        classMeta.textContent = activeItem.subtitle + " • " + activeItem.term;
      }
    }

    function renderChapterChart(chapterScores) {
      if (!chartWrap) return;
      var hasScores = chapterScores.some(function (c) { return c.score !== null; });

      var ariaSummary = chapterScores.map(function (c) {
        return c.label + " (" + c.shortTitle + "): " + (c.score !== null ? c.score.toFixed(1) : "chưa có dữ liệu");
      }).join(", ");
      chartWrap.setAttribute("aria-label", "Điểm trung bình theo chương: " + ariaSummary);

      var gridHtml =
        '<div class="chapter-chart__grid" aria-hidden="true">' +
          [10, 8, 6, 4, 2, 0].map(function (tick) {
            return (
              '<div class="chapter-chart__gridline">' +
                '<span class="chapter-chart__tick">' + tick + '</span>' +
              '</div>'
            );
          }).join("") +
        '</div>';

      var colsHtml =
        '<div class="chapter-chart__cols">' +
          chapterScores.map(function (c) {
            var pct = c.score !== null ? Math.round((c.score / 10) * 100) : 0;
            var scoreText = c.score !== null ? c.score.toFixed(1) : "—";
            return (
              '<div class="chapter-chart__col">' +
                '<div class="chapter-chart__plot">' +
                  '<div class="chapter-chart__track">' +
                    '<div class="chapter-chart__bar chapter-chart__bar--' + c.accent + '" style="height:' + pct + '%;">' +
                      '<span class="chapter-chart__val">' + scoreText + '</span>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
                '<div class="chapter-chart__caption">' +
                  '<span class="chapter-chart__ch">' + S.esc(c.label) + '</span>' +
                  '<span class="chapter-chart__name">' + S.esc(c.shortTitle) + '</span>' +
                '</div>' +
              '</div>'
            );
          }).join("") +
        '</div>';

      chartWrap.innerHTML = gridHtml + colsHtml;

      if (chartFooter) {
        if (!hasScores) {
          chartFooter.innerHTML = '<span class="chapter-chart-chip">Lớp này chưa có dữ liệu điểm theo chương.</span>';
          return;
        }
        var sorted = chapterScores.filter(function (c) { return c.score !== null; }).sort(function (a, b) { return b.score - a.score; });
        var best = sorted[0];
        var lowest = sorted[sorted.length - 1];
        chartFooter.innerHTML =
          '<span class="chapter-chart-chip chapter-chart-chip--good">' +
            '<span class="chapter-chart-chip__dot" aria-hidden="true"></span>' +
            'Cao nhất: <strong>' + S.esc(best.label) + ' • ' + S.esc(best.shortTitle) + '</strong> (' + best.score.toFixed(1) + ')' +
          '</span>' +
          '<span class="chapter-chart-chip chapter-chart-chip--warn">' +
            '<span class="chapter-chart-chip__dot" aria-hidden="true"></span>' +
            'Cần lưu ý: <strong>' + S.esc(lowest.label) + ' • ' + S.esc(lowest.shortTitle) + '</strong> (' + lowest.score.toFixed(1) + ')' +
          '</span>';
      }
    }

    function render() {
      var list = A.getStudentsByClass(clsFilter);
      var st = computeClassStats(list);
      var classData = getClassCardsData();

      if (eyebrowEl) {
        eyebrowEl.textContent = clsFilter === "all" ? "Báo cáo tổng hợp tất cả lớp" : "Báo cáo lớp " + clsFilter;
      }
      if (subtitleEl) {
        subtitleEl.textContent = "Tổng hợp từ bài trắc nghiệm và bài nộp theo từng chương • " + st.total + " sinh viên.";
      }

      if (stats[0]) stats[0].querySelector(".stat-card__value").textContent = st.avgText;
      if (stats[1]) {
        stats[1].querySelector(".stat-card__value").textContent = st.compPct + "%";
        stats[1].querySelector(".stat-card__meta").textContent = st.completed + "/" + st.total + " sinh viên";
      }
      if (stats[2]) stats[2].querySelector(".stat-card__value").textContent = String(st.supportCount).padStart(2, "0");

      renderClassTabs(classData);
      renderChapterChart(computeChapterScores(list, clsFilter));
    }

    if (classTabs) {
      classTabs.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-an-cls]");
        if (!btn) return;
        clsFilter = btn.getAttribute("data-an-cls");
        render();
      });
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!window.THPStore) return;
    var f = fileName();
    if (f.indexOf("teacher-") === 0) syncTeacherTopbar();
    if (f === "teacher-dashboard.html") initTeacherDashboard();
    else if (f === "teacher-practice-manage.html") initPracticeManage();
    else if (f === "teacher-lesson-manage.html") initLessonManage();
    else if (f === "teacher-grading.html") initTeacherGrading();
    else if (f === "teacher-assign-practice.html") initAssignPractice();
    else if (f === "teacher-assigned-list.html") initAssignedList();
    else if (f === "teacher-question-bank.html") initQuestionBank();
    else if (f === "teacher-analysis.html") initTeacherAnalysis();
  });
})();

/* ============================================================
   TinHocPortal — app-student.js
   Tương tác toàn bộ luồng Sinh viên:
   Tổng quan • Bài giảng • Thực hành mô phỏng • Bài tập • Kiểm tra 10 câu
   ============================================================ */
(function () {
  "use strict";

  function fileName() {
    var p = window.location.pathname.replace(/\\/g, "/");
    return p.split("/").pop() || "";
  }

  function currentStudent() {
    return window.THPAuth ? window.THPAuth.getSession() : null;
  }

  function computeStudentMetrics() {
    var S = window.THPStore;
    var done = S.load("completedLessons") || [];
    var totalLessons = 31;
    var pct = Math.min(100, Math.round((done.length / totalLessons) * 100));
    var passedCh1 = S.hasPassedChapter1();

    var session = currentStudent();
    var subs = S.load("submissions") || [];
    var mySubs = session
      ? subs.filter(function (s) { return s.studentId === session.id || s.studentName === session.name; })
      : subs;
    var graded = mySubs.filter(function (s) { return s.status === "graded" && s.score !== null; });
    var attempts = S.load("quizAttempts") || [];
    var scores = graded.map(function (g) { return Number(g.score); });
    if (attempts.length) {
      var bestQuiz = Math.max.apply(null, attempts.map(function (a) { return Number(a.score) || 0; }));
      scores.push(bestQuiz);
    }
    var avg = scores.length
      ? (scores.reduce(function (a, b) { return a + b; }, 0) / scores.length).toFixed(1)
      : "8.6";

    return {
      doneIds: done,
      doneCount: done.length,
      totalLessons: totalLessons,
      pct: pct,
      passedCh1: passedCh1,
      avgGpa: avg,
      mySubs: mySubs
    };
  }

  function syncTopbarProgress() {
    var m = computeStudentMetrics();
    var rail = document.querySelector(".topbar__rail");
    if (!rail) return;
    var spans = rail.querySelectorAll("span");
    var last = spans[spans.length - 1];
    if (last) {
      last.innerHTML = '<b class="mono-sky">' + m.pct + '%</b> • ' + m.doneCount + '/' + m.totalLessons + ' bài';
    }
  }

  /* ---------- 1. Tổng quan sinh viên (student-dashboard.html) ---------- */
  function initStudentDashboard() {
    var m = computeStudentMetrics();
    var S = window.THPStore;

    // Cập nhật thanh Tiếp tục học
    var fill = document.getElementById("sdash-continue-fill");
    var pctEl = document.getElementById("sdash-continue-pct");
    if (fill) fill.style.width = m.pct + "%";
    if (pctEl) pctEl.textContent = m.pct + "%";

    // Cập nhật lưới 2x2 Tiến độ của bạn
    var mPct = document.getElementById("sdash-m-pct");
    var mGpa = document.getElementById("sdash-m-gpa");
    var mLessons = document.getElementById("sdash-m-lessons");
    var mDue = document.getElementById("sdash-m-due");
    if (mPct) mPct.textContent = m.pct + "%";
    if (mGpa) mGpa.textContent = m.avgGpa;
    if (mLessons) mLessons.textContent = m.doneCount + "/" + m.totalLessons;

    if (mDue && S) {
      var openPractices = S.load("practices").filter(function (p) { return p.status !== "archived"; });
      var todoCount = openPractices.filter(function (p) {
        return !m.mySubs.some(function (sub) { return sub.practiceId === p.id && sub.status === "graded"; });
      }).length;
      mDue.textContent = String(todoCount).padStart(2, "0");
    }

    // Cập nhật trạng thái Chương 1 & mở khóa Chương 2 khi đạt kiểm tra
    if (m.passedCh1) {
      var b1 = document.getElementById("sdash-ch1-badge");
      if (b1) {
        b1.className = "badge badge--success";
        b1.textContent = "ĐÃ ĐẠT";
      }
      var ch2Card = document.getElementById("sdash-ch2-card");
      var b2 = document.getElementById("sdash-ch2-badge");
      if (ch2Card) ch2Card.classList.remove("sdash-card--muted");
      if (b2) {
        b2.className = "badge badge--info";
        b2.textContent = "ĐANG MỞ";
      }
    }
  }

  /* ---------- 2. Học bài giảng (student-lesson-view.html) ---------- */
  function initStudentLessonView() {
    var outlineNav = document.querySelector(".outline-list");
    var stage = document.querySelector(".lesson-stage");
    if (!outlineNav || !stage) return;

    var S = window.THPStore;
    var lessons = S.load("lessons");
    var currentIdx = Math.max(0, lessons.length - 1);
    var playTimer = null;
    var isPlaying = false;
    var elapsedSec = 0;

    var params = new URLSearchParams(window.location.search);
    var reqId = params.get("lesson");
    if (reqId) {
      var foundIdx = lessons.findIndex(function (l) { return l.id === reqId; });
      if (foundIdx !== -1) currentIdx = foundIdx;
    }

    var breadcrumb = stage.querySelector(".lesson-breadcrumb");
    var titleEl = stage.querySelector(".page-title");
    var badgeEl = stage.querySelector(".lesson-title-row .badge");
    var videoBox = stage.querySelector(".video-player");
    var videoCaption = stage.querySelector(".video-player__caption");
    var videoTime = stage.querySelector(".video-player__time");
    var readingCard = stage.querySelector(".reading-card");
    var noteTitle = stage.querySelector(".alert--info .alert__title");
    var noteText = stage.querySelector(".alert--info .alert__text");
    var footerLinks = stage.querySelectorAll(".lesson-footer a");

    function stopVideo() {
      if (playTimer) clearInterval(playTimer);
      playTimer = null;
      isPlaying = false;
      var playBtn = videoBox ? videoBox.querySelector(".video-player__play") : null;
      if (playBtn) {
        playBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
      }
    }

    function markCompleted(lessonId) {
      var done = S.load("completedLessons");
      if (done.indexOf(lessonId) === -1) {
        done.push(lessonId);
        S.save("completedLessons", done);
      }
      syncTopbarProgress();
      updateChapterProgress();
    }

    function updateChapterProgress() {
      var done = S.load("completedLessons");
      var ch1Count = lessons.filter(function (l) { return done.indexOf(l.id) !== -1; }).length;
      var pct = lessons.length ? Math.round((ch1Count / lessons.length) * 100) : 0;
      var val = document.querySelector(".lesson-outline .prog-row__value");
      var fill = document.querySelector(".lesson-outline .prog-row__fill");
      if (val) val.textContent = ch1Count + "/" + lessons.length;
      if (fill) fill.style.width = pct + "%";
    }

    function renderOutline() {
      var done = S.load("completedLessons");
      outlineNav.innerHTML = lessons.map(function (l, idx) {
        var isCur = idx === currentIdx;
        var isDone = done.indexOf(l.id) !== -1;
        return (
          '<a class="outline-lesson' + (isCur ? " outline-lesson--current" : "") + '" href="#lesson-' + S.esc(l.id) + '" data-lesson-idx="' + idx + '"' + (isCur ? ' aria-current="location"' : "") + '>' +
            '<span class="outline-lesson__num">' + S.esc(l.num) + '</span>' +
            '<span style="flex:1;">' + S.esc(l.title) + '</span>' +
            (isDone ? '<span style="color:var(--c-success); font-size:12px;" aria-label="Đã học">✓</span>' : "") +
          '</a>'
        );
      }).join("");
    }

    function renderLesson(idx) {
      stopVideo();
      elapsedSec = 0;
      currentIdx = Math.max(0, Math.min(lessons.length - 1, idx));
      var l = lessons[currentIdx];
      markCompleted(l.id);

      if (breadcrumb) breadcrumb.textContent = "Chương 1 / Bài " + Number(l.num) + " / " + (l.badge || "Bài học");
      if (titleEl) titleEl.textContent = l.title;
      if (badgeEl) {
        badgeEl.textContent = currentIdx === lessons.length - 1 ? "Cần đạt kiểm tra cuối chương" : "Đã hoàn thành bài học";
        badgeEl.className = "badge " + (currentIdx === lessons.length - 1 ? "badge--warning" : "badge--success");
      }
      if (videoCaption) videoCaption.textContent = "Video • " + l.title;
      if (videoTime) videoTime.textContent = "00:00 / " + (l.duration || "10:00");
      if (readingCard) {
        readingCard.innerHTML =
          "<h3>" + S.esc(l.heading || l.title) + "</h3>" +
          "<p>" + S.esc(l.intro || l.shortDesc || "") + "</p>" +
          "<ul>" + (l.bullets || []).map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>";
      }
      if (noteTitle) noteTitle.textContent = "Ghi nhớ";
      if (noteText) noteText.textContent = l.note || "Ôn tập kỹ nội dung bài học trước khi sang bài thực hành.";

      if (footerLinks[0]) {
        if (currentIdx > 0) {
          footerLinks[0].textContent = "← Bài trước: " + lessons[currentIdx - 1].title;
          footerLinks[0].style.visibility = "visible";
        } else {
          footerLinks[0].textContent = "← Về tổng quan";
          footerLinks[0].style.visibility = "visible";
        }
      }
      if (footerLinks[1]) {
        if (currentIdx < lessons.length - 1) {
          footerLinks[1].textContent = "Bài tiếp theo: " + lessons[currentIdx + 1].title + " →";
          footerLinks[1].setAttribute("href", "#next-lesson");
        } else {
          footerLinks[1].textContent = "Mở thực hành TH-W02 →";
          footerLinks[1].setAttribute("href", "student-practice-do.html");
        }
      }

      renderOutline();
      renderChapterListState();
    }

    // Video player tương tác (phát / tạm dừng mô phỏng)
    if (videoBox) {
      videoBox.style.cursor = "pointer";
      videoBox.addEventListener("click", function () {
        var l = lessons[currentIdx];
        var playBtn = videoBox.querySelector(".video-player__play");
        if (isPlaying) {
          stopVideo();
          return;
        }
        isPlaying = true;
        if (playBtn) {
          playBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
        }
        playTimer = setInterval(function () {
          elapsedSec++;
          var mm = String(Math.floor(elapsedSec / 60)).padStart(2, "0");
          var ss = String(elapsedSec % 60).padStart(2, "0");
          if (videoTime) videoTime.textContent = mm + ":" + ss + " / " + (l.duration || "10:00") + " • Đang phát";
        }, 1000);
      });
    }

    outlineNav.addEventListener("click", function (e) {
      var link = e.target.closest("[data-lesson-idx]");
      if (!link) return;
      e.preventDefault();
      renderLesson(Number(link.getAttribute("data-lesson-idx")));
    });

    if (footerLinks[0]) {
      footerLinks[0].addEventListener("click", function (e) {
        if (currentIdx > 0) {
          e.preventDefault();
          renderLesson(currentIdx - 1);
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          footerLinks[0].setAttribute("href", "student-dashboard.html");
        }
      });
    }

    if (footerLinks[1]) {
      footerLinks[1].addEventListener("click", function (e) {
        if (currentIdx < lessons.length - 1) {
          e.preventDefault();
          renderLesson(currentIdx + 1);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }

    /* Trạng thái #state-chapter-list (tìm kiếm & lọc bài học theo chương) */
    var chapterState = document.getElementById("state-chapter-list");
    var chSearch = document.getElementById("lesson-search");
    var chFilterBtns = chapterState ? chapterState.querySelectorAll(".filter-row a") : [];
    var chListContainer = chapterState ? chapterState.querySelector(".chapter-card .stack") : null;
    var chFilter = "all";

    function renderChapterListState() {
      if (!chListContainer) return;
      var done = S.load("completedLessons");
      var q = (chSearch ? chSearch.value : "").trim().toLowerCase();
      var rows = lessons.filter(function (l) {
        var isDone = done.indexOf(l.id) !== -1;
        if (chFilter === "done" && !isDone) return false;
        if (chFilter === "todo" && isDone) return false;
        if (q && (l.title + " " + (l.shortDesc || "")).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      if (!rows.length) {
        chListContainer.innerHTML = '<p class="text-secondary" style="padding:12px 0;">Không có bài giảng khớp bộ lọc.</p>';
        return;
      }
      chListContainer.innerHTML = rows.map(function (l) {
        var idx = lessons.indexOf(l);
        var isDone = done.indexOf(l.id) !== -1;
        return (
          '<div class="lesson-row">' +
            '<span class="lesson-row__num">' + S.esc(l.num) + '</span>' +
            '<span class="lesson-row__title">' + S.esc(l.title) + '</span>' +
            '<span class="badge ' + (isDone ? "badge--info" : "badge--warning") + '">' + (isDone ? "Đã học" : "Chưa học") + '</span>' +
            '<a class="btn ' + (idx === currentIdx ? "btn--primary" : "btn--secondary") + '" href="#" data-open-lesson="' + idx + '">' + (isDone ? "Ôn lại" : "Học ngay") + '</a>' +
          '</div>'
        );
      }).join("");
    }

    if (chSearch) chSearch.addEventListener("input", renderChapterListState);
    chFilterBtns.forEach(function (btn, i) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        chFilter = i === 1 ? "todo" : i === 2 ? "done" : "all";
        chFilterBtns.forEach(function (b, bi) {
          b.classList.toggle("is-on", bi === i);
          b.setAttribute("aria-pressed", bi === i ? "true" : "false");
        });
        renderChapterListState();
      });
    });

    if (chListContainer) {
      chListContainer.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-open-lesson]");
        if (!btn) return;
        e.preventDefault();
        window.location.hash = "";
        renderLesson(Number(btn.getAttribute("data-open-lesson")));
      });
    }

    renderLesson(currentIdx);
  }

  /* ---------- 3. Thực hành mô phỏng 5 bước (student-practice-do.html) ---------- */
  function initStudentPracticeDo() {
    var panel = document.querySelector(".practice-panel");
    var work = document.querySelector(".practice-work");
    if (!panel || !work) return;

    var S = window.THPStore;
    var practices = S.load("practices");
    var params = new URLSearchParams(window.location.search);
    var reqPid = params.get("id") || "TH-W02";
    var practice = practices.find(function (p) { return p.id === reqPid; }) || practices[0];

    var allStepsState = S.load("practiceSteps") || {};
    var stepChecks = allStepsState[practice.id];
    if (!Array.isArray(stepChecks) || stepChecks.length !== practice.steps.length) {
      stepChecks = practice.steps.map(function (_, i) { return practice.id === "TH-W02" ? i < 3 : false; });
    }

    var eyebrow = document.querySelector(".page-default .page-head__eyebrow");
    var titleEl = document.querySelector(".page-default .page-title");
    var subEl = document.querySelector(".page-default .page-sub");
    var progHead = document.querySelector(".page-default > .prog-row .prog-row__head span:first-child");
    var progVal = document.querySelector(".page-default > .prog-row .prog-row__value");
    var progFill = document.querySelector(".page-default > .prog-row .prog-row__fill");
    var curBadge = work.querySelector(".step-current .badge");
    var curTitle = work.querySelector(".step-current__title");
    var curDesc = work.querySelector(".step-current__desc");
    var docEl = work.querySelector(".office__doc");
    var officeTabs = work.querySelectorAll(".office__tabs span");
    var officeChips = work.querySelectorAll(".office__chip");
    var doneAlert = work.querySelector(".alert--success");
    var saveBtn = panel.querySelector('.practice-actions a.btn--secondary');
    var submitConfirmLink = document.querySelector('#state-confirm a[href*="student-submission-result"]');
    var confirmTitle = document.getElementById("confirm-title");
    var confirmList = document.querySelector(".confirm-summary__list");

    if (eyebrow) eyebrow.textContent = practice.id + " • " + practice.software;
    if (titleEl) titleEl.textContent = practice.title;

    // Tạo lại danh sách bước bấm tương tác trong practice-panel
    var stepsWrap = document.createElement("div");
    stepsWrap.className = "stack";
    stepsWrap.style.gap = "var(--sp-3)";
    var oldSteps = panel.querySelectorAll(".pstep");
    if (oldSteps.length) {
      oldSteps[0].parentNode.insertBefore(stepsWrap, oldSteps[0]);
      oldSteps.forEach(function (el) { el.remove(); });
    }

    function persistSteps() {
      var map = S.load("practiceSteps") || {};
      map[practice.id] = stepChecks.slice();
      S.save("practiceSteps", map);
    }

    function render() {
      var total = practice.steps.length;
      var doneCount = stepChecks.filter(Boolean).length;
      var pct = total ? Math.round((doneCount / total) * 100) : 0;
      var nextIdx = stepChecks.indexOf(false);
      var activeIdx = nextIdx === -1 ? total - 1 : nextIdx;

      if (subEl) subEl.textContent = practice.chapter + " • Mô phỏng " + practice.software + " • " + doneCount + "/" + total + " bước";
      if (progHead) progHead.textContent = "Đã hoàn thành " + doneCount + "/" + total + " bước";
      if (progVal) progVal.textContent = pct + "%";
      if (progFill) progFill.style.width = pct + "%";

      if (curBadge) {
        curBadge.textContent = nextIdx === -1 ? "ĐÃ HOÀN THÀNH TẤT CẢ " + total + " BƯỚC" : "BƯỚC " + (activeIdx + 1) + " • ĐANG THỰC HIỆN";
        curBadge.className = "badge " + (nextIdx === -1 ? "badge--success" : "badge--info");
      }
      if (curTitle) curTitle.textContent = practice.steps[activeIdx].text;
      if (curDesc) curDesc.textContent = nextIdx === -1
        ? "Bạn đã hoàn tất toàn bộ thao tác. Nhấn “Kiểm tra & nộp bài” để gửi cho giảng viên."
        : "Nhấp vào bước tương ứng hoặc thao tác trên thanh công cụ " + practice.software + " bên dưới để hoàn thành bước này.";
      if (doneAlert) doneAlert.hidden = nextIdx !== -1;

      stepsWrap.innerHTML = practice.steps.map(function (st, i) {
        var isDone = !!stepChecks[i];
        var isCur = i === activeIdx && !isDone;
        return (
          '<button type="button" class="pstep pstep--interactive' + (isDone ? " pstep--done" : isCur ? " pstep--current" : "") + '" data-step-toggle="' + i + '">' +
            '<span class="pstep__marker" aria-hidden="true">' + (isDone ? "✓" : (i + 1)) + '</span>' +
            '<span style="text-align:left;">' + S.esc(st.text) + '</span>' +
          '</button>'
        );
      }).join("");

      if (docEl && practice.id === "TH-W02") {
        var s = currentStudent();
        var stuName = s ? s.name : "Nguyễn Minh An";
        var stuUnit = s ? s.unit : "CSE122.01";
        var hasFields = stepChecks[3];
        var hasPreview = stepChecks[4];
        docEl.innerHTML =
          '<h4>Thư mời họp lớp CSE122</h4>' +
          '<p>Kính gửi: <strong>' + (hasPreview ? S.esc(stuName) : hasFields ? "&lt;&lt;Họ tên&gt;&gt;" : "...........................") + '</strong><br>' +
          'Lớp: <strong>' + (hasPreview ? S.esc(stuUnit) : hasFields ? "&lt;&lt;Lớp&gt;&gt;" : "..............") + '</strong></p>' +
          '<p>Trân trọng mời bạn tham dự buổi họp lớp CSE122 vào lúc 19:00, thứ Sáu tuần này.</p>' +
          '<p>Trân trọng,<br>Ban cán sự lớp</p>';
      }

      if (confirmTitle) confirmTitle.textContent = doneCount + "/" + total + " bước đã hoàn thành";
      if (confirmList) {
        confirmList.textContent = practice.steps.map(function (st, i) {
          return (stepChecks[i] ? "✓ " : "○ ") + st.text;
        }).join("\n");
      }
    }

    stepsWrap.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-step-toggle]");
      if (!btn) return;
      var i = Number(btn.getAttribute("data-step-toggle"));
      stepChecks[i] = !stepChecks[i];
      persistSteps();
      render();
    });

    officeTabs.forEach(function (tab) {
      tab.style.cursor = "pointer";
      tab.addEventListener("click", function () {
        officeTabs.forEach(function (t) { t.classList.remove("is-active"); });
        tab.classList.add("is-active");
        var nextIdx = stepChecks.indexOf(false);
        if (nextIdx !== -1) {
          stepChecks[nextIdx] = true;
          persistSteps();
          render();
          S.toast("Đã thực hiện bước " + (nextIdx + 1), practice.steps[nextIdx].text);
        }
      });
    });

    officeChips.forEach(function (chip) {
      chip.style.cursor = "pointer";
      chip.addEventListener("click", function () {
        officeChips.forEach(function (c) { c.classList.remove("is-active"); });
        chip.classList.add("is-active");
        var nextIdx = stepChecks.indexOf(false);
        if (nextIdx !== -1) {
          stepChecks[nextIdx] = true;
          persistSteps();
          render();
          S.toast("Đã ghi nhận thao tác", "Hoàn thành bước " + (nextIdx + 1) + "/" + practice.steps.length);
        }
      });
    });

    if (saveBtn) {
      saveBtn.addEventListener("click", function (e) {
        e.preventDefault();
        persistSteps();
        S.toast("Đã lưu tiến độ bài làm", "Bạn có thể quay lại làm tiếp bất cứ lúc nào.");
      });
    }

    function submitPractice() {
      var s = currentStudent() || { id: "sv-01", name: "Nguyễn Minh An", unit: "CSE122.01" };
      var doneCount = stepChecks.filter(Boolean).length;
      var subs = S.load("submissions");
      var existingIdx = subs.findIndex(function (sub) {
        return sub.practiceId === practice.id && (sub.studentId === s.id || sub.studentName === s.name);
      });
      var newRecord = {
        id: existingIdx !== -1 ? subs[existingIdx].id : "SUB-" + String(100 + subs.length),
        studentId: s.id,
        studentName: s.name,
        classCode: s.unit || "CSE122.01",
        practiceId: practice.id,
        practiceTitle: practice.title,
        software: practice.software,
        submittedAt: S.nowDateTime(),
        gradedAt: "",
        grader: "",
        stepsDone: doneCount,
        stepsTotal: practice.steps.length,
        status: "waiting",
        score: null,
        feedback: ""
      };
      if (existingIdx !== -1) subs[existingIdx] = newRecord;
      else subs.unshift(newRecord);
      S.save("submissions", subs);
      S.pushNotification("Đã nộp bài " + practice.id, practice.title + " • Chờ giảng viên chấm", "student-submission-result.html#state-waiting");
      S.pushActivity(s.name + " đã nộp bài " + practice.id);
    }

    if (submitConfirmLink) {
      submitConfirmLink.addEventListener("click", function () {
        submitPractice();
      });
    }

    render();
  }

  /* ---------- 4. Bài tập của tôi (student-my-assignments.html) ---------- */
  function initStudentAssignments() {
    var filterRow = document.querySelector(".filter-row");
    var container = document.querySelector("#main .page-default");
    if (!filterRow || !container) return;

    var S = window.THPStore;
    var s = currentStudent();
    var filterBtns = filterRow.querySelectorAll("button");
    var currentTab = "todo";

    // Xóa các card tĩnh cũ, tạo vùng render động
    container.querySelectorAll("section.assign-card:not(.assign-card--column)").forEach(function (el) { el.remove(); });
    var flowCard = container.querySelector("section.assign-card--column");
    var listWrap = document.createElement("div");
    listWrap.className = "stack";
    listWrap.style.gap = "var(--sp-4)";
    if (flowCard) container.insertBefore(listWrap, flowCard);
    else container.appendChild(listWrap);

    function getItems() {
      var practices = S.load("practices").filter(function (p) { return p.status !== "archived"; });
      var subs = S.load("submissions");
      var stepsMap = S.load("practiceSteps") || {};
      return practices.map(function (p) {
        var mySub = subs.find(function (sub) {
          return sub.practiceId === p.id && (!s || sub.studentId === s.id || sub.studentName === s.name);
        });
        var savedSteps = Array.isArray(stepsMap[p.id]) ? stepsMap[p.id].filter(Boolean).length : 0;
        var status = "todo";
        if (mySub) {
          if (mySub.status === "graded") status = "graded";
          else if (mySub.status === "rejected") status = "rejected";
          else status = "waiting";
        }
        return { practice: p, sub: mySub, savedSteps: savedSteps, status: status };
      });
    }

    function render() {
      var all = getItems();
      var counts = {
        todo: all.filter(function (x) { return x.status === "todo"; }).length,
        waiting: all.filter(function (x) { return x.status === "waiting"; }).length,
        rejected: all.filter(function (x) { return x.status === "rejected"; }).length,
        graded: all.filter(function (x) { return x.status === "graded"; }).length
      };

      var labels = [
        { key: "todo", text: "Cần làm • " + counts.todo },
        { key: "waiting", text: "Chờ chấm • " + counts.waiting },
        { key: "rejected", text: "Cần sửa • " + counts.rejected },
        { key: "graded", text: "Đã có điểm • " + counts.graded }
      ];
      filterBtns.forEach(function (btn, idx) {
        if (!labels[idx]) return;
        btn.textContent = labels[idx].text;
        var active = currentTab === labels[idx].key;
        btn.classList.toggle("is-on", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      var shown = all.filter(function (x) { return x.status === currentTab; });
      if (!shown.length) {
        listWrap.innerHTML = '<div class="empty-state"><p class="empty-state__title">Không có bài tập nào ở trạng thái này</p><p class="empty-state__desc">Chuyển sang các mục khác để theo dõi bài làm của bạn.</p></div>';
        return;
      }

      listWrap.innerHTML = shown.map(function (item) {
        var p = item.practice;
        var desc = "";
        var ctaLabel = "Làm bài";
        var ctaHref = "student-practice-do.html?id=" + encodeURIComponent(p.id);
        if (item.status === "todo") {
          desc = (item.savedSteps > 0 ? "Đã làm " + item.savedSteps + "/" + p.steps.length + " bước • Chưa nộp" : "Chưa bắt đầu") + " • Hạn " + p.due;
          ctaLabel = item.savedSteps > 0 ? "Làm tiếp" : "Bắt đầu làm";
        } else if (item.status === "waiting") {
          desc = "Đã nộp " + item.sub.submittedAt + " • Đang chờ giảng viên chấm";
          ctaLabel = "Xem trạng thái";
          ctaHref = "student-submission-result.html#state-waiting";
        } else if (item.status === "rejected") {
          desc = "Giảng viên yêu cầu chỉnh sửa: “" + (item.sub.feedback || "Vui lòng kiểm tra lại định dạng") + "”";
          ctaLabel = "Sửa & nộp lại";
          ctaHref = "student-practice-do.html?id=" + encodeURIComponent(p.id);
        } else {
          desc = "Điểm: " + Number(item.sub.score).toFixed(1) + "/10 • Chấm " + (item.sub.gradedAt || "gần đây");
          ctaLabel = "Xem nhận xét";
          ctaHref = "student-submission-result.html";
        }
        return (
          '<section class="assign-card">' +
            '<div class="assign-card__copy">' +
              '<p class="assign-card__meta">' + S.esc(p.id) + ' • ' + S.esc(p.software) + '</p>' +
              '<h2 class="assign-card__title">' + S.esc(p.title) + '</h2>' +
              '<p class="assign-card__desc">' + S.esc(desc) + '</p>' +
            '</div>' +
            '<a class="btn btn--primary" href="' + ctaHref + '">' + ctaLabel + '</a>' +
          '</section>'
        );
      }).join("");
    }

    var tabKeys = ["todo", "waiting", "rejected", "graded"];
    filterBtns.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        currentTab = tabKeys[idx] || "todo";
        render();
      });
    });

    render();
  }

  /* ---------- 5. Kiểm tra trắc nghiệm 10 câu (student-quiz.html) ---------- */
  function initStudentQuiz() {
    var quizCard = document.querySelector(".quiz-card");
    var qGrid = document.querySelector(".qnum-grid");
    if (!quizCard || !qGrid) return;

    var S = window.THPStore;
    var allQ = S.load("questions");
    var ch1Q = allQ.filter(function (q) { return q.chapter === "ch1"; });
    var questions = (ch1Q.length ? ch1Q : allQ).slice(0, 10);
    var answers = {}; // { idx: "A"|"B"|"C"|"D" }
    var currentIdx = 0;
    var secondsLeft = 15 * 60;
    var timerId = null;

    var pageSub = document.querySelector(".page-default .page-sub");
    var progVal = document.querySelector(".page-default > .prog-row .prog-row__value");
    var progFill = document.querySelector(".page-default > .prog-row .prog-row__fill");
    var qBadge = quizCard.querySelector(".badge");
    var qHeading = quizCard.querySelector(".quiz-card__question");
    var ansList = quizCard.querySelector(".answer-list");
    var explainBox = quizCard.querySelector(".alert");
    var actionsWrap = quizCard.querySelector(".quiz-actions");
    var attemptNote = document.querySelector(".attempt-note");
    var bossAnswered = document.querySelector(".boss__hp-label b");
    var bossFill = document.querySelector(".boss .prog-row__fill");

    function startTimer() {
      if (timerId) clearInterval(timerId);
      timerId = setInterval(function () {
        if (window.location.hash && window.location.hash !== "#") return;
        secondsLeft = Math.max(0, secondsLeft - 1);
        updateSidebarMeta();
        if (secondsLeft === 0) {
          clearInterval(timerId);
          finishQuiz(true);
        }
      }, 1000);
    }

    function formatTime(sec) {
      var m = String(Math.floor(sec / 60)).padStart(2, "0");
      var s = String(sec % 60).padStart(2, "0");
      return m + ":" + s;
    }

    function updateSidebarMeta() {
      var answeredCount = Object.keys(answers).length;
      var total = questions.length;
      var pct = Math.round((answeredCount / total) * 100);
      var attempts = S.load("quizAttempts");
      var nextNo = String(attempts.length + 1).padStart(2, "0");

      if (pageSub) pageSub.textContent = "Câu " + (currentIdx + 1) + "/" + total + " • Đã trả lời " + answeredCount + "/" + total + " câu";
      if (progVal) progVal.textContent = pct + "%";
      if (progFill) progFill.style.width = pct + "%";
      if (bossAnswered) bossAnswered.textContent = String(answeredCount);
      if (bossFill) bossFill.style.width = pct + "%";

      if (attemptNote) {
        attemptNote.innerHTML =
          "<b>Lần làm: " + nextNo + "</b>" +
          "<span>Đã trả lời: " + answeredCount + "/" + total + " câu</span>" +
          '<span>Thời gian còn lại: <span class="mono-sky">' + formatTime(secondsLeft) + "</span></span>" +
          '<a href="#state-before">Xem quy định kiểm tra</a>';
      }
    }

    function renderGrid() {
      qGrid.innerHTML = questions.map(function (q, idx) {
        var picked = answers[idx];
        var cls = "qnum";
        if (picked) {
          cls += picked === q.correct ? " qnum--done" : " qnum--wrong";
        }
        if (idx === currentIdx) cls += " qnum--current";
        return '<button type="button" class="' + cls + '" data-q-jump="' + idx + '">' + (idx + 1) + "</button>";
      }).join("");
    }

    function renderQuestion() {
      var q = questions[currentIdx];
      var picked = answers[currentIdx];
      if (qBadge) qBadge.textContent = "CÂU " + (currentIdx + 1) + " / " + questions.length + " • MỘT ĐÁP ÁN";
      if (qHeading) qHeading.textContent = q.question;

      ansList.innerHTML = ["A", "B", "C", "D"].map(function (letter) {
        var cls = "answer answer--btn";
        if (picked) {
          if (letter === q.correct) cls += " answer--correct";
          else if (letter === picked && picked !== q.correct) cls += " answer--picked-wrong";
        }
        return (
          '<button type="button" class="' + cls + '" data-pick="' + letter + '">' +
            '<span class="answer__letter">' + letter + '.</span> ' + S.esc(q.options[letter] || "") +
          "</button>"
        );
      }).join("");

      if (explainBox) {
        if (!picked) {
          explainBox.hidden = true;
        } else {
          var isRight = picked === q.correct;
          explainBox.hidden = false;
          explainBox.className = "alert " + (isRight ? "alert--success" : "alert--error");
          explainBox.innerHTML =
            '<p class="alert__title">' + (isRight ? "Chính xác!" : "Chưa chính xác (Đáp án đúng: " + q.correct + ")") + "</p>" +
            '<p class="alert__desc">' + S.esc(q.explain) + "</p>";
        }
      }

      if (actionsWrap) {
        var isLast = currentIdx === questions.length - 1;
        actionsWrap.innerHTML =
          '<button type="button" class="btn btn--secondary" data-q-nav="prev"' + (currentIdx === 0 ? " disabled" : "") + '>← Câu trước</button>' +
          (isLast
            ? '<button type="button" class="btn btn--primary" data-q-submit="1">Nộp &amp; xem điểm</button>'
            : '<button type="button" class="btn btn--primary" data-q-nav="next">Câu tiếp theo →</button>' +
              '<button type="button" class="btn btn--outline" data-q-submit="1">Nộp bài sớm</button>');
      }

      renderGrid();
      updateSidebarMeta();
    }

    function finishQuiz(timedOut) {
      if (timerId) clearInterval(timerId);
      var correctCount = 0;
      var wrongs = [];
      questions.forEach(function (q, idx) {
        var picked = answers[idx] || null;
        if (picked === q.correct) correctCount++;
        else wrongs.push({ num: idx + 1, q: q, picked: picked });
      });

      var passed = correctCount >= 7;
      var attempts = S.load("quizAttempts");
      var attemptNo = attempts.length + 1;
      attempts.unshift({
        id: "att-" + Date.now(),
        chapterId: "ch1",
        attemptNo: attemptNo,
        score: correctCount,
        total: questions.length,
        passed: passed,
        date: S.nowDateTime(),
        wrongQuestions: wrongs.map(function (w) { return w.num; })
      });
      S.save("quizAttempts", attempts);

      var s = currentStudent();
      S.pushNotification(
        passed ? "Chúc mừng! Đạt kiểm tra Chương 1 (" + correctCount + "/10)" : "Kết quả kiểm tra Chương 1: " + correctCount + "/10",
        passed ? "Chương 2 • Hệ điều hành & Máy tính đã được mở khóa." : "Ôn lại các câu chưa đúng và thử lại.",
        "student-learning-results.html"
      );
      if (s) S.pushActivity(s.name + " hoàn thành Kiểm tra Chương 1 (" + correctCount + "/10)");

      // Cập nhật màn hình #state-result với dữ liệu thật
      var resState = document.getElementById("state-result");
      if (resState) {
        var eyebrow = resState.querySelector(".page-head__eyebrow");
        var h1 = resState.querySelector(".page-title");
        var sub = resState.querySelector(".page-sub");
        var cards = resState.querySelectorAll(".grid--3 .card");
        var reviewPanel = resState.querySelector(".state-panel");

        if (eyebrow) eyebrow.textContent = "Kết quả kiểm tra • Lần " + String(attemptNo).padStart(2, "0");
        if (h1) h1.textContent = passed ? "Xuất sắc! Bạn đã vượt qua Chương 1" : "Bạn cần thêm một chút ôn tập";
        if (sub) sub.textContent = passed
          ? "Chương 1 • Tin học văn phòng • Đạt yêu cầu (" + correctCount + "/10) — Đã mở khóa Chương 2!"
          : "Chương 1 • Tin học văn phòng • Chưa đạt mức 7/10";

        if (cards[0]) {
          cards[0].querySelector("h2").textContent = correctCount + "/" + questions.length + " điểm";
          cards[0].querySelector("p").textContent = correctCount + " câu đúng • " + (questions.length - correctCount) + " câu chưa đúng";
        }
        if (cards[1]) {
          cards[1].querySelector("h2").textContent = "Mức đạt: 7/10";
          cards[1].querySelector("p").textContent = passed ? "Vượt mức đạt +" + (correctCount - 7) + " điểm" : "Còn thiếu " + (7 - correctCount) + " câu đúng để đạt";
        }
        if (cards[2]) {
          cards[2].querySelector("h2").textContent = passed ? "Chương 2: Đã mở khóa" : "Chương 2: Chưa mở";
          cards[2].querySelector("p").textContent = passed ? "Bạn có thể chuyển sang Hệ điều hành & Máy tính" : "Ôn lại rồi thử sức thêm lần nữa";
        }

        if (reviewPanel) {
          var reviewHtml = wrongs.length
            ? wrongs.slice(0, 3).map(function (w) {
                var pText = w.picked ? ("Bạn chọn " + w.picked + ": " + w.q.options[w.picked]) : "Bạn bỏ trống câu này.";
                return "Câu " + w.num + " • " + w.q.question + "\n" + pText + "\nĐáp án đúng " + w.q.correct + ": " + w.q.options[w.q.correct] + "\n→ " + w.q.explain;
              }).join("\n\n")
            : "Bạn đã trả lời chính xác 100% câu hỏi trong bài kiểm tra Chương 1!";

          reviewPanel.querySelector(".state-panel__title").textContent = wrongs.length ? "Nội dung nên ôn lại (" + wrongs.length + " câu)" : "Hoàn hảo! Không có câu sai";
          reviewPanel.querySelector(".state-panel__body").textContent = reviewHtml;
          var noteEl = reviewPanel.querySelector(".state-panel__note");
          if (noteEl) noteEl.textContent = passed ? "Kết quả đã được lưu tự động vào trang Kết quả học tập và Tổng quan sinh viên." : "Hãy xem kỹ phần giải thích trên trước khi nhấn Làm lại kiểm tra.";
        }
      }

      window.location.hash = timedOut ? "state-timeup" : "state-result";
    }

    function resetQuiz() {
      answers = {};
      currentIdx = 0;
      secondsLeft = 15 * 60;
      window.location.hash = "";
      renderQuestion();
      startTimer();
    }

    ansList.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-pick]");
      if (!btn) return;
      answers[currentIdx] = btn.getAttribute("data-pick");
      renderQuestion();
    });

    qGrid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-q-jump]");
      if (!btn) return;
      currentIdx = Number(btn.getAttribute("data-q-jump"));
      renderQuestion();
    });

    actionsWrap.addEventListener("click", function (e) {
      var nav = e.target.closest("[data-q-nav]");
      if (nav) {
        if (nav.getAttribute("data-q-nav") === "prev" && currentIdx > 0) currentIdx--;
        if (nav.getAttribute("data-q-nav") === "next" && currentIdx < questions.length - 1) currentIdx++;
        renderQuestion();
        return;
      }
      if (e.target.closest("[data-q-submit]")) {
        finishQuiz(false);
      }
    });

    var retryBtn = document.querySelector('#state-result a.btn--primary[href="#"]');
    if (retryBtn) {
      retryBtn.addEventListener("click", function (e) {
        e.preventDefault();
        resetQuiz();
      });
    }

    renderQuestion();
    startTimer();
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!window.THPStore) return;
    var f = fileName();
    if (f.indexOf("student-") === 0) syncTopbarProgress();
    if (f === "student-dashboard.html") initStudentDashboard();
    else if (f === "student-lesson-view.html") initStudentLessonView();
    else if (f === "student-practice-do.html") initStudentPracticeDo();
    else if (f === "student-my-assignments.html") initStudentAssignments();
    else if (f === "student-quiz.html") initStudentQuiz();
  });
})();

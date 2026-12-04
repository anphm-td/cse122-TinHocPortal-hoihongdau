/* ============================================================
   TinHocPortal — app-portal.js
   Tương tác cho: Trang Khách (visitor-*), Cài đặt, Thông báo,
   Tài khoản hub (*-account.html) và Quản trị viên (admin-*).
   ============================================================ */
(function () {
  "use strict";

  function fileName() {
    var p = window.location.pathname.replace(/\\/g, "/");
    return p.split("/").pop() || "index.html";
  }

  /* ---------- 1. Khách: Xem chương trình (visitor-course-overview.html) ---------- */
  function initVisitorCourse() {
    var cards = document.querySelectorAll(".tier-card");
    if (!cards.length) return;

    var chapterLessonsMap = [
      ["Định dạng đoạn văn bản & Styles", "Làm việc với bảng biểu & mục lục tự động", "Mail Merge thư mời hàng loạt", "Hàm điều kiện, biểu đồ Excel & trình chiếu PowerPoint"],
      ["Kiến trúc CPU, RAM và thiết bị ngoại vi", "Hệ thống tệp, thư mục và quản lý lưu trữ", "Tiến trình và điều phối tài nguyên hệ điều hành", "Cài đặt, sao lưu và tối ưu hệ thống"],
      ["Mô hình mạng LAN/WAN và địa chỉ IPv4", "Hệ thống tên miền DNS và định tuyến", "Giao thức Web HTTP/HTTPS và trình duyệt", "Dịch vụ điện toán đám mây & cộng tác trực tuyến"],
      ["Xác thực tài khoản và quản lý mật khẩu mạnh", "Nhận diện lừa đảo trực tuyến (Phishing)", "Mã hóa dữ liệu cơ bản và chứng chỉ số", "Phòng chống mã độc và sao lưu an toàn"],
      ["Phân rã bài toán và biểu diễn bằng lưu đồ", "Cấu trúc rẽ nhánh và biểu thức logic", "Cấu trúc vòng lặp và xử lý danh sách", "Đánh giá độ hiệu quả của thuật toán cơ bản"]
    ];

    cards.forEach(function (card, idx) {
      var head = card.querySelector(".tier-card__head");
      if (!head) return;
      var lessonsBox = card.querySelector(".tier-lessons");
      if (!lessonsBox) {
        lessonsBox = document.createElement("div");
        lessonsBox.className = "tier-lessons";
        lessonsBox.hidden = true;
        var items = chapterLessonsMap[idx] || [];
        lessonsBox.innerHTML = "<ol>" + items.map(function (t, i) {
          return '<li><span class="num">0' + (i + 1) + "</span> " + window.THPStore.esc(t) + "</li>";
        }).join("") + "</ol>";
        card.appendChild(lessonsBox);
      }

      head.style.cursor = "pointer";
      head.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        lessonsBox.hidden = !lessonsBox.hidden;
      });
    });
  }

  /* ---------- 2. Khách: Học thử tương tác (visitor-practice-preview.html) ---------- */
  function initVisitorPracticePreview() {
    var office = document.querySelector(".office--word");
    var panel = document.querySelector(".practice-panel");
    if (!office || !panel) return;

    var steps = panel.querySelectorAll(".pstep");
    var tabs = office.querySelectorAll(".office__tabs span");
    var chips = office.querySelectorAll(".office__chip");
    var docEl = office.querySelector(".office__doc");
    var badge = panel.querySelector(".badge");
    var completed = [false, false];

    function updateUI() {
      var doneCount = completed.filter(Boolean).length;
      if (badge) badge.textContent = "XEM THỬ • " + doneCount + "/2 BƯỚC MỞ";
      steps.forEach(function (st, idx) {
        if (idx > 1) return;
        st.classList.toggle("pstep--done", completed[idx]);
        st.classList.toggle("pstep--current", !completed[idx] && (idx === 0 || completed[idx - 1]));
        var marker = st.querySelector(".pstep__marker");
        if (marker) marker.textContent = completed[idx] ? "✓" : "0" + (idx + 1);
      });
    }

    tabs.forEach(function (tab) {
      tab.style.cursor = "pointer";
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.classList.remove("is-active"); });
        tab.classList.add("is-active");
        if (tab.textContent.indexOf("Thư") !== -1) {
          completed[0] = true;
          updateUI();
          window.THPStore.toast("Hoàn thành bước 1!", "Bạn đã mở thẻ Thư (Mailings) và khởi tạo Start Mail Merge.");
        }
      });
    });

    chips.forEach(function (chip, idx) {
      chip.style.cursor = "pointer";
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("is-active"); });
        chip.classList.add("is-active");
        if (!completed[0]) {
          completed[0] = true;
        } else {
          completed[1] = true;
          if (docEl) {
            docEl.style.boxShadow = "0 0 0 2px #0ea5e9";
          }
          window.THPStore.toast("Hoàn thành phần học thử!", "Đăng ký tài khoản miễn phí để mở khóa 3 bước còn lại và nộp bài.");
        }
        updateUI();
      });
    });

    steps.forEach(function (st, idx) {
      if (idx > 1) return;
      st.style.cursor = "pointer";
      st.addEventListener("click", function () {
        completed[idx] = true;
        if (idx === 1) completed[0] = true;
        updateUI();
        window.THPStore.toast("Đã thử bước 0" + (idx + 1), idx === 1 ? "Bạn đã hoàn thành 2 bước học thử!" : "Nhấp bước 02 hoặc công cụ trên thanh Ribbon để thử tiếp.");
      });
    });

    updateUI();
  }

  /* ---------- 3. Khách: Góp ý chủ đề (visitor-topic-feedback.html) ---------- */
  function initVisitorFeedback() {
    var form = document.querySelector(".feedback-layout form");
    var listWrap = document.querySelector('.feedback-layout aside .stack[style*="gap: var(--sp-3)"]');
    if (!form || !listWrap) return;

    var S = window.THPStore;
    var alertBox = form.querySelector(".alert--success");
    var nameInput = document.getElementById("fb-name");
    var emailInput = document.getElementById("fb-email");
    var topicInput = document.getElementById("fb-topic");
    var reasonInput = document.getElementById("fb-reason");

    // Điền thông tin người dùng nếu đã đăng nhập
    var session = window.THPAuth ? window.THPAuth.getSession() : null;
    if (session) {
      if (nameInput) nameInput.value = session.name;
      if (emailInput) emailInput.value = session.email;
    } else {
      if (topicInput) topicInput.value = "";
      if (reasonInput) reasonInput.value = "";
    }
    if (alertBox) alertBox.hidden = true;

    function badgeCls(st) {
      if (st === "reviewing") return "badge--warning";
      if (st === "noted") return "badge--teal";
      return "badge--info";
    }

    function renderList() {
      var list = S.load("feedbacks");
      listWrap.innerHTML = list.map(function (fb) {
        return (
          '<div class="suggest-item">' +
            '<span class="suggest-item__title">' + S.esc(fb.topic) + '</span>' +
            '<span class="badge ' + badgeCls(fb.status) + '">' + S.esc(fb.statusLabel || "Đã gửi") + '</span>' +
          '</div>'
        );
      }).join("");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = nameInput ? nameInput.value.trim() : "";
      var email = emailInput ? emailInput.value.trim() : "";
      var topic = topicInput ? topicInput.value.trim() : "";
      var reason = reasonInput ? reasonInput.value.trim() : "";
      if (!name || !email || !topic || !reason) {
        S.toast("Thiếu thông tin", "Vui lòng điền đầy đủ các trường góp ý.", "error");
        return;
      }
      var list = S.load("feedbacks");
      list.unshift({
        id: "fb-" + Date.now(),
        name: name,
        email: email,
        topic: topic,
        reason: reason,
        status: "sent",
        statusLabel: "Vừa gửi"
      });
      S.save("feedbacks", list);
      S.pushActivity(name + " gửi góp ý chủ đề: " + topic);
      renderList();

      if (alertBox) {
        alertBox.querySelector(".alert__title").textContent = "Đã gửi góp ý thành công";
        alertBox.querySelector(".alert__desc").textContent = 'Cảm ơn bạn! Chủ đề “' + topic + '” đã được ghi nhận.';
        alertBox.hidden = false;
      }
      if (topicInput) topicInput.value = "";
      if (reasonInput) reasonInput.value = "";
      S.toast("Đã gửi góp ý", 'Chủ đề “' + topic + '” đã được lưu.');
    });

    renderList();
  }

  /* ---------- 4. Cài đặt trải nghiệm (settings.html) ---------- */
  function initSettingsPage() {
    var form = document.querySelector("main form");
    if (!form) return;
    var S = window.THPStore;
    var st = S.load("settings");

    var fDark = form.querySelector('input[name="darkMode"]');
    var fLarge = form.querySelector('input[name="largeFont"]');
    var fGrades = form.querySelector('input[name="notifyGrades"]');
    var fLessons = form.querySelector('input[name="notifyLessons"]');
    var fDeadlines = form.querySelector('input[name="notifyDeadlines"]');

    function applyToInputs(cfg) {
      if (fDark) fDark.checked = !!cfg.darkMode;
      if (fLarge) fLarge.checked = !!cfg.largeFont;
      if (fGrades) fGrades.checked = !!cfg.notifyGrades;
      if (fLessons) fLessons.checked = !!cfg.notifyLessons;
      if (fDeadlines) fDeadlines.checked = !!cfg.notifyDeadlines;
      if (window.THPTheme) {
        window.THPTheme.applyTheme(cfg.darkMode ? "dark" : "light", true);
        window.THPTheme.applyLargeFont(cfg.largeFont, true);
      }
    }

    // Đồng bộ theme hiện tại với settings
    if (window.THPTheme) {
      st.darkMode = window.THPTheme.getSavedTheme() !== "light";
      st.largeFont = window.THPTheme.getSavedLargeFont();
    }
    applyToInputs(st);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var next = {
        darkMode: fDark ? fDark.checked : true,
        largeFont: fLarge ? fLarge.checked : false,
        notifyGrades: fGrades ? fGrades.checked : true,
        notifyLessons: fLessons ? fLessons.checked : true,
        notifyDeadlines: fDeadlines ? fDeadlines.checked : false
      };
      S.save("settings", next);
      applyToInputs(next);
      S.toast("Đã lưu cài đặt trải nghiệm", "Tùy chọn hiển thị và thông báo đã được áp dụng.");
    });

    form.addEventListener("reset", function (e) {
      e.preventDefault();
      var def = Object.assign({}, S.defaults.settings);
      S.save("settings", def);
      applyToInputs(def);
      S.toast("Đã đặt lại mặc định", "Tất cả tùy chọn đã trở về trạng thái ban đầu.", "info");
    });
  }

  /* ---------- 5. Trung tâm thông báo (notifications.html) ---------- */
  function initNotificationsPage() {
    var main = document.querySelector("#main .page-default");
    if (!main) return;
    var S = window.THPStore;

    // Ẩn các khối :target tĩnh để JS điều khiển trực tiếp
    document.querySelectorAll("#state-unread, #state-read, #state-all-read").forEach(function (el) {
      el.remove();
    });

    var filter = "all";
    var listWrap = main.querySelector(".notif-list");
    var filterWrap = main.querySelector(".filter-badges");
    var markAllBtn = main.querySelector(".page-head__actions a");

    function render() {
      var all = S.load("notifications");
      var unread = all.filter(function (n) { return !n.read; });
      var read = all.filter(function (n) { return n.read; });
      var shown = filter === "unread" ? unread : filter === "read" ? read : all;

      if (filterWrap) {
        filterWrap.innerHTML =
          '<button type="button" class="badge ' + (filter === "all" ? "badge--info" : "badge--neutral") + '" data-nf="all">Tất cả • ' + all.length + '</button>' +
          '<button type="button" class="badge ' + (filter === "unread" ? "badge--info" : "badge--neutral") + '" data-nf="unread">Chưa đọc • ' + unread.length + '</button>' +
          '<button type="button" class="badge ' + (filter === "read" ? "badge--info" : "badge--neutral") + '" data-nf="read">Đã đọc • ' + read.length + '</button>';
      }

      if (!listWrap) return;
      if (shown.length === 0) {
        listWrap.innerHTML = '<div class="empty-state"><p class="empty-state__title">Không có thông báo nào trong mục này</p><p class="empty-state__desc">Mọi cập nhật mới sẽ tự động xuất hiện tại đây.</p></div>';
      } else {
        listWrap.innerHTML = shown.map(function (n) {
          return (
            '<article class="notif-item ' + (n.read ? "" : "notif-item--unread") + '" data-nid="' + S.esc(n.id) + '" style="cursor:pointer;">' +
              '<span class="notif-item__dot" aria-hidden="true"></span>' +
              '<div class="notif-item__copy">' +
                '<h2 class="notif-item__title">' + S.esc(n.title) + '</h2>' +
                '<p class="notif-item__meta">' + S.esc(n.meta) + '</p>' +
              '</div>' +
              '<span class="badge ' + (n.read ? "badge--neutral" : "badge--info") + '">' + (n.read ? "Đã đọc" : "Chưa đọc") + '</span>' +
            '</article>'
          );
        }).join("");
      }

      S.syncUnreadBadges();
    }

    if (filterWrap) {
      filterWrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-nf]");
        if (!btn) return;
        filter = btn.getAttribute("data-nf");
        render();
      });
    }

    if (listWrap) {
      listWrap.addEventListener("click", function (e) {
        var card = e.target.closest("[data-nid]");
        if (!card) return;
        var nid = card.getAttribute("data-nid");
        var list = S.load("notifications");
        var item = list.find(function (n) { return n.id === nid; });
        if (item) {
          item.read = !item.read;
          S.save("notifications", list);
          render();
        }
      });
    }

    if (markAllBtn) {
      markAllBtn.addEventListener("click", function (e) {
        e.preventDefault();
        var list = S.load("notifications");
        list.forEach(function (n) { n.read = true; });
        S.save("notifications", list);
        render();
        S.toast("Đã đánh dấu tất cả là đã đọc", "Hộp thư thông báo của bạn đã gọn gàng.");
      });
    }

    render();
  }

  /* ---------- 6. Hub tài khoản (*-account.html) ---------- */
  function initRoleAccountHub() {
    var form = document.querySelector("form.hub-card");
    if (!form || !window.THPAuth) return;
    var session = window.THPAuth.getSession();
    if (!session) return;

    var nameInput = form.querySelector('input[name="fullName"]');
    var emailInput = form.querySelector('input[name="email"]');
    if (nameInput) nameInput.value = session.name;
    if (emailInput) emailInput.value = session.email;

    var metaPs = form.querySelectorAll(".hub-meta p");
    if (metaPs[0]) metaPs[0].textContent = (session.role === "teacher" ? "Giảng viên" : session.role === "admin" ? "Quản trị viên" : "Sinh viên") + " • " + (session.unit || "CSE122");
    if (metaPs[1]) metaPs[1].textContent = "Mã: " + (session.code || "—") + " • Số điện thoại: " + (session.phone || "Chưa cập nhật");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nextName = nameInput ? nameInput.value.trim() : session.name;
      if (nextName.length < 2) return;
      var res = window.THPAuth.updateAccount(session.id, { name: nextName });
      if (res.ok) {
        document.querySelectorAll(".topbar__name, .account-menu__name").forEach(function (el) { el.textContent = nextName; });
        window.THPStore.toast("Đã lưu thông tin tài khoản", "Tên hiển thị đã được cập nhật trên toàn hệ thống.");
      }
    });
  }

  /* ---------- 7. Admin: Tổng quan (admin-dashboard.html) ---------- */
  function initAdminDashboard() {
    if (!window.THPAuth) return;
    var S = window.THPStore;
    var accounts = window.THPAuth.getAccounts();
    var svCount = accounts.filter(function (a) { return a.role === "student"; }).length;
    var gvCount = accounts.filter(function (a) { return a.role === "teacher"; }).length;
    var admCount = accounts.filter(function (a) { return a.role === "admin"; }).length;
    var chapters = S.load("chapters");
    var practices = S.load("practices");
    var openPractices = practices.filter(function (p) { return p.status !== "archived"; }).length;

    var stats = document.querySelectorAll(".grid--4 .stat-card");
    if (stats[0]) {
      stats[0].querySelector(".stat-card__value").textContent = String(accounts.length);
      stats[0].querySelector(".stat-card__meta").textContent = svCount + " SV • " + gvCount + " GV • " + admCount + " Admin";
    }
    if (stats[1]) {
      stats[1].querySelector(".stat-card__value").textContent = String(chapters.length).padStart(2, "0");
    }
    if (stats[2]) {
      stats[2].querySelector(".stat-card__value").textContent = String(practices.length).padStart(2, "0");
      stats[2].querySelector(".stat-card__meta").textContent = openPractices + " đang mở • " + (practices.length - openPractices) + " lưu trữ";
    }

    var actList = document.querySelector(".activity-list");
    if (actList) {
      var acts = S.load("activities");
      actList.innerHTML = acts.slice(0, 6).map(function (a) {
        return (
          '<li class="activity-item">' +
            '<span class="badge badge--neutral">' + S.esc(a.time) + '</span>' +
            '<span class="activity-item__text">' + S.esc(a.text) + '</span>' +
          '</li>'
        );
      }).join("");
    }
  }

  /* ---------- 8. Admin: Cấu hình chương trình (admin-curriculum-config.html) ---------- */
  function initAdminCurriculum() {
    var chapWrap = document.querySelector(".chapter-list");
    var swWrap = document.querySelector(".software-list");
    if (!chapWrap || !swWrap) return;
    var S = window.THPStore;

    function renderChapters() {
      var chapters = S.load("chapters");
      var head = chapWrap.querySelector(".section-heading");
      chapWrap.innerHTML = "";
      if (head) chapWrap.appendChild(head);

      chapters.forEach(function (ch, idx) {
        var row = document.createElement("div");
        row.className = "chapter-item";
        var isDraft = ch.status === "draft";
        row.innerHTML =
          '<span class="chapter-item__num">' + String(idx + 1).padStart(2, "0") + '</span>' +
          '<span class="chapter-item__title">' + S.esc(ch.title) + '</span>' +
          '<button type="button" class="badge ' + (isDraft ? "badge--warning" : "badge--success") + '" data-ch-toggle="' + idx + '" title="Nhấp để đổi trạng thái">' + (isDraft ? "Bản nháp" : "Đang dùng") + '</button>' +
          '<span class="chapter-item__order">' +
            '<button class="order-btn" type="button" data-ch-up="' + idx + '" aria-label="Đưa chương lên">↑</button>' +
            '<button class="order-btn" type="button" data-ch-down="' + idx + '" aria-label="Đưa chương xuống">↓</button>' +
          '</span>';
        chapWrap.appendChild(row);
      });
    }

    function renderSoftware() {
      var list = S.load("software");
      var head = swWrap.querySelector(".section-heading");
      swWrap.innerHTML = "";
      if (head) swWrap.appendChild(head);

      list.forEach(function (sw, idx) {
        var item = document.createElement("div");
        item.className = "software-item";
        var isArchived = sw.status === "archived";
        item.innerHTML =
          '<div class="software-item__head">' +
            '<span class="software-item__name">' + S.esc(sw.name) + '</span>' +
            '<button type="button" class="badge ' + (isArchived ? "badge--neutral" : "badge--success") + '" data-sw-toggle="' + idx + '" title="Nhấp để đổi trạng thái">' + (isArchived ? "Lưu trữ" : "Đang dùng") + '</button>' +
          '</div>' +
          '<p class="software-item__slug">Slug: ' + S.esc(sw.slug) + '</p>';
        swWrap.appendChild(item);
      });

      var addBtn = document.createElement("button");
      addBtn.className = "btn btn--secondary btn--bordered w-full";
      addBtn.type = "button";
      addBtn.textContent = "+ Thêm phần mềm";
      addBtn.addEventListener("click", function () {
        var name = window.prompt("Nhập tên phần mềm mới (ví dụ: Canva, Python):");
        if (!name || !name.trim()) return;
        var slug = name.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");
        var sws = S.load("software");
        sws.push({ id: "sw-" + Date.now(), name: name.trim(), slug: slug || "phan-mem", status: "active" });
        S.save("software", sws);
        S.pushActivity("Admin thêm phần mềm mới: " + name.trim());
        renderSoftware();
        S.toast("Đã thêm phần mềm", name.trim() + " đã có mặt trong danh mục dùng chung.");
      });
      swWrap.appendChild(addBtn);
    }

    chapWrap.addEventListener("click", function (e) {
      var up = e.target.closest("[data-ch-up]");
      var dn = e.target.closest("[data-ch-down]");
      var tg = e.target.closest("[data-ch-toggle]");
      var chapters = S.load("chapters");

      if (up) {
        var i = Number(up.getAttribute("data-ch-up"));
        if (i > 0) {
          var tmp = chapters[i - 1];
          chapters[i - 1] = chapters[i];
          chapters[i] = tmp;
          S.save("chapters", chapters);
          S.pushActivity("Admin thay đổi thứ tự chương học");
          renderChapters();
          S.toast("Đã cập nhật thứ tự chương", "Thứ tự hiển thị mới đã được lưu.");
        }
      } else if (dn) {
        var j = Number(dn.getAttribute("data-ch-down"));
        if (j < chapters.length - 1) {
          var tmp2 = chapters[j + 1];
          chapters[j + 1] = chapters[j];
          chapters[j] = tmp2;
          S.save("chapters", chapters);
          S.pushActivity("Admin thay đổi thứ tự chương học");
          renderChapters();
          S.toast("Đã cập nhật thứ tự chương", "Thứ tự hiển thị mới đã được lưu.");
        }
      } else if (tg) {
        var k = Number(tg.getAttribute("data-ch-toggle"));
        chapters[k].status = chapters[k].status === "draft" ? "active" : "draft";
        S.save("chapters", chapters);
        S.pushActivity("Admin đổi trạng thái " + chapters[k].title);
        renderChapters();
      }
    });

    swWrap.addEventListener("click", function (e) {
      var tg = e.target.closest("[data-sw-toggle]");
      if (!tg) return;
      var i = Number(tg.getAttribute("data-sw-toggle"));
      var sws = S.load("software");
      sws[i].status = sws[i].status === "archived" ? "active" : "archived";
      S.save("software", sws);
      renderSoftware();
      S.toast("Đã cập nhật danh mục phần mềm", sws[i].name + " → " + (sws[i].status === "archived" ? "Lưu trữ" : "Đang dùng"));
    });

    // Nút Thêm chương & Xem lịch sử ở page-head
    var headBtns = document.querySelectorAll(".page-head__actions button");
    if (headBtns[0]) {
      headBtns[0].addEventListener("click", function () {
        var acts = S.load("activities").slice(0, 5).map(function (a) { return "• " + a.time + " — " + a.text; }).join("\n");
        S.toast("Lịch sử thay đổi gần nhất", S.load("activities")[0] ? S.load("activities")[0].text : "Chưa có thay đổi.", "info");
        if (acts) window.alert("Lịch sử cấu hình gần nhất:\n\n" + acts);
      });
    }
    if (headBtns[1]) {
      headBtns[1].addEventListener("click", function () {
        var title = window.prompt("Nhập tên chương mới (ví dụ: Chương 6 • Trí tuệ nhân tạo cơ bản):");
        if (!title || !title.trim()) return;
        var chapters = S.load("chapters");
        chapters.push({
          id: "ch-" + Date.now(),
          num: String(chapters.length + 1).padStart(2, "0"),
          title: title.trim(),
          shortTitle: title.trim(),
          status: "active",
          lessonCount: 4,
          practiceCount: 2
        });
        S.save("chapters", chapters);
        S.pushActivity("Admin thêm " + title.trim());
        renderChapters();
        S.toast("Đã thêm chương mới", title.trim() + " đã được lưu vào chương trình CSE122.");
      });
    }

    // Phân công giảng viên cho lớp
    var selClass = document.getElementById("assign-class");
    var selTeacher = document.getElementById("assign-teacher");
    var scopeEl = document.querySelector(".assign-card__scope");
    var confirmText = document.querySelector("#modal-assign-confirm .modal__text");
    var savedText = document.querySelector("#modal-assign-saved .modal__text");
    var confirmBtn = document.querySelector('#modal-assign-confirm a[href="#modal-assign-saved"]');

    function updateAssignCopy() {
      var clsText = selClass ? selClass.options[selClass.selectedIndex].text.split("•")[0].trim() : "CSE122.01";
      var gvText = selTeacher ? selTeacher.options[selTeacher.selectedIndex].text.split("•")[0].trim() : "Trần Thu Hà";
      if (scopeEl) scopeEl.textContent = "Phạm vi: chỉ lớp " + clsText + ". Điểm và bài nộp hiện có được giữ nguyên.";
      if (confirmText) confirmText.textContent = gvText + " sẽ quản lý lớp " + clsText + ", bao gồm giao bài và chấm bài. Thay đổi không áp dụng cho các lớp khác.";
      if (savedText) savedText.textContent = gvText + " đã được phân công phụ trách lớp " + clsText + ". Bài nộp và kết quả hiện có được giữ nguyên.";
    }

    if (selClass) selClass.addEventListener("change", updateAssignCopy);
    if (selTeacher) selTeacher.addEventListener("change", updateAssignCopy);
    if (confirmBtn) {
      confirmBtn.addEventListener("click", function () {
        var clsKey = selClass ? selClass.value : "cse122-01";
        var clsText = selClass ? selClass.options[selClass.selectedIndex].text.split("•")[0].trim() : "CSE122.01";
        var gvText = selTeacher ? selTeacher.options[selTeacher.selectedIndex].text.split("•")[0].trim() : "Trần Thu Hà";
        var map = S.load("classTeacherMap");
        map[clsKey] = { className: clsText, teacherName: gvText };
        S.save("classTeacherMap", map);
        S.pushActivity("Admin phân công " + gvText + " phụ trách lớp " + clsText);
      });
    }

    renderChapters();
    renderSoftware();
    updateAssignCopy();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var f = fileName();
    if (f === "visitor-course-overview.html") initVisitorCourse();
    else if (f === "visitor-practice-preview.html") initVisitorPracticePreview();
    else if (f === "visitor-topic-feedback.html") initVisitorFeedback();
    else if (f === "settings.html") initSettingsPage();
    else if (f === "notifications.html") initNotificationsPage();
    else if (f === "student-account.html" || f === "teacher-account.html" || f === "admin-account.html") initRoleAccountHub();
    else if (f === "admin-dashboard.html") initAdminDashboard();
    else if (f === "admin-curriculum-config.html") initAdminCurriculum();
  });
})();

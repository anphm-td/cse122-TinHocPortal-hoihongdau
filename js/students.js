/* ============================================================
   TinHocPortal — students.js
   Quản lý nhiều lớp học phần & Danh sách sinh viên đầy đủ cho Giảng viên
   Đồng bộ 2 chiều với THPAuth (Đăng nhập / Đăng ký / Admin) và THPStore.
   ============================================================ */
(function () {
  "use strict";

  var PAGE_SIZE = 8;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initialOf(name) {
    var parts = String(name || "S").trim().split(/\s+/);
    return (parts[parts.length - 1] || "S").charAt(0).toUpperCase();
  }

  function trackingBadge(student) {
    if (student.status === "disabled") {
      return '<span class="badge badge--error">Vô hiệu hóa</span>';
    }
    if (student.trackingType === "support") {
      return '<span class="badge badge--warning">Cần hỗ trợ</span>';
    }
    if (student.trackingType === "pending") {
      return '<span class="badge badge--info">Chờ chấm</span>';
    }
    if (student.trackingType === "done") {
      return '<span class="badge badge--success">Đạt tiến độ</span>';
    }
    return '<span class="badge badge--neutral">Đang học</span>';
  }

  function gpaTone(gpa) {
    if (!gpa || gpa <= 0) return "color: #64748b;";
    if (gpa >= 8.0) return "color: #047857; font-weight: 700;";
    if (gpa >= 6.0) return "color: #0369a1; font-weight: 700;";
    return "color: #be123c; font-weight: 700;";
  }

  function initStudentRoster() {
    var tbody = document.getElementById("students-tbody");
    if (!tbody || !window.THPAuth) return;

    var S = window.THPStore;

    var state = {
      classFilter: "CSE122.01",
      classSearch: "",
      classStatusFilter: "all",
      classGridExpanded: true,
      reqScopeAll: false,
      statusFilter: "all",
      sortBy: "code",
      query: "",
      page: 1
    };

    /* --- Điều khiển nhiều lớp --- */
    var classSelect = document.getElementById("class-select");
    var classSearchInput = document.getElementById("class-search");
    var classFilterSelect = document.getElementById("class-filter");
    var classGridWrap = document.getElementById("class-grid-wrap");
    var classManagerBadge = document.getElementById("class-manager-badge");
    var toggleGridBtn = document.getElementById("btn-toggle-class-grid");
    var activeBar = document.getElementById("class-active-bar");
    var activeInfo = document.getElementById("class-active-info");
    var addSvToActiveClassBtn = document.getElementById("btn-add-sv-to-active-class");
    var editActiveClassBtn = document.getElementById("btn-edit-active-class");
    var deleteActiveClassBtn = document.getElementById("btn-delete-active-class");
    var topbarActiveClass = document.getElementById("topbar-active-class");

    /* --- Thanh mã tham gia lớp & Khối duyệt yêu cầu --- */
    var inviteBar = document.getElementById("class-invite-bar");
    var joinCodeVal = document.getElementById("class-join-code-val");
    var copyJoinCodeBtn = document.getElementById("btn-copy-join-code");
    var regenJoinCodeBtn = document.getElementById("btn-regen-join-code");
    var joinModeSelect = document.getElementById("class-join-mode-select");
    var toggleJoinOpenBtn = document.getElementById("btn-toggle-join-open");
    var joinReqPanel = document.getElementById("class-join-requests-panel");
    var joinReqTitle = document.getElementById("join-req-title");
    var joinReqCountBadge = document.getElementById("join-req-count-badge");
    var joinReqList = document.getElementById("join-req-list");
    var toggleReqScopeBtn = document.getElementById("btn-toggle-req-scope");
    var approveAllReqsBtn = document.getElementById("btn-approve-all-reqs");

    /* --- Modal Xóa lớp --- */
    var delClassModal = document.getElementById("class-delete-modal");
    var delClassText = document.getElementById("class-del-text");
    var confirmDelClassBtn = document.getElementById("btn-confirm-delete-class");
    var closeDelClassBtns = document.querySelectorAll("[data-close-del-class]");

    /* --- Modal Tạo / Sửa lớp --- */
    var classModal = document.getElementById("class-add-modal");
    var openAddClassBtn = document.getElementById("btn-open-add-class");
    var closeClassModalBtns = document.querySelectorAll("[data-close-class-modal]");
    var classForm = document.getElementById("class-form");
    var classModalHeading = document.getElementById("class-modal-heading");
    var classFormError = document.getElementById("class-form-error");
    var editClassIdInput = document.getElementById("edit-class-id");
    var clsCodeInput = document.getElementById("cls-code");
    var clsTermInput = document.getElementById("cls-term");
    var clsNameInput = document.getElementById("cls-name");
    var clsScheduleInput = document.getElementById("cls-schedule");
    var clsRoomInput = document.getElementById("cls-room");
    var clsStatusSelect = document.getElementById("cls-status");
    var clsJoinModeSelect = document.getElementById("cls-join-mode");
    var clsJoinCodeInput = document.getElementById("cls-join-code");
    var clsJoinOpenSelect = document.getElementById("cls-join-open");
    var modalRegenCodeBtn = document.getElementById("btn-modal-regen-code");

    /* --- Điều khiển danh sách sinh viên --- */
    var searchInput = document.getElementById("student-search");
    var statusSelect = document.getElementById("student-status-filter");
    var sortSelect = document.getElementById("student-sort");
    var tableTitle = document.getElementById("class-students-title");
    var tableNote = document.getElementById("class-students-note");
    var paginationEl = document.getElementById("students-pagination");

    var statTotal = document.getElementById("stat-total-students");
    var statTotalDesc = document.getElementById("stat-total-desc");
    var statPending = document.getElementById("stat-pending-count");
    var statSupport = document.getElementById("stat-support-count");
    var statAvgGpa = document.getElementById("stat-avg-gpa");

    /* --- Modal Hồ sơ, Xóa & Thêm sinh viên --- */
    var detailModal = document.getElementById("student-detail-modal");
    var detailBody = document.getElementById("student-detail-body");
    var detailCloseBtns = document.querySelectorAll("[data-close-detail]");

    var delSvModal = document.getElementById("student-delete-modal");
    var delSvText = document.getElementById("sv-del-text");
    var confirmDelSvBtn = document.getElementById("btn-confirm-delete-sv");
    var closeDelSvBtns = document.querySelectorAll("[data-close-del-sv]");
    var pendingDeleteSvId = null;

    var addModal = document.getElementById("student-add-modal");
    var addOpenBtn = document.getElementById("btn-open-add-student");
    var addCloseBtns = document.querySelectorAll("[data-close-add]");
    var addForm = document.getElementById("add-student-form");
    var addError = document.getElementById("add-student-error");
    var addClassSelect = document.getElementById("new-sv-class");
    var addModeTabs = document.querySelectorAll("[data-add-mode]");
    var panelAddExisting = document.getElementById("panel-add-existing");
    var pickSvSearch = document.getElementById("pick-sv-search");
    var pickSvList = document.getElementById("pick-sv-list");
    var confirmAddExistingBtn = document.getElementById("btn-confirm-add-existing");
    var addMode = "existing";
    var pickedIds = new Set();

    function getClasses() {
      if (S) {
        var loaded = S.load("classes");
        if (Array.isArray(loaded)) return loaded;
      }
      return [];
    }

    function saveClasses(list) {
      if (S) S.save("classes", list);
    }

    function getAllStudents() {
      return window.THPAuth.getStudentsByClass("all");
    }

    function classMetrics(clsCode, allStudents) {
      var list = clsCode === "all"
        ? allStudents
        : allStudents.filter(function (s) { return s.unit === clsCode; });
      var pending = list.filter(function (s) { return s.trackingType === "pending"; }).length;
      var support = list.filter(function (s) { return s.trackingType === "support" || (s.gpa > 0 && s.gpa < 6); }).length;
      var graded = list.filter(function (s) { return s.gpa && s.gpa > 0; });
      var avg = graded.length
        ? (graded.reduce(function (sum, s) { return sum + Number(s.gpa); }, 0) / graded.length).toFixed(1)
        : "—";
      return { list: list, count: list.length, pending: pending, support: support, avg: avg };
    }

    function syncAddStudentClassOptions(classes) {
      if (!addClassSelect) return;
      var prev = addClassSelect.value;
      addClassSelect.innerHTML = classes.map(function (c) {
        return '<option value="' + esc(c.code) + '">' + esc(c.code) + (c.room ? " • " + esc(c.room) : "") + "</option>";
      }).join("");
      if (prev && classes.some(function (c) { return c.code === prev; })) {
        addClassSelect.value = prev;
      } else if (state.classFilter !== "all" && classes.some(function (c) { return c.code === state.classFilter; })) {
        addClassSelect.value = state.classFilter;
      }
    }

    function renderClassManager(classes, allStudents) {
      if (classManagerBadge) {
        classManagerBadge.textContent = classes.length + " lớp • " + allStudents.length + " sinh viên";
      }

      syncAddStudentClassOptions(classes);

      // Đồng bộ dropdown chọn nhanh lớp — chỉ hiện đúng tên từng lớp
      if (classSelect) {
        var optsHtml = classes.length
          ? classes.map(function (c) {
              return '<option value="' + esc(c.code) + '">' + esc(c.code) + "</option>";
            }).join("")
          : '<option value="">Chưa có lớp học</option>';
        classSelect.innerHTML = optsHtml;
        classSelect.value = state.classFilter;
      }

      // Lọc danh sách thẻ lớp theo tìm kiếm & trạng thái
      var cq = state.classSearch.trim().toLowerCase();
      var visibleClasses = classes.filter(function (c) {
        var m = classMetrics(c.code, allStudents);
        if (state.classStatusFilter === "active" && c.status === "archived") return false;
        if (state.classStatusFilter === "archived" && c.status !== "archived") return false;
        if (state.classStatusFilter === "pending" && m.pending === 0) return false;
        if (cq) {
          var hay = (c.code + " " + c.name + " " + (c.schedule || "") + " " + (c.room || "") + " " + (c.term || "")).toLowerCase();
          if (hay.indexOf(cq) === -1) return false;
        }
        return true;
      });

      if (classGridWrap) {
        classGridWrap.hidden = !state.classGridExpanded;
        if (state.classGridExpanded) {
          var cardsHtml = "";
          if (!visibleClasses.length) {
            cardsHtml = '<div class="empty-state" style="grid-column: 1 / -1;"><p class="empty-state__title">Không có lớp học phù hợp</p><p class="empty-state__desc">Thử đổi bộ lọc trạng thái hoặc nhấn “+ Tạo lớp mới”.</p></div>';
          } else {
            cardsHtml = visibleClasses.map(function (c) {
              var m = classMetrics(c.code, allStudents);
              var pendingJoinCount = (S && S.getJoinRequests)
                ? S.getJoinRequests(c.code).filter(function (r) { return r && r.status === "pending"; }).length
                : 0;
              var isSel = state.classFilter === c.code;
              var stBadge = c.status === "archived"
                ? '<span class="badge badge--neutral">Lưu trữ</span>'
                : pendingJoinCount > 0
                  ? '<span class="badge badge--warning">' + pendingJoinCount + ' xin vào lớp</span>'
                  : m.pending > 0
                    ? '<span class="badge badge--warning">' + m.pending + ' chờ chấm</span>'
                    : '<span class="badge badge--success">Đang dạy</span>';
              return (
                '<button type="button" class="class-mini-card' + (isSel ? " class-mini-card--active" : "") + '" role="option" aria-selected="' + (isSel ? "true" : "false") + '" data-pick-class="' + esc(c.code) + '">' +
                  '<div class="class-mini-card__top">' +
                    '<span class="class-mini-card__code mono">' + esc(c.code) + "</span>" +
                    stBadge +
                  "</div>" +
                  '<p class="class-mini-card__meta">' + esc([c.schedule, c.room].filter(Boolean).join(" • ") || c.name) + "</p>" +
                  '<div class="class-mini-card__stats">' +
                    '<span><strong>' + m.count + '</strong> SV</span>' +
                    '<span class="mono">Mã <strong>' + esc(c.joinCode || "—") + '</strong></span>' +
                    '<span>TB <strong>' + m.avg + '</strong></span>' +
                  "</div>" +
                "</button>"
              );
            }).join("");
          }
          classGridWrap.innerHTML = cardsHtml;
        }
      }

      // Thanh thông tin lớp đang chọn
      var activeCls = classes.find(function (c) { return c.code === state.classFilter; });
      if (topbarActiveClass) {
        topbarActiveClass.textContent = activeCls ? "LỚP " + activeCls.code : "TẤT CẢ (" + classes.length + " LỚP)";
      }
      if (activeBar && activeInfo) {
        if (activeCls) {
          activeBar.hidden = false;
          activeInfo.innerHTML =
            '<span class="badge badge--info mono">' + esc(activeCls.code) + "</span>" +
            '<span><strong>' + esc(activeCls.name) + "</strong></span>";
        } else {
          activeBar.hidden = true;
        }
      }

      renderInviteBar(activeCls);
      renderJoinRequests(activeCls);
    }

    function renderInviteBar(activeCls) {
      if (!inviteBar) return;
      if (!activeCls) {
        inviteBar.hidden = true;
        return;
      }
      inviteBar.hidden = false;
      var isArchived = activeCls.status === "archived";
      var isOpen = !isArchived && activeCls.joinOpen !== false;
      if (joinCodeVal) joinCodeVal.textContent = activeCls.joinCode || "—";
      if (joinModeSelect) {
        joinModeSelect.value = activeCls.joinMode === "approval" ? "approval" : "auto";
        joinModeSelect.disabled = isArchived;
      }
      if (toggleJoinOpenBtn) {
        toggleJoinOpenBtn.disabled = isArchived;
        toggleJoinOpenBtn.textContent = isArchived
          ? "Lớp đã lưu trữ"
          : (isOpen ? "Đang mở tham gia" : "Đang khóa tham gia");
        toggleJoinOpenBtn.classList.toggle("is-join-open", isOpen);
        toggleJoinOpenBtn.classList.toggle("is-join-closed", !isOpen);
      }
      if (regenJoinCodeBtn) regenJoinCodeBtn.disabled = isArchived;
    }

    function renderJoinRequests(activeCls) {
      if (!joinReqPanel || !joinReqList || !S || typeof S.getJoinRequests !== "function") return;
      var allPending = S.getJoinRequests("all").filter(function (r) { return r && r.status === "pending"; });
      if (!allPending.length) {
        joinReqPanel.hidden = true;
        return;
      }

      var activeCode = activeCls ? activeCls.code : "";
      var classPending = activeCode
        ? allPending.filter(function (r) { return String(r.classCode || "").toUpperCase() === String(activeCode).toUpperCase(); })
        : allPending;

      var showingAll = state.reqScopeAll || classPending.length === 0;
      var visible = showingAll ? allPending : classPending;

      joinReqPanel.hidden = false;
      if (joinReqTitle) {
        joinReqTitle.textContent = showingAll
          ? "Yêu cầu tham gia lớp chờ duyệt (Tất cả các lớp)"
          : ("Yêu cầu tham gia lớp " + activeCode + " chờ duyệt");
      }
      if (joinReqCountBadge) {
        joinReqCountBadge.textContent = visible.length + " chờ duyệt";
      }
      if (toggleReqScopeBtn) {
        if (classPending.length === 0 || allPending.length === classPending.length) {
          toggleReqScopeBtn.hidden = true;
        } else {
          toggleReqScopeBtn.hidden = false;
          toggleReqScopeBtn.textContent = state.reqScopeAll
            ? ("Chỉ xem lớp " + activeCode + " (" + classPending.length + ")")
            : ("Xem tất cả các lớp (" + allPending.length + ")");
        }
      }
      if (approveAllReqsBtn) {
        approveAllReqsBtn.hidden = visible.length < 2;
        approveAllReqsBtn.textContent = "Duyệt tất cả (" + visible.length + ")";
      }

      joinReqList.innerHTML = visible.map(function (req) {
        var fromLabel = req.currentUnit && req.currentUnit !== "Chưa phân lớp"
          ? ("Đang ở " + req.currentUnit)
          : "Chưa phân lớp";
        return (
          '<div class="join-req-item">' +
            '<div class="join-req-item__left">' +
              '<span class="student-cell__avatar" aria-hidden="true">' + esc(initialOf(req.studentName)) + '</span>' +
              '<div class="join-req-item__info">' +
                '<div class="join-req-item__title">' +
                  '<strong>' + esc(req.studentName) + '</strong>' +
                  '<span class="mono join-req-item__code">' + esc(req.studentCode || "SV") + '</span>' +
                  '<span class="badge badge--info mono">→ ' + esc(req.classCode) + '</span>' +
                '</div>' +
                '<p class="join-req-item__meta">' + esc(req.studentEmail) + ' • ' + esc(fromLabel) + ' • Gửi lúc ' + esc(req.createdAt || "") + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="join-req-item__actions">' +
              '<button type="button" class="btn btn--primary btn--sm" data-approve-req="' + esc(req.id) + '">Chấp nhận</button>' +
              '<button type="button" class="btn btn--danger btn--sm" data-reject-req="' + esc(req.id) + '">Từ chối</button>' +
            '</div>' +
          '</div>'
        );
      }).join("");
    }

    function updateStats(classStudents, activeCls) {
      var pending = classStudents.filter(function (s) { return s.trackingType === "pending"; }).length;
      var support = classStudents.filter(function (s) { return s.trackingType === "support" || (s.gpa > 0 && s.gpa < 6); }).length;
      var graded = classStudents.filter(function (s) { return s.gpa && s.gpa > 0; });
      var avg = graded.length
        ? (graded.reduce(function (sum, s) { return sum + Number(s.gpa); }, 0) / graded.length).toFixed(1)
        : "—";

      if (statTotal) statTotal.textContent = classStudents.length + " sinh viên";
      if (statTotalDesc) {
        statTotalDesc.textContent = activeCls
          ? activeCls.code + (activeCls.room ? " • " + activeCls.room : " • Tin học đại cương")
          : "Toàn bộ các lớp CSE122 đang phụ trách";
      }
      if (statPending) statPending.textContent = pending + " bài chờ chấm";
      if (statSupport) statSupport.textContent = support + " cần hỗ trợ";
      if (statAvgGpa) statAvgGpa.textContent = avg + " / 10";
    }

    function applyFilterAndSort(classStudents) {
      var q = state.query.trim().toLowerCase();
      var filtered = classStudents.filter(function (s) {
        if (state.statusFilter === "pending" && s.trackingType !== "pending") return false;
        if (state.statusFilter === "support" && s.trackingType !== "support" && !(s.gpa > 0 && s.gpa < 6)) return false;
        if (state.statusFilter === "done" && s.trackingType !== "done") return false;
        if (state.statusFilter === "disabled" && s.status !== "disabled") return false;
        if (q) {
          var hay = (s.name + " " + (s.code || "") + " " + s.email + " " + (s.phone || "") + " " + (s.tracking || "")).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      filtered.sort(function (a, b) {
        if (state.sortBy === "name") return String(a.name).localeCompare(String(b.name), "vi");
        if (state.sortBy === "gpa-desc") return (Number(b.gpa) || 0) - (Number(a.gpa) || 0);
        if (state.sortBy === "gpa-asc") return (Number(a.gpa) || 0) - (Number(b.gpa) || 0);
        return String(a.code || "").localeCompare(String(b.code || ""));
      });

      return filtered;
    }

    function renderPagination(totalPages) {
      if (!paginationEl) return;
      if (totalPages <= 1) {
        paginationEl.innerHTML = "";
        return;
      }
      var html = "";
      html += '<button class="pagination__page" type="button" data-page="' + Math.max(1, state.page - 1) + '"' + (state.page === 1 ? " disabled" : "") + ' aria-label="Trang trước">‹</button>';
      for (var p = 1; p <= totalPages; p++) {
        html += '<button class="pagination__page' + (p === state.page ? " pagination__page--active" : "") + '" type="button" data-page="' + p + '">' + p + "</button>";
      }
      html += '<button class="pagination__page" type="button" data-page="' + Math.min(totalPages, state.page + 1) + '"' + (state.page === totalPages ? " disabled" : "") + ' aria-label="Trang sau">›</button>';
      paginationEl.innerHTML = html;
    }

    function render() {
      var classes = getClasses();
      var allStudents = getAllStudents();

      if (!classes.some(function (c) { return c.code === state.classFilter; })) {
        state.classFilter = classes.length ? classes[0].code : "";
      }

      renderClassManager(classes, allStudents);

      var activeCls = classes.find(function (c) { return c.code === state.classFilter; }) || null;
      var classStudents = state.classFilter
        ? allStudents.filter(function (s) { return s.unit === state.classFilter; })
        : [];

      updateStats(classStudents, activeCls);

      if (tableTitle) {
        tableTitle.textContent = state.classFilter
          ? "Danh sách sinh viên lớp " + state.classFilter + " (" + classStudents.length + ")"
          : "Chưa có lớp học nào";
      }

      var filtered = applyFilterAndSort(classStudents);
      var totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
      if (state.page > totalPages) state.page = totalPages;

      var start = (state.page - 1) * PAGE_SIZE;
      var pageItems = filtered.slice(start, start + PAGE_SIZE);

      if (pageItems.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding: 28px; color: #64748b;">Chưa có sinh viên phù hợp trong lớp này. Nhấn “+ Thêm sinh viên” để bổ sung.</td></tr>';
      } else {
        tbody.innerHTML = pageItems.map(function (s) {
          var pct = Math.max(0, Math.min(100, Number(s.progress) || 0));
          var gpaStr = s.gpa && s.gpa > 0 ? Number(s.gpa).toFixed(1) : "—";
          return (
            "<tr>" +
              '<td data-label="Mã SV"><span class="mono" style="color:#0369a1; font-weight:600;">' + esc(s.code || "—") + "</span></td>" +
              '<td data-label="Sinh viên">' +
                '<div class="student-cell">' +
                  '<span class="student-cell__avatar" aria-hidden="true">' + esc(initialOf(s.name)) + "</span>" +
                  '<div class="user-cell">' +
                    '<span class="user-cell__name">' + esc(s.name) + "</span>" +
                    '<span class="user-cell__email">' + esc(s.email) + "</span>" +
                  "</div>" +
                "</div>" +
              "</td>" +
              '<td data-label="Lớp"><span class="mono">' + esc(s.unit || "CSE122.01") + "</span></td>" +
              '<td data-label="Tiến độ">' +
                '<div class="mini-prog">' +
                  '<div class="mini-prog__track"><span class="mini-prog__fill" style="width:' + pct + '%;"></span></div>' +
                  '<span class="mono mini-prog__label">' + pct + "%</span>" +
                "</div>" +
              "</td>" +
              '<td data-label="Điểm TB"><span class="mono" style="' + gpaTone(s.gpa) + '">' + gpaStr + "</span></td>" +
              '<td data-label="Theo dõi">' +
                '<div class="student-track">' +
                  trackingBadge(s) +
                  '<span class="student-track__note">' + esc(s.tracking || "Đang theo học") + "</span>" +
                "</div>" +
              "</td>" +
              '<td data-label="Thao tác">' +
                '<span class="table-actions">' +
                  '<button type="button" class="table-action-link" data-view-student="' + esc(s.id) + '">Hồ sơ</button>' +
                  '<span aria-hidden="true">•</span>' +
                  '<a href="' + esc(s.actionHref || "teacher-grading.html") + '">' + esc(s.actionLabel || "Xem bài") + "</a>" +
                  (state.classFilter !== "all"
                    ? '<span aria-hidden="true">•</span><button type="button" class="table-action-link" data-remove-student="' + esc(s.id) + '">Gỡ lớp</button>'
                    : "") +
                  '<span aria-hidden="true">•</span>' +
                  '<button type="button" class="table-action-link table-action-link--danger" data-delete-student="' + esc(s.id) + '">Xóa</button>' +
                "</span>" +
              "</td>" +
            "</tr>"
          );
        }).join("");
      }

      if (tableNote) {
        if (filtered.length === 0) {
          tableNote.textContent = "0 sinh viên khớp bộ lọc (Tổng sĩ số: " + classStudents.length + " sinh viên).";
        } else {
          tableNote.textContent = "Hiển thị " + (start + 1) + "–" + Math.min(start + PAGE_SIZE, filtered.length) + " trên " + filtered.length + " sinh viên phù hợp.";
        }
      }

      renderPagination(totalPages);
    }

    function openClassModal(editingClass) {
      if (!classModal) return;
      if (classFormError) classFormError.hidden = true;
      if (editingClass) {
        if (classModalHeading) classModalHeading.textContent = "Chỉnh sửa lớp " + editingClass.code;
        if (editClassIdInput) editClassIdInput.value = editingClass.id;
        if (clsCodeInput) { clsCodeInput.value = editingClass.code; clsCodeInput.readOnly = true; }
        if (clsTermInput) clsTermInput.value = editingClass.term || "HK1 2026–2027";
        if (clsNameInput) clsNameInput.value = editingClass.name || "";
        if (clsScheduleInput) clsScheduleInput.value = editingClass.schedule || "";
        if (clsRoomInput) clsRoomInput.value = editingClass.room || "";
        if (clsStatusSelect) clsStatusSelect.value = editingClass.status || "active";
        if (clsJoinModeSelect) clsJoinModeSelect.value = editingClass.joinMode === "approval" ? "approval" : "auto";
        if (clsJoinCodeInput) clsJoinCodeInput.value = editingClass.joinCode || (S && S.generateJoinCode ? S.generateJoinCode(getClasses()) : "THP-NEW1");
        if (clsJoinOpenSelect) clsJoinOpenSelect.value = editingClass.joinOpen === false ? "closed" : "open";
      } else {
        if (classModalHeading) classModalHeading.textContent = "Tạo lớp học phần mới";
        if (editClassIdInput) editClassIdInput.value = "";
        if (clsCodeInput) { clsCodeInput.value = ""; clsCodeInput.readOnly = false; }
        if (clsTermInput) clsTermInput.value = "HK1 2026–2027";
        if (clsNameInput) clsNameInput.value = "";
        if (clsScheduleInput) clsScheduleInput.value = "";
        if (clsRoomInput) clsRoomInput.value = "";
        if (clsStatusSelect) clsStatusSelect.value = "active";
        if (clsJoinModeSelect) clsJoinModeSelect.value = "auto";
        if (clsJoinCodeInput) clsJoinCodeInput.value = (S && S.generateJoinCode) ? S.generateJoinCode(getClasses()) : "THP-NEW1";
        if (clsJoinOpenSelect) clsJoinOpenSelect.value = "open";
      }
      classModal.classList.add("is-open");
      if (clsCodeInput && !editingClass) clsCodeInput.focus();
    }

    function closeClassModal() {
      if (classModal) classModal.classList.remove("is-open");
    }

    function openDeleteClassModal() {
      if (!delClassModal) return;
      var cur = getClasses().find(function (c) { return c.code === state.classFilter; });
      if (!cur) return;
      var svInClass = getAllStudents().filter(function (s) { return s.unit === cur.code; }).length;
      if (delClassText) {
        delClassText.textContent = svInClass > 0
          ? "Bạn chắc chắn muốn xóa lớp " + cur.code + " (" + cur.name + ")? " + svInClass + " sinh viên thuộc lớp này vẫn được giữ tài khoản và chuyển sang trạng thái Chưa phân lớp."
          : "Bạn chắc chắn muốn xóa lớp " + cur.code + " (" + cur.name + ") khỏi danh mục lớp phụ trách?";
      }
      delClassModal.classList.add("is-open");
    }

    function closeDeleteClassModal() {
      if (delClassModal) delClassModal.classList.remove("is-open");
    }

    function openDetailModal(studentId) {
      var s = window.THPAuth.findById(studentId);
      if (!s || !detailModal || !detailBody) return;
      var lessons = Number(s.completedLessons) || 0;
      var pct = Number(s.progress) || 0;
      var gpaStr = s.gpa && s.gpa > 0 ? Number(s.gpa).toFixed(1) + " / 10" : "Chưa có điểm";
      detailBody.innerHTML =
        '<div class="profile-identity">' +
          '<span class="profile-avatar" aria-hidden="true">' + esc(initialOf(s.name)) + "</span>" +
          '<div class="profile-identity__copy">' +
            '<p class="profile-identity__name">' + esc(s.name) + "</p>" +
            '<span class="badge badge--info">' + esc(s.code || "SV") + " • " + esc(s.unit || "CSE122.01") + "</span>" +
          "</div>" +
        "</div>" +
        '<div class="student-detail-grid">' +
          '<div class="student-detail-box"><span class="student-detail-box__label">Email</span><strong>' + esc(s.email) + "</strong></div>" +
          '<div class="student-detail-box"><span class="student-detail-box__label">Số điện thoại</span><strong>' + esc(s.phone || "Chưa cập nhật") + "</strong></div>" +
          '<div class="student-detail-box"><span class="student-detail-box__label">Điểm trung bình</span><strong class="mono">' + gpaStr + "</strong></div>" +
          '<div class="student-detail-box"><span class="student-detail-box__label">Tiến độ bài giảng</span><strong class="mono">' + lessons + "/31 bài (" + pct + "%)</strong></div>" +
        "</div>" +
        '<div class="alert alert--info" role="note">' +
          '<p class="alert__title">Ghi nhận học tập gần nhất</p>' +
          '<p class="alert__desc">' + esc(s.tracking || "Đang theo học ổn định") + "</p>" +
        "</div>" +
        '<div class="modal__actions">' +
          '<a class="btn btn--secondary" href="teacher-analysis.html">Xem phân tích lớp</a>' +
          '<a class="btn btn--primary" href="teacher-grading.html">Mở chấm bài</a>' +
        "</div>";
      detailModal.classList.add("is-open");
    }

    function closeDetailModal() {
      if (detailModal) detailModal.classList.remove("is-open");
    }

    function openDeleteStudentModal(studentId) {
      var sv = window.THPAuth.findById(studentId);
      if (!sv || !delSvModal) return;
      pendingDeleteSvId = sv.id;
      if (delSvText) {
        delSvText.textContent = "Bạn chắc chắn muốn xóa sinh viên " + sv.name + " (" + (sv.code || sv.email) + " • " + (sv.unit || "Chưa phân lớp") + ") khỏi danh sách lớp và hệ thống?";
      }
      delSvModal.classList.add("is-open");
    }

    function closeDeleteStudentModal() {
      pendingDeleteSvId = null;
      if (delSvModal) delSvModal.classList.remove("is-open");
    }

    function setAddMode(mode) {
      addMode = mode === "new" ? "new" : "existing";
      addModeTabs.forEach(function (tab) {
        var active = tab.getAttribute("data-add-mode") === addMode;
        tab.classList.toggle("is-on", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (panelAddExisting) panelAddExisting.hidden = addMode !== "existing";
      if (addForm) addForm.hidden = addMode !== "new";
      if (addError) addError.hidden = true;
      if (addMode === "existing") renderPickStudentsList();
    }

    function renderPickStudentsList() {
      if (!pickSvList) return;
      var targetClass = addClassSelect ? addClassSelect.value : "";
      var q = (pickSvSearch ? pickSvSearch.value : "").trim().toLowerCase();
      var candidates = getAllStudents().filter(function (sv) {
        if (targetClass && sv.unit === targetClass) return false;
        if (q) {
          var hay = (sv.name + " " + (sv.code || "") + " " + sv.email + " " + (sv.unit || "")).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      // Ưu tiên sinh viên "Chưa phân lớp" lên đầu
      candidates.sort(function (a, b) {
        var aUn = !a.unit || a.unit === "Chưa phân lớp" ? 0 : 1;
        var bUn = !b.unit || b.unit === "Chưa phân lớp" ? 0 : 1;
        if (aUn !== bUn) return aUn - bUn;
        return String(a.code || "").localeCompare(String(b.code || ""));
      });

      if (!candidates.length) {
        pickSvList.innerHTML = '<div class="empty-state"><p class="empty-state__title">Không có sinh viên khả dụng</p><p class="empty-state__desc">Tất cả sinh viên phù hợp đã có mặt trong lớp ' + esc(targetClass) + ' hoặc bạn có thể chuyển sang tab “Tạo sinh viên mới”.</p></div>';
      } else {
        pickSvList.innerHTML = candidates.map(function (sv) {
          var checked = pickedIds.has(sv.id);
          var unitLabel = !sv.unit || sv.unit === "Chưa phân lớp" ? "Chưa phân lớp" : "Đang ở " + sv.unit;
          return (
            '<label class="pick-sv-row' + (checked ? " pick-sv-row--checked" : "") + '">' +
              '<input type="checkbox" value="' + esc(sv.id) + '"' + (checked ? " checked" : "") + ">" +
              '<div class="pick-sv-row__info">' +
                '<span class="pick-sv-row__name">' + esc(sv.name) + ' <span class="mono" style="color: var(--c-primary-hover);">(' + esc(sv.code || "SV") + ")</span></span>" +
                '<span class="pick-sv-row__meta">' + esc(sv.email) + "</span>" +
              "</div>" +
              '<span class="badge ' + (unitLabel === "Chưa phân lớp" ? "badge--warning" : "badge--neutral") + '">' + esc(unitLabel) + "</span>" +
            "</label>"
          );
        }).join("");
      }

      if (confirmAddExistingBtn) {
        var count = pickedIds.size;
        confirmAddExistingBtn.textContent = count > 0
          ? "Thêm " + count + " sinh viên vào " + (targetClass || "lớp")
          : "Thêm vào " + (targetClass || "lớp");
        confirmAddExistingBtn.disabled = count === 0 || !targetClass;
      }
    }

    function openAddModal(defaultMode) {
      if (!addModal) return;
      var classes = getClasses();
      if (!classes.length) {
        if (S) S.toast("Chưa có lớp học nào", "Vui lòng tạo ít nhất 1 lớp học trước khi thêm sinh viên.", "warning");
        openClassModal(null);
        return;
      }
      pickedIds.clear();
      if (pickSvSearch) pickSvSearch.value = "";
      if (addError) addError.hidden = true;
      syncAddStudentClassOptions(classes);
      if (addClassSelect && state.classFilter !== "all") {
        addClassSelect.value = state.classFilter;
      }
      setAddMode(defaultMode || "existing");
      addModal.classList.add("is-open");
    }

    function closeAddModal() {
      if (addModal) addModal.classList.remove("is-open");
    }

    /* --- Sự kiện quản lý lớp --- */
    if (classSelect) {
      classSelect.addEventListener("change", function () {
        state.classFilter = classSelect.value;
        state.page = 1;
        render();
      });
    }

    if (classSearchInput) {
      classSearchInput.addEventListener("input", function () {
        state.classSearch = classSearchInput.value;
        render();
      });
    }

    if (classFilterSelect) {
      classFilterSelect.addEventListener("change", function () {
        state.classStatusFilter = classFilterSelect.value;
        render();
      });
    }

    if (classGridWrap) {
      classGridWrap.addEventListener("click", function (e) {
        var card = e.target.closest("[data-pick-class]");
        if (!card) return;
        state.classFilter = card.getAttribute("data-pick-class");
        state.page = 1;
        render();
      });
    }

    if (toggleGridBtn) {
      toggleGridBtn.addEventListener("click", function () {
        state.classGridExpanded = !state.classGridExpanded;
        toggleGridBtn.textContent = state.classGridExpanded ? "Thu gọn thẻ lớp" : "Mở rộng thẻ lớp";
        toggleGridBtn.setAttribute("aria-expanded", state.classGridExpanded ? "true" : "false");
        render();
      });
    }

    if (openAddClassBtn) {
      openAddClassBtn.addEventListener("click", function () { openClassModal(null); });
    }

    if (editActiveClassBtn) {
      editActiveClassBtn.addEventListener("click", function () {
        var cur = getClasses().find(function (c) { return c.code === state.classFilter; });
        if (cur) openClassModal(cur);
      });
    }

    if (deleteActiveClassBtn) {
      deleteActiveClassBtn.addEventListener("click", openDeleteClassModal);
    }

    closeDelClassBtns.forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        closeDeleteClassModal();
      });
    });

    if (confirmDelClassBtn) {
      confirmDelClassBtn.addEventListener("click", function () {
        var classes = getClasses();
        var target = classes.find(function (c) { return c.code === state.classFilter; });
        if (!target) return;

        var remaining = classes.filter(function (c) { return c.id !== target.id; });
        saveClasses(remaining);

        // Giữ nguyên tài khoản sinh viên, chuyển lớp sang "Chưa phân lớp"
        var allStudents = getAllStudents();
        allStudents.forEach(function (sv) {
          if (sv.unit === target.code) {
            window.THPAuth.updateAccount(sv.id, { unit: "Chưa phân lớp" });
          }
        });

        // Dọn yêu cầu chờ duyệt thuộc lớp đã xóa
        if (S && typeof S.getJoinRequests === "function") {
          var nextReqs = S.getJoinRequests("all").filter(function (r) {
            return !(r && String(r.classCode || "").toUpperCase() === String(target.code).toUpperCase() && r.status === "pending");
          });
          S.save("classJoinRequests", nextReqs);
        }

        state.classFilter = remaining.length ? remaining[0].code : "";
        state.page = 1;
        closeDeleteClassModal();
        render();

        if (S) {
          S.pushActivity("Giảng viên đã xóa lớp " + target.code);
          S.toast("Đã xóa lớp " + target.code, "Danh sách lớp đã được cập nhật.", "info");
        }
      });
    }

    closeClassModalBtns.forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        closeClassModal();
      });
    });

    if (classForm) {
      classForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (classFormError) classFormError.hidden = true;
        var editId = editClassIdInput ? editClassIdInput.value : "";
        var code = (clsCodeInput ? clsCodeInput.value : "").trim().toUpperCase();
        var name = (clsNameInput ? clsNameInput.value : "").trim();
        var term = (clsTermInput ? clsTermInput.value : "").trim() || "HK1 2026–2027";
        var schedule = (clsScheduleInput ? clsScheduleInput.value : "").trim();
        var room = (clsRoomInput ? clsRoomInput.value : "").trim();
        var status = clsStatusSelect ? clsStatusSelect.value : "active";
        var joinMode = clsJoinModeSelect && clsJoinModeSelect.value === "approval" ? "approval" : "auto";
        var joinOpen = status === "archived" ? false : !(clsJoinOpenSelect && clsJoinOpenSelect.value === "closed");
        var joinCode = (clsJoinCodeInput ? clsJoinCodeInput.value : "").trim().toUpperCase();

        if (!code || !name) {
          if (classFormError) {
            classFormError.querySelector(".alert__desc").textContent = "Vui lòng nhập đầy đủ Mã lớp và Tên lớp.";
            classFormError.hidden = false;
          }
          return;
        }

        var classes = getClasses();
        if (!joinCode) {
          joinCode = (S && S.generateJoinCode) ? S.generateJoinCode(classes) : "THP-" + String(Date.now()).slice(-4);
        }
        if (editId) {
          var idx = classes.findIndex(function (c) { return c.id === editId; });
          if (idx !== -1) {
            classes[idx] = Object.assign({}, classes[idx], {
              name: name, term: term, schedule: schedule, room: room, status: status,
              joinMode: joinMode, joinOpen: joinOpen, joinCode: joinCode
            });
          }
        } else {
          if (classes.some(function (c) { return c.code.toUpperCase() === code; })) {
            if (classFormError) {
              classFormError.querySelector(".alert__desc").textContent = "Mã lớp " + code + " đã tồn tại.";
              classFormError.hidden = false;
            }
            return;
          }
          classes.unshift({
            id: "cls-" + Date.now(),
            code: code,
            name: name,
            schedule: schedule || "Chưa xếp lịch",
            room: room || "Đang cập nhật",
            term: term,
            status: status,
            joinCode: joinCode,
            joinMode: joinMode,
            joinOpen: joinOpen
          });
          // Ghi nhận giảng viên phụ trách cho lớp mới
          if (S && window.THPAuth && typeof window.THPAuth.getSession === "function") {
            var sess = window.THPAuth.getSession();
            if (sess && sess.role === "teacher") {
              var ctMap = S.load("classTeacherMap") || {};
              var mapKey = code.toLowerCase().replace(/[^a-z0-9]+/g, "-");
              ctMap[mapKey] = { className: code, teacherId: sess.id, teacherName: sess.name, teacherEmail: sess.email };
              S.save("classTeacherMap", ctMap);
            }
          }
        }

        saveClasses(classes);
        if (S) {
          S.pushActivity("Giảng viên " + (editId ? "cập nhật" : "tạo mới") + " lớp " + code);
          S.toast(
            editId ? "Đã cập nhật lớp " + code : "Đã tạo lớp mới " + code,
            "Mã tham gia: " + joinCode + " • " + (joinMode === "approval" ? "Chờ duyệt" : "Vào ngay bằng mã")
          );
        }
        state.classFilter = code;
        state.page = 1;
        closeClassModal();
        render();
      });
    }

    /* --- Sự kiện quản lý mã tham gia lớp & duyệt yêu cầu --- */
    if (modalRegenCodeBtn && clsJoinCodeInput) {
      modalRegenCodeBtn.addEventListener("click", function () {
        if (S && S.generateJoinCode) {
          clsJoinCodeInput.value = S.generateJoinCode(getClasses());
        }
      });
    }

    function updateActiveClassInvite(patch, toastTitle, toastDesc) {
      var classes = getClasses();
      var idx = classes.findIndex(function (c) { return c.code === state.classFilter; });
      if (idx === -1) return null;
      classes[idx] = Object.assign({}, classes[idx], patch);
      saveClasses(classes);
      render();
      if (S && toastTitle) S.toast(toastTitle, toastDesc || "");
      return classes[idx];
    }

    if (copyJoinCodeBtn) {
      copyJoinCodeBtn.addEventListener("click", function () {
        var cur = getClasses().find(function (c) { return c.code === state.classFilter; });
        if (!cur || !cur.joinCode) return;
        var codeText = cur.joinCode;
        var done = function () {
          if (S) S.toast("Đã sao chép mã tham gia", "Mã " + codeText + " của lớp " + cur.code + " đã sẵn sàng gửi sinh viên.");
        };
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(codeText).then(done).catch(done);
        } else {
          try {
            var ta = document.createElement("textarea");
            ta.value = codeText;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
          } catch (e) {}
          done();
        }
      });
    }

    if (regenJoinCodeBtn) {
      regenJoinCodeBtn.addEventListener("click", function () {
        var classes = getClasses();
        var cur = classes.find(function (c) { return c.code === state.classFilter; });
        if (!cur || cur.status === "archived") return;
        var nextCode = (S && S.generateJoinCode) ? S.generateJoinCode(classes) : "THP-" + String(Date.now()).slice(-4);
        updateActiveClassInvite(
          { joinCode: nextCode },
          "Đã đổi mã tham gia lớp " + cur.code,
          "Mã mới: " + nextCode + " (mã cũ " + cur.joinCode + " đã hết hiệu lực)."
        );
        if (S) S.pushActivity("Giảng viên đổi mã mời lớp " + cur.code + " sang " + nextCode);
      });
    }

    if (joinModeSelect) {
      joinModeSelect.addEventListener("change", function () {
        var mode = joinModeSelect.value === "approval" ? "approval" : "auto";
        var cur = getClasses().find(function (c) { return c.code === state.classFilter; });
        if (!cur) return;
        updateActiveClassInvite(
          { joinMode: mode },
          "Đã cập nhật chế độ duyệt lớp " + cur.code,
          mode === "approval"
            ? "Sinh viên nhập mã sẽ gửi yêu cầu chờ giảng viên phê duyệt."
            : "Sinh viên nhập đúng mã sẽ vào lớp ngay lập tức."
        );
      });
    }

    if (toggleJoinOpenBtn) {
      toggleJoinOpenBtn.addEventListener("click", function () {
        var cur = getClasses().find(function (c) { return c.code === state.classFilter; });
        if (!cur || cur.status === "archived") return;
        var nextOpen = cur.joinOpen === false;
        updateActiveClassInvite(
          { joinOpen: nextOpen },
          nextOpen ? ("Đã mở tham gia lớp " + cur.code) : ("Đã tạm khóa tham gia lớp " + cur.code),
          nextOpen ? "Sinh viên có thể nhập mã " + cur.joinCode + " để tham gia." : "Sinh viên tạm thời không thể dùng mã để vào lớp."
        );
      });
    }

    if (toggleReqScopeBtn) {
      toggleReqScopeBtn.addEventListener("click", function () {
        state.reqScopeAll = !state.reqScopeAll;
        render();
      });
    }

    if (joinReqList) {
      joinReqList.addEventListener("click", function (e) {
        var appBtn = e.target.closest("[data-approve-req]");
        var rejBtn = e.target.closest("[data-reject-req]");
        if (!appBtn && !rejBtn) return;
        var reqId = appBtn ? appBtn.getAttribute("data-approve-req") : rejBtn.getAttribute("data-reject-req");
        var decision = appBtn ? "approved" : "rejected";
        var sess = window.THPAuth && window.THPAuth.getSession ? window.THPAuth.getSession() : null;
        var reviewer = (sess && sess.name) ? sess.name : "Giảng viên";
        var res = S && S.reviewJoinRequest ? S.reviewJoinRequest(reqId, decision, reviewer) : { ok: false, message: "Thiếu dịch vụ duyệt." };
        if (!res.ok) {
          if (S) S.toast("Không thể xử lý yêu cầu", res.message, "error");
          return;
        }
        render();
        if (S) {
          S.toast(
            decision === "approved" ? "Đã duyệt sinh viên vào lớp" : "Đã từ chối yêu cầu",
            res.request.studentName + (decision === "approved" ? (" đã được thêm vào lớp " + res.request.classCode + ".") : (" chưa được duyệt vào lớp " + res.request.classCode + ".")),
            decision === "approved" ? "success" : "info"
          );
        }
      });
    }

    if (approveAllReqsBtn) {
      approveAllReqsBtn.addEventListener("click", function () {
        if (!S || typeof S.getJoinRequests !== "function" || typeof S.reviewJoinRequest !== "function") return;
        var allPending = S.getJoinRequests("all").filter(function (r) { return r && r.status === "pending"; });
        var classPending = allPending.filter(function (r) {
          return String(r.classCode || "").toUpperCase() === String(state.classFilter || "").toUpperCase();
        });
        var targets = (state.reqScopeAll || classPending.length === 0) ? allPending : classPending;
        if (!targets.length) return;
        var sess = window.THPAuth && window.THPAuth.getSession ? window.THPAuth.getSession() : null;
        var reviewer = (sess && sess.name) ? sess.name : "Giảng viên";
        var okCount = 0;
        targets.forEach(function (req) {
          var res = S.reviewJoinRequest(req.id, "approved", reviewer);
          if (res.ok) okCount++;
        });
        render();
        if (okCount > 0) {
          S.toast("Đã duyệt tất cả (" + okCount + " sinh viên)", "Danh sách lớp học đã được cập nhật ngay.");
        }
      });
    }

    /* --- Sự kiện danh sách sinh viên --- */
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.query = searchInput.value;
        state.page = 1;
        render();
      });
    }

    if (statusSelect) {
      statusSelect.addEventListener("change", function () {
        state.statusFilter = statusSelect.value;
        state.page = 1;
        render();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        state.sortBy = sortSelect.value;
        state.page = 1;
        render();
      });
    }

    if (paginationEl) {
      paginationEl.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-page]");
        if (!btn || btn.disabled) return;
        state.page = Number(btn.getAttribute("data-page")) || 1;
        render();
      });
    }

    tbody.addEventListener("click", function (e) {
      var viewBtn = e.target.closest("[data-view-student]");
      if (viewBtn) {
        openDetailModal(viewBtn.getAttribute("data-view-student"));
        return;
      }
      var remBtn = e.target.closest("[data-remove-student]");
      if (remBtn) {
        var sid = remBtn.getAttribute("data-remove-student");
        var sv = window.THPAuth.findById(sid);
        if (!sv) return;
        window.THPAuth.updateAccount(sv.id, { unit: "Chưa phân lớp" });
        render();
        if (S) {
          S.pushActivity("Giảng viên gỡ " + sv.name + " khỏi lớp " + state.classFilter);
          S.toast("Đã gỡ khỏi lớp " + state.classFilter, sv.name + " được chuyển về Chưa phân lớp.", "info");
        }
        return;
      }
      var delBtn = e.target.closest("[data-delete-student]");
      if (delBtn) {
        openDeleteStudentModal(delBtn.getAttribute("data-delete-student"));
      }
    });

    closeDelSvBtns.forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        closeDeleteStudentModal();
      });
    });

    if (confirmDelSvBtn) {
      confirmDelSvBtn.addEventListener("click", function () {
        if (!pendingDeleteSvId) return;
        var res = window.THPAuth.deleteAccount(pendingDeleteSvId);
        closeDeleteStudentModal();
        if (!res.ok) {
          if (S) S.toast("Không thể xóa sinh viên", res.message, "error");
          return;
        }
        render();
        if (S) {
          S.pushActivity("Giảng viên đã xóa sinh viên " + res.user.name + " (" + (res.user.code || "") + ")");
          S.toast("Đã xóa sinh viên", res.user.name + " đã được xóa khỏi danh sách và hệ thống.", "info");
        }
      });
    }

    detailCloseBtns.forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        closeDetailModal();
      });
    });

    if (addOpenBtn) addOpenBtn.addEventListener("click", function () { openAddModal("new"); });
    if (addSvToActiveClassBtn) addSvToActiveClassBtn.addEventListener("click", function () { openAddModal("existing"); });

    addModeTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        setAddMode(tab.getAttribute("data-add-mode"));
      });
    });

    if (addClassSelect) {
      addClassSelect.addEventListener("change", function () {
        pickedIds.clear();
        renderPickStudentsList();
      });
    }

    if (pickSvSearch) {
      pickSvSearch.addEventListener("input", renderPickStudentsList);
    }

    if (pickSvList) {
      pickSvList.addEventListener("change", function (e) {
        var cb = e.target.closest('input[type="checkbox"]');
        if (!cb) return;
        if (cb.checked) pickedIds.add(cb.value);
        else pickedIds.delete(cb.value);
        renderPickStudentsList();
      });
    }

    if (confirmAddExistingBtn) {
      confirmAddExistingBtn.addEventListener("click", function () {
        var targetClass = addClassSelect ? addClassSelect.value : "";
        if (!targetClass || pickedIds.size === 0) return;
        var count = 0;
        pickedIds.forEach(function (sid) {
          var res = window.THPAuth.updateAccount(sid, { unit: targetClass });
          if (res.ok) count++;
        });
        pickedIds.clear();
        state.classFilter = targetClass;
        state.page = 1;
        closeAddModal();
        render();
        if (S) {
          S.pushActivity("Giảng viên thêm " + count + " sinh viên vào lớp " + targetClass);
          S.toast("Đã thêm " + count + " sinh viên vào lớp " + targetClass, "Danh sách lớp đã được cập nhật ngay.");
        }
      });
    }
    addCloseBtns.forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        closeAddModal();
      });
    });

    if (addForm) {
      addForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (addError) addError.hidden = true;
        var res = window.THPAuth.addAccount({
          name: (document.getElementById("new-sv-name") || {}).value,
          code: (document.getElementById("new-sv-code") || {}).value,
          email: (document.getElementById("new-sv-email") || {}).value,
          phone: (document.getElementById("new-sv-phone") || {}).value,
          unit: addClassSelect ? addClassSelect.value : "CSE122.01",
          role: "student",
          status: "active",
          tracking: "Mới thêm vào lớp • Chưa nộp bài",
          trackingType: "normal"
        });
        if (!res.ok) {
          if (addError) {
            addError.querySelector(".alert__desc").textContent = res.message;
            addError.hidden = false;
          }
          return;
        }
        addForm.reset();
        closeAddModal();
        state.classFilter = res.user.unit;
        state.page = 1;
        render();
        if (S) S.toast("Đã thêm sinh viên mới", res.user.name + " (" + res.user.code + ") đã vào lớp " + res.user.unit + ".");
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeDetailModal();
        closeAddModal();
        closeClassModal();
        closeDeleteClassModal();
        closeDeleteStudentModal();
      }
    });

    render();
  }

  document.addEventListener("DOMContentLoaded", initStudentRoster);
})();

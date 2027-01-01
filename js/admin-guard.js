/* ============================================================
   TinHocPortal — admin-guard.js
   Hệ thống hộp thoại xác nhận & cảnh báo tác động nghiệp vụ dùng chung
   (Standalone, zero-dependency, exposed on window.THPGuard)
   ============================================================ */
(function () {
  "use strict";

  var MODAL_ID = "thp-confirm-modal";
  var STYLE_ID = "thp-guard-styles";

  var GUARDED_CLICK_SELECTOR = [
    "[data-confirm]",
    "[data-delete-user]",
    "[data-toggle-user]",
    "[data-reset-pw]",
    "[data-bulk-action]",
    "[data-fb-del]",
    "[data-fb-toggle]",
    "[data-del-notif]",
    "[data-ch-del]",
    "[data-ch-toggle]",
    "[data-sw-del]",
    "[data-sw-toggle]",
    "[data-cls-del]",
    "[data-cls-toggle]",
    "[data-archive]",
    "[data-delete]",
    ".btn-outline-danger",
    ".btn--danger"
  ].join(", ");

  var SKIP_ANCESTOR_SELECTOR = [
    "[data-no-confirm]",
    '[data-guard-manual="true"]',
    "#thp-confirm-modal",
    "#account-menu",
    "#logout-confirm",
    '[role="search"]'
  ].join(", ");

  var FILTER_SELECT_SELECTOR = "#admin-role-filter, #admin-status-filter, #admin-page-size";

  var FOCUSABLE_SELECTOR = [
    'a[href]:not([tabindex="-1"])',
    "button:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    '[tabindex]:not([tabindex="-1"])'
  ].join(", ");

  var _rules = {};
  var _modal = null;
  var _titleEl = null;
  var _descEl = null;
  var _warningsEl = null;
  var _cancelBtn = null;
  var _okBtn = null;
  var _backdropEl = null;
  var _modalKeyBound = false;

  var _activeEntry = null;
  var _queue = [];
  var _prevFocus = null;

  var _bypassSet = typeof WeakSet === "function" ? new WeakSet() : null;
  var _bypassList = [];
  var _interceptorBound = false;

  /* ---------- Helpers ---------- */

  function isAdminPage() {
    return Boolean(document.body && document.body.getAttribute("data-role") === "admin");
  }

  function matchesSel(el, selector) {
    if (!el || el.nodeType !== 1) return false;
    var fn = el.matches || el.msMatchesSelector || el.webkitMatchesSelector;
    if (typeof fn !== "function") return false;
    try {
      return fn.call(el, selector);
    } catch (_err) {
      return false;
    }
  }

  function closestSel(el, selector) {
    if (!el || el.nodeType !== 1) return null;
    if (typeof el.closest === "function") {
      try {
        return el.closest(selector);
      } catch (_err) {
        return null;
      }
    }
    var cur = el;
    while (cur && cur.nodeType === 1) {
      if (matchesSel(cur, selector)) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  function addBypass(el) {
    if (!el) return;
    if (_bypassSet) {
      _bypassSet.add(el);
    } else if (_bypassList.indexOf(el) === -1) {
      _bypassList.push(el);
    }
  }

  function removeBypass(el) {
    if (!el) return;
    if (_bypassSet) {
      _bypassSet.delete(el);
    } else {
      var idx = _bypassList.indexOf(el);
      if (idx !== -1) _bypassList.splice(idx, 1);
    }
  }

  function consumeBypass(el) {
    if (!el) return false;
    if (_bypassSet) {
      if (_bypassSet.has(el)) {
        _bypassSet.delete(el);
        return true;
      }
      return false;
    }
    var idx = _bypassList.indexOf(el);
    if (idx !== -1) {
      _bypassList.splice(idx, 1);
      return true;
    }
    return false;
  }

  function normalizeText(str) {
    return String(str || "").replace(/\s+/g, " ").trim();
  }

  function getElementLabel(el) {
    if (!el) return "thao tác này";
    var text = normalizeText(el.textContent || "");
    if (!text && el.tagName === "INPUT") {
      text = normalizeText(el.value || "");
    }
    if (!text) {
      text = normalizeText(el.getAttribute("aria-label") || el.getAttribute("title") || "");
    }
    return text || "thao tác này";
  }

  function getControlLabel(el) {
    if (!el) return "tùy chọn này";
    if (el.id) {
      var lbl = document.querySelector('label[for="' + el.id.replace(/"/g, '\\"') + '"]');
      if (lbl && normalizeText(lbl.textContent)) {
        return normalizeText(lbl.textContent);
      }
    }
    var parentLabel = closestSel(el, "label");
    if (parentLabel) {
      var cloneText = normalizeText(parentLabel.textContent);
      if (cloneText) return cloneText;
    }
    var aria = normalizeText(el.getAttribute("aria-label") || el.getAttribute("title") || "");
    return aria || "thiết lập này";
  }

  function parseBoolAttr(val) {
    if (val === null || val === undefined) return undefined;
    var low = String(val).trim().toLowerCase();
    if (low === "false" || low === "0" || low === "no") return false;
    return true;
  }

  function cleanWarnings(list) {
    if (!Array.isArray(list)) return [];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      if (item === null || item === undefined) continue;
      var s = String(item).trim();
      if (s && out.indexOf(s) === -1) {
        out.push(s);
      }
    }
    return out;
  }

  function restoreFocus(el) {
    if (!el || typeof el.focus !== "function") return;
    if (document.body && document.body.contains(el)) {
      try {
        el.focus();
      } catch (_err) {}
    }
  }

  /* ============================================================
     LAYER 1 — Auto-Injected Modal UI (ensureModal)
     ============================================================ */

  function ensureStyles() {
    if (document.getElementById(STYLE_ID) || !document.head) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [
      ".thp-confirm-warnings {",
      "  margin-top: 2px;",
      "  padding: 12px 14px;",
      "  border-radius: var(--r-control, 10px);",
      "  background: rgba(245, 158, 11, 0.12);",
      "  border: 1px solid rgba(245, 158, 11, 0.42);",
      "  color: var(--c-text, #f8fafc);",
      "  font-size: var(--fs-sm, 14px);",
      "  line-height: 1.5;",
      "}",
      '[data-theme="light"] .thp-confirm-warnings {',
      "  background: rgba(245, 158, 11, 0.1);",
      "  border-color: rgba(217, 119, 6, 0.35);",
      "  color: #78350f;",
      "}",
      ".thp-confirm-warnings--danger {",
      "  background: rgba(220, 38, 38, 0.14);",
      "  border-color: rgba(239, 68, 68, 0.48);",
      "}",
      '[data-theme="light"] .thp-confirm-warnings--danger {',
      "  background: rgba(220, 38, 38, 0.08);",
      "  border-color: rgba(220, 38, 38, 0.35);",
      "  color: #991b1b;",
      "}",
      ".thp-confirm-warnings__heading {",
      "  font-weight: 600;",
      "  margin: 0 0 6px 0;",
      "}",
      ".thp-confirm-warnings__list {",
      "  margin: 0;",
      "  padding-left: 18px;",
      "  display: flex;",
      "  flex-direction: column;",
      "  gap: 4px;",
      "}",
      ".thp-confirm-warnings__list li {",
      "  list-style: disc;",
      "}",
      ".btn--danger-solid {",
      "  background: var(--c-error, #dc2626);",
      "  border-color: var(--c-error, #dc2626);",
      "  color: #ffffff;",
      "}",
      ".btn--danger-solid:hover {",
      "  filter: brightness(1.08);",
      "}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function handleModalKeyDown(e) {
    if (!_activeEntry || !_modal || !_modal.classList.contains("is-open")) return;

    if (e.key === "Escape" || e.keyCode === 27) {
      e.preventDefault();
      e.stopImmediatePropagation();
      finishActive(false);
      return;
    }

    if (e.key === "Tab" || e.keyCode === 9) {
      var dialog = _modal.querySelector(".modal") || _modal;
      var nodes = Array.prototype.slice.call(dialog.querySelectorAll(FOCUSABLE_SELECTOR)).filter(function (el) {
        return !el.hidden && el.offsetParent !== null;
      });
      if (!nodes.length) return;
      var first = nodes[0];
      var last = nodes[nodes.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !dialog.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last || !dialog.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  }

  function ensureModal() {
    if (_modal && document.body && document.body.contains(_modal)) {
      return _modal;
    }
    if (!document.body) return null;

    ensureStyles();

    var existing = document.getElementById(MODAL_ID);
    if (existing) {
      _modal = existing;
    } else {
      var wrapper = document.createElement("div");
      wrapper.id = MODAL_ID;
      wrapper.className = "overlay overlay--js";
      wrapper.style.zIndex = "1600";
      wrapper.setAttribute("aria-hidden", "true");
      wrapper.innerHTML = [
        '<div id="thp-confirm-backdrop" class="overlay__backdrop" aria-label="Hủy xác nhận"></div>',
        '<div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="thp-confirm-title" aria-describedby="thp-confirm-desc" style="max-width: 480px;">',
        '  <div class="modal__head" style="text-align: left; margin-bottom: 0;">',
        '    <h2 id="thp-confirm-title" class="modal__title modal__title--lg">Xác nhận thao tác</h2>',
        '    <p id="thp-confirm-desc" class="modal__text" style="white-space: pre-line; margin-top: 6px;"></p>',
        "  </div>",
        '  <div id="thp-confirm-warnings" class="thp-confirm-warnings" hidden></div>',
        '  <div class="modal__actions" style="gap: var(--sp-2, 8px); justify-content: flex-end; flex-wrap: wrap;">',
        '    <button type="button" id="thp-confirm-cancel" class="btn btn--secondary btn--bordered">Hủy</button>',
        '    <button type="button" id="thp-confirm-ok" class="btn btn--primary">Xác nhận</button>',
        "  </div>",
        "</div>"
      ].join("\n");
      document.body.appendChild(wrapper);
      _modal = wrapper;
    }

    _backdropEl = document.getElementById("thp-confirm-backdrop");
    _titleEl = document.getElementById("thp-confirm-title");
    _descEl = document.getElementById("thp-confirm-desc");
    _warningsEl = document.getElementById("thp-confirm-warnings");
    _cancelBtn = document.getElementById("thp-confirm-cancel");
    _okBtn = document.getElementById("thp-confirm-ok");

    if (_backdropEl && !_backdropEl.dataset.thpBound) {
      _backdropEl.dataset.thpBound = "1";
      _backdropEl.addEventListener("click", function () {
        finishActive(false);
      });
    }
    if (_cancelBtn && !_cancelBtn.dataset.thpBound) {
      _cancelBtn.dataset.thpBound = "1";
      _cancelBtn.addEventListener("click", function () {
        finishActive(false);
      });
    }
    if (_okBtn && !_okBtn.dataset.thpBound) {
      _okBtn.dataset.thpBound = "1";
      _okBtn.addEventListener("click", function () {
        finishActive(true);
      });
    }
    if (!_modalKeyBound) {
      _modalKeyBound = true;
      document.addEventListener("keydown", handleModalKeyDown, true);
    }

    return _modal;
  }

  function renderWarnings(warnings, isDanger) {
    if (!_warningsEl) return;
    _warningsEl.innerHTML = "";
    _warningsEl.classList.toggle("thp-confirm-warnings--danger", Boolean(isDanger));

    if (!warnings || !warnings.length) {
      _warningsEl.hidden = true;
      return;
    }

    var heading = document.createElement("p");
    heading.className = "thp-confirm-warnings__heading";
    heading.textContent = isDanger ? "Cảnh báo tác động quan trọng:" : "Lưu ý tác động:";
    _warningsEl.appendChild(heading);

    var ul = document.createElement("ul");
    ul.className = "thp-confirm-warnings__list";
    for (var i = 0; i < warnings.length; i++) {
      var li = document.createElement("li");
      li.textContent = warnings[i];
      ul.appendChild(li);
    }
    _warningsEl.appendChild(ul);
    _warningsEl.hidden = false;
  }

  function openEntry(entry) {
    var modal = ensureModal();
    if (!modal) {
      var fallbackParts = [];
      if (entry.opts.title) fallbackParts.push(entry.opts.title);
      if (entry.opts.message) fallbackParts.push(entry.opts.message);
      if (entry.opts.warnings && entry.opts.warnings.length) {
        fallbackParts.push(entry.opts.warnings.map(function (w) { return "• " + w; }).join("\n"));
      }
      var res = window.confirm(fallbackParts.join("\n\n") || "Xác nhận thực hiện thao tác này?");
      entry.resolve(Boolean(res));
      pumpQueue();
      return;
    }

    _activeEntry = entry;
    var opts = entry.opts;
    var isDanger = Boolean(opts.danger);

    if (_titleEl) {
      _titleEl.textContent = opts.title || "Xác nhận thao tác";
    }
    if (_descEl) {
      _descEl.textContent = opts.message || "";
      _descEl.hidden = !opts.message;
    }

    renderWarnings(opts.warnings, isDanger);

    if (_cancelBtn) {
      _cancelBtn.textContent = opts.cancelLabel || "Hủy";
    }
    if (_okBtn) {
      _okBtn.textContent = opts.confirmLabel || "Xác nhận";
      if (isDanger) {
        _okBtn.classList.remove("btn--primary");
        _okBtn.classList.add("btn--danger-solid");
        _okBtn.style.background = "var(--c-error, #dc2626)";
        _okBtn.style.borderColor = "var(--c-error, #dc2626)";
        _okBtn.style.color = "#ffffff";
      } else {
        _okBtn.classList.remove("btn--danger-solid");
        _okBtn.classList.add("btn--primary");
        _okBtn.style.background = "";
        _okBtn.style.borderColor = "";
        _okBtn.style.color = "";
      }
    }

    modal.classList.add("is-open");
    modal.style.display = "flex";
    modal.setAttribute("aria-hidden", "false");

    var focusTarget = isDanger ? (_cancelBtn || _okBtn) : (_okBtn || _cancelBtn);
    if (focusTarget && typeof focusTarget.focus === "function") {
      try {
        focusTarget.focus();
      } catch (_err) {}
    }
  }

  function finishActive(confirmed) {
    if (!_activeEntry) return;
    var entry = _activeEntry;
    _activeEntry = null;

    if (_modal) {
      _modal.classList.remove("is-open");
      _modal.style.display = "none";
      _modal.setAttribute("aria-hidden", "true");
    }

    var nextExists = _queue.length > 0;
    if (!nextExists) {
      var prev = _prevFocus;
      _prevFocus = null;
      restoreFocus(prev);
    }

    try {
      entry.resolve(Boolean(confirmed));
    } finally {
      if (nextExists) {
        pumpQueue();
      }
    }
  }

  function pumpQueue() {
    if (_activeEntry || !_queue.length) return;
    var next = _queue.shift();
    openEntry(next);
  }

  /* ============================================================
     LAYER 3 — Public API & Business Impact Helpers
     ============================================================ */

  function registerRule(name, evaluatorFn) {
    if (typeof name !== "string" || !name.trim() || typeof evaluatorFn !== "function") {
      return window.THPGuard;
    }
    _rules[name.trim()] = evaluatorFn;
    return window.THPGuard;
  }

  function resolveConfirmOptions(rawOpts) {
    var opts = typeof rawOpts === "string" ? { message: rawOpts } : (rawOpts || {});
    var ruleRes = {};

    if (typeof opts.rule === "string" && opts.rule.trim() && typeof _rules[opts.rule.trim()] === "function") {
      try {
        var evaluated = _rules[opts.rule.trim()](opts.context || {});
        if (evaluated && typeof evaluated === "object") {
          ruleRes = evaluated;
        }
      } catch (_err) {
        ruleRes = {};
      }
    }

    var mergedWarnings = cleanWarnings(
      (Array.isArray(ruleRes.warnings) ? ruleRes.warnings : []).concat(
        Array.isArray(opts.warnings) ? opts.warnings : []
      )
    );

    var dangerVal;
    if (opts.danger !== undefined) {
      dangerVal = Boolean(opts.danger);
    } else if (ruleRes.danger !== undefined) {
      dangerVal = Boolean(ruleRes.danger);
    } else {
      dangerVal = false;
    }

    return {
      title: opts.title !== undefined && opts.title !== "" ? opts.title : (ruleRes.title || "Xác nhận thao tác"),
      message: opts.message !== undefined && opts.message !== "" ? opts.message : (ruleRes.message || ""),
      warnings: mergedWarnings,
      confirmLabel: opts.confirmLabel !== undefined && opts.confirmLabel !== "" ? opts.confirmLabel : (ruleRes.confirmLabel || "Xác nhận"),
      cancelLabel: opts.cancelLabel !== undefined && opts.cancelLabel !== "" ? opts.cancelLabel : (ruleRes.cancelLabel || "Hủy"),
      danger: dangerVal
    };
  }

  function confirm(opts) {
    closeAllRowMenus();
    var resolved = resolveConfirmOptions(opts);
    return new Promise(function (resolve) {
      var entry = {
        opts: resolved,
        resolve: resolve
      };
      if (_activeEntry) {
        _queue.push(entry);
        return;
      }
      if (!_prevFocus && document.activeElement && document.activeElement !== document.body) {
        _prevFocus = document.activeElement;
      }
      openEntry(entry);
    });
  }

  function guardFn(ruleOrOpts, fn) {
    return function () {
      var self = this;
      var args = Array.prototype.slice.call(arguments);
      var opts;

      if (typeof ruleOrOpts === "function") {
        opts = ruleOrOpts.apply(self, args);
      } else if (typeof ruleOrOpts === "string") {
        opts = { rule: ruleOrOpts, context: args[0] };
      } else if (ruleOrOpts && typeof ruleOrOpts === "object") {
        opts = Object.assign({}, ruleOrOpts);
      } else {
        opts = {};
      }

      return confirm(opts).then(function (ok) {
        if (!ok) return undefined;
        if (typeof fn === "function") {
          return fn.apply(self, args);
        }
        return undefined;
      });
    };
  }

  function computeDiff(beforeObj, afterObj, fieldDefs) {
    var before = beforeObj || {};
    var after = afterObj || {};
    var defs = Array.isArray(fieldDefs) ? fieldDefs : [];
    var diffs = [];

    for (var i = 0; i < defs.length; i++) {
      var def = defs[i];
      if (!def || !def.key) continue;

      var rawBefore = before[def.key];
      var rawAfter = after[def.key];
      var fmtBefore = typeof def.format === "function" ? def.format(rawBefore, before) : rawBefore;
      var fmtAfter = typeof def.format === "function" ? def.format(rawAfter, after) : rawAfter;

      var strBefore = (fmtBefore === undefined || fmtBefore === null || String(fmtBefore).trim() === "")
        ? "—"
        : String(fmtBefore).trim();
      var strAfter = (fmtAfter === undefined || fmtAfter === null || String(fmtAfter).trim() === "")
        ? "—"
        : String(fmtAfter).trim();

      if (strBefore !== strAfter) {
        diffs.push("• " + (def.label || def.key) + ": " + strBefore + " → " + strAfter);
      }
    }

    return diffs;
  }

  function getTeacherAssignedClasses(user) {
    if (!user || !window.THPStore || typeof window.THPStore.load !== "function") {
      return [];
    }
    var map = window.THPStore.load("classTeacherMap");
    if (!map || typeof map !== "object") {
      return [];
    }

    var userId = user.id !== undefined && user.id !== null ? String(user.id).trim() : "";
    var userEmail = user.email ? String(user.email).trim().toLowerCase() : "";
    var classes = [];

    Object.keys(map).forEach(function (key) {
      var entry = map[key];
      if (!entry || typeof entry !== "object") return;

      var entryTeacherId = entry.teacherId !== undefined && entry.teacherId !== null
        ? String(entry.teacherId).trim()
        : "";
      var entryTeacherEmail = entry.teacherEmail
        ? String(entry.teacherEmail).trim().toLowerCase()
        : "";
      var entryTeacherName = entry.teacherName
        ? String(entry.teacherName).trim().toLowerCase()
        : "";
      var userName = user.name ? String(user.name).trim().toLowerCase() : "";

      var matched = (userId && entryTeacherId && entryTeacherId === userId) ||
        (userEmail && entryTeacherEmail && entryTeacherEmail === userEmail) ||
        (!entryTeacherId && !entryTeacherEmail && userName && entryTeacherName && entryTeacherName === userName);

      if (matched) {
        var code = String(entry.className || key).trim();
        if (code && classes.indexOf(code) === -1) {
          classes.push(code);
        }
      }
    });

    return classes;
  }

  /* ============================================================
     Built-in Business Impact Rules
     ============================================================ */

  registerRule("account-impact", function (ctx) {
    ctx = ctx || {};
    var targetUsers = [];
    if (Array.isArray(ctx.users) && ctx.users.length) {
      targetUsers = ctx.users;
    } else if (ctx.user) {
      targetUsers = [ctx.user];
    }

    var action = String(ctx.action || "").trim().toLowerCase();
    var isDelete = action === "delete" || action === "bulk-delete";
    var isDisable = ctx.nextStatus === "disabled" || action === "disable" || action === "disabled" || action === "bulk-disable";
    var isRoleChangeAwayFromTeacher = Boolean(ctx.nextRole && ctx.nextRole !== "teacher");
    var warnings = [];

    for (var i = 0; i < targetUsers.length; i++) {
      var u = targetUsers[i];
      if (!u || typeof u !== "object") continue;

      var isNewlyDisabling = isDisable && u.status !== "disabled";
      if (u.role === "teacher" && (isDelete || isNewlyDisabling || isRoleChangeAwayFromTeacher)) {
        var classes = getTeacherAssignedClasses(u);
        if (classes.length) {
          warnings.push(
            "Giảng viên " + (u.name || u.email || u.id) +
            " đang phụ trách lớp " + classes.join(", ") +
            " — thao tác này sẽ khiến lớp tạm thời chưa có giảng viên phụ trách."
          );
        }
      }

      if (ctx.nextRole === "admin" && u.role === "teacher") {
        warnings.push(
          "Nâng quyền lên Quản trị viên sẽ cấp toàn quyền quản trị tài khoản, lớp học và dữ liệu hệ thống."
        );
      }
    }

    var result = { warnings: warnings };
    if (isDelete || warnings.length > 0) {
      result.danger = true;
    }
    return result;
  });

  registerRule("class-delete-impact", function (ctx) {
    ctx = ctx || {};
    var classCode = String(ctx.classCode || "").trim();
    var codeUpper = classCode.toUpperCase();
    var slug = classCode.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    var accounts = (window.THPAuth && typeof window.THPAuth.getAccounts === "function")
      ? (window.THPAuth.getAccounts() || [])
      : [];

    var studentCount = 0;
    for (var i = 0; i < accounts.length; i++) {
      var u = accounts[i];
      if (!u || u.role !== "student") continue;
      if (String(u.unit || "").trim().toUpperCase() === codeUpper) {
        studentCount++;
      }
    }

    var map = (window.THPStore && typeof window.THPStore.load === "function")
      ? (window.THPStore.load("classTeacherMap") || {})
      : {};

    var assignedTeacher = null;
    Object.keys(map).forEach(function (k) {
      if (assignedTeacher) return;
      var entry = map[k];
      if (!entry || typeof entry !== "object") return;
      var entryCode = String(entry.className || k).trim().toUpperCase();
      if (entryCode === codeUpper || k.toLowerCase() === slug) {
        var label = entry.teacherName || entry.teacherEmail || entry.teacherId || "";
        if (label) assignedTeacher = String(label).trim();
      }
    });

    var warnings = [];
    if (studentCount > 0) {
      warnings.push(
        studentCount + " sinh viên thuộc lớp " + (classCode || "này") +
        ' sẽ được chuyển về "Chưa phân lớp".'
      );
    } else {
      warnings.push(
        "Hiện có 0 sinh viên thuộc lớp " + (classCode || "này") +
        ' (không có sinh viên nào phải chuyển về "Chưa phân lớp").'
      );
    }

    if (assignedTeacher) {
      warnings.push(
        "Giảng viên phụ trách " + assignedTeacher +
        " sẽ bị gỡ phân công khỏi lớp " + (classCode || "này") + "."
      );
    } else {
      warnings.push(
        "Lớp " + (classCode || "này") + " hiện chưa có giảng viên phụ trách để gỡ phân công."
      );
    }

    return {
      title: classCode ? ("Xóa lớp học phần " + classCode + "?") : "Xóa lớp học phần?",
      message: "Thao tác xóa lớp học phần không thể hoàn tác. Kiểm tra kỹ tác động trước khi tiếp tục.",
      warnings: warnings,
      confirmLabel: "Xóa lớp học phần",
      danger: true
    };
  });

  registerRule("data-reset-impact", function () {
    return {
      title: "Khôi phục dữ liệu mẫu mặc định?",
      message: "Toàn bộ thay đổi quản trị hiện tại sẽ bị đặt lại về dữ liệu mẫu ban đầu.",
      warnings: [
        "Lớp học, phân công giảng viên, góp ý và nhật ký hệ thống sẽ bị ghi đè về trạng thái mẫu ban đầu."
      ],
      confirmLabel: "Khôi phục dữ liệu mẫu",
      danger: true
    };
  });

  /* ============================================================
     LAYER 2 — Automatic Capture-Phase DOM Interceptor (Admin Only)
     ============================================================ */

  function shouldSkip(el) {
    if (!el || el.nodeType !== 1) return true;

    if (closestSel(el, SKIP_ANCESTOR_SELECTOR)) return true;

    if (el.tagName === "INPUT" && (el.type === "search" || el.getAttribute("role") === "searchbox")) {
      return true;
    }

    if ((el.tagName === "BUTTON" || el.tagName === "INPUT") && el.type === "reset") {
      return true;
    }

    if (el.hasAttribute("aria-haspopup") || closestSel(el, "[aria-haspopup]")) {
      return true;
    }

    if (el.hasAttribute("data-row-menu-trigger") || closestSel(el, "[data-row-menu-trigger]")) {
      return true;
    }

    if (el.hasAttribute("data-edit-user") || closestSel(el, "[data-edit-user]")) {
      return true;
    }

    if (
      el.hasAttribute("data-page") ||
      matchesSel(el, ".thp-page-btn") ||
      closestSel(el, "#admin-users-pagination, #admin-page-buttons, .thp-um-pages, .pagination, [data-page]")
    ) {
      return true;
    }

    if (matchesSel(el, FILTER_SELECT_SELECTOR)) {
      return true;
    }

    return false;
  }

  function isNonClickControl(el) {
    if (!el || el.nodeType !== 1) return true;
    var tag = el.tagName;
    if (tag === "FORM" || tag === "SELECT" || tag === "TEXTAREA" || tag === "OPTION") {
      return true;
    }
    if (tag === "INPUT") {
      var inputType = String(el.type || "text").toLowerCase();
      if (inputType !== "button" && inputType !== "submit" && inputType !== "image") {
        return true;
      }
    }
    return false;
  }

  function isSubmitButtonInForm(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = el.tagName;
    if (tag !== "BUTTON" && tag !== "INPUT") return false;
    var attrType = el.getAttribute("type");
    var resolvedType = String(attrType !== null ? attrType : (el.type || (tag === "BUTTON" ? "submit" : ""))).trim().toLowerCase();
    return resolvedType === "submit" && Boolean(el.form || closestSel(el, "form"));
  }

  function isAutoGuardedClick(el) {
    if (!el || el.nodeType !== 1 || isNonClickControl(el)) return false;
    if (isSubmitButtonInForm(el) && !el.hasAttribute("data-confirm")) {
      return false;
    }
    return matchesSel(el, GUARDED_CLICK_SELECTOR);
  }

  function isDangerByDefault(el) {
    return matchesSel(
      el,
      "[data-delete-user], [data-fb-del], [data-del-notif], [data-ch-del], [data-sw-del], [data-cls-del], [data-delete], .btn-outline-danger, .btn--danger"
    );
  }

  function snapshotControlState(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.tagName === "SELECT") {
      el.dataset.thpPrevValue = el.value;
    } else if (el.tagName === "INPUT" && el.type === "checkbox") {
      el.dataset.thpPrevChecked = el.checked ? "1" : "0";
    }
  }

  function findTrackableControl(target) {
    if (!target || target.nodeType !== 1) return null;
    if (target.tagName === "SELECT") return target;
    if (target.tagName === "OPTION" && target.parentElement && target.parentElement.tagName === "SELECT") {
      return target.parentElement;
    }
    if (target.tagName === "INPUT" && target.type === "checkbox") return target;
    var lbl = closestSel(target, "label");
    if (lbl && lbl.control) {
      if (lbl.control.tagName === "SELECT" || (lbl.control.tagName === "INPUT" && lbl.control.type === "checkbox")) {
        return lbl.control;
      }
    }
    return null;
  }

  function buildClickOptions(el) {
    var ruleName = el.getAttribute("data-confirm-rule") || undefined;
    var explicitTitle = el.getAttribute("data-confirm-title");
    var explicitMsg = el.getAttribute("data-confirm");
    var explicitDanger = parseBoolAttr(el.getAttribute("data-confirm-danger"));
    var explicitOk = el.getAttribute("data-confirm-ok");
    var explicitCancel = el.getAttribute("data-confirm-cancel");
    var btnText = getElementLabel(el);

    var opts = {};
    if (ruleName) opts.rule = ruleName;
    if (explicitTitle) {
      opts.title = explicitTitle;
    } else if (!ruleName) {
      opts.title = "Xác nhận thao tác";
    }

    if (explicitMsg && explicitMsg !== "true") {
      opts.message = explicitMsg;
    } else if (!ruleName) {
      opts.message = 'Xác nhận thực hiện "' + btnText + '"?';
    }

    if (explicitDanger !== undefined) {
      opts.danger = explicitDanger;
    } else if (!ruleName && isDangerByDefault(el)) {
      opts.danger = true;
    }

    if (explicitOk) opts.confirmLabel = explicitOk;
    if (explicitCancel) opts.cancelLabel = explicitCancel;

    return opts;
  }

  function findFormHeading(form) {
    var h = form.querySelector("h1, h2, h3, legend");
    if (h && normalizeText(h.textContent)) return normalizeText(h.textContent);
    var container = closestSel(form, ".modal, .card, section");
    if (container) {
      var ch = container.querySelector("h1, h2, h3");
      if (ch && normalizeText(ch.textContent)) return normalizeText(ch.textContent);
    }
    return "";
  }

  function buildSubmitOptions(form, submitter) {
    var ruleName = form.getAttribute("data-confirm-rule") || undefined;
    var explicitTitle = form.getAttribute("data-confirm-title");
    var explicitMsg = form.getAttribute("data-confirm");
    var explicitDanger = parseBoolAttr(form.getAttribute("data-confirm-danger"));
    var explicitOk = form.getAttribute("data-confirm-ok");
    var explicitCancel = form.getAttribute("data-confirm-cancel");

    var submitBtn = submitter || form.querySelector('button[type="submit"], button:not([type]), input[type="submit"]');
    var submitText = submitBtn ? getElementLabel(submitBtn) : "";
    var headingText = findFormHeading(form);

    var opts = {};
    if (ruleName) opts.rule = ruleName;

    if (explicitTitle) {
      opts.title = explicitTitle;
    } else if (!ruleName) {
      opts.title = submitText
        ? ("Xác nhận: " + submitText)
        : (headingText ? ("Xác nhận: " + headingText) : "Xác nhận gửi biểu mẫu");
    }

    if (explicitMsg && explicitMsg !== "true") {
      opts.message = explicitMsg;
    } else if (!ruleName) {
      if (submitText) {
        opts.message = 'Xác nhận thực hiện "' + submitText + '"' + (headingText ? " (" + headingText + ")" : "") + "?";
      } else if (headingText) {
        opts.message = 'Xác nhận lưu thay đổi trong "' + headingText + '"?';
      } else {
        opts.message = "Xác nhận lưu và gửi biểu mẫu này?";
      }
    }

    if (explicitDanger !== undefined) {
      opts.danger = explicitDanger;
    } else if (!ruleName && submitBtn && isDangerByDefault(submitBtn)) {
      opts.danger = true;
    }

    if (explicitOk) opts.confirmLabel = explicitOk;
    if (explicitCancel) opts.cancelLabel = explicitCancel;

    return opts;
  }

  function buildChangeOptions(el) {
    var ruleName = el.getAttribute("data-confirm-rule") || undefined;
    var explicitTitle = el.getAttribute("data-confirm-title");
    var explicitMsg = el.getAttribute("data-confirm") || el.getAttribute("data-confirm-change");
    var explicitDanger = parseBoolAttr(el.getAttribute("data-confirm-danger"));
    var explicitOk = el.getAttribute("data-confirm-ok");
    var explicitCancel = el.getAttribute("data-confirm-cancel");
    var label = getControlLabel(el);

    var opts = {};
    if (ruleName) opts.rule = ruleName;

    if (explicitTitle) {
      opts.title = explicitTitle;
    } else if (!ruleName) {
      opts.title = "Xác nhận thay đổi";
    }

    if (explicitMsg && explicitMsg !== "true") {
      opts.message = explicitMsg;
    } else if (!ruleName) {
      if (el.tagName === "SELECT") {
        var selOpt = el.options && el.selectedIndex >= 0 ? el.options[el.selectedIndex] : null;
        var nextText = selOpt ? normalizeText(selOpt.textContent) : el.value;
        opts.message = 'Xác nhận thay đổi "' + label + '" sang "' + nextText + '"?';
      } else {
        opts.message = 'Xác nhận ' + (el.checked ? "bật" : "tắt") + ' "' + label + '"?';
      }
    }

    if (explicitDanger !== undefined) {
      opts.danger = explicitDanger;
    }

    if (explicitOk) opts.confirmLabel = explicitOk;
    if (explicitCancel) opts.cancelLabel = explicitCancel;

    return opts;
  }

  function initDomInterceptor() {
    if (_interceptorBound) return;
    _interceptorBound = true;

    // Khởi tạo giá trị trước cho các control có xác nhận thay đổi
    var guardedControls = document.querySelectorAll("select[data-confirm], select[data-confirm-change], input[type='checkbox'][data-confirm], input[type='checkbox'][data-confirm-change]");
    for (var i = 0; i < guardedControls.length; i++) {
      snapshotControlState(guardedControls[i]);
    }

    document.addEventListener("focusin", function (e) {
      var ctrl = findTrackableControl(e.target);
      if (ctrl) snapshotControlState(ctrl);
    }, true);

    document.addEventListener("mousedown", function (e) {
      var ctrl = findTrackableControl(e.target);
      if (ctrl) snapshotControlState(ctrl);
    }, true);

    document.addEventListener("click", function (e) {
      var target = e.target;
      if (!target || target.nodeType !== 1) return;

      var adminMode = isAdminPage();
      var el = adminMode ? closestSel(target, GUARDED_CLICK_SELECTOR) : closestSel(target, "[data-confirm]");
      if (!el || (adminMode ? !isAutoGuardedClick(el) : isNonClickControl(el))) return;
      if (el.disabled || el.getAttribute("aria-disabled") === "true") return;
      if (shouldSkip(el)) return;
      if (consumeBypass(el)) return;

      e.preventDefault();
      e.stopImmediatePropagation();

      var opts = buildClickOptions(el);
      confirm(opts).then(function (ok) {
        if (!ok) return;
        addBypass(el);
        var targetForm = isSubmitButtonInForm(el) ? (el.form || closestSel(el, "form")) : null;
        if (targetForm) {
          addBypass(targetForm);
        }
        try {
          el.click();
        } finally {
          removeBypass(el);
          if (targetForm) removeBypass(targetForm);
        }
      });
    }, true);

    document.addEventListener("submit", function (e) {
      if (!isAdminPage()) return;
      var form = e.target;
      if (!form || form.tagName !== "FORM") return;
      if (shouldSkip(form)) return;
      if (consumeBypass(form)) return;

      e.preventDefault();
      e.stopImmediatePropagation();

      var submitter = e.submitter || null;
      var opts = buildSubmitOptions(form, submitter);

      confirm(opts).then(function (ok) {
        if (!ok) return;
        addBypass(form);
        try {
          if (typeof form.requestSubmit === "function") {
            try {
              if (submitter && form.contains(submitter) && !submitter.disabled) {
                form.requestSubmit(submitter);
              } else {
                form.requestSubmit();
              }
            } catch (_err) {
              form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
            }
          } else {
            form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
          }
        } finally {
          removeBypass(form);
        }
      });
    }, true);

    document.addEventListener("change", function (e) {
      var el = e.target;
      if (!el || el.nodeType !== 1) return;

      var isSelect = el.tagName === "SELECT";
      var isCheckbox = el.tagName === "INPUT" && el.type === "checkbox";
      if (!isSelect && !isCheckbox) return;
      if (!el.hasAttribute("data-confirm") && !el.hasAttribute("data-confirm-change")) return;
      if (shouldSkip(el)) return;
      if (consumeBypass(el)) return;

      e.preventDefault();
      e.stopImmediatePropagation();

      var prevValue = el.dataset.thpPrevValue !== undefined ? el.dataset.thpPrevValue : "";
      var nextValue = el.value;
      var prevChecked = el.dataset.thpPrevChecked !== undefined ? (el.dataset.thpPrevChecked === "1") : !el.checked;
      var nextChecked = el.checked;

      var opts = buildChangeOptions(el);
      confirm(opts).then(function (ok) {
        if (!ok) {
          if (isSelect) {
            el.value = prevValue;
          } else if (isCheckbox) {
            el.checked = prevChecked;
          }
          return;
        }

        if (isSelect) {
          el.value = nextValue;
          el.dataset.thpPrevValue = el.value;
        } else if (isCheckbox) {
          el.checked = nextChecked;
          el.dataset.thpPrevChecked = el.checked ? "1" : "0";
        }
        addBypass(el);
        try {
          el.dispatchEvent(new Event("change", { bubbles: true }));
        } finally {
          removeBypass(el);
        }
      });
    }, true);
  }

  /* ============================================================
     SHARED ROW-MENU CONTROLLER ("Chức năng ▾")
     ============================================================ */
  var _rowMenusBound = false;

  function closeAllRowMenus() {
    var dds = document.querySelectorAll("[data-row-menu-dropdown]");
    for (var i = 0; i < dds.length; i++) {
      dds[i].hidden = true;
    }
    var trs = document.querySelectorAll("[data-row-menu-trigger]");
    for (var j = 0; j < trs.length; j++) {
      trs[j].setAttribute("aria-expanded", "false");
    }
  }

  function toggleRowMenu(menuTrigger) {
    var wrap = closestSel(menuTrigger, "[data-row-menu]");
    var dropdown = wrap ? wrap.querySelector("[data-row-menu-dropdown]") : null;
    if (!dropdown) return;
    var willOpen = dropdown.hidden;
    closeAllRowMenus();
    if (!willOpen) return;
    var rect = menuTrigger.getBoundingClientRect();
    dropdown.hidden = false;
    menuTrigger.setAttribute("aria-expanded", "true");
    var ddRect = dropdown.getBoundingClientRect();
    var spaceBelow = window.innerHeight - rect.bottom;
    var topPos = spaceBelow < ddRect.height + 12 ? Math.max(8, rect.top - ddRect.height - 4) : rect.bottom + 4;
    var leftPos = Math.max(8, Math.min(window.innerWidth - ddRect.width - 8, rect.right - ddRect.width));
    dropdown.style.top = topPos + "px";
    dropdown.style.left = leftPos + "px";
  }

  function initRowMenus() {
    if (_rowMenusBound) return;
    _rowMenusBound = true;

    document.addEventListener("click", function (e) {
      var target = e.target;
      if (!target || target.nodeType !== 1) return;

      var menuTrigger = closestSel(target, "[data-row-menu-trigger]");
      if (menuTrigger) {
        e.preventDefault();
        e.stopPropagation();
        toggleRowMenu(menuTrigger);
        return;
      }

      if (closestSel(target, "[data-row-menu-dropdown]")) {
        // Đóng menu ngay sau khi chọn một mục (để sự kiện click vẫn nổi lên handler xử lý)
        if (closestSel(target, '[role="menuitem"]')) {
          closeAllRowMenus();
        }
        return;
      }

      closeAllRowMenus();
    });

    // Đóng menu đang mở khi cuộn bảng hoặc trang
    window.addEventListener("scroll", closeAllRowMenus, true);
    window.addEventListener("resize", closeAllRowMenus);

    // Điều hướng bàn phím cho toàn bộ menu "Chức năng ▾"
    document.addEventListener("keydown", function (e) {
      var target = e.target;
      if (!target || target.nodeType !== 1) return;
      var wrap = closestSel(target, "[data-row-menu]");
      if (!wrap) {
        if (e.key === "Escape") closeAllRowMenus();
        return;
      }
      var trigger = closestSel(target, "[data-row-menu-trigger]");
      var dropdown = wrap.querySelector("[data-row-menu-dropdown]");
      var items = dropdown
        ? Array.prototype.slice.call(dropdown.querySelectorAll('[role="menuitem"]')).filter(function (el) { return !el.disabled; })
        : [];
      if (e.key === "Tab") {
        closeAllRowMenus();
        return;
      }
      if (trigger && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        e.preventDefault();
        e.stopPropagation();
        toggleRowMenu(trigger);
        if (items.length) items[e.key === "ArrowUp" ? items.length - 1 : 0].focus();
        return;
      }
      if (dropdown && !dropdown.hidden && items.length && ["ArrowDown", "ArrowUp", "Home", "End"].indexOf(e.key) !== -1) {
        e.preventDefault();
        var pos = items.indexOf(document.activeElement);
        var nextPos = e.key === "Home" ? 0
          : e.key === "End" ? items.length - 1
          : e.key === "ArrowDown" ? (pos + 1) % items.length
          : (pos - 1 + items.length) % items.length;
        items[nextPos].focus();
        return;
      }
      var triggerBtn = wrap.querySelector("[data-row-menu-trigger]");
      if (e.key === "Escape") {
        e.stopPropagation();
        closeAllRowMenus();
        if (triggerBtn) triggerBtn.focus();
      }
    });
  }

  function bootstrapGuard() {
    initRowMenus();
    initDomInterceptor();
    if (isAdminPage()) {
      ensureModal();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrapGuard);
  } else {
    bootstrapGuard();
  }

  window.THPGuard = {
    confirm: confirm,
    registerRule: registerRule,
    guardFn: guardFn,
    computeDiff: computeDiff,
    getTeacherAssignedClasses: getTeacherAssignedClasses,
    ensureModal: ensureModal,
    closeAllRowMenus: closeAllRowMenus
  };
})();

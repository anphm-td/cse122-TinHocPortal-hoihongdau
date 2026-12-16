/* ============================================================
   TinHocPortal — ch1-notes.js (THPLessonNotes / THPCh1Notes)
   Tính năng Giấy Note dính (Sticky Notes) cho TOÀN BỘ 5 chương & mọi bài giảng:
   - Nút tròn nổi di chuyển tự do khắp màn hình (lưu vị trí dùng chung)
   - Bấm nút tròn -> tạo & hiện 1 tờ giấy note nhỏ cho bài học đang mở
   - Đặt tên cho từng tờ giấy note (hiện tên khi thu gọn thành ghim nhỏ)
   - Đổi màu giấy note (5 màu), tăng/giảm kích thước chữ (12px - 22px)
   - Kéo góc dưới-phải để phóng to / thu nhỏ tự do cả chiều rộng lẫn chiều cao
   - Kéo thả tờ giấy note khắp màn hình
   - Gán tờ giấy note lên đúng vị trí người dùng muốn trong bài học (cuộn theo nội dung bài)
   - Lưu riêng biệt từng bài học vào localStorage (tự giữ nguyên dữ liệu cũ của ch1-01)
   ============================================================ */
(function (global) {
  "use strict";

  var LEGACY_CH1_PREFIX = "thp-ch1-stickies-v1";
  var STORAGE_PREFIX = "thp-lesson-stickies-v1";
  var FAB_POS_KEY = "thp-ch1-fab-pos-v1";

  var COLORS = [
    { id: "yellow", label: "Vàng giấy note" },
    { id: "blue", label: "Xanh dương" },
    { id: "green", label: "Xanh lá" },
    { id: "pink", label: "Hồng đào" },
    { id: "purple", label: "Tím nhạt" }
  ];

  var MIN_FONT = 12;
  var MAX_FONT = 22;
  var DEFAULT_FONT = 14;

  var DEFAULT_W = 260;
  var DEFAULT_H = 236;
  var MIN_W = 216;
  var MAX_W = 520;
  var MIN_H = 188;
  var MAX_H = 540;

  var ICONS = {
    note: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14a1 1 0 0 1 1 1v10l-5 5H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"/><path d="M15 15v5"/><path d="M15 15h5"/><path d="M8 9h8"/><path d="M8 13h5"/></svg>',
    pin: '<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.2 3.3 16.7 7.8 14.9 9.6l-1.1-.4-2.9 2.9.6 2.1-1.3 1.3-2.6-2.6-3.3 3.3-1-1 3.3-3.3-2.6-2.6 1.3-1.3 2.1.6 2.9-2.9-.4-1.1 1.8-1.8Z"/></svg>',
    minimize: '<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 10h10"/></svg>',
    close: '<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5.5 5.5 14.5 14.5M14.5 5.5 5.5 14.5"/></svg>',
    drag: '<svg viewBox="0 0 20 20" width="13" height="13" fill="currentColor" aria-hidden="true"><circle cx="7" cy="6" r="1.2"/><circle cx="13" cy="6" r="1.2"/><circle cx="7" cy="10" r="1.2"/><circle cx="13" cy="10" r="1.2"/><circle cx="7" cy="14" r="1.2"/><circle cx="13" cy="14" r="1.2"/></svg>',
    resize: '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M13.5 6.5 6.5 13.5"/><path d="M13.5 10.5 10.5 13.5"/></svg>'
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function getUserSuffix() {
    try {
      if (global.THPAuth && typeof global.THPAuth.getCurrentUser === "function") {
        var u = global.THPAuth.getCurrentUser();
        if (u && (u.email || u.id)) return ":" + String(u.email || u.id).toLowerCase();
      }
      var raw = global.localStorage.getItem("thp-current-user");
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && (parsed.email || parsed.id)) return ":" + String(parsed.email || parsed.id).toLowerCase();
      }
    } catch (e) {}
    return ":guest";
  }

  function storageKey(lessonId) {
    return STORAGE_PREFIX + getUserSuffix() + ":" + String(lessonId || "default");
  }

  function legacyCh1Key() {
    return LEGACY_CH1_PREFIX + getUserSuffix();
  }

  function loadNotes(lessonId) {
    if (!lessonId) return [];
    try {
      var key = storageKey(lessonId);
      var raw = global.localStorage.getItem(key);
      if (raw != null) {
        var arr = JSON.parse(raw);
        return Array.isArray(arr) ? arr : [];
      }
      // Tự động kế thừa ghi chú đã tạo trước đó ở ch1-01
      if (lessonId === "ch1-01") {
        var oldRaw = global.localStorage.getItem(legacyCh1Key());
        if (oldRaw) {
          var oldArr = JSON.parse(oldRaw);
          if (Array.isArray(oldArr) && oldArr.length) {
            global.localStorage.setItem(key, JSON.stringify(oldArr));
            return oldArr;
          }
        }
      }
    } catch (e) {}
    return [];
  }

  function saveNotes(lessonId, list) {
    if (!lessonId) return;
    try {
      global.localStorage.setItem(storageKey(lessonId), JSON.stringify(list));
    } catch (e) {}
  }

  function loadFabPos() {
    try {
      var raw = global.localStorage.getItem(FAB_POS_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (typeof p.x === "number" && typeof p.y === "number") {
          return {
            x: clamp(p.x, 12, Math.max(12, global.innerWidth - 68)),
            y: clamp(p.y, 64, Math.max(64, global.innerHeight - 110))
          };
        }
      }
    } catch (e) {}
    var isMobile = global.innerWidth <= 768;
    return {
      x: Math.max(12, global.innerWidth - (isMobile ? 62 : 80)),
      y: Math.max(76, global.innerHeight - (isMobile ? 128 : 136))
    };
  }

  function saveFabPos(pos) {
    try {
      global.localStorage.setItem(FAB_POS_KEY, JSON.stringify({ x: Math.round(pos.x), y: Math.round(pos.y) }));
    } catch (e) {}
  }

  function noteWidth(note) {
    return clamp(Number(note.width) || DEFAULT_W, MIN_W, MAX_W);
  }

  function noteHeight(note) {
    return clamp(Number(note.height) || DEFAULT_H, MIN_H, MAX_H);
  }

  function formatLessonLabel(lesson) {
    if (!lesson) return "bài học này";
    var chMatch = String(lesson.chapterId || lesson.id || "").match(/ch(\d+)/i);
    var chLabel = chMatch ? ("Chương " + chMatch[1]) : "";
    var numMatch = String(lesson.id || "").match(/-(\d+)$/);
    var lessonNo = lesson.order || (numMatch ? parseInt(numMatch[1], 10) : "");
    if (chLabel && lessonNo) return chLabel + " • Bài " + lessonNo;
    if (lesson.title) return lesson.title;
    return chLabel || "bài học này";
  }

  function isChapterListView() {
    return global.location && global.location.hash === "#state-chapter-list";
  }

  /* ---------- Runtime State ---------- */
  var state = {
    active: false,
    lesson: null,
    lessonId: "",
    notes: [],
    fabPos: { x: 0, y: 0 },
    topZ: 82
  };

  var els = {
    fab: null,
    floatingLayer: null,
    pinnedLayer: null,
    stage: null,
    toast: null
  };

  var initialized = false;
  var toastTimer = null;

  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      if (els.toast) els.toast.hidden = true;
    }, 2200);
  }

  function updateVisibilityForHash() {
    if (!state.lessonId) return;
    var show = !isChapterListView();
    state.active = show;
    if (els.fab) els.fab.hidden = !show;
    if (els.floatingLayer) els.floatingLayer.hidden = !show;
    if (!show && els.toast) els.toast.hidden = true;
  }

  function ensureLayers() {
    if (!initialized) {
      initialized = true;

      var fLayer = document.createElement("div");
      fLayer.id = "ch1-sticky-float-layer";
      fLayer.className = "sn-float-layer";
      document.body.appendChild(fLayer);
      els.floatingLayer = fLayer;

      var fab = document.createElement("button");
      fab.type = "button";
      fab.id = "ch1-sticky-fab";
      fab.className = "sn-fab";
      fab.hidden = true;
      fab.setAttribute("aria-label", "Tạo giấy ghi chú mới (kéo để di chuyển nút)");
      fab.setAttribute("title", "Bấm để tạo giấy note mới • Kéo để di chuyển");
      document.body.appendChild(fab);
      els.fab = fab;

      bindFabDragAndClick(fab);

      var toast = document.createElement("div");
      toast.id = "ch1-sticky-toast";
      toast.className = "sn-toast";
      toast.hidden = true;
      document.body.appendChild(toast);
      els.toast = toast;

      global.addEventListener("resize", function () {
        if (!state.active) return;
        state.fabPos.x = clamp(state.fabPos.x, 12, Math.max(12, global.innerWidth - 68));
        state.fabPos.y = clamp(state.fabPos.y, 64, Math.max(64, global.innerHeight - 110));
        applyFabPosition();
        clampFloatingNotes();
      });

      global.addEventListener("hashchange", updateVisibilityForHash);
    }

    var stage = document.querySelector(".lesson-stage");
    if (stage && (!els.pinnedLayer || !stage.contains(els.pinnedLayer))) {
      stage.classList.add("sn-stage-host");
      var pLayer = document.getElementById("ch1-sticky-pinned-layer");
      if (!pLayer) {
        pLayer = document.createElement("div");
        pLayer.id = "ch1-sticky-pinned-layer";
        pLayer.className = "sn-pinned-layer";
      }
      stage.appendChild(pLayer);
      els.pinnedLayer = pLayer;
      els.stage = stage;
    }
  }

  function applyFabPosition() {
    if (!els.fab) return;
    els.fab.style.left = Math.round(state.fabPos.x) + "px";
    els.fab.style.top = Math.round(state.fabPos.y) + "px";
  }

  function updateFabBadge() {
    if (!els.fab) return;
    var count = state.notes.length;
    els.fab.innerHTML =
      ICONS.note +
      (count > 0 ? '<span class="sn-fab__badge">' + count + "</span>" : "");
  }

  function bindFabDragAndClick(fab) {
    var dragging = false;
    var moved = false;
    var startX = 0;
    var startY = 0;
    var origX = 0;
    var origY = 0;

    fab.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      origX = state.fabPos.x;
      origY = state.fabPos.y;
      fab.classList.add("is-dragging");
      try { fab.setPointerCapture(e.pointerId); } catch (err) {}
    });

    fab.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        moved = true;
      }
      state.fabPos.x = clamp(origX + dx, 12, Math.max(12, global.innerWidth - 68));
      state.fabPos.y = clamp(origY + dy, 64, Math.max(64, global.innerHeight - 110));
      applyFabPosition();
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      fab.classList.remove("is-dragging");
      try { fab.releasePointerCapture(e.pointerId); } catch (err) {}
      if (moved) {
        saveFabPos(state.fabPos);
      } else {
        createNewStickyNearFab();
      }
    }

    fab.addEventListener("pointerup", endDrag);
    fab.addEventListener("pointercancel", function () {
      dragging = false;
      fab.classList.remove("is-dragging");
    });
  }

  function persistCurrent() {
    saveNotes(state.lessonId, state.notes);
  }

  function createNewStickyNearFab() {
    if (!state.lessonId) return;
    var offset = (state.notes.filter(function (n) { return !n.pinned; }).length % 5) * 18;
    var nx = state.fabPos.x - DEFAULT_W - 14 - offset;
    if (nx < 16) nx = state.fabPos.x + 68 + offset;
    nx = clamp(nx, 16, Math.max(16, global.innerWidth - DEFAULT_W - 16));
    var ny = clamp(state.fabPos.y - 50 + offset, 64, Math.max(64, global.innerHeight - DEFAULT_H - 20));

    var note = {
      id: "sn-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      title: "",
      text: "",
      color: "yellow",
      fontSize: DEFAULT_FONT,
      width: DEFAULT_W,
      height: DEFAULT_H,
      pinned: false,
      collapsed: false,
      x: Math.round(nx),
      y: Math.round(ny),
      z: ++state.topZ
    };

    state.notes.push(note);
    persistCurrent();
    updateFabBadge();
    renderAllNotes();

    setTimeout(function () {
      var titleEl = document.querySelector('[data-sn-id="' + note.id + '"] .sn-title-input');
      if (titleEl) titleEl.focus();
    }, 30);
  }

  function clampFloatingNotes() {
    var changed = false;
    state.notes.forEach(function (n) {
      if (n.pinned) return;
      var w = n.collapsed ? 140 : noteWidth(n);
      var nx = clamp(n.x, 10, Math.max(10, global.innerWidth - w - 10));
      var ny = clamp(n.y, 58, Math.max(58, global.innerHeight - 100));
      if (nx !== n.x || ny !== n.y) {
        n.x = Math.round(nx);
        n.y = Math.round(ny);
        changed = true;
      }
    });
    if (changed) {
      persistCurrent();
      renderAllNotes();
    }
  }

  function findNote(id) {
    for (var i = 0; i < state.notes.length; i++) {
      if (state.notes[i].id === id) return state.notes[i];
    }
    return null;
  }

  function pinNoteToStage(noteId, noteEl) {
    var note = findNote(noteId);
    if (!note || !els.stage || !noteEl) return;

    var noteRect = noteEl.getBoundingClientRect();
    var stageRect = els.stage.getBoundingClientRect();

    var relX = Math.round(noteRect.left - stageRect.left);
    var relY = Math.round(noteRect.top - stageRect.top);
    var maxY = Math.max(0, els.stage.offsetHeight - 60);
    relY = clamp(relY, -16, maxY);

    note.pinned = true;
    note.x = relX;
    note.y = relY;
    note.z = ++state.topZ;
    persistCurrent();
    renderAllNotes();
    showToast("Đã gán giấy note vào vị trí này trong " + formatLessonLabel(state.lesson) + ".");
  }

  function unpinNoteToScreen(noteId, noteEl) {
    var note = findNote(noteId);
    if (!note || !noteEl) return;

    var noteRect = noteEl.getBoundingClientRect();
    var w = noteWidth(note);
    note.pinned = false;
    note.collapsed = false;
    note.x = Math.round(clamp(noteRect.left, 12, Math.max(12, global.innerWidth - w - 12)));
    note.y = Math.round(clamp(noteRect.top, 60, Math.max(60, global.innerHeight - 140)));
    note.z = ++state.topZ;
    persistCurrent();
    renderAllNotes();
    showToast("Đã gỡ giấy note khỏi bài — bạn có thể kéo tự do trên màn hình.");
  }

  function deleteNote(noteId) {
    state.notes = state.notes.filter(function (n) { return n.id !== noteId; });
    persistCurrent();
    updateFabBadge();
    renderAllNotes();
  }

  function buildNoteElement(note) {
    var el = document.createElement("div");
    el.className = "sn-note sn-color--" + esc(note.color || "yellow") +
      (note.pinned ? " is-pinned" : " is-floating") +
      (note.collapsed ? " is-collapsed" : "");
    el.setAttribute("data-sn-id", note.id);
    el.style.left = Math.round(note.x) + "px";
    el.style.top = Math.round(note.y) + "px";
    el.style.zIndex = note.pinned ? String(25 + ((note.z || 1) % 15)) : String(note.z || 82);

    if (note.collapsed) {
      var customTitle = (note.title || "").trim();
      var fallbackLine = (note.text || "").trim().split(/\r?\n/)[0];
      var preview = customTitle || fallbackLine || "Giấy ghi chú";
      if (preview.length > 28) preview = preview.slice(0, 27) + "...";

      el.innerHTML =
        '<button type="button" class="sn-mini-chip" data-sn-expand title="Bấm để mở giấy note • Kéo để dời vị trí">' +
          '<span class="sn-mini-chip__icon">' + (note.pinned ? ICONS.pin : ICONS.note) + "</span>" +
          '<span class="sn-mini-chip__txt">' + esc(preview) + "</span>" +
        "</button>";

      var chip = el.querySelector("[data-sn-expand]");
      bindNoteDrag(el, chip, note, function onTapOnly() {
        note.collapsed = false;
        note.z = ++state.topZ;
        persistCurrent();
        renderAllNotes();
      });
      return el;
    }

    var w = noteWidth(note);
    var h = noteHeight(note);
    el.style.width = w + "px";
    el.style.height = h + "px";

    var dotsHtml = COLORS.map(function (c) {
      return (
        '<button type="button" class="sn-dot sn-dot--' + c.id + (note.color === c.id ? " is-active" : "") + '"' +
          ' data-sn-color="' + c.id + '" title="' + esc(c.label) + '" aria-label="Đổi màu ' + esc(c.label) + '"></button>'
      );
    }).join("");

    var fontSize = clamp(Number(note.fontSize) || DEFAULT_FONT, MIN_FONT, MAX_FONT);

    el.innerHTML =
      '<div class="sn-head" data-sn-drag-handle title="Giữ và kéo để di chuyển giấy note">' +
        '<div class="sn-head__left">' +
          '<span class="sn-grip">' + ICONS.drag + "</span>" +
          '<span class="sn-status">' + (note.pinned ? "Đã gán vào bài" : "Ghi chú nổi") + "</span>" +
        "</div>" +
        '<div class="sn-head__btns">' +
          '<button type="button" class="sn-hbtn" data-sn-collapse title="Thu gọn thành ghim nhỏ" aria-label="Thu gọn">' + ICONS.minimize + "</button>" +
          '<button type="button" class="sn-hbtn sn-hbtn--danger" data-sn-delete title="Xóa giấy note" aria-label="Xóa">' + ICONS.close + "</button>" +
        "</div>" +
      "</div>" +
      '<div class="sn-title-wrap">' +
        '<input type="text" class="sn-title-input" maxlength="60" placeholder="Đặt tên ghi chú..." value="' + esc(note.title || "") + '">' +
      "</div>" +
      '<div class="sn-body">' +
        '<textarea class="sn-textarea" style="font-size:' + fontSize + 'px;" placeholder="Viết ghi chú của bạn vào đây...">' + esc(note.text || "") + "</textarea>" +
      "</div>" +
      '<div class="sn-foot">' +
        '<div class="sn-palette" role="group" aria-label="Chọn màu giấy note">' + dotsHtml + "</div>" +
        '<div class="sn-foot__right">' +
          '<div class="sn-font-ctrl" role="group" aria-label="Cỡ chữ">' +
            '<button type="button" class="sn-fbtn" data-sn-font="-2" title="Giảm cỡ chữ" aria-label="Giảm cỡ chữ">A-</button>' +
            '<span class="sn-fval">' + fontSize + "</span>" +
            '<button type="button" class="sn-fbtn" data-sn-font="2" title="Tăng cỡ chữ" aria-label="Tăng cỡ chữ">A+</button>' +
          "</div>" +
          '<button type="button" class="sn-pin-btn' + (note.pinned ? " is-pinned" : "") + '" data-sn-toggle-pin title="' + (note.pinned ? "Gỡ khỏi vị trí bài học" : "Gán cố định lên đúng vị trí này trong bài") + '">' +
            ICONS.pin +
            "<span>" + (note.pinned ? "Gỡ gán" : "Gán vào bài") + "</span>" +
          "</button>" +
        "</div>" +
      "</div>" +
      '<div class="sn-resize-handle" data-sn-resize-handle title="Kéo để thay đổi kích thước giấy note" aria-label="Thay đổi kích thước">' + ICONS.resize + "</div>";

    el.addEventListener("pointerdown", function () {
      note.z = ++state.topZ;
      el.style.zIndex = note.pinned ? String(25 + ((note.z || 1) % 15)) : String(note.z);
    });

    var handle = el.querySelector("[data-sn-drag-handle]");
    bindNoteDrag(el, handle, note, null);

    var resizeHandle = el.querySelector("[data-sn-resize-handle]");
    bindNoteResize(el, resizeHandle, note);

    var titleInput = el.querySelector(".sn-title-input");
    var ta = el.querySelector(".sn-textarea");
    if (titleInput) {
      titleInput.addEventListener("input", function () {
        note.title = titleInput.value;
        persistCurrent();
      });
      titleInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && ta) {
          e.preventDefault();
          ta.focus();
        }
      });
    }

    if (ta) {
      ta.addEventListener("input", function () {
        note.text = ta.value;
        persistCurrent();
      });
    }

    el.querySelectorAll("[data-sn-color]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextColor = btn.getAttribute("data-sn-color") || "yellow";
        note.color = nextColor;
        persistCurrent();
        COLORS.forEach(function (c) { el.classList.remove("sn-color--" + c.id); });
        el.classList.add("sn-color--" + nextColor);
        el.querySelectorAll("[data-sn-color]").forEach(function (d) {
          d.classList.toggle("is-active", d === btn);
        });
      });
    });

    el.querySelectorAll("[data-sn-font]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var delta = Number(btn.getAttribute("data-sn-font")) || 0;
        var nextSize = clamp((Number(note.fontSize) || DEFAULT_FONT) + delta, MIN_FONT, MAX_FONT);
        note.fontSize = nextSize;
        persistCurrent();
        if (ta) ta.style.fontSize = nextSize + "px";
        var fVal = el.querySelector(".sn-fval");
        if (fVal) fVal.textContent = String(nextSize);
      });
    });

    var pinBtn = el.querySelector("[data-sn-toggle-pin]");
    if (pinBtn) {
      pinBtn.addEventListener("click", function () {
        if (note.pinned) {
          unpinNoteToScreen(note.id, el);
        } else {
          pinNoteToStage(note.id, el);
        }
      });
    }

    var collapseBtn = el.querySelector("[data-sn-collapse]");
    if (collapseBtn) {
      collapseBtn.addEventListener("click", function () {
        note.collapsed = true;
        persistCurrent();
        renderAllNotes();
      });
    }

    var delBtn = el.querySelector("[data-sn-delete]");
    if (delBtn) {
      delBtn.addEventListener("click", function () {
        deleteNote(note.id);
      });
    }

    return el;
  }

  function bindNoteDrag(noteEl, handleEl, note, onTapOnly) {
    if (!handleEl) return;
    var dragging = false;
    var moved = false;
    var startX = 0;
    var startY = 0;
    var origX = 0;
    var origY = 0;

    handleEl.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      if (!onTapOnly && e.target && e.target.closest("button")) return;

      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      origX = note.x;
      origY = note.y;
      noteEl.classList.add("is-dragging");
      try { handleEl.setPointerCapture(e.pointerId); } catch (err) {}
    });

    handleEl.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        moved = true;
      }

      if (note.pinned) {
        var maxY = els.stage ? Math.max(0, els.stage.offsetHeight - 48) : 3000;
        note.x = Math.round(origX + dx);
        note.y = Math.round(clamp(origY + dy, -20, maxY));
      } else {
        var w = note.collapsed ? 140 : noteWidth(note);
        note.x = Math.round(clamp(origX + dx, 8, Math.max(8, global.innerWidth - w - 8)));
        note.y = Math.round(clamp(origY + dy, 56, Math.max(56, global.innerHeight - 64)));
      }

      noteEl.style.left = note.x + "px";
      noteEl.style.top = note.y + "px";
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      noteEl.classList.remove("is-dragging");
      try { handleEl.releasePointerCapture(e.pointerId); } catch (err) {}
      if (moved) {
        persistCurrent();
      } else if (typeof onTapOnly === "function") {
        onTapOnly();
      }
    }

    handleEl.addEventListener("pointerup", endDrag);
    handleEl.addEventListener("pointercancel", function () {
      dragging = false;
      noteEl.classList.remove("is-dragging");
    });
  }

  function bindNoteResize(noteEl, resizeEl, note) {
    if (!resizeEl) return;
    var resizing = false;
    var startX = 0;
    var startY = 0;
    var origW = DEFAULT_W;
    var origH = DEFAULT_H;

    resizeEl.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.stopPropagation();
      resizing = true;
      startX = e.clientX;
      startY = e.clientY;
      origW = noteEl.offsetWidth || noteWidth(note);
      origH = noteEl.offsetHeight || noteHeight(note);
      noteEl.classList.add("is-resizing");
      try { resizeEl.setPointerCapture(e.pointerId); } catch (err) {}
    });

    resizeEl.addEventListener("pointermove", function (e) {
      if (!resizing) return;
      var maxAllowedW = note.pinned ? MAX_W : Math.min(MAX_W, Math.max(MIN_W, global.innerWidth - note.x - 10));
      var maxAllowedH = note.pinned ? MAX_H : Math.min(MAX_H, Math.max(MIN_H, global.innerHeight - note.y - 10));

      var nextW = Math.round(clamp(origW + (e.clientX - startX), MIN_W, maxAllowedW));
      var nextH = Math.round(clamp(origH + (e.clientY - startY), MIN_H, maxAllowedH));

      note.width = nextW;
      note.height = nextH;
      noteEl.style.width = nextW + "px";
      noteEl.style.height = nextH + "px";
    });

    function endResize(e) {
      if (!resizing) return;
      resizing = false;
      noteEl.classList.remove("is-resizing");
      try { resizeEl.releasePointerCapture(e.pointerId); } catch (err) {}
      persistCurrent();
    }

    resizeEl.addEventListener("pointerup", endResize);
    resizeEl.addEventListener("pointercancel", function () {
      resizing = false;
      noteEl.classList.remove("is-resizing");
    });
  }

  var paneState = {
    host: null,
    onCountChange: null
  };

  function notifyPaneCount() {
    if (typeof paneState.onCountChange === "function") {
      paneState.onCountChange(state.notes ? state.notes.length : 0);
    }
  }

  function renderNotesPane() {
    var host = paneState.host || document.getElementById("lesson-notes-host");
    if (!host) return;
    paneState.host = host;

    if (!state.lessonId) {
      host.innerHTML = '<div class="cr-notes-empty"><p style="margin:0;">Hãy mở một bài học để ghi chú.</p></div>';
      notifyPaneCount();
      return;
    }

    if (!state.notes.length) {
      host.innerHTML =
        '<div class="cr-notes-empty">' +
          '<p style="margin:0;">Chưa có ghi chú nào cho <strong>' + esc(formatLessonLabel(state.lesson)) + "</strong>.</p>" +
          '<button type="button" class="btn btn--primary btn--sm" data-pane-add-note>+ Tạo ghi chú đầu tiên</button>' +
        "</div>";
      var firstBtn = host.querySelector("[data-pane-add-note]");
      if (firstBtn) firstBtn.addEventListener("click", createPaneNote);
      notifyPaneCount();
      return;
    }

    host.innerHTML = state.notes.map(function (n, idx) {
      var titleVal = n.title || ("Ghi chú #" + (idx + 1));
      var textVal = n.text || n.content || "";
      return (
        '<article class="cr-note-card" data-pane-note-id="' + esc(n.id) + '">' +
          '<div class="cr-note-card__head">' +
            '<input type="text" class="cr-note-card__title" data-pane-title value="' + esc(titleVal) + '" placeholder="Tiêu đề ghi chú..." aria-label="Tiêu đề ghi chú">' +
            '<button type="button" class="cr-pane-icon-btn" data-pane-del title="Xóa ghi chú" aria-label="Xóa ghi chú">' +
              ICONS.close +
            "</button>" +
          "</div>" +
          '<textarea class="cr-note-card__body" data-pane-body placeholder="Nhập nội dung cần nhớ, công thức hoặc ý chính của bài..." aria-label="Nội dung ghi chú">' + esc(textVal) + "</textarea>" +
          '<div class="cr-note-card__foot">' +
            '<span>Tự động lưu theo bài học</span>' +
            '<button type="button" class="btn btn--secondary btn--sm" style="height:26px;padding:0 8px;font-size:11.5px;" data-pane-pin>' +
              (n.pinned ? "Đã ghim trên bài (Bỏ ghim)" : "Ghim lên bài đọc") +
            "</button>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    Array.prototype.slice.call(host.querySelectorAll("[data-pane-note-id]")).forEach(function (card) {
      var nid = card.getAttribute("data-pane-note-id");
      var note = state.notes.find(function (x) { return String(x.id) === String(nid); });
      if (!note) return;

      var titleIn = card.querySelector("[data-pane-title]");
      var bodyIn = card.querySelector("[data-pane-body]");
      var delBtn = card.querySelector("[data-pane-del]");
      var pinBtn = card.querySelector("[data-pane-pin]");

      if (titleIn) {
        titleIn.addEventListener("input", function () {
          note.title = titleIn.value;
          persistCurrent();
          renderAllNotes();
        });
      }
      if (bodyIn) {
        bodyIn.addEventListener("input", function () {
          note.text = bodyIn.value;
          persistCurrent();
          renderAllNotes();
        });
      }
      if (pinBtn) {
        pinBtn.addEventListener("click", function () {
          note.pinned = !note.pinned;
          if (note.pinned) {
            note.minimized = false;
            var scrollBox = document.querySelector(".cr-center__scroll");
            note.pinY = scrollBox ? Math.max(24, scrollBox.scrollTop + 60) : Math.max(24, window.scrollY + 120);
            note.pinX = 24;
          }
          persistCurrent();
          renderAllNotes();
          renderNotesPane();
        });
      }
      if (delBtn) {
        delBtn.addEventListener("click", function () {
          state.notes = state.notes.filter(function (x) { return String(x.id) !== String(nid); });
          persistCurrent();
          updateFabBadge();
          renderAllNotes();
          renderNotesPane();
        });
      }
    });

    notifyPaneCount();
  }

  function createPaneNote() {
    if (!state.lessonId) return;
    var nextIdx = state.notes.length + 1;
    var newNote = {
      id: "n-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      title: "Ghi chú #" + nextIdx,
      text: "",
      color: COLORS[(nextIdx - 1) % COLORS.length].id,
      fontSize: DEFAULT_FONT,
      width: DEFAULT_W,
      height: DEFAULT_H,
      x: 40,
      y: 110,
      pinned: false,
      minimized: true,
      z: ++state.topZ
    };
    state.notes.unshift(newNote);
    persistCurrent();
    updateFabBadge();
    renderNotesPane();
    var host = paneState.host || document.getElementById("lesson-notes-host");
    var firstBody = host && host.querySelector("[data-pane-body]");
    if (firstBody) firstBody.focus();
  }

  function renderAllNotes() {
    if (!els.floatingLayer || !els.pinnedLayer) return;
    els.floatingLayer.innerHTML = "";
    els.pinnedLayer.innerHTML = "";
    if (!state.lessonId) return;

    // Chỉ hiển thị trên mặt bài đọc những tờ giấy đã được người dùng chủ động bấm "Ghim lên bài đọc"
    state.notes.forEach(function (note) {
      if (note.pinned) {
        var node = buildNoteElement(note);
        els.pinnedLayer.appendChild(node);
      }
    });
  }

  function sync(lesson, opts) {
    ensureLayers();
    if (opts && opts.onCountChange) {
      paneState.onCountChange = opts.onCountChange;
    }
    if (els.fab) els.fab.hidden = true;
    if (!lesson || !lesson.id) {
      state.active = false;
      state.lesson = null;
      state.lessonId = "";
      if (els.floatingLayer) els.floatingLayer.innerHTML = "";
      if (els.pinnedLayer) els.pinnedLayer.innerHTML = "";
      if (els.toast) els.toast.hidden = true;
      renderNotesPane();
      return;
    }

    state.lesson = lesson;
    state.lessonId = String(lesson.id);
    state.notes = loadNotes(state.lessonId);
    state.fabPos = loadFabPos();
    state.topZ = state.notes.reduce(function (m, n) { return Math.max(m, n.z || 82); }, 82);

    renderAllNotes();
    renderNotesPane();
  }

  var api = {
    sync: sync,
    addNote: createPaneNote,
    renderPane: renderNotesPane
  };
  global.THPCh1Notes = api;
  global.THPLessonNotes = api;
})(window);

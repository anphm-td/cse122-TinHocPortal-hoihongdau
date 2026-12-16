/* TinHocPortal — Chuyển chế độ Sáng / Tối, Cỡ chữ lớn & 2 Chế độ Học tập (Standard / Ocean) */
(function () {
  "use strict";

  var STORAGE_KEY = "thp-theme";
  var FONT_KEY = "thp-large-font";
  var MODE_KEY = "thp-learning-mode";
  var SETTINGS_KEY = "thp_settings_v2";
  var root = document.documentElement;

  function normalizeLearningMode(mode) {
    var raw = String(mode || "").toLowerCase().trim();
    if (raw === "ocean" || raw === "ocean-themed" || raw === "biensau") {
      return "ocean";
    }
    return "standard";
  }

  function getUrlModeOverride() {
    try {
      var m = /[?&]mode=(standard|ocean|ocean-themed)\b/i.exec(window.location.search);
      if (m) return normalizeLearningMode(m[1]);
    } catch (e) {}
    return null;
  }

  function getSavedTheme() {
    try {
      var m = /[?&]theme=(light|dark)\b/.exec(window.location.search);
      if (m) return m[1];
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {}
    return "dark";
  }

  function getSavedLargeFont() {
    try {
      return localStorage.getItem(FONT_KEY) === "1";
    } catch (e) {}
    return false;
  }

  function readSettingsLearningMode() {
    try {
      var raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed) && typeof parsed.learningMode === "string") {
        var val = parsed.learningMode.toLowerCase().trim();
        if (val === "standard" || val === "ocean" || val === "ocean-themed" || val === "biensau") {
          return normalizeLearningMode(val);
        }
      }
    } catch (e) {}
    return null;
  }

  function syncSettingsLearningMode(next) {
    try {
      var raw = localStorage.getItem(SETTINGS_KEY);
      var obj = null;
      if (raw) {
        try {
          var parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            obj = parsed;
          }
        } catch (parseErr) {}
      }
      if (!obj) {
        obj = {};
      }
      if (obj.learningMode !== next) {
        obj.learningMode = next;
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(obj));
      }
    } catch (e) {}
  }

  function getSavedLearningMode() {
    var urlMode = getUrlModeOverride();
    if (urlMode) return urlMode;
    try {
      var saved = localStorage.getItem(MODE_KEY);
      if (saved) return normalizeLearningMode(saved);
    } catch (e) {}
    var fromSettings = readSettingsLearningMode();
    if (fromSettings) return fromSettings;
    return "standard";
  }

  function getLearningMode() {
    var attr = root ? root.getAttribute("data-learning-mode") : null;
    if (attr === "ocean" || attr === "standard") return attr;
    return getSavedLearningMode();
  }

  function applyTheme(theme, persist) {
    var next = theme === "light" ? "light" : "dark";
    if (next === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
    // Bootstrap (vùng .bs) đổi biến thể theo data-bs-theme; dự án dùng "tối = không có data-theme"
    root.setAttribute("data-bs-theme", next);
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    }
    var darkSwitches = document.querySelectorAll('input[name="darkMode"]');
    darkSwitches.forEach(function (darkSwitch) {
      darkSwitch.checked = next !== "light";
    });
    var themeBtns = document.querySelectorAll("[data-theme-toggle]");
    themeBtns.forEach(function (btn) {
      var isLight = next === "light";
      btn.setAttribute("aria-pressed", isLight ? "false" : "true");
      btn.setAttribute("title", isLight ? "Chuyển sang giao diện Tối" : "Chuyển sang giao diện Sáng");
      var lbl = btn.querySelector("[data-theme-label]");
      if (lbl) lbl.textContent = isLight ? "Sáng" : "Tối";
    });
    return next;
  }

  function applyLargeFont(enabled, persist) {
    var isOn = !!enabled;
    if (isOn) {
      root.setAttribute("data-font", "large");
    } else {
      root.removeAttribute("data-font");
    }
    if (persist) {
      try { localStorage.setItem(FONT_KEY, isOn ? "1" : "0"); } catch (e) {}
    }
    var fontSwitches = document.querySelectorAll('input[name="largeFont"]');
    fontSwitches.forEach(function (fontSwitch) {
      fontSwitch.checked = isOn;
    });
    return isOn;
  }

  function syncLearningModeControls(mode) {
    var current = normalizeLearningMode(mode || getLearningMode());
    var isOcean = current === "ocean";

    // Đồng bộ radio / checkbox input[name="learningMode"]
    var inputs = document.querySelectorAll('input[name="learningMode"]');
    inputs.forEach(function (input) {
      if (input.type === "checkbox") {
        input.checked = isOcean;
      } else {
        input.checked = normalizeLearningMode(input.value) === current;
      }
      var card = input.closest(".mode-choice-card");
      if (card) {
        card.classList.toggle("is-active", input.checked);
      }
    });

    // Đồng bộ tất cả công tắc / nút [data-learning-mode-switch]
    var switches = document.querySelectorAll("[data-learning-mode-switch]");
    switches.forEach(function (el) {
      el.setAttribute("data-current-mode", current);
      var segButtons = el.querySelectorAll("[data-mode]");
      if (segButtons.length > 0) {
        segButtons.forEach(function (btn) {
          var btnMode = normalizeLearningMode(btn.getAttribute("data-mode"));
          var active = btnMode === current;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", active ? "true" : "false");
        });
      } else {
        // Nút toggle đơn hoặc nút chọn 1 chế độ cụ thể
        var fixedMode = el.getAttribute("data-mode");
        if (fixedMode) {
          var isMatch = normalizeLearningMode(fixedMode) === current;
          el.classList.toggle("is-active", isMatch);
          el.setAttribute("aria-pressed", isMatch ? "true" : "false");
        } else {
          el.classList.toggle("is-ocean", isOcean);
          el.setAttribute("aria-pressed", isOcean ? "true" : "false");
          el.setAttribute(
            "title",
            isOcean
              ? "Đang ở Chế độ Biển sâu — nhấn để chuyển sang Học thông thường"
              : "Đang ở Chế độ Học thông thường — nhấn để chuyển sang Biển sâu"
          );
          var labelEl = el.querySelector("[data-mode-label], .mode-switcher__label");
          if (labelEl) {
            labelEl.textContent = isOcean ? "Chủ đề Biển sâu" : "Học thông thường";
          } else if (el.getAttribute("data-auto-label") !== "false" && el.children.length === 0) {
            el.textContent = isOcean ? "Chủ đề Biển sâu" : "Học thông thường";
          }
        }
      }
    });
  }

  function applyLearningMode(mode, persist, silent) {
    var prev = root.getAttribute("data-learning-mode") || null;
    var next = normalizeLearningMode(mode);
    var shouldPersist = persist !== false;

    root.setAttribute("data-learning-mode", next);

    if (shouldPersist) {
      try { localStorage.setItem(MODE_KEY, next); } catch (e) {}
      syncSettingsLearningMode(next);
    }

    syncLearningModeControls(next);

    if (!silent && typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
      try {
        window.dispatchEvent(
          new CustomEvent("thp:modechange", {
            detail: { mode: next, previousMode: prev }
          })
        );
      } catch (e) {}
    }

    return next;
  }

  function toggleLearningMode(persist) {
    var next = getLearningMode() === "ocean" ? "standard" : "ocean";
    return applyLearningMode(next, persist !== false);
  }

  // Áp dụng sớm trước khi paint để tránh nhấp nháy
  applyTheme(getSavedTheme(), false);
  applyLargeFont(getSavedLargeFont(), false);

  var initialUrlMode = getUrlModeOverride();
  var initialMode = initialUrlMode || getSavedLearningMode();
  applyLearningMode(initialMode, !!initialUrlMode, true);

  window.THPTheme = {
    applyTheme: applyTheme,
    setTheme: applyTheme,
    applyLargeFont: applyLargeFont,
    getSavedTheme: getSavedTheme,
    getSavedLargeFont: getSavedLargeFont,
    getLearningMode: getLearningMode,
    getSavedLearningMode: getSavedLearningMode,
    applyLearningMode: applyLearningMode,
    setLearningMode: applyLearningMode,
    toggleLearningMode: toggleLearningMode,
    syncLearningModeControls: syncLearningModeControls,
    isOceanMode: function () { return getLearningMode() === "ocean"; },
    isStandardMode: function () { return getLearningMode() === "standard"; }
  };

  function bindGlobalListeners() {
    var darkSwitches = document.querySelectorAll('input[name="darkMode"]');
    darkSwitches.forEach(function (darkSwitch) {
      darkSwitch.checked = root.getAttribute("data-theme") !== "light";
      darkSwitch.addEventListener("change", function () {
        applyTheme(darkSwitch.checked ? "dark" : "light", true);
      });
    });

    var fontSwitches = document.querySelectorAll('input[name="largeFont"]');
    fontSwitches.forEach(function (fontSwitch) {
      fontSwitch.checked = root.getAttribute("data-font") === "large";
      fontSwitch.addEventListener("change", function () {
        applyLargeFont(fontSwitch.checked, true);
      });
    });

    syncLearningModeControls(getLearningMode());
    applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark", false);

    // Event delegation cho mọi nút chuyển chế độ tĩnh lẫn được render động
    document.addEventListener("click", function (e) {
      var thBtn = e.target.closest("[data-theme-toggle]");
      if (thBtn) {
        e.preventDefault();
        var curLight = root.getAttribute("data-theme") === "light";
        applyTheme(curLight ? "dark" : "light", true);
        return;
      }
      var modeBtn = e.target.closest("[data-learning-mode-switch] [data-mode]");
      if (modeBtn) {
        e.preventDefault();
        applyLearningMode(modeBtn.getAttribute("data-mode"), true);
        return;
      }
      var sw = e.target.closest("[data-learning-mode-switch]");
      if (sw) {
        // Nếu là container chứa các nút con [data-mode] nhưng bấm ra vùng đệm thì bỏ qua
        if (sw.querySelector("[data-mode]")) return;
        e.preventDefault();
        var fixedMode = sw.getAttribute("data-mode");
        if (fixedMode) {
          applyLearningMode(fixedMode, true);
        } else {
          toggleLearningMode(true);
        }
      }
    });

    document.addEventListener("change", function (e) {
      var target = e.target;
      if (!target || target.name !== "learningMode") return;
      if (target.type === "checkbox") {
        applyLearningMode(target.checked ? "ocean" : "standard", true);
      } else if (target.checked) {
        applyLearningMode(target.value, true);
      }
    });

    // Đồng bộ giữa nhiều tab trình duyệt
    window.addEventListener("storage", function (e) {
      if (!e) return;
      if (e.key === MODE_KEY && e.newValue) {
        applyLearningMode(e.newValue, false);
      } else if (e.key === SETTINGS_KEY && e.newValue) {
        var modeFromSettings = readSettingsLearningMode();
        if (modeFromSettings && modeFromSettings !== getLearningMode()) {
          applyLearningMode(modeFromSettings, false);
        }
      } else if (e.key === STORAGE_KEY && e.newValue) {
        applyTheme(e.newValue, false);
      } else if (e.key === FONT_KEY) {
        applyLargeFont(e.newValue === "1", false);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindGlobalListeners);
  } else {
    bindGlobalListeners();
  }
})();

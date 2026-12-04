/* TinHocPortal — Chuyển chế độ Sáng / Tối & Cỡ chữ lớn (đồng bộ từ Cài đặt) */
(function () {
  var STORAGE_KEY = "thp-theme";
  var FONT_KEY = "thp-large-font";
  var root = document.documentElement;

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

  function applyTheme(theme, persist) {
    var next = theme === "light" ? "light" : "dark";
    if (next === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    }
    var darkSwitch = document.querySelector('input[name="darkMode"]');
    if (darkSwitch) darkSwitch.checked = next !== "light";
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
    var fontSwitch = document.querySelector('input[name="largeFont"]');
    if (fontSwitch) fontSwitch.checked = isOn;
  }

  // Áp dụng sớm trước khi render để tránh nhấp nháy
  applyTheme(getSavedTheme(), false);
  applyLargeFont(getSavedLargeFont(), false);

  window.THPTheme = {
    applyTheme: applyTheme,
    applyLargeFont: applyLargeFont,
    getSavedTheme: getSavedTheme,
    getSavedLargeFont: getSavedLargeFont
  };

  document.addEventListener("DOMContentLoaded", function () {
    var darkSwitch = document.querySelector('input[name="darkMode"]');
    if (darkSwitch) {
      darkSwitch.checked = root.getAttribute("data-theme") !== "light";
      darkSwitch.addEventListener("change", function () {
        applyTheme(darkSwitch.checked ? "dark" : "light", true);
      });
    }

    var fontSwitch = document.querySelector('input[name="largeFont"]');
    if (fontSwitch) {
      fontSwitch.checked = root.getAttribute("data-font") === "large";
      fontSwitch.addEventListener("change", function () {
        applyLargeFont(fontSwitch.checked, true);
      });
    }
  });
})();

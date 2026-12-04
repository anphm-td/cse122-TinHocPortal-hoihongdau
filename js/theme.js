/* TinHocPortal — Chuyển chế độ Sáng / Tối (điều khiển từ trang Cài đặt) */
(function () {
  var STORAGE_KEY = "thp-theme";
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

  function applyTheme(theme, persist) {
    var next = theme === "light" ? "light" : "dark";
    if (next === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
    }
    var darkSwitch = document.querySelector('input[name="darkMode"]');
    if (darkSwitch) {
      darkSwitch.checked = next !== "light";
    }
  }

  // Áp dụng sớm trước khi render để tránh nhấp nháy
  applyTheme(getSavedTheme(), false);

  document.addEventListener("DOMContentLoaded", function () {
    var darkSwitch = document.querySelector('input[name="darkMode"]');
    if (!darkSwitch) return;

    darkSwitch.checked = root.getAttribute("data-theme") !== "light";

    darkSwitch.addEventListener("change", function () {
      applyTheme(darkSwitch.checked ? "dark" : "light", true);
    });

    if (darkSwitch.form) {
      darkSwitch.form.addEventListener("reset", function () {
        setTimeout(function () {
          applyTheme(darkSwitch.checked ? "dark" : "light", true);
        }, 0);
      });
    }
  });
})();

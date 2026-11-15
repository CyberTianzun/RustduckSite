(function () {
  var STORAGE_KEY = "rustduck_site_lang";

  function applyLang(lang) {
    var normalized = lang === "zh" ? "zh" : "en";
    document.documentElement.setAttribute("data-active-lang", normalized);
    document.documentElement.setAttribute("lang", normalized === "zh" ? "zh-CN" : "en");
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var isMatch = btn.getAttribute("data-set-lang") === normalized;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    }
  }

  function init() {
    var params = new URLSearchParams(window.location.search);
    var queryLang = params.get("lang");
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (_) {}

    var initial = queryLang || saved || "en";
    applyLang(initial);

    document.addEventListener("click", function (e) {
      var target = e.target.closest("[data-set-lang]");
      if (!target) return;
      var chosen = target.getAttribute("data-set-lang");
      try {
        localStorage.setItem(STORAGE_KEY, chosen);
      } catch (_) {}
      applyLang(chosen);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

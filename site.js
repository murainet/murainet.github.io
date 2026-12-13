/* Laman panduan Murai: tema, bahasa (BM lalai, EN), versi firmware daripada manifest pemasang. */
(function () {
  "use strict";

  var root = document.documentElement;
  var store = {
    get: function (key) { try { return window.localStorage.getItem(key); } catch (error) { return null; } },
    set: function (key, value) { try { window.localStorage.setItem(key, value); } catch (error) { /* mod peribadi */ } }
  };

  /* Tema dan bahasa ditetapkan sebelum badan dilukis supaya tiada kelipan. */
  var theme = store.get("murainet.theme");
  if (theme !== "dark" && theme !== "light") {
    theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  var language = store.get("murainet.lang") === "en" ? "en" : "ms";
  var query = new URLSearchParams(window.location.search);
  if (query.get("lang") === "en" || query.get("lang") === "ms") { language = query.get("lang"); }
  if (query.get("theme") === "dark" || query.get("theme") === "light") { theme = query.get("theme"); }

  function apply() {
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-lang", language);
    root.lang = language;
    var button = document.getElementById("language");
    if (button) { button.textContent = language === "ms" ? "EN" : "BM"; }
  }
  apply();

  document.addEventListener("DOMContentLoaded", function () {
    apply();
    document.getElementById("language").addEventListener("click", function () {
      language = language === "ms" ? "en" : "ms";
      store.set("murainet.lang", language);
      apply();
    });
    document.getElementById("theme").addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      store.set("murainet.theme", theme);
      apply();
    });

    /* Pemasang web memerlukan Web Serial: Chrome atau Edge pada komputer. */
    if (!("serial" in navigator)) {
      var warning = document.getElementById("no-serial");
      if (warning) { warning.hidden = false; }
    }

    fetch("firmware/manifest.json", { cache: "no-cache" })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (manifest) {
        if (!manifest || !manifest.version) { return; }
        var places = document.querySelectorAll("[data-version]");
        for (var index = 0; index < places.length; index += 1) { places[index].textContent = manifest.version; }
      })
      .catch(function () { /* versi kekal seperti dalam HTML */ });
  });
}());

// 选语言：网址的 #en / #zh / #ja 优先，其次浏览器语言，默认英文。
(function () {
  var langs = ["en", "zh", "ja"];
  document.documentElement.classList.add("js");

  function fromBrowser() {
    var list = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase();
      if (code.indexOf("zh") === 0) return "zh";
      if (code.indexOf("ja") === 0) return "ja";
      if (code.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  function apply() {
    var hash = location.hash.replace("#", "");
    var lang = langs.indexOf(hash) >= 0 ? hash : fromBrowser();
    document.querySelectorAll("[data-lang]").forEach(function (el) {
      el.hidden = el.getAttribute("data-lang") !== lang;
    });
    document.querySelectorAll("nav.lang a").forEach(function (a) {
      a.classList.toggle("on", a.getAttribute("href") === "#" + lang);
    });
    document.documentElement.lang = { en: "en", zh: "zh-Hans", ja: "ja" }[lang];
    var title = document.querySelector("[data-lang='" + lang + "'] [data-title]");
    if (title) document.title = title.getAttribute("data-title");
  }

  window.addEventListener("hashchange", apply);
  document.addEventListener("DOMContentLoaded", apply);
})();

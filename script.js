(function () {
  "use strict";

  /* 1. Footer year */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* 2. Show a dashed placeholder if a banner/badge image is missing */
  document.querySelectorAll("img.slot").forEach(function (img) {
    function showPlaceholder() {
      img.style.display = "none";
      var ph = img.nextElementSibling;
      if (ph && ph.classList.contains("ph")) ph.style.display = "flex";
    }
    img.addEventListener("error", showPlaceholder);
    if (img.complete && img.naturalWidth === 0) showPlaceholder();
  });

  /* 3. Typed role in the hero (skipped if the visitor prefers reduced motion) */
  var typed = document.getElementById("typed");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typed && !reduce) {
    var words;
    try { words = JSON.parse(typed.getAttribute("data-words")); } catch (e) { words = null; }
    if (words && words.length > 1) {
      var w = 0, c = words[0].length, deleting = true;
      (function tick() {
        var word = words[w];
        typed.textContent = word.slice(0, c);
        var delay = deleting ? 45 : 90;
        if (!deleting && c === word.length) { deleting = true; delay = 1600; }
        else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
        else { c += deleting ? -1 : 1; }
        if (deleting && c === word.length) c -= 1;
        setTimeout(tick, delay);
      })();
    }
  }

  /* 4. Highlight the nav link of the section currently in view */
  var links = document.querySelectorAll(".nav ul a");
  if ("IntersectionObserver" in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href")] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.remove("active"); });
          var a = map["#" + e.target.id];
          if (a) a.classList.add("active");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
  }
})();

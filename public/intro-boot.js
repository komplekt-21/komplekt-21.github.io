(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    var root = document.documentElement;
    root.classList.add("intro-pending", "company-reveal-pending");

    function scrolledAway() {
      return window.scrollY > 80;
    }

    function skipIntro() {
      root.classList.remove("intro-pending");
      root.classList.add("intro-done");
    }

    function clearIfScrolled() {
      if (scrolledAway()) skipIntro();
    }

    window.addEventListener("pageshow", clearIfScrolled);
    window.addEventListener("scroll", clearIfScrolled, { passive: true });
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(clearIfScrolled);
    });
    window.setTimeout(function () {
      root.classList.remove("intro-pending");
    }, 3600);
  }
})();
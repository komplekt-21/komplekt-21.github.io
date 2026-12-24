(function () {
  var header = document.querySelector(".site-header");
  if (!header) return;

  var hero = document.querySelector(".hero");
  if (!hero) return;

  var fadePx = 96;
  var shown = 0;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function targetFill() {
    var y = window.scrollY;
    return reduceMotion ? (y > 0 ? 1 : 0) : Math.min(1, y / fadePx);
  }

  function frame() {
    var target = targetFill();
    if (reduceMotion) {
      shown = target;
    } else {
      var easing = target < shown ? 0.11 : 0.2;
      shown += (target - shown) * easing;
      if (Math.abs(target - shown) < 0.004) shown = target;
    }
    header.style.setProperty("--header-fill", shown.toFixed(3));
    window.requestAnimationFrame(frame);
  }

  shown = targetFill();
  header.style.setProperty("--header-fill", shown.toFixed(3));
  window.requestAnimationFrame(frame);
})();
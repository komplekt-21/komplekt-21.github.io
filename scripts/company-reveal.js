(function () {
  var root = document.documentElement;
  var section = document.getElementById("kompaniya");
  var body = section && section.querySelector("[data-company-body]");
  var field = document.querySelector("[data-road-field]");
  var scene = field && field.querySelector(".road-field__scene");

  function releaseRevealPending() {
    root.classList.remove("company-reveal-pending");
  }

  if (!section || !body || !scene) {
    releaseRevealPending();
    return;
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var narrow = window.matchMedia("(max-width: 860px)");

  // Переход занимает RANGE высоты экрана скролла, считая от момента, когда верх секции входит в экран.
  var RANGE = 0.7;
  var PARALLAX = 0.3;
  var BLUR_PX = 18;
  var LIFT_PX = 24;
  var EASE = 0.2;

  var active = false;
  var current = 0;
  var raf = 0;

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function ramp(from, to, v) {
    var t = clamp01((v - from) / (to - from));
    return t * t * (3 - 2 * t);
  }

  function viewport() {
    return window.innerHeight || root.clientHeight || 1;
  }

  function entered() {
    return Math.max(0, viewport() - section.getBoundingClientRect().top);
  }

  function render(px) {
    var span = viewport() * RANGE;
    var p = clamp01(px / span);
    var fade = ramp(0.15, 0.8, p);
    var blur = ramp(0.05, 0.7, p) * BLUR_PX;
    var shift = Math.min(px, span) * PARALLAX;
    var reveal = ramp(0.4, 1, p);

    scene.style.opacity = fade > 0 ? (1 - fade).toFixed(3) : "";
    scene.style.filter = blur > 0.05 ? "blur(" + blur.toFixed(2) + "px)" : "";
    scene.style.transform = shift > 0.5 ? "translate3d(0," + shift.toFixed(1) + "px,0)" : "";
    scene.style.visibility = fade >= 1 ? "hidden" : "";

    body.style.opacity = reveal < 1 ? reveal.toFixed(3) : "";
    body.style.transform = reveal < 1 ? "translate3d(0," + (LIFT_PX * (1 - reveal)).toFixed(1) + "px,0)" : "";
  }

  function clear() {
    scene.style.opacity = "";
    scene.style.filter = "";
    scene.style.transform = "";
    scene.style.visibility = "";
    body.style.opacity = "";
    body.style.transform = "";
  }

  function tick() {
    raf = 0;
    if (!active) return;
    var goal = entered();
    var gap = goal - current;
    current = Math.abs(gap) < 0.5 || Math.abs(gap) > viewport() ? goal : current + gap * EASE;
    render(current);
    if (current !== goal) raf = window.requestAnimationFrame(tick);
  }

  function schedule() {
    if (active && !raf) raf = window.requestAnimationFrame(tick);
  }

  function snap() {
    if (!active) return;
    current = entered();
    render(current);
  }

  function setup() {
    var next = !reduceMotion.matches && !narrow.matches;
    if (next === active) {
      snap();
      return;
    }
    active = next;
    root.classList.toggle("company-roads", active);
    if (active) {
      snap();
    } else {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      clear();
    }
  }

  function watch(mq) {
    if (mq.addEventListener) mq.addEventListener("change", setup);
    else if (mq.addListener) mq.addListener(setup);
  }

  watch(reduceMotion);
  watch(narrow);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", snap);
  window.addEventListener("load", snap);
  window.addEventListener("pageshow", snap);

  setup();

  function tryReleaseRevealPending() {
    if (!narrow.matches || root.classList.contains("intro-done")) {
      releaseRevealPending();
      return true;
    }
    return false;
  }

  if (!tryReleaseRevealPending()) {
    var introObserver = new MutationObserver(function () {
      if (tryReleaseRevealPending()) introObserver.disconnect();
    });
    introObserver.observe(root, { attributes: true, attributeFilter: ["class"] });
  }
})();

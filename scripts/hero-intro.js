(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var done = false;

  function scrolledAway() {
    return window.scrollY > 80;
  }

  function revealRoads() {
    var roads = document.querySelectorAll(".road");
    for (var i = 0; i < roads.length; i++) {
      roads[i].style.animation = "none";
      roads[i].style.strokeDashoffset = "0";
    }
  }

  function finish() {
    if (done) return;
    done = true;
    root.classList.remove("intro-pending", "intro-play", "intro-play--short");
    root.classList.add("intro-done");
    revealRoads();
  }

  if (reduce) {
    finish();
    return;
  }

  window.addEventListener("pageshow", function () {
    if (scrolledAway()) finish();
  });
  window.addEventListener(
    "scroll",
    function () {
      if (scrolledAway()) finish();
    },
    { passive: true }
  );

  var narrow = window.matchMedia("(max-width: 860px)");

  function fullIntroMs() {
    // На узком экране дороги скрыты: последняя анимация героя — подчёркивание 1380+400 ms.
    return narrow.matches ? 1800 : 3100;
  }

  function start() {
    if (done || scrolledAway()) {
      finish();
      return;
    }
    var short = document.body.dataset.intro === "short";
    root.classList.add(short ? "intro-play--short" : "intro-play");
    window.setTimeout(finish, short ? 700 : fullIntroMs());
  }

  window.requestAnimationFrame(function () {
    window.requestAnimationFrame(start);
  });
})();

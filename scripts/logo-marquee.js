(function () {
  var MARQUEE_SPEED_PX = 52;

  function whenImagesReady(root) {
    var images = root.querySelectorAll("img");
    return Promise.all(
      Array.prototype.map.call(images, function (img) {
        if (img.complete) {
          return Promise.resolve();
        }
        return new Promise(function (resolve) {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });
        });
      })
    );
  }

  function cloneRow(seed) {
    var row = seed.cloneNode(true);
    row.removeAttribute("data-logo-wall-seed");
    row.setAttribute("aria-hidden", "true");
    row.querySelectorAll("img").forEach(function (img) {
      img.alt = "";
    });
    return row;
  }

  function tuneLogoWall() {
    var viewport = document.querySelector(".logo-wall__viewport");
    var track = viewport && viewport.querySelector(".logo-wall__track");
    var seed = track && track.querySelector("[data-logo-wall-seed]");
    if (!viewport || !track || !seed) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    track.classList.remove("is-ready");
    track.querySelectorAll(".logo-wall__row:not([data-logo-wall-seed])").forEach(function (row) {
      row.remove();
    });

    whenImagesReady(seed).then(function () {
      var minWidth = viewport.clientWidth * 2;
      var safety = 0;

      while (track.scrollWidth < minWidth && safety < 8) {
        track.appendChild(cloneRow(seed));
        safety += 1;
      }

      var shift = seed.getBoundingClientRect().width;
      if (shift <= 0) {
        return;
      }

      track.style.setProperty("--logo-wall-shift", "-" + shift + "px");
      track.style.animationDuration = shift / MARQUEE_SPEED_PX + "s";
      track.classList.add("is-ready");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", tuneLogoWall);
  } else {
    tuneLogoWall();
  }

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(tuneLogoWall, 200);
  });
})();
(function () {
  var toggle = document.querySelector("[data-menu-toggle]");
  var layer = document.querySelector("[data-menu-layer]");
  if (!toggle || !layer) return;

  var lastFocus = null;

  function setOpen(open) {
    layer.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Закрыть" : "Меню";
    layer.hidden = !open;
    if (open) {
      lastFocus = document.activeElement;
      var first = layer.querySelector("a");
      if (first) first.focus();
    } else if (lastFocus && lastFocus.focus) {
      lastFocus.focus();
    }
  }

  toggle.addEventListener("click", function () {
    setOpen(!layer.classList.contains("is-open"));
  });

  layer.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && layer.classList.contains("is-open")) {
      setOpen(false);
    }
    if (event.key !== "Tab" || !layer.classList.contains("is-open")) return;
    var nodes = [toggle].concat(Array.prototype.slice.call(layer.querySelectorAll("a")));
    var first = nodes[0];
    var last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
})();

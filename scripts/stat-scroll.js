function clamp01(value) {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function statScrollProgress(root) {
  const rect = root.getBoundingClientRect();
  const centerY = window.innerHeight / 2;
  const startTop = centerY;
  const endTop = centerY - rect.height / 2;
  const span = startTop - endTop;
  if (span <= 0) return 0;
  return clamp01((startTop - rect.top) / span);
}

function parseCssLength(raw) {
  const value = raw.trim();
  if (value.endsWith("rem")) {
    const rem = parseFloat(value);
    const rootFont = parseFloat(getComputedStyle(document.documentElement).fontSize);
    return rem * rootFont;
  }
  return parseFloat(value);
}

export function initStatScroll() {
  const root = document.querySelector(".stat_component");
  if (!root) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const impacts = [...root.querySelectorAll(".stat-bar__impact")];
  if (!impacts.length) return;

  const wide = window.matchMedia("(min-width: 768px)");
  const endRaw =
    getComputedStyle(root).getPropertyValue("--stat-end").trim() || "11.5rem";

  let active = false;
  let endPx = 0;
  let startHeights = [];
  let raf = 0;

  function measure() {
    endPx = parseCssLength(endRaw);
    startHeights = impacts.map((node) => node.getBoundingClientRect().height);
  }

  function render() {
    raf = 0;
    if (!active) return;
    const progress = statScrollProgress(root);
    impacts.forEach((node, index) => {
      const start = startHeights[index];
      const next = start + (endPx - start) * progress;
      node.style.height = `${next}px`;
    });
  }

  function schedule() {
    if (active && !raf) raf = window.requestAnimationFrame(render);
  }

  function clear() {
    impacts.forEach((node) => {
      node.style.height = "";
    });
  }

  function setup() {
    const next = wide.matches;
    if (next === active) {
      if (active) render();
      return;
    }
    active = next;
    if (active) {
      measure();
      render();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", () => {
        measure();
        schedule();
      }, { passive: true });
    } else {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      clear();
    }
  }

  if (wide.addEventListener) wide.addEventListener("change", setup);
  else if (wide.addListener) wide.addListener(setup);

  setup();
}
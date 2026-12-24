export function staggerItems(root) {
  const selector = root.getAttribute("data-scroll-reveal-items");
  if (selector) {
    return Array.from(root.querySelectorAll(selector));
  }
  return Array.from(root.children);
}

function revealRoot(root) {
  root.classList.remove("is-scroll-reveal-stagger-pending");
  root.classList.add("is-scroll-reveal-stagger-done");
  staggerItems(root).forEach((item) => {
    item.style.opacity = "";
    item.style.transform = "";
    item.style.transition = "";
    item.style.transitionDelay = "";
  });
}

function revealWithObserver(root) {
  const items = staggerItems(root);
  items.forEach((item, index) => {
    item.style.transition = "opacity 0.62s ease, transform 0.62s ease";
    item.style.transitionDelay = `${index * 0.13}s`;
    item.style.opacity = "1";
    item.style.transform = "translateX(0)";
  });
  window.setTimeout(() => revealRoot(root), 62 + items.length * 130);
}

function isInRevealZone(node) {
  const rect = node.getBoundingClientRect();
  const viewHeight = window.innerHeight || document.documentElement.clientHeight;
  return rect.top < viewHeight * 0.92 && rect.bottom > 0;
}

export function initScrollRevealStagger() {
  const roots = document.querySelectorAll("[data-scroll-reveal-stagger]");
  if (!roots.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    roots.forEach(revealRoot);
    return;
  }

  if (!("IntersectionObserver" in window)) {
    roots.forEach(revealRoot);
    return;
  }

  const html = document.documentElement;
  html.classList.add("scroll-reveal-armed");
  roots.forEach((root) => {
    root.classList.add("is-scroll-reveal-stagger-pending");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealWithObserver(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -5% 0px", threshold: 0 }
  );

  const arm = (root) => {
    if (!root.classList.contains("is-scroll-reveal-stagger-pending")) return;
    if (isInRevealZone(root)) {
      observer.unobserve(root);
      revealWithObserver(root);
      return;
    }
    if (root.dataset.scrollRevealWatching === "true") return;
    root.dataset.scrollRevealWatching = "true";
    observer.observe(root);
  };

  roots.forEach(arm);

  window.addEventListener(
    "scroll",
    () => {
      roots.forEach(arm);
    },
    { passive: true }
  );
}
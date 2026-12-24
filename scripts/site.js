import "./hero-intro.js";
import "./header.js";
import "./menu.js";
import "./logo-marquee.js";
import "./company-reveal.js";
import { initStatScroll } from "./stat-scroll.js";
import { initScrollRevealStagger } from "./scroll-reveal-stagger.js";

const CONSULT_API = "/api/consult";
const LAST_SUBMIT_KEY = "k21:consult:lastSubmit";
const LOCAL_COOLDOWN_MS = 60_000;

const CONSULT_ERRORS = {
  rate_limited_local: "Подождите минуту перед повторной отправкой",
  rate_limited: "Слишком много заявок. Попробуйте позже",
  validation_error: "Проверьте заполнение формы",
  email_error:
    "Не удалось отправить заявку. Попробуйте позже или напишите на info@komplekt-21.ru",
  request_failed: "Не удалось отправить заявку",
};

const dialog = document.getElementById("contact-dialog");
const form = document.getElementById("contact-form");
const consentCheckbox = form?.querySelector("[name='privacy_consent']");
const submitButton = form?.querySelector("[type='submit']");
const menuLayer = document.querySelector("[data-menu-layer]");
const menuToggle = document.querySelector("[data-menu-toggle]");

const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function updateSubmitEnabled() {
  if (!submitButton) return;
  submitButton.disabled = !consentCheckbox?.checked;
}

consentCheckbox?.addEventListener("change", updateSubmitEnabled);
updateSubmitEnabled();

function setMenu(open) {
  if (!menuLayer || !menuToggle) return;
  menuLayer.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  menuToggle.textContent = open ? "Закрыть" : "Меню";
  menuLayer.hidden = !open;
}

function openDialog() {
  if (!dialog || typeof dialog.showModal !== "function") return;
  const alert = document.getElementById("contact-alert");
  if (alert) {
    alert.hidden = true;
    alert.textContent = "";
  }
  dialog.showModal();
  updateSubmitEnabled();
  const name = form?.querySelector("[name='name']");
  name?.focus();
}

function closeDialog() {
  if (!dialog?.open) return;
  dialog.close();
}

document.querySelectorAll("[data-open-contact]").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    if (!dialog) return;
    event.preventDefault();
    setMenu(false);
    openDialog();
  });
});

document.querySelectorAll("[data-close-contact]").forEach((trigger) => {
  trigger.addEventListener("click", () => closeDialog());
});

if (dialog) {
  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!inside) closeDialog();
  });
}

function fieldError(input) {
  const id = input.getAttribute("aria-describedby");
  return id ? document.getElementById(id) : null;
}

function setFieldError(input, message) {
  const error = fieldError(input);
  if (message) {
    input.setAttribute("aria-invalid", "true");
    if (error) {
      error.hidden = false;
      error.textContent = message;
    }
  } else {
    input.removeAttribute("aria-invalid");
    if (error) {
      error.hidden = true;
      error.textContent = "";
    }
  }
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showAlert(alert, message) {
  if (!alert) return;
  alert.hidden = !message;
  alert.textContent = message || "";
}

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const alert = document.getElementById("contact-alert");
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const org = String(data.get("organization") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const honeypot = String(data.get("_hp") || "").trim();
    const privacyConsent = data.get("privacy_consent") === "on";

    if (!privacyConsent) {
      showAlert(alert, "Подтвердите согласие с политикой конфиденциальности.");
      consentCheckbox?.focus();
      return;
    }

    const nameInput = form.querySelector("[name='name']");
    const phoneInput = form.querySelector("[name='phone']");
    const emailInput = form.querySelector("[name='email']");
    const messageInput = form.querySelector("[name='message']");

    setFieldError(nameInput, name ? "" : "Укажите, как к вам обращаться.");
    setFieldError(
      messageInput,
      message ? "" : "Напишите, с чем вы обращаетесь."
    );

    let contactMessage = "";
    if (!phone && !email) {
      contactMessage = "Укажите телефон или почту — иначе мы не сможем ответить.";
    } else if (email && !validEmail(email)) {
      contactMessage = "В адресе почты ошибка. Проверьте написание.";
    }
    setFieldError(emailInput, contactMessage && email ? contactMessage : "");
    setFieldError(phoneInput, contactMessage && !email ? contactMessage : "");

    const invalid = form.querySelector("[aria-invalid='true']");
    showAlert(
      alert,
      invalid
        ? "Проверьте поля: без имени, сути обращения и способа связи заявку не отправить."
        : ""
    );
    if (invalid) {
      invalid.focus();
      return;
    }

    const last = Number(localStorage.getItem(LAST_SUBMIT_KEY));
    if (Number.isFinite(last) && Date.now() - last < LOCAL_COOLDOWN_MS) {
      showAlert(alert, CONSULT_ERRORS.rate_limited_local);
      return;
    }

    const payload = {
      name,
      contact: email || phone,
      message: email && phone ? `Телефон: ${phone}\n ${message}` : message,
    };
    if (org) payload.company = org;
    if (honeypot) payload._hp = honeypot;

    if (submitButton) submitButton.disabled = true;
    try {
      const response = await fetch(CONSULT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let body = {};
      try {
        body = await response.json();
      } catch {
        body = {};
      }

      if (response.status === 429 || body.error === "rate_limited") {
        throw new Error("rate_limited");
      }
      if (!response.ok || !body.ok || !body.id) {
        throw new Error(body.error || "request_failed");
      }

      localStorage.setItem(LAST_SUBMIT_KEY, String(Date.now()));
      form.reset();
      updateSubmitEnabled();
      showAlert(alert, "Заявка отправлена. Мы ответим на info@komplekt-21.ru.");
      window.setTimeout(() => closeDialog(), 1200);
    } catch (error) {
      const code = error instanceof Error ? error.message : "request_failed";
      showAlert(alert, CONSULT_ERRORS[code] || CONSULT_ERRORS.request_failed);
    } finally {
      updateSubmitEnabled();
    }
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const id = anchor.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    event.preventDefault();
    setMenu(false);
    target.scrollIntoView({
      behavior: motionOk ? "smooth" : "auto",
      block: "start",
    });
    history.pushState(null, "", id);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

const contactMapEl = document.getElementById("contact-map");
if (contactMapEl) {
  const loadContactMap = () => {
    import("./contact-map.js").then(({ initContactMap }) => {
      initContactMap(contactMapEl);
    });
  };

  if (!("IntersectionObserver" in window)) {
    loadContactMap();
  } else {
    const mapObserver = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        mapObserver.disconnect();
        loadContactMap();
      },
      { rootMargin: "200px 0px" }
    );
    mapObserver.observe(contactMapEl);
  }
}

function initScrollAnimations() {
  initScrollRevealStagger();
  initStatScroll();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initScrollAnimations, { once: true });
} else {
  initScrollAnimations();
}
import { gsap } from "../utils/gsapSetup.js";
import { prefersReducedMotion } from "../utils/helpers.js";

/**
 * Replaces the browser's default anchor jump with a single eased
 * GSAP scroll for every in-page link (nav, mobile menu, logo, back
 * to top). This is the closest equivalent to a "page transition"
 * this single-page site has — everything else in the brief's
 * page-transition section assumes separate HTML pages, which this
 * build intentionally doesn't use.
 */
function scrollToTarget(target) {
  if (!target) return;

  if (prefersReducedMotion()) {
    target.scrollIntoView();
    return;
  }

  const navHeight = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue("--nav-height"),
    10
  ) || 0;

  gsap.to(window, {
    duration: 1.1,
    ease: "power4.inOut",
    scrollTo: { y: target, offsetY: navHeight - 8 }
  });
}

export function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;

      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      scrollToTarget(target);
    });
  });
}

export function initBackToTop() {
  const button = document.getElementById("backToTop");
  if (!button) return;

  button.addEventListener("click", () => {
    if (prefersReducedMotion()) {
      window.scrollTo(0, 0);
      return;
    }
    gsap.to(window, { duration: 1.2, ease: "power4.inOut", scrollTo: { y: 0 } });
  });
}

export function initFooterYear() {
  const el = document.getElementById("footerYear");
  if (el) el.textContent = String(new Date().getFullYear());
}

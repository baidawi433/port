import { gsap, ScrollTrigger } from "../utils/gsapSetup.js";

export function initNavigation() {
  const nav = document.getElementById("nav");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (!nav) return;

  // Subtle background/opacity shift once the user leaves the hero.
  ScrollTrigger.create({
    start: "top -80",
    end: 99999,
    toggleClass: { targets: nav, className: "is-scrolled" }
  });

  initActiveSectionTracking(nav);

  if (!menuToggle || !mobileMenu) return;

  mobileMenu.setAttribute("aria-hidden", "true");

  let isOpen = false;

  const toggleMenu = () => {
    isOpen = !isOpen;
    mobileMenu.classList.toggle("is-open", isOpen);
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  menuToggle.addEventListener("click", toggleMenu);

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (isOpen) toggleMenu();
    });
  });

  // Close on escape for keyboard users.
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) toggleMenu();
  });

  // Don't leave the menu stuck open if the viewport grows past the
  // mobile breakpoint (rotation, resizing a browser window, etc).
  window.addEventListener("resize", () => {
    if (isOpen && window.innerWidth > 768) toggleMenu();
  });
}

/**
 * Marks the nav link matching the section currently in view as
 * "current" — both visually and via aria-current, so keyboard and
 * screen-reader users get the same orientation sighted users do.
 */
function initActiveSectionTracking(nav) {
  const links = nav.querySelectorAll(".nav__links a[href^='#']");
  if (!links.length) return;

  const setActive = (id) => {
    links.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  links.forEach((link) => {
    const id = link.getAttribute("href").slice(1);
    const section = document.getElementById(id);
    if (!section) return;

    ScrollTrigger.create({
      trigger: section,
      start: "top center",
      end: "bottom center",
      onEnter: () => setActive(id),
      onEnterBack: () => setActive(id)
    });
  });
}

import { gsap } from "../utils/gsapSetup.js";
import { isTouchDevice } from "../utils/helpers.js";

/**
 * Custom circular cursor with smooth (lerped) follow, plus two
 * hover states driven by data attributes in the markup:
 *   data-cursor-hover        -> slightly enlarges (links/menu)
 *   data-cursor-view="LABEL" -> grows into a pill showing LABEL
 *                                (project images, hero media)
 *
 * Uses event delegation (mouseover/mouseout on document) rather
 * than binding per-element, so elements rendered later — like the
 * project list, injected from data after this runs — still work
 * without needing a re-init call.
 *
 * Fully skipped on touch devices — mobile keeps the native cursor.
 */
export function initCursor() {
  if (isTouchDevice()) return;

  const cursor = document.getElementById("cursor");
  const label = cursor?.querySelector(".cursor__label");
  if (!cursor) return;

  let hasMoved = false;
  const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const mouse = { x: pos.x, y: pos.y };

  gsap.set(cursor, { opacity: 0 });

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (!hasMoved) {
      hasMoved = true;
      gsap.to(cursor, { opacity: 1, duration: 0.3 });
    }
  });

  window.addEventListener("mouseleave", () => {
    gsap.to(cursor, { opacity: 0, duration: 0.3 });
  });
  window.addEventListener("mouseenter", () => {
    if (hasMoved) gsap.to(cursor, { opacity: 1, duration: 0.3 });
  });

  gsap.ticker.add(() => {
    pos.x += (mouse.x - pos.x) * 0.18;
    pos.y += (mouse.y - pos.y) * 0.18;
    gsap.set(cursor, { x: pos.x, y: pos.y });
  });

  document.addEventListener("mouseover", (e) => {
    const hoverTarget = e.target.closest("[data-cursor-hover]");
    if (hoverTarget) cursor.classList.add("is-link");

    const viewTarget = e.target.closest("[data-cursor-view]");
    if (viewTarget) {
      cursor.classList.add("is-view");
      if (label) label.textContent = viewTarget.dataset.cursorView || "VIEW";
    }
  });

  document.addEventListener("mouseout", (e) => {
    const hoverTarget = e.target.closest("[data-cursor-hover]");
    if (hoverTarget && !e.relatedTarget?.closest("[data-cursor-hover]")) {
      cursor.classList.remove("is-link");
    }

    const viewTarget = e.target.closest("[data-cursor-view]");
    if (viewTarget && !e.relatedTarget?.closest("[data-cursor-view]")) {
      cursor.classList.remove("is-view");
    }
  });
}

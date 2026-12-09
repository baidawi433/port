import { gsap } from "../utils/gsapSetup.js";

/**
 * Builds the transition overlay once and reuses it. Kept out of
 * index.html since it's purely a JS-driven effect with nothing
 * meaningful to render without JavaScript.
 */
function getOverlay() {
  let overlay = document.querySelector(".page-transition");
  if (overlay) return overlay;

  overlay = document.createElement("div");
  overlay.className = "page-transition";
  document.body.appendChild(overlay);
  return overlay;
}

/**
 * Plays the "project image grows to fill the screen, then a wipe
 * takes over" transition described in the brief. Real navigation
 * only happens if the item has a real href — placeholder items
 * (no link yet) just play the effect and settle back in place.
 */
export function initProjectTransition() {
  const items = document.querySelectorAll("[data-work-item]");
  const overlay = getOverlay();

  items.forEach((item) => {
    item.addEventListener("click", (e) => {
      const href = item.getAttribute("href");
      const hasRealLink = href && href !== "#";

      if (hasRealLink) e.preventDefault();

      const img = item.querySelector("img");
      const rect = item.getBoundingClientRect();

      gsap.set(overlay, {
        display: "block",
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        opacity: 1
      });

      const tl = gsap.timeline({
        onComplete: () => {
          if (hasRealLink) {
            window.location.href = href;
            return;
          }
          // No destination yet — reset so the item is interactive again.
          gsap.set(overlay, { display: "none" });
          gsap.set(img, { clearProps: "scale" });
        }
      });

      tl.to(overlay, {
        left: 0,
        top: 0,
        width: "100vw",
        height: "100vh",
        duration: 0.7,
        ease: "power4.inOut"
      }).to(img, { scale: 1.15, duration: 0.7, ease: "power4.inOut" }, 0);

      if (!hasRealLink) {
        tl.to(overlay, { opacity: 0, duration: 0.4, delay: 0.15 });
      }
    });
  });
}

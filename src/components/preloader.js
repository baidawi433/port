import { gsap } from "../utils/gsapSetup.js";

/**
 * Runs the preloader count-up, then fades the preloader out.
 * Returns a Promise that resolves once the preloader has fully
 * left the DOM flow, so hero animation can start right after.
 */
export function initPreloader() {
  return new Promise((resolve) => {
    const preloader = document.getElementById("preloader");
    const countEl = document.getElementById("preloaderCount");

    if (!preloader || !countEl) {
      resolve();
      return;
    }

    const counter = { value: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        preloader.setAttribute("aria-hidden", "true");
        preloader.style.pointerEvents = "none";
      }
    });

    tl.to(counter, {
      value: 100,
      duration: 1.6,
      ease: "power2.inOut",
      onUpdate: () => {
        countEl.textContent = Math.round(counter.value);
      }
    })
      .to(preloader, {
        yPercent: -100,
        duration: 0.9,
        ease: "power4.inOut",
        onStart: () => {
          preloader.style.pointerEvents = "none";
          // Resolve just after the slide-out begins so the hero
          // intro starts while the preloader is still leaving —
          // one continuous cinematic move rather than two beats.
          gsap.delayedCall(0.25, resolve);
        }
      }, "+=0.15");
  });
}

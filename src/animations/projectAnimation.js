import { gsap, ScrollTrigger } from "../utils/gsapSetup.js";
import { isTouchDevice, prefersReducedMotion } from "../utils/helpers.js";

/**
 * Reveals each work item as it enters the viewport: image clips
 * up into view while the row/description fade up beneath it.
 * Run this after renderProjects() has injected the markup.
 */
export function initProjectReveal() {
  const items = gsap.utils.toArray("[data-work-item]");

  items.forEach((item) => {
    const media = item.querySelector("[data-work-media]");
    const img = item.querySelector("img");
    const row = item.querySelector(".work__item-row");
    const desc = item.querySelector(".work__item-desc");

    gsap.set(media, { clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(img, { scale: 1.25 });
    gsap.set([row, desc], { y: 24, opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: item,
        start: "top 85%",
        toggleActions: "play none none reverse"
      },
      defaults: { ease: "power4.out" }
    });

    tl.to(media, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1 })
      .to(img, { scale: 1, duration: 1.3 }, 0)
      .to(row, { y: 0, opacity: 1, duration: 0.7 }, 0.3)
      .to(desc, { y: 0, opacity: 1, duration: 0.7 }, 0.4);
  });
}

/**
 * Subtle image drift + scale on hover, mouse-desktop only. Skipped
 * on touch and when reduced-motion is requested.
 */
export function initProjectHover() {
  if (isTouchDevice() || prefersReducedMotion()) return;

  const items = document.querySelectorAll("[data-work-item]");

  items.forEach((item) => {
    const img = item.querySelector("img");
    if (!img) return;

    const move = (e) => {
      const rect = item.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(img, {
        x: relX * 24,
        y: relY * 24,
        duration: 0.6,
        ease: "power2.out"
      });
    };

    item.addEventListener("mouseenter", () => {
      gsap.to(img, { scale: 1.06, duration: 0.6, ease: "power3.out" });
    });

    item.addEventListener("mousemove", move);

    item.addEventListener("mouseleave", () => {
      gsap.to(img, { x: 0, y: 0, scale: 1, duration: 0.7, ease: "power3.out" });
    });
  });
}

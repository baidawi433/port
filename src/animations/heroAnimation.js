import { gsap, ScrollTrigger } from "../utils/gsapSetup.js";
import { isTouchDevice, prefersReducedMotion } from "../utils/helpers.js";

/**
 * Plays the hero reveal: background media scales/fades in behind
 * the title, title lines stagger up, then description and scroll
 * indicator fade in. Called right after the preloader resolves so
 * the two moments read as one continuous motion (see preloader.js).
 */
export function playHeroIntro() {
  const media = document.querySelector("[data-hero-media]");
  const words = gsap.utils.toArray("[data-line] .hero__word");
  const desc = document.querySelector("[data-hero-desc]");
  const scroll = document.querySelector("[data-hero-scroll]");

  gsap.set(words, { yPercent: 110 });

  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

  tl.to(media, { opacity: 1, scale: 1, duration: 1.6, ease: "power3.out" }, 0)
    .to(words, { yPercent: 0, duration: 1.1, stagger: 0.12 }, 0.15)
    .to(desc, { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
    .to(scroll, { opacity: 1, duration: 0.6 }, "-=0.4")
    .call(() => {
      // Media no longer animates on its own after the intro —
      // drop will-change so the browser can free the compositor
      // layer instead of holding it for the whole session.
      gsap.set(media, { willChange: "auto" });
    });

  return tl;
}

/**
 * Subtle scroll-linked parallax on the hero media, and an
 * auto-hide for the scroll indicator once the user has actually
 * scrolled. Skipped on touch devices and reduced-motion, where a
 * moving background under the fingers/scroll reads as noise
 * rather than polish.
 */
export function initHeroParallax() {
  const hero = document.getElementById("hero");
  const media = document.querySelector("[data-hero-media]");
  const scroll = document.querySelector("[data-hero-scroll]");

  if (!hero || !media) return;

  if (!isTouchDevice() && !prefersReducedMotion()) {
    gsap.to(media, {
      yPercent: 14,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }

  if (scroll) {
    ScrollTrigger.create({
      trigger: hero,
      start: "top top-=40",
      end: "top top-=40",
      onEnter: () => gsap.to(scroll, { opacity: 0, duration: 0.4 }),
      onLeaveBack: () => gsap.to(scroll, { opacity: 1, duration: 0.4 })
    });
  }
}

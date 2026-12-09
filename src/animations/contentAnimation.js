import { gsap } from "../utils/gsapSetup.js";

/**
 * Reusable line-stagger reveal: any heading built from
 * [data-line] > .word spans can use this by passing a selector for
 * the words. Powers the About heading and the Contact heading so
 * the same "lines rise into place" language repeats intentionally
 * at both ends of the site.
 */
function lineStagger(wordSelector, triggerSelector) {
  const words = gsap.utils.toArray(wordSelector);
  if (!words.length) return;

  gsap.set(words, { yPercent: 110 });

  gsap.to(words, {
    yPercent: 0,
    duration: 1,
    stagger: 0.1,
    ease: "power4.out",
    scrollTrigger: {
      trigger: triggerSelector,
      start: "top 80%",
      toggleActions: "play none none reverse"
    }
  });
}

export function initAboutHeading() {
  lineStagger("[data-about-heading] .about__word", "[data-about-heading]");
}

export function initContactHeading() {
  lineStagger("[data-contact-heading] .contact__word", "[data-contact-heading]");
}

/**
 * Generic fade-up reveal for anything marked [data-reveal] or
 * [data-reveal-label] — section labels, descriptions, the skills
 * and what-I-do columns. Gives every section its own quiet
 * "arrival" moment instead of just appearing on scroll.
 */
export function initContentReveal() {
  const items = gsap.utils.toArray("[data-reveal], [data-reveal-label]");

  items.forEach((el) => {
    const isLabel = el.hasAttribute("data-reveal-label");
    gsap.set(el, { y: isLabel ? 12 : 28, opacity: 0 });

    gsap.to(el, {
      y: 0,
      opacity: 1,
      duration: isLabel ? 0.6 : 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none reverse"
      }
    });
  });
}

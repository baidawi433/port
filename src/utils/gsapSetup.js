import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { prefersReducedMotion } from "./helpers.js";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Global, mostly conservative defaults so every timeline in the
// project feels consistent unless a component overrides it.
gsap.defaults({
  ease: "power3.out",
  duration: 1
});

// Respect the user's OS-level reduced-motion preference by
// forcing everything to resolve instantly.
if (prefersReducedMotion()) {
  gsap.globalTimeline.timeScale(50);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };

import "../styles/reset.css";
import "../styles/variables.css";
import "../styles/main.css";
import "../styles/animations.css";
import "../styles/responsive.css";

import { onReady } from "./utils/helpers.js";
import { initPreloader } from "./components/preloader.js";
import { initNavigation } from "./components/navigation.js";
import { initCursor } from "./components/cursor.js";
import { renderProjects } from "./components/projects.js";
import { renderSkills, renderWhatIDo } from "./components/content.js";
import { renderContactLinks } from "./components/contact.js";
import { playHeroIntro, initHeroParallax } from "./animations/heroAnimation.js";
import { initProjectReveal, initProjectHover } from "./animations/projectAnimation.js";
import { initProjectTransition } from "./animations/pageTransition.js";
import { initAboutHeading, initContactHeading, initContentReveal } from "./animations/contentAnimation.js";
import { initSmoothAnchors, initBackToTop, initFooterYear } from "./animations/finalTransition.js";

async function start() {
  // Render data-driven sections before any cursor/reveal wiring
  // that depends on their markup existing in the DOM.
  renderProjects();
  renderSkills();
  renderWhatIDo();
  renderContactLinks();
  initFooterYear();

  initNavigation();
  initCursor();
  initHeroParallax();
  initProjectReveal();
  initProjectHover();
  initProjectTransition();
  initAboutHeading();
  initContactHeading();
  initContentReveal();
  initSmoothAnchors();
  initBackToTop();

  await initPreloader();
  playHeroIntro();
}

onReady(start);

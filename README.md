# MY PORTFOLIO

Interactive creative-developer portfolio. Built with Vite + vanilla
JavaScript (ES Modules) + GSAP/ScrollTrigger. No frameworks.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (default http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Status: Batches 1–5 + Final Polish complete

- [x] Batch 1 — Foundation (Vite setup, folders, base styles, entry point, GSAP registered, preloader, nav, basic hero)
- [x] Batch 2 — Hero Experience (typography, background media, reveal timeline, preloader→hero connection, scroll indicator, custom cursor + hover states, responsive, performance)
- [x] Batch 3 — Project Showcase (data-driven work list, editorial layout, scroll reveal, hover parallax, VIEW PROJECT cursor, click transition, responsive)
- [x] Batch 4 — About + Content (statement + heading stagger, skills, what-I-do, section reveals, accessibility: skip link + aria-labelledby, reduced motion)
- [x] Batch 5 — Contact + Final Experience (contact links, final CTA, footer, smooth in-page navigation, back-to-top, mobile menu resize-safety, desktop hover polish)

The site is a complete single-page portfolio. No separate project-detail pages, router, or multi-page transitions were built — the brief's "project detail page" and "page transition" sections describe a multi-page structure that was never explicitly scheduled in the 50-task roadmap; what exists instead is a click transition effect (image scale + overlay wipe) that's ready to navigate to a real URL as soon as `link` is set in `src/data/projects.js`.

## Placeholders to replace before shipping

- `YOUR NAME` — logo, hero description, about bio, footer
- `CREATIVE` / `DEVELOPER` — hero headline words
- `src/data/projects.js` — four example projects (from the brief itself) with empty `link` fields
- `src/data/content.js` — example skills/what-I-do lists
- `src/data/contact.js` — placeholder email/social links
- `assets/images/hero-fallback.svg`, `project-0X.svg` — original abstract placeholders; swap for real photography/video
- Google Fonts link in `index.html` — swap for your licensed font pairing
- `assets/images/favicon.svg` — not yet added

No project data, work history, skills claims, or contact details have been invented as real information — everything above is clearly a placeholder, per project rules.

## Final Polish pass

- Real favicon (`assets/images/favicon.svg`, monogram placeholder)
- SEO: robots meta, Twitter card, `og:image`, `viewport-fit=cover`
- Image loading: `decoding="async"` + `fetchpriority="high"` on the hero image, `decoding="async"` on project images
- Mobile: removed default tap-highlight flash, added `env(safe-area-inset-*)` padding to nav/footer for notched devices
- Interaction: nav links now track scroll position and mark the current section with `aria-current` + a visual underline, not just hover
- Cleaned up one unused leftover DOM hook (`data-hero-title`)

## Production build

```bash
npm run build     # outputs to dist/
npm run preview   # serve the production build locally to sanity-check it
```

Before deploying: replace every placeholder listed above, and swap the SVG placeholder images for real optimized JPG/WebP assets — SVG gradients are fine as stand-ins but real photography will be much heavier and should be compressed and served in a modern format.


# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> **Convention:** every time something changes — a new feature, a fixed bug, a
> dependency update, or new/removed content in `src/data/portfolio.ts` — update
> this file **in the same commit** as the change itself.

## [Unreleased]

### Added

- **SEO polish:** added `public/sitemap.xml` (homepage, weekly
  changefreq) and `public/robots.txt` (allows all crawlers, points to the
  sitemap) so search engines can discover and index the site.
- **Structured data:** added JSON-LD (`Person` + `WebSite` schema with
  name, role, email and GitHub link), a canonical URL and a `twitter:card`
  meta tag in `index.html` for rich Google results and better link
  previews.
- **Live deployment:** site deployed to Vercel at
  `https://portfolio-lovat-iota-qkyfhibrkc.vercel.app/` (auto-redeploys on
  every push to `main`). Added `og:url` meta tag and a live-site link in
  the README.
- **README refresh:** updated the features list to reflect the current
  site (13 React Bits components, no cursor effect, real content).
- **Real photo avatar:** downloaded the user's photo into
  `public/avatar.jpg` (local file, no hotlink to Facebook's expiring CDN)
  and set `profile.avatar` to `/avatar.jpg`; removed the placeholder
  `public/avatar.svg`.
- **Projects:** added two more real projects — 📄 Resume Craft
  (`resume-builder`) and 💰 Account Book (`account_book`) — both with real
  GitHub links. Projects section now shows 7 cards.

### Changed

- **Real content imported from GitHub** (`zerooneK/personal-wesite`
  `data/portfolio.js`):
  - Role → **Backend Developer**; tagline → “Building scalable backend
    systems and exploring AI.”; availability → “Open to opportunities”.
  - About bio + highlights rewritten around Go/TypeScript backend work and
    AI exploration (`profile.bio`, `profile.highlights`).
  - Skills (marquee + categories) updated to the real stack: Go, Python,
    TypeScript, PostgreSQL, Docker, Redis, gRPC, Node.js, AI/automation.
  - **Projects:** replaced all 6 placeholder projects with the 5 real ones
    (Book Store Go+React, Fitness Booking, Multi AI Agent, AI PoC, OpenCode
    fork) with real GitHub links.
  - **Socials:** only GitHub (`https://github.com/zerooneK`); placeholder
    LinkedIn / X / Dribbble entries removed.
  - Page `<title>` / meta / OG updated for “Backend Developer”; About photo
    card overlay text updated.
- **Contact email:** → `ig.karn21@gmail.com` (Contact section, mailto
  links and socials entry).
- **Stats:** reduced to a single truthful counter — “1+ Years of
  experience”. Removed the placeholder “Projects shipped”, “Countries
  worked in” and “Happy clients” counters; hero and About stat layouts
  now adapt to any number of stats.
- **Persona:** name → Nonthakan Senisrisakun, role → AI Developer, location
  → Bangkok, Thailand, availability → “Available for AI projects”.
- **Hero tagline** rewritten around AI-focused work (LLMs, agentic
  workflows, production AI products).
- **About section** now renders a 3-paragraph AI-developer bio from
  `src/data/portfolio.ts` (`profile.bio`) plus an AI-focused highlights
  checklist (`profile.highlights`).
- **Skills** marquee + category cards updated to an AI/ML stack (LLMs,
  LangChain, RAG, vector DBs, Python, FastAPI, prompt evals, …).
- **Page metadata:** `<title>`, meta description and OG tags updated;
  favicon monogram changed from “A” to “N”.
- **README** title updated.

### Removed

- **SplashCursor (fluid mouse-trail effect)** — removed entirely per user
  preference. Deleted `src/components/react-bits/SplashCursor.tsx` and its
  lazy import + fine-pointer gate in `src/App.tsx`. This also drops the
  separate WebGL chunk from the production bundle.

## [1.0.0] - 2026-08-12

### Added

- **Project scaffold:** Vite 8 + React 19 + TypeScript + Tailwind CSS v4 (via
  `@tailwindcss/vite`), with `motion`, `ogl` and `gsap` for animation.
- **13 React Bits components** vendored under `src/components/react-bits/`
  (TS + Tailwind variants): `Aurora`, `BlurText`, `GradientText`, `ShinyText`,
  `ScrollVelocity`, `CountUp`, `DecryptedText`, `ScrollReveal`, `SpotlightCard`,
  `TiltedCard`, `Dock`, `SplashCursor`, `StarBorder`, `Magnet`.
- **Theme toggle (dark/light):** animated sun/moon button in the navbar with
  `localStorage` persistence, system-preference fallback, FOUC-free
  pre-hydration script in `index.html`, and live-recoloring of the Aurora
  hero background on toggle.
- **Hero section:** Aurora WebGL background, letter-by-letter blur name,
  animated gradient role text, availability badge, star-border + magnetic
  CTAs, animated stat counters and a scroll indicator.
- **Skills marquee:** two-row velocity-driven scrolling band of outlined
  skill names (edge-faded with a CSS mask).
- **About section:** GSAP scroll-reveal statement, 3D tilted avatar card with
  glass status overlay, feature checklist and animated stat counters.
- **Skills section:** spotlight category cards with interactive tech chips.
- **Projects section:** spotlight cards with gradient covers, tags, year
  badges, live/code links and a featured full-width card.
- **Contact section:** gradient panel with decrypted email (view + hover),
  magnifying social dock and star-border CTA.
- **Footer:** social links, dynamic copyright year and back-to-top button.
- **Premium styling utilities:** `text-gradient`, `text-outline`, `bg-grid`,
  `glass`, edge-fade masks, custom gradient scrollbar and selection colors,
  Space Grotesk + Inter typography.
- **Accessibility & performance:** `prefers-reduced-motion` support
  (`MotionConfig`), aria-labels on icon buttons, keyboard-focusable dock,
  lazy-loaded SplashCursor gated to fine-pointer devices.
- **Single source of truth:** all content (name, socials, skills, projects,
  stats) lives in `src/data/portfolio.ts`.

### Fixed

- Skills marquee rendered one row per skill (12 stacked rows); now renders
  exactly two full rows scrolling in opposite directions.
- `SplashCursor` had no effect cleanup — added proper cleanup so React
  StrictMode (dev) no longer duplicates WebGL contexts, animation loops or
  event listeners.
- Type-only imports (`Transition`, `Easing`, `ReactNode`, `HTMLAttributes`,
  `RefObject`) moved to `import type` to satisfy `verbatimModuleSyntax`.
- `StarBorder` and `Dock` made theme-aware (light + dark styling).

[1.0.0]: https://github.com/zerooneK/portfolio/releases/tag/v1.0.0

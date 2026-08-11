# Portfolio — Nonthakan Senisrisakun

🔗 **Live site:** https://portfolio-lovat-iota-qkyfhibrkc.vercel.app/

A premium, single-page portfolio built with **React 19**, **TypeScript**,
**Tailwind CSS v4**, [**React Bits**](https://reactbits.dev) animated
components, and **Motion** (Framer Motion).

## ✨ Features

- 🌗 **Dark / light theme toggle** — persisted to `localStorage`, falls back
  to the system preference, no flash of the wrong theme.
- 🎨 **Animated hero** — WebGL Aurora background, blur-text name, gradient
  role text, star-border CTAs and animated counters.
- 🧩 **React Bits components** — 13 vendored components under
  `src/components/react-bits/` (scroll marquee, tilted cards, spotlight
  cards, decrypted email, social dock, star-border buttons, and more).
- 🖼️ **Real content** — your name, bio, skills, projects and photo all live
  in one editable data file.
- ♿ **Accessible & fast** — `prefers-reduced-motion` support and aria
  labels throughout.

## 🚀 Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # typecheck + production build
npm run preview  # preview the production build
```

## ✏️ Customizing content

All personal content — name, email, social links, skills, projects and stats —
lives in a single file:

```
src/data/portfolio.ts
```

Edit it and the whole site updates. No other file needs touching.

## 📋 Changelog convention

**`CHANGELOG.md` must be updated in the same commit as every change.** Follow
[Keep a Changelog](https://keepachangelog.com) rules:

- `### Added` — new features, sections, components or content
- `### Changed` — modifications to existing behavior or content
- `### Fixed` — bug fixes
- `### Removed` — removed features or content (e.g. deleted projects from
  `src/data/portfolio.ts`)
- `## [Unreleased]` — ongoing work not yet released

New content in `src/data/portfolio.ts` (a new project, a changed email, a
different role) counts as a change and must be logged too.

## 🧱 Stack

| Tool                 | Purpose                          |
| -------------------- | -------------------------------- |
| Vite 8               | Build tool & dev server          |
| React 19 + TS        | UI + types                       |
| Tailwind CSS v4      | Styling (class-based dark mode)  |
| Motion               | Animations (react-bits dep)      |
| ogl + GSAP           | WebGL (Aurora) & scroll effects  |

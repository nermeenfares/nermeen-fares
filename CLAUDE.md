# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # dev server — port 3000, falls back to 3001 if busy
npm run build    # production build
npm run lint     # ESLint
```

No test suite is configured.

## Architecture

**Next.js 14 App Router.** Two routes:
- `/` — single-page portfolio, `app/page.jsx` is a **pure server component** (no `"use client"`). Imports all sections statically — no dynamic imports, no Suspense wrappers.
- `/resume` — separate page, `"use client"`, uses plain `useState` for tab switching.

**All content lives in `lib/data.js`.** Projects, experience, skills, speaking events, stats, contact info — all exported from there. Never hardcode content inside components.

**Sections** are in `components/sections/`. Each is a standalone component imported directly by `app/page.jsx`. Shared non-section components (Header, Nav, MobileNav, Photo, Social, Stats) live in `components/`.

**`components/ui/`** holds Radix UI wrappers (tooltip, sheet, scroll-area). The tabs.jsx wrapper exists but the resume page intentionally does **not** use it — Radix Tabs caused hydration issues, so the resume page uses plain `useState` + conditional rendering instead. Do not reintroduce Radix Tabs on the resume page.

## Design System

CSS variables defined in `app/globals.css`, Tailwind tokens in `tailwind.config.js`:

| Token | Value | Use |
|---|---|---|
| `--bg` / `paper.bg` | `#fcfbf9` | page background |
| `--ink` / `ink.DEFAULT` | `#1c1917` | primary text |
| `--accent` / `accent.DEFAULT` | `#d9532f` | terracotta — buttons, active states, highlights |
| `--accent-hover` / `accent.hover` | `#b83d1c` | hover on accent |
| `--border` / `paper.border` | `#e7e2d9` | all borders |
| `--paper-tint` / `paper.tint` | `#f5f1ea` | secondary backgrounds, tags |

**Utility classes** (defined in `globals.css`, use these not raw Tailwind equivalents):
- `.h1`, `.h2`, `.h3` — serif headings (Newsreader font)
- `.btn-terracotta` — filled terracotta button with ink shadow
- `.btn-editorial-subtle` — ghost button with border
- `.paper-card` — white card with border + hover lift
- `.editorial-tag` — small mono label (e.g. "My Work", "Let's Connect")

**Fonts:** Open Sans (`--font-openSans`, body) and Newsreader (`--font-serif`, headings). Both loaded via `next/font/google` in `app/layout.jsx`.

## Key Decisions & Constraints

- **No Framer Motion on page load.** Entrance animations with delays were removed — they caused jarring load UX.
- **No dynamic imports for sections.** `dynamic()` + Suspense was removed from `app/page.jsx` because it caused a spinner flash before each section.
- **Header is always solid** (`bg-[#fcfbf9]`). The scroll-triggered transparency was removed — it confused the visual hierarchy.
- **Resume tabs = `useState` only.** See above re: Radix Tabs.
- **Contact form** uses EmailJS (`service_mvi9mno`, `template_y5br64o`). Credentials are hardcoded in `components/sections/Contact.jsx` — do not move them to env vars unless specifically asked.
- **Images:** Hero photo at `/assets/nermo.png`. Resume About tab photo at `/assets/nermo.jpg`.
- **Nav scroll-spy** only runs when `pathname === "/"`. Both `Nav.jsx` and `MobileNav.jsx` check this before attaching scroll listeners.

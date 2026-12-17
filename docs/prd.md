# Product Requirements Document: Volta Supply Modular Synth & Audio

- Repository: `w0023-volta-supply`
- Concept: Modular synth and small-batch audio hardware shop
- Owner: gtkrshnaaa
- Status: Implemented (v1)
- Design direction: Industrial aluminium lab with graphite faceplates, signal orange markings, and mono technical typography

## 1. Product Summary
Volta Supply is a design stock modular synthesizer shop with a rack catalogue, technical manual, showroom booking details, build log, and rack reservation tray.

## 2. Goals
- List modules with clear format, power, panel, and depth facts.
- Explain patching, power, and repairs plainly.
- Support a rack tray, favourites, and quick look.
- Create a precise industrial design language that feels authored.

## 3. Non-Goals
- No user accounts, payments, or backend service in v1.
- No third-party booking, ticketing, or e-commerce API integrations.

## 4. Target Audience
Electronic musicians, synth builders, sound designers, and curious visitors looking for small-batch analogue hardware.

## 5. Brand and Visual Direction
Pale aluminium canvas, carbon black faceplates, signal orange markings, Archivo display and body type with IBM Plex Mono labels, screws and socket details, and grid-based technical layouts. This repository ships a bespoke `src/styles/site.css` with no shared stock template stylesheet.

## 6. Routes and Information Architecture
| Route | Purpose |
| --- | --- |
| `index.html` | Home with hero, featured items, story band, journal preview, and visit call to action |
| `pages/modules.html` | Rack catalogue catalog with search, filters, and rack |
| `pages/modules/<slug>.html` | Eight detail pages with facts, notes, and related items |
| `pages/journal.html` | Journal index |
| `pages/journal/<slug>.html` | Four full journal articles |
| `pages/manual.html` | Manual |
| `pages/showroom.html` | Showroom |

## 7. Content Model
- Catalog item: id, name, category, price, unit, badge, short copy, description, notes, story, four fact pairs (Format, Power, Panel, Depth), three detail sections, tint, and Three.js model metadata.

## 8. MVP Features
- Home, catalog, eight detail pages, journal index and four articles, and 2 info pages.
- Live search, category filters, empty state reset, quick look modal with focus trap, favorites, and persistent rack reservation tray drawer.
- Eight procedural Three.js renders screenshotted through headless Chromium and optimized to 720px PNGs.
- Automated Playwright coverage and sealed 100/100 visual verification evidence.

## 9. Interaction and State
- Storage prefix: `volta-supply` for favorites and rack reservation tray state in localStorage.
- Modal and drawer trap focus, close on Escape, and restore focus on close.

## 10. Accessibility and Performance
- Semantic landmarks, skip link, visible focus rings, live status region, and zero automated axe violations.
- Images use intrinsic dimensions, lazy loading below the fold, and compressed optimized PNG renders.

## 11. Technical Constraints
- Static HTML, modular CSS, and classic deferred JavaScript through `window.VoltaSupplyApp`.
- Works from `file://` and from an unprivileged nginx container with dynamic 50% host resource caps.
- Pinned dependencies: `@axe-core/playwright` 4.14.1, `@playwright/test` 1.65.2, `three` 0.187.0.

## 12. Implementation Status
All PRD routes, data models, interactions, Three.js item renders, automated checks, and sealed verification evidence are implemented in v1. Verification package: `tests/verifications/tasks/task-002-volta-supply/VERIFICATION.md`.

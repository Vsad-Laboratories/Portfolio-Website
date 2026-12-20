# VsadLabs Portfolio

The official portfolio of **VsadLabs** — the one-person R&D lab behind **VSAD — Vortex Systems and Defenses**.

**Live:** [vsad-portfolio.vsad-pvt.workers.dev](https://vsad-portfolio.vsad-pvt.workers.dev)

A pitch-black, aerospace-instrument dossier for hard systems work: two interactive WebGL scenes, a 38-project catalog with dossiers, an evidence band built only from verified outputs, and a closing letter. No forms, no analytics, no tracking cookies, no filler.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, static export) · React 19 · TypeScript 5.9 strict |
| Styling | Tailwind CSS v4, custom design tokens in `src/app/globals.css` |
| Components | shadcn-style primitives on Radix UI (`button`, `badge`, `dialog`, `sheet`) |
| 3D | Three.js 0.187 · `@react-three/fiber` 9 · `@react-three/drei` 10 |
| Motion | Motion 15 (hero CTA magnetism), Lenis (anchored smooth scroll), CSS keyframes |
| Interface | cmdk command palette, Sonner toasts, Lucide icons, Simple Icons, `next/font` (Archivo, Geist, Geist Mono) |
| Quality | ESLint, `tsc --noEmit`, Playwright, `@axe-core/playwright` |

The production build is a fully static `out/` directory served from Cloudflare Workers Static Assets. There is no server runtime, database, or third-party script.

---

## Design direction

**Aerospace instrument dossier on pitch black.**

- **Base** `#000` · **Surfaces** `#070707` / `#0c0c0c` · **Ink** `#F2EFE9`
- **Accent** ignition orange `#FF4D1C` (the only accent; no violet anywhere)
- **Status** a single tiny lime dot `#B8F24A`, used only as a live/available indicator
- **Type** Archivo (variable width display), Geist (body), Geist Mono (instrument labels), self-hosted at build time via `next/font`
- **Detail** hairline rules, corner ticks, film grain, radial ignition glows, and schematics drawn in SVG/CSS rather than screenshots

---

## The page

| Section | What lives there |
| --- | --- |
| Hero | Headline, one-paragraph identity, two CTAs, **Vortex Core** WebGL stage, motto band, four lab numbers |
| 01 · The Lab | An orbital map of VSAD's divisions. Pick one of eight named fields, inspect the work underneath; 3D on large fine-pointer screens, interactive 2D map everywhere else |
| 02 · Selected Work | Six featured builds, an evidence band of verified outputs, and the searchable, filterable 38-project archive. Every entry opens a dossier dialog |
| 03 · Capabilities | Five layers (Metal → Product) with an accordion of skills and evidence, plus the daily instruments |
| 04 · Method | The six-step loop, what AI does vs. what the owner does, and a pauseable principles ticker |
| 05 · The Ask | "A Letter to Elon" — preview, full-letter dialog, four trial-problem deliverables, direct email with copy-to-clipboard, and social links |
| Footer | Index, socials, direct line, command palette trigger, back-to-top |

Plus a one-key **command palette** (`⌘K` / `Ctrl K` / `/`) for navigation, copying the email, and opening social profiles, and a styled `404` page.

The brand mark lives at `public/brand/vsad-mark.png`. Social links: GitHub `@Vsad-Laboratories`, X `@VsadTech`, YouTube `@thevsad`. Contact: `vsad.pvt@gmail.com`.

---

## 3D and progressive enhancement

Two scenes are lazy-loaded with `next/dynamic`:

- **Vortex Core** (`src/components/three/vortex-scene.tsx`) — procedural gimbal rings, a shader-driven core, and a particle field. Pointer tilt and drag inertia; pauses when offscreen or the tab is hidden.
- **Division Field** (`src/components/three/field-scene.tsx`) — eight orbiting sector nodes that respond to hover, click, and keyboard focus.

WebGL is only mounted on wide viewports with a fine pointer, no `prefers-reduced-motion`, and WebGL support (`useCanRender3D`). Everywhere else:

- The hero shows a JPEG poster captured from the real scene (`public/images/vortex-poster.jpg`), layered over an inline SVG orbit mark.
- The lab falls back to an interactive 2D `OrbitDiagram` SVG.
- Scroll reveals are progressive: `RevealObserver` only opts into hidden-then-revealed states after hydration, so content is never hidden if JavaScript fails.
- Lenis respects reduced motion and is paused whenever a dialog, sheet, or the palette is open.

---

## Accessibility & UX details

- Skip link, semantic landmarks, visible focus rings, and 44px+ touch targets
- Radix dialogs and sheet handle focus trapping, Escape, and focus restoration; Lenis pauses while they are open
- The principles ticker has an explicit pause/resume control, pauses on hover/focus, and is static under reduced motion
- Archive filters use `aria-pressed`, counts are announced with `aria-live="polite"`, and results have a designed empty state
- Custom cursor is pointer-fine only and never replaces the native cursor in inputs or on touch
- All animation is disabled under `prefers-reduced-motion`

---

## Content integrity

- Every claim on the site traces to the owner's source dossier or a verified public repository.
- Public builds link to their GitHub source. Private and active R&D builds are listed **without** source links, screenshots, or fake metrics; a walkthrough is available on request.
- Defense-adjacent material is intentionally redacted to safe, high-level descriptions. The source dossier (`whoami.md`) is excluded from the repository via `.gitignore` and was never copied into the site.
- No fabricated screenshots, testimonials, logos, or live counters. The six project visuals are abstract schematics drawn in code.

---

## Local development

Requires Node 24+ (built on Node 26) and npm.

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # lint + typecheck + static export
npm run preview    # serve the built out/ folder on http://127.0.0.1:4173
```

### Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Next.js dev server |
| `npm run build` | Static export to `out/` |
| `npm run preview` | Serve `out/` with the dependency-free `scripts/serve-out.mjs` |
| `npm run lint` | ESLint (flat config, Next core-web-vitals + TypeScript) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run check` | Lint, typecheck, and build in sequence |
| `npm run test:e2e` | Playwright smoke + accessibility suite (needs `out/` and a Chromium install) |
| `npm run deploy:cf` | `wrangler deploy` using `wrangler.jsonc` (requires Cloudflare auth) |

### Tests

```bash
npx playwright install chromium   # once
npm run build
npm run test:e2e
```

The suite covers rendering, the command palette, dossiers, archive filtering/search/pagination, clipboard + toast, the ticker, accordion behavior, mobile navigation and fallbacks, reduced motion, the 404 page, and an axe-core scan. On headless machines without a browser install, point `PLAYWRIGHT_CHROMIUM_EXECUTABLE` at an existing Chromium binary and set `PLAYWRIGHT_SOFTWARE_GL=1` for software WebGL.

---

## Deployment

The site is a static export deployed as a Cloudflare Worker with Static Assets.

- Config: `wrangler.jsonc` (`name: vsad-portfolio`, assets from `./out`, `404-page` handling)
- Headers: `public/_headers` (security headers site-wide, immutable caching for fingerprinted `/_next/static/*`, one-week caching for images and icons)
- URL: `https://vsad-portfolio.vsad-pvt.workers.dev`
- Canonical/OG metadata is set in `src/app/layout.tsx` (`SITE_URL`)

With Wrangler authenticated:

```bash
npm run build
npm run deploy:cf
```

GitHub Actions (`.github/workflows/ci.yml`) runs lint, typecheck, build, and asset verification on every push and pull request to `main`.

---

## Project structure

```
src/
  app/               layout.tsx (fonts, metadata, JSON-LD), page.tsx, not-found.tsx, globals.css
  components/
    three/           vortex-scene.tsx, field-scene.tsx (R3F scenes)
    ui/              shadcn-style primitives on Radix
    hero.tsx, lab.tsx, work.tsx, capabilities.tsx, method.tsx, ask.tsx, footer.tsx
    vortex-stage.tsx, sector-field.tsx, project-schematic.tsx, principles-ticker.tsx
    header.tsx, command-palette.tsx, site-effects.tsx, reveal-observer.tsx, magnetic.tsx
    custom-cursor.tsx, boot-sequence.tsx, brand-icon.tsx, section-header.tsx
  content/           typed single sources: profile, projects, sectors, capabilities, method, letter
  hooks/             use-can-render-3d.ts
  lib/               utils.ts, clipboard.ts
public/
  brand/vsad-mark.png, images/vortex-poster.jpg, og.png, favicon.png, apple-touch-icon.png
tests/               Playwright smoke + accessibility tests
scripts/             serve-out.mjs (zero-dependency static server for out/)
```

---

## Ownership

© 2026 VsadLabs · VSAD — Vortex Systems and Defenses. Private repository; all rights reserved.

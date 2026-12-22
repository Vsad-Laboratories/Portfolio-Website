# VsadLabs Portfolio

The official portfolio of **VsadLabs** — the independent R&D lab behind **VSAD — Vortex Systems and Defenses**.

**Live:** [portfolio.vsad.workers.dev](https://portfolio.vsad.workers.dev)

A deep-space lab interface: near-black neutrals, ivory typography, and a verdigris signal accent (`#9edfc5`). Archivo display type paired with Geist and Geist Mono, a procedural SVG pulsar in the hero, schematic project visuals, and six focused sections.

## Sections

| Section | Contents |
| --- | --- |
| **Hero** | Headline, concise identity, primary actions, and an interactive procedural SVG pulsar with pointer tilt, orbiting rings, and misaligned dipole beams |
| **Who am I** | Short introduction, technical focus areas, expandable full bio and selected builds |
| **Work** | Six featured builds with animated schematic visuals, Radix dossier dialogs, and a collapsible filterable, searchable, paginated archive of all 38 builds |
| **Contribution** | Live public GitHub metrics — repositories, stars, followers, and primary-language share — from the GitHub API with a verified snapshot fallback |
| **Approach** | Four capability areas and a four-step engineering method |
| **Contact / Footer** | Direct email with copy-to-clipboard toast, developer and social link cards, back-to-top |

## Stack

- **Framework:** Next.js 16 (App Router, static export) · React 19 · TypeScript 5.9 strict
- **Styling:** Tailwind CSS v4 with semantic tokens in `src/app/design-system.css`
- **Typography:** Archivo, Geist, Geist Mono via `next/font/google`
- **Motion:** Motion 15 (springs, reveals, reduced-motion aware), Lenis smooth scroll, CSS schematic animation
- **UI:** Radix Dialog & Sheet, Lucide icons, Simple Icons, Sonner toasts
- **Quality:** ESLint, `tsc --noEmit`, Playwright, `@axe-core/playwright`

## Local development

```bash
npm install
npm run dev       # http://localhost:3000
npm run check     # lint + typecheck + static export
npm run preview   # serve out/ on http://127.0.0.1:4173
npm run test:e2e  # Playwright + axe suite
```

## Deployment

Static export (`out/`) deployed to Cloudflare Workers Static Assets:

- Config: `wrangler.jsonc` (`name: portfolio`, `404-page` handling)
- Headers: `public/_headers` (security headers, immutable `/_next/static/*`, 1-week asset caching)
- URL: `https://portfolio.vsad.workers.dev`

## Ownership

© 2026 VsadLabs · VSAD — Vortex Systems and Defenses.

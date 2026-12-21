# VsadLabs Portfolio

The official portfolio of **VsadLabs** — the independent R&D lab behind **VSAD — Vortex Systems and Defenses**.

**Live:** [vsad.vsad-pvt.workers.dev](https://vsad.vsad-pvt.workers.dev)

Quiet precision on true black: bone white typography, muted steel blue accent (`#7FA7DB`), Instrument Serif + Geist + Geist Mono, a machined 3D gyroscope instrument with scroll-driven transformation and particle assembly, a live GitHub dashboard with baked fallback, and concise single-screen sections.

## Sections

| Section | Contents |
| --- | --- |
| **Hero** | Minimal serif headline, concise identity, actions, and the interactive **Precision Instrument** 3D centerpiece with scroll-linked particle morphing |
| **Work** | Six featured builds in a 3×2 grid, dossier dialogs, and a collapsible searchable archive of all 38 builds |
| **Signals** | Live public GitHub stats (cached with build-time snapshot fallback), repository cadence chart, language mix bar, domain breakdown, and recent public repositories |
| **Approach** | Compact two-column capabilities accordion (Metal → Product) paired with the 6-step engineering loop and Owner/AI split |
| **Contact / Footer** | Direct email with copy-to-clipboard toast, GitHub/X/YouTube links, index, and back-to-top |

## Stack

- **Framework:** Next.js 16 (App Router, static export) · React 19 · TypeScript 5.9 strict
- **Styling:** Tailwind CSS v4 with tokens in `src/app/globals.css`
- **Typography:** Instrument Serif, Geist, Geist Mono via `next/font/google`
- **3D & Motion:** Three.js 0.187, `@react-three/fiber`, Motion 15, Lenis smooth scroll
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

- Config: `wrangler.jsonc` (`name: vsad`, `404-page` handling)
- Headers: `public/_headers` (security headers, immutable `/_next/static/*`, 1-week image caching)
- URL: `https://vsad.vsad-pvt.workers.dev`

## Ownership

© 2026 VsadLabs · VSAD — Vortex Systems and Defenses.

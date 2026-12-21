# VsadLabs Portfolio

The official portfolio of **VsadLabs** — the independent R&D lab behind **VSAD — Vortex Systems and Defenses**.

**Live:** [vsad.vsad.workers.dev](https://vsad.vsad.workers.dev)

A near-black deep-space field with ivory typography and a verdigris signal accent (`#9edfc5`). Archivo display type paired with Geist and Geist Mono, an interactive Three.js pulsar with misaligned dipole beams and magnetic field lines, scroll-synced project previews, and concise single-purpose sections.

## Sections

| Section | Contents |
| --- | --- |
| **Hero** | Headline, concise identity, primary actions, and the interactive **pulsar**: drag to orbit, click to emit a pulse, scroll-linked camera, with a captured poster and vector fallback for mobile, reduced-motion, and no-WebGL visitors |
| **Work** | Six featured builds in a scroll-synced list with sticky preview stage and animated SVG visuals, dossier dialogs, and a collapsible filterable/searchable archive of all 38 builds |
| **Signals** | Public GitHub repository count and stars earned, live from the GitHub API with a verified build-time snapshot fallback |
| **Approach** | Four capability areas and a four-step engineering method |
| **Contact / Footer** | Direct email with copy-to-clipboard toast, developer and social link blocks, back-to-top |

## Stack

- **Framework:** Next.js 16 (App Router, static export) · React 19 · TypeScript 5.9 strict
- **Styling:** Tailwind CSS v4 with tokens in `src/app/globals.css`
- **Typography:** Archivo, Geist, Geist Mono via `next/font/google`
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
- URL: `https://vsad.vsad.workers.dev`

## Ownership

© 2026 VsadLabs · VSAD — Vortex Systems and Defenses.

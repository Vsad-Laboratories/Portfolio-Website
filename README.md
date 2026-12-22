# VsadLabs

A curated portfolio showcasing selected systems, security, and AI work — not a startup landing page, not a full archive.

## Philosophy

This portfolio presents **six real projects** chosen for their technical depth and editorial quality. Every project is designed, implemented, tested, and documented end to end. The presentation is restrained, professional, and typographic — no neon, no starfield, no decorative strings, no grids, no glows.

> **Hard parts, built right.**

## Live

[https://portfolio.vsad.workers.dev](https://portfolio.vsad.workers.dev)

## Projects

### Featured

| Project | Category | Status |
|---------|----------|--------|
| **Sloter** | Systems language + compiler | Active development |
| **VAM** | Native Rust CLI + TUI for Arch Linux | Public on GitHub |
| **PII Redaction Suite** | Privacy infrastructure (API, Python, Node clients) | Live API · Zyla 16371 |
| **Neurin** | Sparse spiking neural graph, Rust std-only | v1 · 67 tests · Private |

### Also Selected

| Project | Category | Status |
|---------|----------|--------|
| **SkyTrace** | Computer vision + hardware flight tracker | hackPHS 2026 winner |
| **Leed Studio** | Local-first AI dev studio (Tauri v2 / Svelte / Rust) | v1.0.0 · Private |

## Sections

- **Hero** — "Hard parts, built right." with 4 featured project index and contact CTA
- **Work** — 4 featured case studies in a 2×2 grid, plus 2 compact "also selected" rows
- **About** — Builder bio, operating principle quote, profile facts, public links (GitHub / X / YouTube)
- **Approach** — 4 core capabilities with tags, 4-step engineering process, operating doctrine
- **Contact/Footer** — "Have a hard problem?" CTA, copy-email toast, 3 directory link cards, giant VSADLABS wordmark, nav, back-to-top

## Tech Stack

- **Framework**: Next.js 16.5.3 (static export, `output: "export"`)
- **Language**: TypeScript 5.9, strict mode
- **Styling**: Tailwind CSS 4.3, custom design-system.css, sections.css (0 `motion`, 0 `lenis`, 0 `tw-animate-css`)
- **Components**: React 19, Radix Dialog/Sheet, Lucide icons, Simple Icons, Sonner toasts
- **Fonts**: Archivo (Google), Geist / Geist Mono (Google)
- **Build**: `npm run build` → static `out/` → Cloudflare auto-deploy on `git push origin main`

## Core Constraints (never compromise these)

- ✅ No Mistakes — thorough testing, typecheck, lint before every push
- ✅ Ask anything if needed — no hidden assumptions
- ✅ Procedural visuals only — no external GLB/photos in the canvas work
- ✅ Static export + Cloudflare auto-deploy on `origin/main` push
- ✅ Never label repo "Open source" or link a private repo
- ✅ Run full checks/tests before pushing

## License

MIT — see `LICENSE` for details.

---

Built with taste, restraint, and a commitment to honest engineering.

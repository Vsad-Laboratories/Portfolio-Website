export type ProjectCategory = "Systems" | "AI" | "Security" | "Product";
export type ProjectAccess = "public" | "private" | "active";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  field: string;
  summary: string;
  category: ProjectCategory;
  access: ProjectAccess;
  status: string;
  stack: string[];
  highlights: string[];
  proof?: string;
  links?: ProjectLink[];
  tier: "featured" | "more";
};

/**
 * Curated portfolio selection. Six real projects, shown in depth:
 * four featured case studies, plus two compact entries.
 */
export const selectedProjects: Project[] = [
  {
    slug: "sloter",
    name: "Sloter",
    tagline: "A systems language built to read like English and run like C++.",
    field: "Language & compiler design",
    summary:
      "Custom systems language and compiler backend with deterministic memory, static types with inference, optional generics, exhaustive enum/match, and errors as values. The design optimizes for the shortest language to read correctly — not the shortest to type.",
    category: "Systems",
    access: "active",
    status: "Active development",
    stack: ["Language design", "Compiler pipeline", "Type system", "Memory model"],
    highlights: [
      "Deterministic memory: arena plus reference-counted heap",
      "Static types with inference and optional generics",
      "Exhaustive enum/match and errors as values",
      "Spec written like a real language: code.md, decisions.md, specification.md",
      "Compiler pipeline: lexer, parser, type checker, code generation",
    ],
    proof: "Every design tradeoff is recorded in decision logs before it reaches code.",
    tier: "featured",
  },
  {
    slug: "vam",
    name: "VAM",
    tagline: "One native Rust platform for Arch Linux — CLI and TUI in a single binary.",
    field: "Native Rust tooling",
    summary:
      "A native Rust utility platform for Arch Linux and its derivatives. VAM shares one core between its CLI and TUI, uses a declarative .vampkg package format, and treats security and offline-first operation as product requirements.",
    category: "Systems",
    access: "public",
    status: "Public on GitHub",
    stack: ["Rust", "CLI + TUI", ".vampkg", "Arch Linux"],
    highlights: [
      "One core shared by CLI and TUI — no duplicated logic",
      "Declarative package configs and .vampkg package container format",
      "Explicit trust boundaries and a least-privilege security model",
      "Offline-first operation with a ~1 MB binary target",
    ],
    proof: "An ecosystem, not a pile of shell scripts: core, registry, and package format.",
    links: [{ label: "View VAM on GitHub", href: "https://github.com/Vsad-Laboratories/VAM" }],
    tier: "featured",
  },
  {
    slug: "pii-redaction-suite",
    name: "PII Redaction Suite",
    tagline: "PII and secret redaction, productized across API, Python, and Node.",
    field: "Privacy infrastructure",
    summary:
      "A product family that strips PII and leaked secrets before prompts reach models — and before logs reach observability tools. A deterministic, stateless Cloudflare Workers API is live on Zyla API Hub, with zero-dependency clients for Python and Express/Fastify.",
    category: "Security",
    access: "public",
    status: "Live API · public packages",
    stack: ["Cloudflare Workers", "Python", "TypeScript", "Express / Fastify"],
    highlights: [
      "pii-secret-redaction-api — deterministic, stateless redaction on Cloudflare Workers",
      "Zyla API Hub listing 16371",
      "llm-prompt-redactor — zero-dependency Python client and @redact_prompt decorator",
      "express-pii-scrubber — zero-dependency middleware for logs, Sentry, Datadog, and LLMs",
      "Five-minute uptime monitor running on GitHub Actions",
    ],
    proof: "Shipped as a real product: API, clients, middleware, monitoring, and a live listing.",
    links: [
      {
        label: "llm-prompt-redactor",
        href: "https://github.com/Vsad-Laboratories/llm-prompt-redactor",
      },
      {
        label: "express-pii-scrubber",
        href: "https://github.com/Vsad-Laboratories/express-pii-scrubber",
      },
    ],
    tier: "featured",
  },
  {
    slug: "neurin",
    name: "Neurin",
    tagline: "A spiking neural network from scratch — and the numbers to back it.",
    field: "Spiking neural systems",
    summary:
      "A sparse, event-driven spiking neural graph with homeostatic regulation and reward-modulated STDP, written in Rust with the standard library only. It solves an autoassociative word-recall task and documents exactly where the global reward signal fails.",
    category: "AI",
    access: "private",
    status: "v1 · 67 tests · Private build",
    stack: ["Rust", "std only", "Zero dependencies"],
    highlights: [
      "Sparse, event-driven spiking graph with homeostatic regulation",
      "Reward-modulated STDP learning rule",
      "0.98 ± 0.01 accuracy on 16 words with deep feedback, against a 0.99 readout ceiling",
      "67 tests and published capacity curves",
      "Documents the failure modes of the global reward signal",
    ],
    proof: "Measured results, not vibes: capacity curves, readout ceilings, and honest failure notes.",
    tier: "featured",
  },
  {
    slug: "skytrace",
    name: "SkyTrace",
    tagline: "A paper-airplane flight tracker from webcam pixels to an LCD scoreboard.",
    field: "Computer vision & hardware",
    summary:
      "A paper-airplane flight tracker that combines OpenCV webcam tracking, smoothness scoring, trajectory dashboards, comparisons, an Arduino LCD scoreboard, and an ElevenLabs voice coach.",
    category: "AI",
    access: "public",
    status: "hackPHS 2026 winner · MLH Best Use of ElevenLabs",
    stack: ["OpenCV", "Python", "Arduino", "ElevenLabs"],
    highlights: [
      "Webcam tracking and trajectory capture in OpenCV",
      "Smoothness scoring and side-by-side flight comparisons",
      "Arduino LCD scoreboard for live hardware feedback",
      "ElevenLabs voice coach layered on top of the flight data",
    ],
    proof: "Winner at hackPHS 2026 and MLH Best Use of ElevenLabs.",
    links: [
      { label: "View SkyTrace on GitHub", href: "https://github.com/Vsad-Laboratories/skyTrace" },
    ],
    tier: "more",
  },
  {
    slug: "leed-studio",
    name: "Leed Studio",
    tagline: "A local-first AI development studio with the agent built into the desk.",
    field: "Desktop product",
    summary:
      "A unified AI development studio for the desktop: a dark morphism design system, a side chat panel with agent effort, model, and mode controls, a Git GUI, file-tree visualizer, command panel, and OpenCode CLI subprocess integration.",
    category: "Product",
    access: "private",
    status: "v1.0.0 · Private build",
    stack: ["Tauri v2", "Svelte", "Vite", "Rust 2021"],
    highlights: [
      "Local-first desktop architecture on Tauri v2",
      "Side chat panel with agent effort, model, and mode controls",
      "Git GUI, file-tree visualizer, and command panel in one surface",
      "OpenCode CLI subprocess integration",
    ],
    proof: "A complete v1.0.0 desktop product — private source, walkthrough available on request.",
    tier: "more",
  },
];

export const featuredProjects = selectedProjects.filter((project) => project.tier === "featured");
export const moreProjects = selectedProjects.filter((project) => project.tier === "more");
export const projectBySlug = (slug: string) => selectedProjects.find((project) => project.slug === slug);

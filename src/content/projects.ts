export type ProjectCategory = "Systems" | "AI" | "Security" | "Product" | "Games";
export type ProjectAccess = "public" | "private" | "active";
export type SchematicType =
  | "compiler"
  | "terminal"
  | "trajectory"
  | "redaction"
  | "studio"
  | "neural";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  access: ProjectAccess;
  status: string;
  stack: string[];
  highlights: string[];
  proof?: string;
  links?: ProjectLink[];
  schematic?: SchematicType;
  featured?: boolean;
  size?: "wide" | "standard" | "full";
  code?: string;
};

export const projects: Project[] = [
  {
    slug: "sloter",
    name: "Sloter",
    tagline: "A systems language built to read like English and run like C++.",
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
    schematic: "compiler",
    featured: true,
    size: "wide",
    code: "SYS / 001",
  },
  {
    slug: "vam",
    name: "VAM",
    tagline: "One native Rust platform for Arch Linux — CLI and TUI in a single binary.",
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
    schematic: "terminal",
    featured: true,
    size: "standard",
    code: "SYS / 002",
  },
  {
    slug: "skytrace",
    name: "SkyTrace",
    tagline: "A paper-airplane flight tracker from webcam pixels to an LCD scoreboard.",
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
    schematic: "trajectory",
    featured: true,
    size: "standard",
    code: "AI / 003",
  },
  {
    slug: "pii-redaction-suite",
    name: "PII Redaction Suite",
    tagline: "PII and secret redaction, productized across API, Python, and Node.",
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
    schematic: "redaction",
    featured: true,
    size: "wide",
    code: "SEC / 004",
  },
  {
    slug: "leed-studio",
    name: "Leed Studio",
    tagline: "A local-first AI development studio with the agent built into the desk.",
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
    schematic: "studio",
    featured: true,
    size: "standard",
    code: "PRD / 005",
  },
  {
    slug: "neurin",
    name: "Neurin",
    tagline: "A spiking neural network from scratch — and the numbers to back it.",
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
    schematic: "neural",
    featured: true,
    size: "standard",
    code: "AI / 006",
  },
  {
    slug: "party-panic",
    name: "Party Panic",
    tagline: "Round-based Roblox party royale with a git-push pipeline.",
    summary:
      "A round-based party royale in Luau with data-driven rounds. Shipping runs through git-push CI: Stylua, selene, Rojo build, then Open Cloud publish — no local Studio step.",
    category: "Games",
    access: "public",
    status: "Public on GitHub",
    stack: ["Luau", "Rojo", "GitHub Actions", "Open Cloud"],
    highlights: [
      "Data-driven round system",
      "Git-push CI: Stylua → selene → Rojo build → Open Cloud publish",
      "Shipped without a local Roblox Studio workflow",
    ],
    links: [
      {
        label: "View Party Panic on GitHub",
        href: "https://github.com/Vsad-Laboratories/Party-Panic",
      },
    ],
  },
  {
    slug: "ai-prompts",
    name: "AI-Prompts",
    tagline: "A model-agnostic prompt library maintained with autonomous PRs.",
    summary:
      "A model-agnostic prompt library maintained with autonomous pull requests from Jules, built to keep prompt engineering reusable across models.",
    category: "AI",
    access: "public",
    status: "Public on GitHub",
    stack: ["Prompt engineering", "Jules"],
    highlights: ["Model-agnostic prompt library", "Autonomous PR maintenance with Jules"],
    links: [
      {
        label: "View AI-Prompts on GitHub",
        href: "https://github.com/Vsad-Laboratories/AI-Prompts",
      },
    ],
  },
  {
    slug: "vam-package-registry",
    name: "Vam-Package-Registry",
    tagline: "The official package registry for VAM.",
    summary:
      "The official package registry for VAM — ecosystem infrastructure so packages can be discovered, distributed, and installed through the platform.",
    category: "Systems",
    access: "public",
    status: "Public on GitHub",
    stack: ["Registry", "Ecosystem design"],
    highlights: ["Official registry for VAM packages", "Part of the VAM platform ecosystem"],
    links: [
      {
        label: "View Vam-Package-Registry on GitHub",
        href: "https://github.com/Vsad-Laboratories/Vam-Package-Registry",
      },
    ],
  },
  {
    slug: "ugc-business",
    name: "UGC Business",
    tagline: "Vsad Studios' UGC video ad operation, documented as a system.",
    summary:
      "Vsad Studios' UGC video ad business: docs, prompt templates, affiliate data, and OpenCode automation for content operations.",
    category: "Product",
    access: "public",
    status: "Public on GitHub",
    stack: ["Content operations", "OpenCode", "Affiliate data"],
    highlights: [
      "Business documentation and prompt templates",
      "Affiliate data and OpenCode automation",
    ],
    links: [
      {
        label: "View UGC Business on GitHub",
        href: "https://github.com/Vsad-Laboratories/UGC_Business",
      },
    ],
  },
  {
    slug: "axius",
    name: "Axius",
    tagline: "A Minecraft launcher built from scratch — hashes verified, Java bundled.",
    summary:
      "A Minecraft launcher written in Rust with a terminal interface. It installs versions, bundles Java, verifies every asset hash against Mojang, and self-updates.",
    category: "Systems",
    access: "private",
    status: "MVP works end to end",
    stack: ["Rust", "TUI"],
    highlights: [
      "5,216 files re-hashed against Mojang's published SHA-1 with zero mismatches",
      "Bundled JDK 25.0.1",
      "Clean shutdown with no JVM left behind",
      "Self-update built into the launcher",
    ],
    proof: "5,216 asset hashes verified against Mojang's published SHA-1.",
  },
  {
    slug: "cogent",
    name: "CoGent",
    tagline: "A network between computers over raw WiFi — no router, no internet.",
    summary:
      "A terminal app that builds its own network between computers over raw 802.11. No router, no internet, no infrastructure. The CoNet/CoAddress protocol is specified and the lower layers are tested.",
    category: "Systems",
    access: "private",
    status: "Protocol specified · lower layers tested",
    stack: ["Rust", "Raw 802.11", "TUI"],
    highlights: [
      "CoNet / CoAddress protocol specification",
      "Raw 802.11 networking without infrastructure",
      "Lower protocol layers tested",
    ],
  },
  {
    slug: "vesper",
    name: "VESPER",
    tagline: "Private peer-to-peer comms in a single Rust binary.",
    summary:
      "A private peer-to-peer comms TUI with encrypted chat, signed discovery, and self-custody. No accounts, no central server, one Rust binary.",
    category: "Security",
    access: "private",
    status: "Stage A shell verified",
    stack: ["Rust", "P2P", "TUI"],
    highlights: [
      "Encrypted chat and signed discovery",
      "Self-custody identity with no accounts or central server",
      "Single binary, terminal-native",
    ],
  },
  {
    slug: "kipcode",
    name: "KipCode",
    tagline: "A real-time 3D scene renderer for the terminal.",
    summary:
      "A real-time 3D scene renderer that runs inside the terminal, written in C++ with source and build available.",
    category: "Systems",
    access: "private",
    status: "Source + build",
    stack: ["C++", "Terminal rendering"],
    highlights: ["Real-time 3D rendering in a terminal", "C++ implementation with build"],
  },
  {
    slug: "bitu-os",
    name: "BitU-OS",
    tagline: "A single-binary TUI operating system simulator.",
    summary:
      "A single-binary TUI operating system simulator with virtual memory, storage, process management, and a modal command interface, shipped as a stripped LTO release.",
    category: "Systems",
    access: "private",
    status: "Released",
    stack: ["Rust", "TUI", "LTO"],
    highlights: [
      "Virtual memory, storage, and process management",
      "Modal command interface",
      "Stripped LTO release binary",
    ],
  },
  {
    slug: "callitanum",
    name: "CallitANum",
    tagline: "Windows automation that writes, commits, and pushes on schedule.",
    summary:
      "A Windows automation engine that writes, commits, and pushes to one or more Git repositories on a schedule, controlled from a live browser dashboard through an embedded HTTP server.",
    category: "Systems",
    access: "private",
    status: "Working",
    stack: ["C++20", "Win32", "Winsock", "HTTP"],
    highlights: [
      "Native Win32 C++20 with raw Winsock",
      "Scheduled multi-repo Git automation",
      "Live control dashboard via embedded HTTP server",
    ],
  },
  {
    slug: "vam-mvp",
    name: "vam-mvp",
    tagline: "The MVP rewrite of VAM's Arch Manager TUI.",
    summary:
      "The MVP rewrite of VAM's Arch Manager as a terminal user interface, in active development.",
    category: "Systems",
    access: "private",
    status: "Active",
    stack: ["Rust", "TUI"],
    highlights: ["Arch Manager TUI rewrite", "Active development"],
  },
  {
    slug: "movdeoaamm",
    name: "MovdeoaaMM",
    tagline: "An aerospace mathematics framework with formal proof workspaces.",
    summary:
      "Master Of V-Dynamics Equation of Aerospace & Modern Mathematics: axioms, definitions, a canonical equation, proof workspaces, a numerical stability plan, and validation gates.",
    category: "Systems",
    access: "private",
    status: "v0.9-alpha research",
    stack: ["C++", "Python", "Aerospace math"],
    highlights: [
      "Axioms, definitions, canonical equation, and proof workspaces",
      "Numerical stability plan and validation gates",
      "Separates axioms, assumptions, conjectures, and proven results",
    ],
  },
  {
    slug: "vsad-simcore",
    name: "VSAD SIMCORE",
    tagline: "A multi-domain physics simulation engine.",
    summary:
      "A multi-domain physics simulation engine covering orbital, robotics, swarm, and propulsion modules, with RK4 integration, atmospheric modeling, and proportional navigation guidance.",
    category: "Product",
    access: "private",
    status: "Built",
    stack: ["React", "Three.js", "Vite"],
    highlights: [
      "Modules for orbital, robotics, swarm, and propulsion physics",
      "RK4 integration and atmospheric modeling",
      "Proportional navigation guidance",
    ],
  },
  {
    slug: "provex",
    name: "ProveX",
    tagline: "Competition infrastructure built around proof before payout.",
    summary:
      "A skill-based crypto analysis competition platform with a proof-before-payout gate, pool lifecycle, and high-concurrency architecture. Concept, legal and ethics review, security model, exploit scenarios, UI flows, and revenue model are documented.",
    category: "Product",
    access: "private",
    status: "Built · private",
    stack: ["React 19", "Vite 8", "TypeScript"],
    highlights: [
      "Proof-before-payout gate and pool lifecycle",
      "High-concurrency architecture with security and exploit modeling",
      "Redesigned from a gambling-shaped idea into a skill-based, proof-first platform",
    ],
  },
  {
    slug: "synrax",
    name: "SYNRAX",
    tagline: "An internal AI operating system for executive intelligence.",
    summary:
      "VSAD's internal AI operating system: an executive intelligence model with a multi-model ecosystem, memory systems, and curiosity systems.",
    category: "AI",
    access: "private",
    status: "Internal",
    stack: ["Python"],
    highlights: ["Executive intelligence model", "Multi-model ecosystem with memory and curiosity systems"],
  },
  {
    slug: "alien-mode",
    name: "Alien-Mode",
    tagline: "An AI agent framework with handoffs, skills, and deployment modules.",
    summary:
      "An AI agent framework built around agent handoffs, skill systems, and deployment modules. Active R&D.",
    category: "AI",
    access: "private",
    status: "Active R&D",
    stack: ["Python"],
    highlights: ["Agent handoffs and skill systems", "Deployment modules"],
  },
  {
    slug: "superior",
    name: "Superior",
    tagline: "A modular OSINT world-intelligence platform.",
    summary:
      "A modular OSINT world-intelligence platform with aviation, maritime, climate, satellites, conflict, and finance modules delivered as plugins. Currently at design and prompt-system stage.",
    category: "Security",
    access: "private",
    status: "Design / prompts",
    stack: ["Full-stack", "Plugin architecture"],
    highlights: [
      "Plugins for aviation, maritime, climate, satellites, conflict, and finance",
      "Modular world-intelligence architecture",
    ],
  },
  {
    slug: "craftpanel",
    name: "CraftPanel",
    tagline: "Self-hosted Minecraft server management, without the clutter.",
    summary:
      "A self-hosted Minecraft server management tool with server control, live console, properties editor, plugin manager, blueprints, and player management.",
    category: "Product",
    access: "private",
    status: "v1.0.0",
    stack: ["TypeScript"],
    highlights: [
      "Server control with live console",
      "Properties editor, plugin manager, and blueprints",
      "Player management",
    ],
  },
  {
    slug: "netrecon",
    name: "NetRecon",
    tagline: "Passive network intelligence and WiFi OSINT.",
    summary:
      "A passive network intelligence and WiFi OSINT dashboard with Windows-native scanning via netsh and LAN discovery. No demo data.",
    category: "Security",
    access: "private",
    status: "v3.0.0",
    stack: ["Python", "FastAPI", "Windows netsh"],
    highlights: [
      "Windows-native scanning through netsh",
      "LAN discovery and passive network intelligence",
      "No demo data — real observations only",
    ],
  },
  {
    slug: "devicerecon",
    name: "DeviceRecon",
    tagline: "A self-hosted device monitoring platform.",
    summary:
      "A self-hosted device monitoring platform spanning .NET, React, TypeScript, Kotlin, and SQLite.",
    category: "Product",
    access: "private",
    status: "v0.1.0",
    stack: [".NET 9", "React 18", "TypeScript", "Kotlin", "SQLite"],
    highlights: ["Self-hosted monitoring", "Cross-stack: .NET, React, Kotlin, SQLite"],
  },
  {
    slug: "vsad-korex",
    name: "Vsad-Korex",
    tagline: "A sovereign AI intelligence system.",
    summary:
      "A sovereign AI intelligence system built in TypeScript and deployed on Vercel.",
    category: "AI",
    access: "private",
    status: "v6.0.0",
    stack: ["TypeScript", "Vercel"],
    highlights: ["Sovereign AI intelligence architecture", "Six shipped versions"],
  },
  {
    slug: "freelance-forge-ai",
    name: "Freelance-Forge-AI",
    tagline: "A platform built to help freelancers earn twice as much.",
    summary:
      "A TypeScript platform in design, aimed at helping freelancers earn 2× more.",
    category: "Product",
    access: "private",
    status: "In design",
    stack: ["TypeScript"],
    highlights: ["Platform design for freelance earnings", "TypeScript"],
  },
  {
    slug: "v-fode",
    name: "V-Fode",
    tagline: "300 missions of competitive programming and C++20 engineering.",
    summary:
      "A 300-mission curriculum covering competitive programming and professional C++20 engineering.",
    category: "Systems",
    access: "private",
    status: "Active",
    stack: ["C++20", "Curriculum"],
    highlights: ["300 structured missions", "Competitive programming plus professional C++20"],
  },
  {
    slug: "dont-press-the-button",
    name: "Dont-Press-The-Button",
    tagline: "One lobby. One button. Random chaos.",
    summary:
      "A Roblox chaos-survival game: one lobby, one button, and random chaos events. Pre-development.",
    category: "Games",
    access: "private",
    status: "Pre-development",
    stack: ["Luau", "Roblox"],
    highlights: ["Single-lobby chaos-survival loop", "Randomized chaos events"],
  },
  {
    slug: "fractured-smp",
    name: "Fractured SMP Plugin / Fracturebot",
    tagline: "A Minecraft SMP plugin and its Discord bot.",
    summary:
      "A Minecraft SMP plugin paired with Fracturebot, a Discord bot. Java and TypeScript, active development.",
    category: "Games",
    access: "private",
    status: "Active",
    stack: ["Java", "TypeScript", "Discord"],
    highlights: ["Minecraft SMP plugin", "Discord bot companion"],
  },
  {
    slug: "coordinate-cracker",
    name: "Minecraft Coordinate Cracker",
    tagline: "Bedrock screenshot coordinates via LCG analysis.",
    summary:
      "Bedrock screenshot coordinate cracking using LCG analysis and pattern recognition.",
    category: "Security",
    access: "private",
    status: "Built",
    stack: ["TypeScript", "LCG analysis", "Pattern recognition"],
    highlights: ["LCG analysis and pattern recognition", "Recovers coordinates from Bedrock screenshots"],
  },
  {
    slug: "zegit",
    name: "ZeGit",
    tagline: "GitHub and Git control inside Zed.",
    summary:
      "A GitHub/Git control panel that works directly inside the Zed editor as an extension. In development.",
    category: "Product",
    access: "private",
    status: "In development",
    stack: ["Zed extension"],
    highlights: ["GitHub and Git control panel", "Native Zed extension"],
  },
  {
    slug: "vadent-launcher",
    name: "Vadent-Launcher",
    tagline: "A launcher in active development.",
    summary: "A launcher project in active development.",
    category: "Product",
    access: "private",
    status: "Active",
    stack: ["Launcher"],
    highlights: ["In active development"],
  },
  {
    slug: "langlearn",
    name: "LangLearn",
    tagline: "A language-learning project in C++.",
    summary: "A language-learning project in active development, written in C++.",
    category: "Product",
    access: "private",
    status: "Active",
    stack: ["C++"],
    highlights: ["Language-learning tooling in C++"],
  },
  {
    slug: "dotfiles",
    name: "DotFiles / Zed-Setup",
    tagline: "The Arch Linux + HyprLand workstation, versioned.",
    summary:
      "Arch Linux and HyprLand configuration along with a Zed setup, maintained as dotfiles.",
    category: "Systems",
    access: "private",
    status: "Maintained",
    stack: ["Lua", "Arch Linux", "HyprLand", "Zed"],
    highlights: ["Arch Linux + HyprLand configuration", "Maintained Zed setup"],
  },
  {
    slug: "obsidian-vault",
    name: "Obsidian Vault OS",
    tagline: "A second brain organized like an institution.",
    summary:
      "A vault operating system spanning 15 divisions, research programs, rules, journals, templates, and MOCs, supported by Python tooling.",
    category: "Product",
    access: "private",
    status: "Live",
    stack: ["Obsidian", "Python tooling", "Dataview", "MOCs"],
    highlights: [
      "15 divisions with research programs, rules, journals, and templates",
      "Maps of content and Python tooling",
    ],
  },
  {
    slug: "daily-intel",
    name: "Daily Intel",
    tagline: "A briefing pipeline that turns the last 24 hours into a structured note.",
    summary:
      "An automated briefing pipeline that fetches the last 24 hours of news, writes a structured Obsidian note, and runs on OpenCode plus cron.",
    category: "AI",
    access: "private",
    status: "Running",
    stack: ["OpenCode", "cron", "Obsidian"],
    highlights: [
      "Fetches the last 24 hours of news",
      "Writes structured Obsidian notes automatically",
      "Runs on OpenCode + cron",
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);

export const evidence = [
  {
    value: "0.98 ± 0.01",
    label: "Neurin word recall",
    detail: "16 words with deep feedback, against a 0.99 readout ceiling",
  },
  {
    value: "5,216",
    label: "Axius asset hashes",
    detail: "Re-hashed against Mojang's published SHA-1 with zero mismatches",
  },
  {
    value: "67",
    label: "Neurin tests",
    detail: "Zero-dependency Rust, measured capacity curves, documented failure modes",
  },
  {
    value: "16371",
    label: "Zyla API Hub listing",
    detail: "Live PII and secret redaction API on Cloudflare Workers",
  },
] as const;

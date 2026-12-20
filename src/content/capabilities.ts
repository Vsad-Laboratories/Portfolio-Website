export type CapabilityLayer = {
  id: string;
  index: string;
  name: string;
  headline: string;
  blurb: string;
  skills: { label: string; note?: string }[];
  proof: { name: string; detail: string }[];
};

export const capabilityLayers: CapabilityLayer[] = [
  {
    id: "metal",
    index: "01",
    name: "Metal",
    headline: "Where software meets physics.",
    blurb:
      "Embedded code, control loops, and the electronics underneath. Written for constraints you can measure with a scope.",
    skills: [
      { label: "Embedded C++ / Arduino" },
      { label: "RTOS concepts" },
      { label: "Wiring & electrical schematics" },
      { label: "Hardware-in-the-loop simulation" },
      { label: "PID control" },
      { label: "Win32" },
      { label: "CUDA / ROS2", note: "learning" },
      { label: "Assembly", note: "reading" },
    ],
    proof: [
      { name: "Embedded control code", detail: "Firmware, wiring, and hardware-in-the-loop work" },
      { name: "HIL simulator", detail: "Hardware and software in the same loop" },
      { name: "CallitANum", detail: "Native Win32 C++20 automation engine" },
    ],
  },
  {
    id: "systems",
    index: "02",
    name: "Systems",
    headline: "Languages, compilers, and the machine underneath.",
    blurb:
      "I design the constraints before I write the code: memory models, protocol boundaries, determinism, and failure modes.",
    skills: [
      { label: "Rust" },
      { label: "C / C++" },
      { label: "Python" },
      { label: "TypeScript / JavaScript" },
      { label: "Go", note: "working familiarity" },
      { label: "Bash" },
      { label: "SQL" },
      { label: "Lexer / parser / type checker / code-gen" },
      { label: "Memory-model design" },
      { label: "Linux / Arch" },
      { label: "Docker · Nginx · GitHub Actions" },
      { label: "Terminal-native tools" },
      { label: "Raw 802.11 / P2P protocols" },
      { label: "Event loops & deterministic simulation" },
    ],
    proof: [
      { name: "Sloter", detail: "Language design and compiler backend" },
      { name: "VAM", detail: "Rust platform with CLI + TUI on one core" },
      { name: "BitU-OS", detail: "TUI OS simulator, stripped LTO binary" },
      { name: "CoGent", detail: "Mesh networking over raw 802.11" },
      { name: "Axius", detail: "Rust launcher with verified assets" },
    ],
  },
  {
    id: "intelligence",
    index: "03",
    name: "Intelligence",
    headline: "Neural systems, agents, and evaluation.",
    blurb:
      "From spiking graphs written with zero dependencies to agent orchestration. Measured results and documented ceilings, not demos.",
    skills: [
      { label: "Python" },
      { label: "PyTorch / OpenCV" },
      { label: "Spiking neural networks" },
      { label: "Agent orchestration" },
      { label: "Tool calling" },
      { label: "Multi-agent handoffs" },
      { label: "Evaluation design" },
      { label: "Prompt engineering" },
      { label: "LLM security" },
    ],
    proof: [
      { name: "Neurin", detail: "0.98 ± 0.01 word recall, 67 tests" },
      { name: "SkyTrace", detail: "OpenCV tracking + ElevenLabs coach" },
      { name: "SYNRAX", detail: "Executive intelligence model" },
      { name: "Alien-Mode", detail: "Agent handoffs and skill systems" },
    ],
  },
  {
    id: "interface",
    index: "04",
    name: "Interface",
    headline: "The surface people actually touch.",
    blurb:
      "I build the front end as part of the system — typed, responsive, fast, and interactive without hiding the engineering.",
    skills: [
      { label: "React" },
      { label: "Next.js" },
      { label: "Svelte" },
      { label: "Vite" },
      { label: "Tailwind" },
      { label: "Three.js" },
      { label: "Tauri" },
      { label: "TypeScript / JavaScript" },
      { label: "HTML / CSS" },
    ],
    proof: [
      { name: "Leed Studio", detail: "Tauri v2 + Svelte desktop studio" },
      { name: "VSAD SIMCORE", detail: "React + Three.js physics simulation" },
      { name: "ProveX", detail: "React 19 + Vite 8 platform" },
      { name: "This site", detail: "Next.js 16 + Three.js + Motion" },
    ],
  },
  {
    id: "product",
    index: "05",
    name: "Product",
    headline: "From raw idea to something that ships.",
    blurb:
      "Architecture, legal, ethics, economics, and operations are part of the build. I see the whole system, not just a ticket.",
    skills: [
      { label: "Systems architecture" },
      { label: "Technical specs & decision logs" },
      { label: "Product design: idea → architecture → phases → monetization" },
      { label: "Threat modeling" },
      { label: "Security architecture & OPSEC" },
      { label: "Business model design" },
      { label: "Pricing & revenue engineering" },
      { label: "Obsidian · MOCs · Dataview · templater" },
      { label: "Technical writing" },
    ],
    proof: [
      { name: "ProveX", detail: "Full product dossier: legal, security, revenue, UI flows" },
      { name: "PII Redaction Suite", detail: "API, clients, middleware, uptime monitor" },
      { name: "VAM", detail: "Core, package format, and registry ecosystem" },
      { name: "Obsidian Vault OS", detail: "15 divisions, programs, rules, journals" },
      { name: "UGC Business", detail: "Docs, templates, affiliate data, automation" },
    ],
  },
];

export const tools = [
  { name: "Zed", detail: "Primary editor" },
  { name: "Linux", detail: "Daily driver" },
  { name: "Git", detail: "Version everything" },
  { name: "GitHub", detail: "CI is the gate" },
  { name: "Obsidian", detail: "Command center" },
  { name: "Figma", detail: "UI systems" },
] as const;

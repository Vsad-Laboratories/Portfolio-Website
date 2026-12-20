export type Sector = {
  id: string;
  name: string;
  short: string;
  description: string;
  tags: string[];
  /** Normalized layout position around the core, used by the 2D fallback. */
  angle: number;
  radius: number;
  depth: number;
};

export const sectors: Sector[] = [
  {
    id: "aerospace",
    name: "Aerospace",
    short: "AERO",
    description:
      "Flight dynamics, aerospace mathematics, stability analysis, and validation gates. MovdeoaaMM is the research anchor.",
    tags: ["MovdeoaaMM", "SIMCORE"],
    angle: 15,
    radius: 0.8,
    depth: 0.3,
  },
  {
    id: "ai",
    name: "Artificial Intelligence",
    short: "AI",
    description:
      "Spiking neural networks, agent frameworks, executive-intelligence systems, and LLM security — from theory to running code.",
    tags: ["Neurin", "SYNRAX", "Alien-Mode"],
    angle: 68,
    radius: 0.92,
    depth: -0.25,
  },
  {
    id: "security",
    name: "Cybersecurity",
    short: "SEC",
    description:
      "Privacy engineering, threat modeling, OPSEC, passive network intelligence, and self-custody communications.",
    tags: ["PII Redaction Suite", "VESPER", "NetRecon"],
    angle: 118,
    radius: 0.82,
    depth: 0.2,
  },
  {
    id: "robotics",
    name: "Robotics",
    short: "ROBO",
    description:
      "Embedded C++, control loops, hardware-in-the-loop simulation, and the low-level code that makes machines behave.",
    tags: ["Embedded C++", "HIL simulation", "PID control"],
    angle: 168,
    radius: 0.88,
    depth: -0.3,
  },
  {
    id: "propulsion",
    name: "Propulsion",
    short: "PROP",
    description:
      "Physics simulation and validation gates for propulsion modules inside a multi-domain simulation engine.",
    tags: ["SIMCORE", "RK4 integration"],
    angle: 218,
    radius: 0.76,
    depth: 0.15,
  },
  {
    id: "saas",
    name: "SaaS & Product",
    short: "SAAS",
    description:
      "Desktop studios, server panels, developer extensions, and competition infrastructure — taken from raw idea to architecture, build phases, and revenue model.",
    tags: ["Leed Studio", "CraftPanel", "ProveX"],
    angle: 265,
    radius: 0.9,
    depth: -0.2,
  },
  {
    id: "crypto",
    name: "Crypto",
    short: "CRYP",
    description:
      "Proof-before-payout competition infrastructure with pool lifecycle, high-concurrency architecture, and a legal and ethical rebuild.",
    tags: ["ProveX"],
    angle: 310,
    radius: 0.8,
    depth: 0.25,
  },
  {
    id: "defense",
    name: "Defense Tech",
    short: "DEF",
    description:
      "Private R&D at the intersection of aerospace, control, and simulation. Scope and specifics are available on request.",
    tags: ["Private R&D"],
    angle: 342,
    radius: 0.7,
    depth: -0.15,
  },
];

export type Capability = {
  id: string;
  name: string;
  summary: string;
};

export const capabilities: Capability[] = [
  {
    id: "systems",
    name: "Systems",
    summary:
      "Languages, compilers, native tools, and protocols built around deterministic behavior.",
  },
  {
    id: "intelligence",
    name: "Intelligence",
    summary:
      "Spiking networks, agent systems, and evaluation where results are measured, not assumed.",
  },
  {
    id: "security",
    name: "Security",
    summary:
      "Redaction, network intelligence, and threat modeling designed for real-world failure modes.",
  },
  {
    id: "product",
    name: "Product",
    summary:
      "Desktop software and interfaces that carry the engineering all the way to the people using it.",
  },
];

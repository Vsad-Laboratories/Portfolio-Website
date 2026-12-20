export const profile = {
  handle: "VsadLabs",
  legalName: "VSAD — Vortex Systems and Defenses",
  role: "Owner, VSAD",
  email: "vsad.pvt@gmail.com",
  github: {
    label: "GitHub",
    handle: "@Vsad-Laboratories",
    href: "https://github.com/Vsad-Laboratories",
  },
  x: {
    label: "X",
    handle: "@VsadTech",
    href: "https://x.com/VsadTech",
  },
  youtube: {
    label: "YouTube",
    handle: "@thevsad",
    href: "https://www.youtube.com/@thevsad",
  },
  motto: "Build in silence. Let the empire speak.",
} as const;

export const socials = [profile.github, profile.x, profile.youtube] as const;

export const stats = [
  { value: "15", label: "Divisions", detail: "across eight named fields" },
  { value: "8", label: "Public projects", detail: "open on GitHub" },
  { value: "30+", label: "Private builds", detail: "shipped or in active R&D" },
  { value: "1", label: "Owner", detail: "architecture to final line" },
] as const;

export const navItems = [
  { id: "lab", index: "01", label: "The Lab" },
  { id: "work", index: "02", label: "Work" },
  { id: "capabilities", index: "03", label: "Capabilities" },
  { id: "method", index: "04", label: "Method" },
  { id: "ask", index: "05", label: "The Ask" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];

export const mailtoHref = (subject?: string) => {
  const base = `mailto:${profile.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
};

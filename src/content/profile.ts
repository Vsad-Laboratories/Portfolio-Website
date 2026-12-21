export const SITE_URL = "https://vsad.vsad-pvt.workers.dev";

export const profile = {
  handle: "VsadLabs",
  legalName: "VSAD — Vortex Systems and Defenses",
  role: "Owner, VSAD",
  email: "vsad.pvt@gmail.com",
  github: {
    label: "GitHub",
    handle: "@Vsad-Laboratories",
    href: "https://github.com/Vsad-Laboratories",
    apiUser: "https://api.github.com/users/Vsad-Laboratories",
    apiRepos: "https://api.github.com/users/Vsad-Laboratories/repos?per_page=100&sort=pushed",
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

export const navItems = [
  { id: "work", label: "Work" },
  { id: "signals", label: "Signals" },
  { id: "approach", label: "Approach" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];

export const mailtoHref = (subject?: string) => {
  const base = `mailto:${profile.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
};

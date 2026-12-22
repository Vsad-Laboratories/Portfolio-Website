export const SITE_URL = "https://portfolio.vsad.workers.dev";

export const profile = {
  handle: "VsadLabs",
  legalName: "VSAD — Vortex Systems and Defenses",
  role: "Independent R&D lab",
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
} as const;

export type LinkKey = "github" | "x" | "youtube";

export type DirectoryLink = {
  key: LinkKey;
  label: string;
  handle: string;
  href: string;
  note: string;
};

export const developerLinks: DirectoryLink[] = [
  {
    key: "github",
    label: "GitHub",
    handle: profile.github.handle,
    href: profile.github.href,
    note: "Source, releases, and public repositories.",
  },
];

export const socialLinks: DirectoryLink[] = [
  {
    key: "x",
    label: "X",
    handle: profile.x.handle,
    href: profile.x.href,
    note: "Short notes on current work and progress.",
  },
  {
    key: "youtube",
    label: "YouTube",
    handle: profile.youtube.handle,
    href: profile.youtube.href,
    note: "Walkthroughs and build logs.",
  },
];

export const allLinks = [...developerLinks, ...socialLinks];

export const navItems = [
  { id: "who-am-i", label: "Who am I" },
  { id: "work", label: "Work" },
  { id: "contribution", label: "Contribution" },
  { id: "approach", label: "Approach" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];

export const mailtoHref = (subject?: string) => {
  const base = `mailto:${profile.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
};

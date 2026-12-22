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
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "approach", label: "Approach" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];

export const mailtoHref = (subject?: string) => {
  const base = `mailto:${profile.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
};

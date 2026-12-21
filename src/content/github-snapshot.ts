export type GitHubRepoSnapshot = {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  forks: number;
  fork: boolean;
  pushedAt: string;
  createdAt: string;
  homepage: string | null;
  topics: string[];
};

export type LanguageShare = {
  name: string;
  bytes: number;
  share: number;
};

export type MonthlyActivity = {
  month: string; // YYYY-MM
  label: string; // e.g. "Jun"
  pushed: number;
  created: number;
};

export type GitHubSnapshot = {
  source: "snapshot" | "live";
  capturedAt: string;
  login: string;
  name: string;
  bio: string;
  profileUrl: string;
  createdAt: string;
  publicRepos: number;
  originalRepos: number;
  followers: number;
  totalStars: number;
  totalForks: number;
  languages: LanguageShare[];
  activity: MonthlyActivity[];
  repos: GitHubRepoSnapshot[];
};

/**
 * Baked build-time snapshot from api.github.com/users/Vsad-Laboratories.
 * Shown immediately and kept as the fallback if live requests are rate-limited.
 */
export const githubSnapshot: GitHubSnapshot = {
  source: "snapshot",
  capturedAt: "2026-12-20",
  login: "Vsad-Laboratories",
  name: "Vsad Labs",
  bio: "Vortex Systems & Defenses.",
  profileUrl: "https://github.com/Vsad-Laboratories",
  createdAt: "2025-06-27T16:32:23Z",
  publicRepos: 11,
  originalRepos: 9,
  followers: 3,
  totalStars: 6,
  totalForks: 0,
  languages: [
    { name: "Rust", bytes: 87608, share: 40.5 },
    { name: "Luau", bytes: 83982, share: 38.9 },
    { name: "Python", bytes: 20993, share: 9.7 },
    { name: "JavaScript", bytes: 10269, share: 4.8 },
    { name: "TypeScript", bytes: 9578, share: 4.4 },
    { name: "Shell", bytes: 3736, share: 1.7 },
  ],
  activity: [
    { month: "2026-06", label: "Jun", pushed: 0, created: 2 },
    { month: "2026-07", label: "Jul", pushed: 0, created: 1 },
    { month: "2026-08", label: "Aug", pushed: 1, created: 0 },
    { month: "2026-09", label: "Sep", pushed: 1, created: 3 },
    { month: "2026-10", label: "Oct", pushed: 2, created: 1 },
    { month: "2026-11", label: "Nov", pushed: 1, created: 0 },
    { month: "2026-12", label: "Dec", pushed: 4, created: 2 },
  ],
  repos: [
    {
      name: "llm-prompt-redactor",
      description:
        "Zero-dependency Python client and @redact_prompt decorator that strip PII and leaked API keys before prompts reach models.",
      url: "https://github.com/Vsad-Laboratories/llm-prompt-redactor",
      language: "Python",
      stars: 0,
      forks: 0,
      fork: false,
      pushedAt: "2026-12-12",
      createdAt: "2026-12-12",
      homepage:
        "https://zylalabs.com/api-marketplace/security+%26+cybersecurity/pii+and+secret+redaction+api/16371",
      topics: ["llm-security", "pii-redaction", "python"],
    },
    {
      name: "express-pii-scrubber",
      description:
        "Zero-dependency Express/Fastify middleware that scrubs PII and leaked API keys before logs or LLM calls.",
      url: "https://github.com/Vsad-Laboratories/express-pii-scrubber",
      language: "JavaScript",
      stars: 1,
      forks: 0,
      fork: false,
      pushedAt: "2026-12-12",
      createdAt: "2026-12-12",
      homepage:
        "https://zylalabs.com/api-marketplace/security+%26+cybersecurity/pii+and+secret+redaction+api/16371",
      topics: ["cloudflare-workers", "express-middleware", "security"],
    },
    {
      name: "VAM",
      description: "Vsad Arch Manager — native Rust CLI and TUI platform for Arch Linux.",
      url: "https://github.com/Vsad-Laboratories/VAM",
      language: "Rust",
      stars: 1,
      forks: 0,
      fork: false,
      pushedAt: "2026-10-17",
      createdAt: "2026-09-12",
      homepage: null,
      topics: ["rust", "arch-linux"],
    },
    {
      name: "Party-Panic",
      description: "Round-based Roblox party royale in Luau with git-push CI publishing.",
      url: "https://github.com/Vsad-Laboratories/Party-Panic",
      language: "Luau",
      stars: 1,
      forks: 0,
      fork: false,
      pushedAt: "2026-11-15",
      createdAt: "2026-09-23",
      homepage: null,
      topics: ["luau", "roblox"],
    },
    {
      name: "skyTrace",
      description: "hackPHS 2026 winner — MLH Best Use of ElevenLabs.",
      url: "https://github.com/Vsad-Laboratories/skyTrace",
      language: "Python",
      stars: 0,
      forks: 0,
      fork: true,
      pushedAt: "2026-10-12",
      createdAt: "2026-10-13",
      homepage: "https://devpost.com/software/skytrace-6dfgk3",
      topics: ["opencv", "elevenlabs"],
    },
    {
      name: "Badga",
      description: null,
      url: "https://github.com/Vsad-Laboratories/Badga",
      language: "Python",
      stars: 0,
      forks: 0,
      fork: false,
      pushedAt: "2026-12-20",
      createdAt: "2026-07-29",
      homepage: null,
      topics: [],
    },
    {
      name: "AI-Prompts",
      description: "Official model-agnostic prompt library maintained with autonomous PRs.",
      url: "https://github.com/Vsad-Laboratories/AI-Prompts",
      language: null,
      stars: 1,
      forks: 0,
      fork: false,
      pushedAt: "2026-08-19",
      createdAt: "2026-06-22",
      homepage: null,
      topics: [],
    },
    {
      name: "Vam-Package-Registry",
      description: "Official repository registry for Vsad Arch Manager.",
      url: "https://github.com/Vsad-Laboratories/Vam-Package-Registry",
      language: null,
      stars: 0,
      forks: 0,
      fork: false,
      pushedAt: "2026-09-17",
      createdAt: "2026-09-17",
      homepage: null,
      topics: [],
    },
    {
      name: "UGC_Business",
      description: null,
      url: "https://github.com/Vsad-Laboratories/UGC_Business",
      language: null,
      stars: 0,
      forks: 0,
      fork: false,
      pushedAt: "2026-10-07",
      createdAt: "2026-10-06",
      homepage: null,
      topics: [],
    },
  ],
};

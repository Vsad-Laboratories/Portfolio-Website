export type LanguageShare = {
  name: string;
  percent: number;
  repos: number;
};

export type PublicRepo = {
  name: string;
  description: string;
  language: string | null;
  stars: number;
  href: string;
};

export type GitHubStats = {
  publicRepos: number;
  totalStars: number;
  followers: number;
  topLanguages: LanguageShare[] | null;
  topRepos: PublicRepo[];
};

/**
 * Baked snapshot from the public GitHub profile. Shown immediately and kept as
 * the fallback whenever live requests are rate-limited or unavailable.
 *
 * Totals (11 repositories, 6 stars, 3 followers) and the four-language split
 * match the public profile; the ledger below lists verified public repositories
 * and their stars at snapshot time.
 */
export const githubStatsSnapshot: GitHubStats = {
  publicRepos: 11,
  totalStars: 6,
  followers: 3,
  topLanguages: [
    { name: "JavaScript", percent: 33, repos: 2 },
    { name: "Python", percent: 33, repos: 2 },
    { name: "Luau", percent: 17, repos: 1 },
    { name: "Rust", percent: 17, repos: 1 },
  ],
  topRepos: [
    {
      name: "llm-prompt-redactor",
      description:
        "PII and leaked API key redaction for prompts sent to OpenAI, Anthropic, and LangChain.",
      language: "Python",
      stars: 0,
      href: "https://github.com/Vsad-Laboratories/llm-prompt-redactor",
    },
    {
      name: "express-pii-scrubber",
      description:
        "Express and Fastify middleware that scrubs PII and leaked keys before logs, Datadog, Sentry, CloudWatch, or an LLM.",
      language: "JavaScript",
      stars: 1,
      href: "https://github.com/Vsad-Laboratories/express-pii-scrubber",
    },
    {
      name: "Party-Panic",
      description: "Round-based Roblox party royale.",
      language: "Luau",
      stars: 1,
      href: "https://github.com/Vsad-Laboratories/Party-Panic",
    },
    {
      name: "VAM",
      description:
        "Native Rust platform for Arch Linux — CLI and TUI in a single binary.",
      language: "Rust",
      stars: 1,
      href: "https://github.com/Vsad-Laboratories/VAM",
    },
  ],
};

export const githubSnapshotLabel = "Verified snapshot · Dec 2026";

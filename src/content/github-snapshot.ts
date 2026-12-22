export type LanguageShare = {
  name: string;
  percent: number;
  repos: number;
};

export type GitHubStats = {
  publicRepos: number;
  totalStars: number;
  followers: number;
  topLanguages: LanguageShare[] | null;
};

/**
 * Baked snapshot from the public GitHub profile. Shown immediately and kept as
 * the fallback whenever live requests are rate-limited or unavailable.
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
};

export type GitHubStats = {
  publicRepos: number;
  totalStars: number;
};

/**
 * Baked snapshot from the public GitHub profile. Shown immediately and kept as
 * the fallback whenever live requests are rate-limited or unavailable.
 */
export const githubStatsSnapshot: GitHubStats = {
  publicRepos: 11,
  totalStars: 6,
};

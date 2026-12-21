export type GitHubStats = {
  publicRepos: number;
  totalStars: number;
  commitCount: number;
  contributionGraph: | {
    /** Array of daily contribution counts for the last year */
    bars: Array<{
      x: number;        // day index (0-364)
      y: number;        // row index (0-19, bottom to top)
      width: number;    // cell width
      height: number;   // cell height proportional to contribution count
      intensity: number; // 0.0 - 1.0
    }>;
  } | null;
  topLanguages: Array<{ name: string; percent: number }> | null;
};

/**
 * Baked snapshot from the public GitHub profile. Shown immediately and kept as
 * the fallback whenever live requests are rate-limited or unavailable.
 */
export const githubStatsSnapshot: GitHubStats = {
  publicRepos: 11,
  totalStars: 6,
  commitCount: 47,
  contributionGraph: {
    bars: [
      { x: 0, y: 10, width: 1, height: 2, intensity: 0.8 },
      { x: 1, y: 8, width: 1, height: 3, intensity: 0.6 },
      { x: 2, y: 12, width: 1, height: 1, intensity: 0.3 },
      { x: 3, y: 15, width: 1, height: 2, intensity: 0.5 },
      { x: 4, y: 11, width: 1, height: 2, intensity: 0.7 },
    ],
  },
  topLanguages: [
    { name: "Rust", percent: 35 },
    { name: "TypeScript", percent: 28 },
    { name: "Python", percent: 18 },
    { name: "C++", percent: 12 },
    { name: "Lua", percent: 7 },
  ],
};
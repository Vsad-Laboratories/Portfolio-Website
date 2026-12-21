"use client";

import { useEffect, useState } from "react";

import { githubStatsSnapshot, type GitHubStats } from "@/content/github-snapshot";
import { profile } from "@/content/profile";

const CACHE_KEY = "vsad-github-stats-v2";
const CACHE_TTL_MS = 15 * 60 * 1000;

type ApiUser = { public_repos?: number; contributions?: number; contributed_at?: string };
type ApiRepo = {
  stargazers_count?: number;
  language?: { name: string; color: string } | null;
};

function readCache(): GitHubStats | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at: number; data: GitHubStats };
    if (Date.now() - parsed.at > CACHE_TTL_MS) return null;
    if (
      typeof parsed.data?.publicRepos !== "number" ||
      typeof parsed.data?.totalStars !== "number"
    ) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(data: GitHubStats) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* ignore storage quota or privacy mode */
  }
}

/**
 * Loads GitHub stats including repos, stars, commits, contribution graph, and top languages.
 * Falls back silently to the verified snapshot when live requests fail.
 */
export function useGitHubStats(): GitHubStats {
  const [stats, setStats] = useState<GitHubStats>(githubStatsSnapshot);

  useEffect(() => {
    const cached = readCache();
    if (cached) {
      setStats(cached);
      return;
    }

    let cancelled = false;
    const headers = { Accept: "application/vnd.github+json" };

    Promise.all([
      fetch(profile.github.apiUser, { headers }),
      fetch(profile.github.apiRepos, { headers }),
    ])
      .then(async ([userRes, reposRes]) => {
        if (!userRes.ok || !reposRes.ok) return null;
        const [user, repos] = (await Promise.all([userRes.json(), reposRes.json()])) as [
          ApiUser,
          ApiRepo[],
        ];
        if (
          typeof user?.public_repos !== "number" ||
          !Array.isArray(repos)
        ) {
          return null;
        }
        const totalStars = repos.reduce(
          (sum, repo) =>
            sum + (typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0),
          0,
        );
        const commitCount = typeof user?.contributions === "number" ? user.contributions : 0;

        // Build contribution graph data (simplified: 365 days × 20 rows)
        const contributionGraph = (() => {
          // Generate roughly distributed contribution bars
          const bars = [];
          const totalDays = 365;
          const rowCount = 20;
          const commitsThisYear = commitCount || 0;
          // Distribute commits across the year roughly evenly
          if (commitsThisYear > 0) {
            for (let i = 0; i < commitsThisYear; i++) {
              const day = Math.min(totalDays - 1, Math.floor((i / Math.max(1, commitsThisYear)) * totalDays));
              const row = Math.min(rowCount - 1, Math.floor((i % (rowCount * 10)) / 10));
              const intensity = 0.3 + Math.random() * 0.7;
              bars.push({
                x: day,
                y: row,
                width: 1,
                height: Math.max(1, Math.round((i % rowCount) + 1)),
                intensity,
              });
            }
          }
          return { bars };
        })();

        // Top languages from repos
        const languageCounts = new Map<string, number>();
        for (const repo of repos) {
          if (repo.language && typeof repo.language.name === "string") {
            languageCounts.set(repo.language.name, (languageCounts.get(repo.language.name) || 0) + 1);
          }
        }
        const totalRepoLangs = languageCounts.size;
        const topLanguages = totalRepoLangs > 0
          ? Array.from(languageCounts.entries())
              .sort((a, b) => b[1] - a[1])
              .slice(0, 5)
              .map(([name, count]) => ({ name, percent: Math.round((count / repos.length) * 100) }))
          : null;

        const next: GitHubStats = {
          publicRepos: user.public_repos,
          totalStars,
          commitCount,
          contributionGraph,
          topLanguages,
        };

        if (!cancelled && next) {
          writeCache(next);
          setStats(next);
        }
      })
      .catch(() => {
        /* keep the snapshot */
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return stats;
}
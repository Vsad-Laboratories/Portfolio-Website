"use client";

import { useEffect, useState } from "react";

import {
  githubStatsSnapshot,
  type GitHubStats,
  type LanguageShare,
} from "@/content/github-snapshot";
import { profile } from "@/content/profile";

const CACHE_KEY = "vsad-github-stats-v3";
const CACHE_TTL_MS = 15 * 60 * 1000;

type ApiUser = { public_repos?: number; followers?: number };
type ApiRepo = { stargazers_count?: number; language?: string | null };

function readCache(): GitHubStats | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at: number; data: GitHubStats };
    if (Date.now() - parsed.at > CACHE_TTL_MS) return null;
    if (
      typeof parsed.data?.publicRepos !== "number" ||
      typeof parsed.data?.totalStars !== "number" ||
      typeof parsed.data?.followers !== "number"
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

function computeLanguages(repos: ApiRepo[]): LanguageShare[] | null {
  const counts = new Map<string, number>();

  for (const repo of repos) {
    if (typeof repo.language === "string" && repo.language.length > 0) {
      counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    }
  }

  const tagged = Array.from(counts.values()).reduce((sum, count) => sum + count, 0);
  if (tagged === 0) return null;

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 4)
    .map(([name, count]) => ({
      name,
      repos: count,
      percent: Math.round((count / tagged) * 100),
    }));
}

/**
 * Loads public GitHub metrics (repositories, stars, followers, and language
 * distribution) and falls back silently to the verified snapshot when live
 * requests fail or are rate-limited.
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
        if (typeof user?.public_repos !== "number" || !Array.isArray(repos)) {
          return null;
        }

        const totalStars = repos.reduce(
          (sum, repo) =>
            sum + (typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0),
          0,
        );

        const next: GitHubStats = {
          publicRepos: user.public_repos,
          totalStars,
          followers:
            typeof user.followers === "number"
              ? user.followers
              : githubStatsSnapshot.followers,
          topLanguages: computeLanguages(repos),
        };

        if (!cancelled) {
          writeCache(next);
          setStats(next);
        }
        return next;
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

"use client";

import { useEffect, useState } from "react";

import { githubStatsSnapshot, type GitHubStats } from "@/content/github-snapshot";
import { profile } from "@/content/profile";

const CACHE_KEY = "vsad-github-stats-v2";
const CACHE_TTL_MS = 15 * 60 * 1000;

type ApiUser = { public_repos?: number };
type ApiRepo = { stargazers_count?: number };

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
 * Loads two real public GitHub counts without exposing loading state or a
 * "live" badge. Falls back silently to the verified snapshot.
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
        return { publicRepos: user.public_repos, totalStars } satisfies GitHubStats;
      })
      .then((next) => {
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

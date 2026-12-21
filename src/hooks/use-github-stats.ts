"use client";

import { useCallback, useEffect, useState } from "react";

import {
  githubSnapshot,
  type GitHubRepoSnapshot,
  type GitHubSnapshot,
  type MonthlyActivity,
} from "@/content/github-snapshot";
import { profile } from "@/content/profile";

const CACHE_KEY = "vsad-gh-stats-v1";
const CACHE_TTL_MS = 15 * 60 * 1000;

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

type ApiUser = {
  login: string;
  name?: string | null;
  bio?: string | null;
  html_url: string;
  created_at: string;
  public_repos: number;
  followers: number;
};

type ApiRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  pushed_at: string;
  created_at: string;
  homepage: string | null;
  topics?: string[];
};

function buildActivity(repos: ApiRepo[]): MonthlyActivity[] {
  const own = repos.filter((r) => !r.fork);
  const buckets = new Map<string, { pushed: number; created: number }>();

  for (const repo of own) {
    const pushMonth = repo.pushed_at.slice(0, 7);
    const createMonth = repo.created_at.slice(0, 7);
    const p = buckets.get(pushMonth) ?? { pushed: 0, created: 0 };
    p.pushed += 1;
    buckets.set(pushMonth, p);

    const c = buckets.get(createMonth) ?? { pushed: 0, created: 0 };
    c.created += 1;
    buckets.set(createMonth, c);
  }

  return [...buckets.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-7)
    .map(([month, counts]) => {
      const mIndex = Math.max(0, Math.min(11, Number(month.slice(5, 7)) - 1));
      return {
        month,
        label: MONTH_NAMES[mIndex],
        pushed: counts.pushed,
        created: counts.created,
      };
    });
}

function mergeLive(user: ApiUser, repos: ApiRepo[]): GitHubSnapshot {
  const mapped: GitHubRepoSnapshot[] = repos
    .filter((r) => r.name !== "DefiLlama-Adapters" && r.name !== user.login)
    .map((r) => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      language: r.language ?? (r.name === "skyTrace" ? "Python" : null),
      stars: r.stargazers_count,
      forks: r.forks_count,
      fork: r.fork,
      pushedAt: r.pushed_at.slice(0, 10),
      createdAt: r.created_at.slice(0, 10),
      homepage: r.homepage || null,
      topics: r.topics ?? [],
    }));

  const originalRepos = repos.filter((r) => !r.fork).length;
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0);

  return {
    source: "live",
    capturedAt: new Date().toISOString().slice(0, 10),
    login: user.login,
    name: user.name || githubSnapshot.name,
    bio: user.bio || githubSnapshot.bio,
    profileUrl: user.html_url,
    createdAt: user.created_at,
    publicRepos: user.public_repos,
    originalRepos,
    followers: user.followers,
    totalStars,
    totalForks,
    // Byte-level language shares stay sourced from the snapshot to avoid 9+ extra unauthenticated calls per visit.
    languages: githubSnapshot.languages,
    activity: buildActivity(repos),
    repos: mapped,
  };
}

function readCache(): GitHubSnapshot | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at: number; data: GitHubSnapshot };
    if (Date.now() - parsed.at > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(data: GitHubSnapshot) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* ignore storage quota or privacy mode */
  }
}

export function useGitHubStats() {
  const [data, setData] = useState<GitHubSnapshot>(githubSnapshot);
  const [loading, setLoading] = useState(false);

  const fetchLive = useCallback(async (force = false) => {
    if (!force) {
      const cached = readCache();
      if (cached) {
        setData(cached);
        return;
      }
    }

    setLoading(true);
    try {
      const headers = { Accept: "application/vnd.github+json" };
      const [userRes, reposRes] = await Promise.all([
        fetch(profile.github.apiUser, { headers }),
        fetch(profile.github.apiRepos, { headers }),
      ]);
      if (!userRes.ok || !reposRes.ok) return;
      const [user, repos] = (await Promise.all([userRes.json(), reposRes.json()])) as [
        ApiUser,
        ApiRepo[],
      ];
      if (!user?.login || !Array.isArray(repos)) return;
      const merged = mergeLive(user, repos);
      writeCache(merged);
      setData(merged);
    } catch {
      // Keep the verified snapshot silently on offline/rate-limit errors.
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchLive(false);
  }, [fetchLive]);

  const refresh = useCallback(() => {
    void fetchLive(true);
  }, [fetchLive]);

  return { data, loading, refresh };
}

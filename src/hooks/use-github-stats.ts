"use client";

import { useEffect, useState } from "react";

import {
  githubStatsSnapshot,
  type GitHubStats,
  type LanguageShare,
  type PublicRepo,
} from "@/content/github-snapshot";
import { profile } from "@/content/profile";

const CACHE_KEY = "vsad-github-stats-v4";
const CACHE_TTL_MS = 15 * 60 * 1000;

type ApiUser = { public_repos?: number; followers?: number };
type ApiRepo = {
  name?: string;
  stargazers_count?: number;
  language?: string | null;
  description?: string | null;
  html_url?: string;
  pushed_at?: string;
};

export type GitHubStatsState = GitHubStats & {
  source: "live" | "snapshot";
};

function readCache(): GitHubStats | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at: number; data: GitHubStats };
    if (Date.now() - parsed.at > CACHE_TTL_MS) return null;
    if (
      typeof parsed.data?.publicRepos !== "number" ||
      typeof parsed.data?.totalStars !== "number" ||
      typeof parsed.data?.followers !== "number" ||
      !Array.isArray(parsed.data?.topRepos)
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

function computeTopRepos(repos: ApiRepo[]): PublicRepo[] {
  return repos
    .filter(
      (repo): repo is ApiRepo & { name: string } =>
        typeof repo.name === "string" &&
        repo.name.length > 0 &&
        repo.name !== "Vsad-Laboratories",
    )
    .map((repo) => ({
      name: repo.name,
      description:
        typeof repo.description === "string" && repo.description.trim().length > 0
          ? repo.description.trim()
          : "Public repository from the lab.",
      language: typeof repo.language === "string" ? repo.language : null,
      stars: typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0,
      href:
        typeof repo.html_url === "string" && repo.html_url.length > 0
          ? repo.html_url
          : `https://github.com/Vsad-Laboratories/${repo.name}`,
      pushedAt: typeof repo.pushed_at === "string" ? repo.pushed_at : "",
    }))
    .sort(
      (a, b) =>
        b.stars - a.stars ||
        b.pushedAt.localeCompare(a.pushedAt) ||
        a.name.localeCompare(b.name),
    )
    .slice(0, 4)
    .map((repo) => ({
      name: repo.name,
      description: repo.description,
      language: repo.language,
      stars: repo.stars,
      href: repo.href,
    }));
}

/**
 * Loads public GitHub metrics (repositories, stars, followers, language
 * distribution, and a selected public-repo ledger) and falls back silently to
 * the verified snapshot when live requests fail or are rate-limited.
 */
export function useGitHubStats(): GitHubStatsState {
  const [state, setState] = useState<GitHubStatsState>({
    ...githubStatsSnapshot,
    source: "snapshot",
  });

  useEffect(() => {
    const cached = readCache();
    if (cached) {
      setState({ ...cached, source: "live" });
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    const headers = { Accept: "application/vnd.github+json" };

    Promise.all([
      fetch(profile.github.apiUser, { headers, signal: controller.signal }),
      fetch(profile.github.apiRepos, { headers, signal: controller.signal }),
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
        const topRepos = computeTopRepos(repos);

        const next: GitHubStats = {
          publicRepos: user.public_repos,
          totalStars,
          followers:
            typeof user.followers === "number"
              ? user.followers
              : githubStatsSnapshot.followers,
          topLanguages: computeLanguages(repos),
          topRepos: topRepos.length > 0 ? topRepos : githubStatsSnapshot.topRepos,
        };

        if (!cancelled) {
          writeCache(next);
          setState({ ...next, source: "live" });
        }
        return next;
      })
      .catch(() => {
        /* keep the verified snapshot */
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return state;
}

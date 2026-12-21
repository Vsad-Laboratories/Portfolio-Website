"use client";

import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";

import { profile } from "@/content/profile";
import { useGitHubStats } from "@/hooks/use-github-stats";

export function SignalsSection() {
  const { publicRepos, totalStars } = useGitHubStats();

  const stats = [
    {
      id: "repos",
      value: publicRepos,
      label: "Public repositories",
      note: "Open-source repositories on GitHub.",
    },
    {
      id: "stars",
      value: totalStars,
      label: "Stars earned",
      note: "Across public repositories.",
    },
  ];

  return (
    <section id="signals" aria-labelledby="signals-title" className="section">
      <div className="wrap">
        <div className="signals-head">
          <div data-reveal>
            <p className="eyebrow">Signals</p>
            <h2 id="signals-title" className="h2">
              Open source<span className="dot">.</span>
            </h2>
          </div>

          <div
            className="signals-head-aside"
            data-reveal
            style={{ "--reveal-delay": "80ms" } as CSSProperties}
          >
            <p className="body-copy">
              Public repositories and the stars they have earned across the Vsad-Laboratories
              GitHub account.
            </p>
            <a
              href={profile.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
              data-cursor="VISIT"
            >
              {profile.github.handle}
              <ArrowUpRight className="text-link-arrow size-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <dl className="stats-grid">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className="stat"
              data-reveal
              style={
                {
                  "--stat-delay": `${index * 140}ms`,
                  "--reveal-delay": `${120 + index * 120}ms`,
                } as CSSProperties
              }
            >
              <span className="stat-rule" aria-hidden="true" />
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="stat-value-mask">
                  <span className="stat-value">{stat.value.toLocaleString("en-US")}</span>
                </span>
                <span className="stat-label">{stat.label}</span>
                <span className="stat-note">{stat.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

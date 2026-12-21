"use client";

import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";

import { profile } from "@/content/profile";
import { useGitHubStats } from "@/hooks/use-github-stats";

export function ContributionSection() {
  const { publicRepos, totalStars, commitCount, contributionGraph, topLanguages } = useGitHubStats();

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
    {
      id: "commits",
      value: commitCount,
      label: "Total commits",
      note: "Contributions across all repositories.",
    },
  ];

  return (
    <section id="contribution" aria-labelledby="contribution-title" className="section">
      <div className="wrap">
        <div className="contribution-head">
          <div data-reveal>
            <p className="eyebrow">Contribution</p>
            <h2 id="contribution-title" className="h2">
              Open source<span className="dot">.</span>
            </h2>
          </div>

          <div
            className="contribution-head-aside"
            data-reveal
            style={{ "--reveal-delay": "80ms" } as CSSProperties}
          >
            <p className="body-copy">
              GitHub contributions, repository metrics, and primary languages across the Vsad-Laboratories account.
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

        {/* Contribution graph heatmap */}
        <div className="contribution-graph" data-reveal style={{ "--reveal-delay": "240ms" } as CSSProperties}>
          <h3 className="sub-headline">Contribution activity</h3>
          <div className="graph-container">
            {contributionGraph && (
              <svg className="heatmap-svg" viewBox="0 0 24 24">
                <rect width="24" height="24" fill="var(--ink-0)" />
                <g className="bg-bars">
                  {contributionGraph.bars.map((bar, i) => (
                    <rect
                      key={i}
                      x={bar.x}
                      y={bar.y}
                      width={bar.width}
                      height={bar.height}
                      fill={bar.intensity > 0 ? `rgba(158, 223, 197, ${0.3 + bar.intensity * 0.7})` : `var(--line-soft)`}
                    />
                  ))}
                </g>
              </svg>
            )}
            {!contributionGraph && (
              <div className="placeholder">
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--line-soft)" strokeWidth={1.5}>
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <path d="M12 8v4l3 3" />
                </svg>
                <span className="placeholder-text">Contribution activity graph</span>
              </div>
            )}
          </div>
        </div>

        {/* Top languages */}
        <div className="languages-section" data-reveal style={{ "--reveal-delay": "360ms" } as CSSProperties}>
          <h3 className="sub-headline">Top languages</h3>
          <div className="languages-grid">
            {topLanguages && topLanguages.map((lang, i) => (
              <div
                key={lang.name}
                className="language-chip"
                style={{ background: `rgba(158, 223, 197, ${0.2 + i * 0.15})`, color: `var(--paper)` }}
              >
                <span className="language-name">{lang.name}</span>
                <span className="language-percent">{lang.percent}%</span>
              </div>
            ))}
            {!topLanguages && (
              <div className="placeholder">
                <span className="placeholder-text">Language data loading...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
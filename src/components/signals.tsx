"use client";

import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { Moon, Sun } from "lucide-react";

import { profile } from "@/content/profile";
import { useGitHubStats } from "@/hooks/use-github-stats";
import { useEffect, useState } from "react";

export function ContributionSection() {
  const { publicRepos, totalStars, commitCount, contributionGraph, topLanguages } = useGitHubStats();

  // Track reduced motion preference
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Compute glow color for heatmap bars
  const getBarColor = (intensity: number) => {
    const r = 158;
    const g = 223;
    const b = 197;
    const alpha = 0.3 + intensity * 0.7;
    return `rgba(${r},${g},${b},${alpha})`;
  };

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

        <div className="stat-grid">
          <div className="stat">
            <span className="stat-rule" aria-hidden="true" />
            <div className="stat-content">
              <dt className="sr-only">Public repositories</dt>
              <span className="stat-value">{publicRepos.toLocaleString("en-US")}</span>
              <span className="stat-label">Public repositories</span>
            </div>
            <span className="stat-note">Open-source repositories on GitHub.</span>
          </div>
          <div className="stat">
            <span className="stat-rule" aria-hidden="true" />
            <div className="stat-content">
              <dt className="sr-only">Stars earned</dt>
              <span className="stat-value">{totalStars.toLocaleString("en-US")}</span>
              <span className="stat-label">Stars earned</span>
            </div>
            <span className="stat-note">Across public repositories.</span>
          </div>
          <div className="stat">
            <span className="stat-rule" aria-hidden="true" />
            <div className="stat-content">
              <dt className="sr-only">Total commits</dt>
              <span className="stat-value">{commitCount.toLocaleString("en-US")}</span>
              <span className="stat-label">Total commits</span>
            </div>
            <span className="stat-note">Contributions across all repositories.</span>
          </div>
        </div>

        {/* Contribution graph heatmap */}
        <div className="contribution-graph" data-reveal style={{ "--reveal-delay": reducedMotion ? "0ms" : "540ms" } as CSSProperties}>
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
            {!contributionGraph && reducedMotion && (
              <div className="placeholder">
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--line-soft)" strokeWidth={1.5}>
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <path d="M12 8v4l3 3" />
                </svg>
                <span className="placeholder-text">Contribution activity graph</span>
              </div>
            )}
            {!contributionGraph && !reducedMotion && (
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

        {/* Top languages section */}
        {topLanguages && (
          <div className="languages-section" data-reveal style={{ "--reveal-delay": reducedMotion ? "0ms" : "660ms" } as CSSProperties}>
            <h3 className="sub-headline">Top languages</h3>
            <div className="languages-grid">
              {topLanguages.map((lang, i) => (
                <div
                  key={lang.name}
                  className="language-chip"
                  style={{ background: `rgba(158, 223, 197, ${0.2 + i * 0.15})`, color: `var(--paper)` }}
                >
                  <span className="language-name">{lang.name}</span>
                  <span className="language-percent">{lang.percent}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Top languages section for when no graph data */}
        {!topLanguages && !contributionGraph && reducedMotion && (
          <div className="languages-section" data-reveal style={{ "--reveal-delay": "0ms" } as CSSProperties}>
            <h3 className="sub-headline">Top languages</h3>
            <div className="languages-grid">
              <div className="placeholder">
                <span className="placeholder-text">Language data loading...</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { BrandIcon } from "@/components/brand-icon";
import { SectionHead } from "@/components/ui/section-head";
import { githubSnapshotLabel } from "@/content/github-snapshot";
import { profile } from "@/content/profile";
import { useGitHubStats } from "@/hooks/use-github-stats";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ContributionSection() {
  const reduce = useReducedMotion() ?? false;
  const { publicRepos, totalStars, followers, topLanguages, topRepos, source } =
    useGitHubStats();

  const stats = [
    {
      label: "Public repositories",
      value: publicRepos,
      note: "Repositories published on GitHub.",
    },
    {
      label: "Stars earned",
      value: totalStars,
      note: "Stars across public repositories.",
    },
    {
      label: "Followers",
      value: followers,
      note: "Developers following the work.",
    },
  ];

  const languages = topLanguages ?? [];
  const isLive = source === "live";

  return (
    <section
      id="contribution"
      className="section contribution-section"
      aria-labelledby="contribution-title"
    >
      <div className="wrap">
        <SectionHead
          id="contribution-title"
          index="03"
          label="Contribution"
          meta="GitHub public telemetry"
          title={
            <>
              Signals in the <em className="serif">open</em>
              <span className="dot">.</span>
            </>
          }
        >
          A live readout of the public GitHub profile — repositories, stars,
          followers, and the languages the work is written in. Cached briefly,
          never fabricated.
        </SectionHead>

        <motion.div
          className="console instrument"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-6% 0px" }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
        >
          <div className="console-bar">
            <div className="console-bar-left">
              <span className="console-title">
                <BrandIcon name="github" className="size-4" />
                GitHub / public profile
              </span>
              <span className="console-handle">{profile.github.handle}</span>
            </div>
            <div className="console-bar-right">
              <span className="source-badge" data-source={source}>
                <span className="status-dot status-dot-sm" aria-hidden="true" />
                {isLive ? "Live API" : "Verified snapshot"}
              </span>
              <span className="console-source-note">
                {isLive ? "Cached 15 minutes" : githubSnapshotLabel}
              </span>
            </div>
          </div>

          <div className="console-metrics">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="stat-card"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{
                  duration: 0.45,
                  delay: reduce ? 0 : index * 0.07,
                  ease: EASE_OUT,
                }}
              >
                <p className="stat-label">{stat.label}</p>
                <p className="stat-value">{stat.value.toLocaleString("en-US")}</p>
                <p className="stat-note">{stat.note}</p>
              </motion.div>
            ))}
          </div>

          <div className="console-grid">
            <div className="console-panel lang-panel">
              <div className="console-panel-head">
                <h3 className="h4">Primary languages</h3>
                <span className="caption">Share of public repositories</span>
              </div>

              {languages.length > 0 ? (
                <>
                  <div className="lang-segmented" aria-hidden="true">
                    {languages.map((lang, index) => (
                      <span
                        key={lang.name}
                        className={`lang-seg lang-seg-${index % 4}`}
                        style={{ width: `${lang.percent}%` }}
                      />
                    ))}
                  </div>
                  <ul className="lang-list">
                    {languages.map((lang, index) => (
                      <li key={lang.name} className="lang-row">
                        <div className="lang-top">
                          <span className="lang-name">
                            <span
                              className={`lang-swatch lang-seg-${index % 4}`}
                              aria-hidden="true"
                            />
                            {lang.name}
                          </span>
                          <span className="lang-pct">
                            {lang.repos} {lang.repos === 1 ? "repo" : "repos"} ·{" "}
                            {lang.percent}%
                          </span>
                        </div>
                        <div className="lang-track" aria-hidden="true">
                          <motion.div
                            className="lang-fill"
                            initial={reduce ? false : { width: 0 }}
                            whileInView={{ width: `${lang.percent}%` }}
                            viewport={{ once: true, margin: "-6% 0px" }}
                            transition={{
                              duration: 0.8,
                              delay: reduce ? 0 : 0.1 + index * 0.08,
                              ease: EASE_OUT,
                            }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="body-sm console-empty">
                  Language data is unavailable right now.
                </p>
              )}

              <p className="card-note">
                Share of public repositories with a detected primary language.
              </p>
            </div>

            <div className="console-panel ledger-panel">
              <div className="console-panel-head">
                <h3 className="h4">Selected public repos</h3>
                <span className="caption">Top by stars</span>
              </div>

              <ul className="ledger">
                {topRepos.map((repo) => (
                  <li key={repo.name}>
                    <a
                      href={repo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ledger-row"
                    >
                      <span className="ledger-main">
                        <span className="ledger-name">{repo.name}</span>
                        <span className="ledger-desc">{repo.description}</span>
                      </span>
                      <span className="ledger-meta">
                        <span className="ledger-lang">{repo.language ?? "—"}</span>
                        <span
                          className="ledger-stars"
                          aria-label={`${repo.stars} ${repo.stars === 1 ? "star" : "stars"}`}
                        >
                          ★ {repo.stars}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="ledger-arrow size-4"
                        aria-hidden="true"
                      />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="console-foot">
            <p className="console-note">
              Fetched live from the public GitHub API and cached for 15 minutes.
              Falls back to a verified snapshot when the API is unavailable.
            </p>

            <a
              href={profile.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-link"
            >
              <span className="profile-link-icon">
                <BrandIcon name="github" className="size-4" />
              </span>
              <span className="profile-link-body">
                <span className="profile-link-kicker caption">GitHub profile</span>
                <span className="profile-link-handle">{profile.github.handle}</span>
              </span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

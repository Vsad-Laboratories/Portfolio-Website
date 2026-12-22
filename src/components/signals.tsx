"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { BrandIcon } from "@/components/brand-icon";
import { SectionHead } from "@/components/ui/section-head";
import { useGitHubStats } from "@/hooks/use-github-stats";
import { profile } from "@/content/profile";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ContributionSection() {
  const reduce = useReducedMotion() ?? false;
  const { publicRepos, totalStars, followers, topLanguages } = useGitHubStats();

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

  return (
    <section
      id="contribution"
      className="section"
      aria-labelledby="contribution-title"
    >
      <div className="wrap">
        <SectionHead
          id="contribution-title"
          index="03"
          label="Contribution"
          title={
            <>
              Signals in the open<span className="dot">.</span>
            </>
          }
        >
          A live readout of the public GitHub profile — repositories, stars,
          followers, and the languages the work is written in.
        </SectionHead>

        <div className="stat-grid">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="card stat-card"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{
                duration: 0.5,
                delay: reduce ? 0 : index * 0.08,
                ease: EASE_OUT,
              }}
            >
              <p className="stat-label">{stat.label}</p>
              <p className="stat-value">{stat.value.toLocaleString("en-US")}</p>
              <p className="stat-note">{stat.note}</p>
            </motion.div>
          ))}
        </div>

        <div className="split-grid">
          <motion.div
            className="card"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-6% 0px" }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="h4">Primary languages</h3>
              <span className="caption">Public repositories</span>
            </div>
            <p className="body-sm mt-1.5 max-w-[54ch]">
              Share of public repositories with a detected primary language.
            </p>

            {languages.length > 0 ? (
              <ul className="lang-list mt-6">
                {languages.map((lang, index) => (
                  <li key={lang.name} className="lang-row">
                    <div className="lang-top">
                      <span className="lang-name">{lang.name}</span>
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
            ) : (
              <p className="body-sm mt-6">
                Language data is unavailable right now.
              </p>
            )}

            <p className="card-note">
              Fetched live from the public GitHub API and cached for 15 minutes.
              Falls back to a verified snapshot.
            </p>
          </motion.div>

          <motion.aside
            className="card profile-card"
            aria-label="GitHub profile"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-6% 0px" }}
            transition={{ duration: 0.5, delay: reduce ? 0 : 0.12, ease: EASE_OUT }}
          >
            <span className="profile-mark">
              <BrandIcon name="github" className="size-5" />
            </span>
            <div>
              <h3 className="h4">GitHub</h3>
              <p className="body-sm mt-2">
                Source, releases, and experiments from the lab live on GitHub
                under {profile.github.handle}.
              </p>
            </div>
            <a
              href={profile.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm mt-auto"
            >
              {profile.github.handle}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

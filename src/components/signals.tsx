"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { useGitHubStats } from "@/hooks/use-github-stats";
import { projects, type ProjectCategory } from "@/content/projects";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const LANG_COLORS: Record<string, string> = {
  Rust: "#7fa7db",
  Luau: "#9fb5ce",
  Python: "#c2cbd6",
  JavaScript: "#8f98a6",
  TypeScript: "#6482a8",
  Shell: "#5a6270",
};

const DOMAIN_ORDER: ProjectCategory[] = ["Systems", "Product", "AI", "Security", "Games"];

const DOMAIN_COLORS: Record<ProjectCategory, string> = {
  Systems: "#7fa7db",
  Product: "#9cb5d4",
  AI: "#b9c5d4",
  Security: "#6584ad",
  Games: "#505a68",
};

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const mi = Math.max(0, Math.min(11, Number(m) - 1));
  return `${months[mi]} ${Number(d)}, ${y}`;
}

export function SignalsSection() {
  const { data, loading, refresh } = useGitHubStats();
  const [activeDomain, setActiveDomain] = useState<ProjectCategory | null>(null);
  const reduce = useReducedMotion();

  const domainCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      Systems: 0,
      Product: 0,
      AI: 0,
      Security: 0,
      Games: 0,
    };
    for (const p of projects) counts[p.category] += 1;
    return DOMAIN_ORDER.map((name) => ({
      name,
      count: counts[name],
      share: Math.round((counts[name] / projects.length) * 100),
    }));
  }, []);

  const maxDomain = Math.max(...domainCounts.map((d) => d.count));
  const maxActivity = Math.max(
    1,
    ...data.activity.map((item) => item.pushed + item.created),
  );

  const visibleRepos = useMemo(() => {
    return data.repos
      .filter((r) => r.description || r.stars > 0 || r.language)
      .slice(0, 6);
  }, [data.repos]);

  const kpis = [
    { label: "Public repos", value: String(data.publicRepos), sub: `${data.originalRepos} original` },
    { label: "GitHub stars", value: String(data.totalStars), sub: `${data.followers} followers` },
    { label: "Catalog builds", value: String(projects.length), sub: "6 featured" },
    { label: "Divisions", value: "15", sub: "1 owner" },
  ];

  const accessCounts = useMemo(() => {
    let pub = 0;
    let act = 0;
    let priv = 0;
    for (const p of projects) {
      if (p.access === "public") pub += 1;
      else if (p.access === "active") act += 1;
      else priv += 1;
    }
    return { pub, act, priv };
  }, []);

  return (
    <section
      id="signals"
      aria-labelledby="signals-title"
      className="section-shell border-t border-[var(--line)]"
    >
      <div className="wrap">
        {/* Compact section header */}
        <div
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          data-reveal
        >
          <div>
            <h2 id="signals-title" className="h2 text-[var(--bone)]">
              Signals
            </h2>
            <p className="body-copy mt-3 max-w-[46ch]">
              Live public GitHub activity paired with verified output across the private lab catalog.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--panel)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#b4b9c2]">
              <span
                className="status-dot"
                data-tone={data.source === "live" ? "live" : "steel"}
                aria-hidden="true"
              />
              {data.source === "live" ? "Live · GitHub API" : `Snapshot · ${data.capturedAt}`}
            </span>
            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              aria-label="Refresh GitHub stats"
              className="inline-flex size-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--panel)] text-[#9da3ad] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--bone)] disabled:opacity-50"
            >
              <RefreshCw
                className={cn("size-3.5", loading && "animate-spin")}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* KPI strip */}
        <dl
          className="mt-10 grid grid-cols-2 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] gap-px md:grid-cols-4"
          data-reveal
          style={{ "--reveal-delay": "60ms" } as CSSProperties}
        >
          {kpis.map((item) => (
            <div key={item.label} className="bg-[var(--panel)] px-5 py-5 sm:px-6 sm:py-6">
              <dt className="mono-label text-[#8b9099]">{item.label}</dt>
              <dd className="mt-2.5 flex items-baseline gap-2.5">
                <span className="serif-display text-[clamp(2.2rem,3.6vw,3rem)] text-[var(--bone)] tabular-nums">
                  {item.value}
                </span>
                <span className="font-mono text-[10.5px] text-[#7e838c]">{item.sub}</span>
              </dd>
            </div>
          ))}
        </dl>

        {/* Dashboard grid: Activity + Language + Domains */}
        <div
          className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12"
          data-reveal
          style={{ "--reveal-delay": "100ms" } as CSSProperties}
        >
          {/* Monthly activity bar chart */}
          <div className="panel flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-[14px] font-medium text-[var(--bone)]">Repository cadence</h3>
                <p className="mt-1 text-[12.5px] text-[#8b9099]">
                  Created and pushed public repos by month
                </p>
              </div>
              <div className="flex items-center gap-3 font-mono text-[10px] text-[#8b9099]">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-[2px] bg-[var(--steel)]" aria-hidden="true" />
                  Pushed
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-[2px] bg-white/25" aria-hidden="true" />
                  New
                </span>
              </div>
            </div>

            <div className="mt-8 flex h-[160px] items-end justify-between gap-2 sm:gap-3">
              {data.activity.map((item, idx) => {
                const pushedPct = (item.pushed / maxActivity) * 100;
                const createdPct = (item.created / maxActivity) * 100;
                return (
                  <div
                    key={item.month}
                    className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span className="font-mono text-[9.5px] text-[#7e838c] opacity-0 transition-opacity group-hover:opacity-100 tabular-nums">
                      {item.pushed + item.created}
                    </span>
                    <div className="flex h-[112px] w-full max-w-[34px] flex-col justify-end gap-1 overflow-hidden rounded-t-sm">
                      {item.created > 0 && (
                        <motion.div
                          initial={reduce ? false : { scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{
                            duration: 0.65,
                            delay: idx * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{
                            height: `${Math.max(10, createdPct)}%`,
                            transformOrigin: "bottom",
                          }}
                          className="w-full rounded-[2px] bg-white/25 transition-colors group-hover:bg-white/40"
                          title={`${item.label}: ${item.created} created`}
                        />
                      )}
                      {item.pushed > 0 && (
                        <motion.div
                          initial={reduce ? false : { scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{
                            duration: 0.65,
                            delay: idx * 0.05 + 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{
                            height: `${Math.max(12, pushedPct)}%`,
                            transformOrigin: "bottom",
                          }}
                          className="w-full rounded-[2px] bg-[var(--steel)] transition-colors group-hover:bg-[var(--steel-soft)]"
                          title={`${item.label}: ${item.pushed} pushed`}
                        />
                      )}
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#8b9099]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Language share bar */}
          <div className="panel flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-4">
            <div>
              <h3 className="text-[14px] font-medium text-[var(--bone)]">Language mix</h3>
              <p className="mt-1 text-[12.5px] text-[#8b9099]">
                Byte share across original public repositories
              </p>

              {/* Segmented bar */}
              <div
                className="mt-6 flex h-2.5 w-full overflow-hidden rounded-full bg-white/[0.05]"
                role="img"
                aria-label="Language distribution across public repositories"
              >
                {data.languages.map((lang, idx) => (
                  <motion.span
                    key={lang.name}
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.7,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      width: `${lang.share}%`,
                      backgroundColor: LANG_COLORS[lang.name] ?? "#7fa7db",
                      transformOrigin: "left",
                    }}
                    className="h-full border-r border-black/60 last:border-r-0"
                    title={`${lang.name}: ${lang.share}%`}
                  />
                ))}
              </div>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {data.languages.map((lang) => (
                <li key={lang.name} className="flex items-center justify-between gap-2 text-[12.5px]">
                  <span className="flex items-center gap-2 text-[#c3c7cf]">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: LANG_COLORS[lang.name] ?? "#7fa7db" }}
                      aria-hidden="true"
                    />
                    {lang.name}
                  </span>
                  <span className="font-mono text-[11px] text-[#8b9099] tabular-nums">
                    {lang.share.toFixed(1)}%
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Domain distribution across 38 catalog builds */}
          <div className="panel flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-3">
            <div>
              <h3 className="text-[14px] font-medium text-[var(--bone)]">Catalog domains</h3>
              <p className="mt-1 text-[12.5px] text-[#8b9099]">
                {accessCounts.pub} public · {accessCounts.act} active · {accessCounts.priv} private
              </p>
            </div>

            <ul className="mt-5 space-y-2.5">
              {domainCounts.map((domain, idx) => {
                const isSelected = activeDomain === domain.name;
                return (
                  <li key={domain.name}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveDomain(domain.name)}
                      onMouseLeave={() => setActiveDomain(null)}
                      onFocus={() => setActiveDomain(domain.name)}
                      onBlur={() => setActiveDomain(null)}
                      onClick={() => setActiveDomain(isSelected ? null : domain.name)}
                      className="group w-full text-left"
                    >
                      <div className="flex items-center justify-between text-[12px]">
                        <span
                          className={cn(
                            "transition-colors",
                            isSelected ? "text-[var(--bone)]" : "text-[#b6bbc4] group-hover:text-[var(--bone)]",
                          )}
                        >
                          {domain.name}
                        </span>
                        <span className="font-mono text-[11px] text-[#8b9099] tabular-nums">
                          {domain.count}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          initial={reduce ? false : { scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.65,
                            delay: idx * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{
                            width: `${(domain.count / maxDomain) * 100}%`,
                            backgroundColor: isSelected
                              ? "var(--steel-soft)"
                              : DOMAIN_COLORS[domain.name],
                            transformOrigin: "left",
                          }}
                          className="h-full rounded-full transition-colors"
                        />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Recent public repos strip */}
        <div
          className="panel mt-4 overflow-hidden rounded-2xl"
          data-reveal
          style={{ "--reveal-delay": "140ms" } as CSSProperties}
        >
          <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-3.5 sm:px-6">
            <span className="mono-label text-[#8b9099]">Recent public repositories</span>
            <a
              href={profile.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-[12.5px] text-[var(--steel-soft)] hover:text-white"
              data-cursor="VISIT"
            >
              {profile.github.handle}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <ul className="divide-y divide-[var(--line)]">
            {visibleRepos.map((repo) => (
              <li key={repo.name}>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-1.5 px-5 py-3.5 transition-colors hover:bg-white/[0.025] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6"
                  data-cursor="GITHUB"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[13.5px] font-medium text-[var(--bone)] transition-colors group-hover:text-white">
                        {repo.name}
                      </span>
                      {repo.language && (
                        <span className="flex items-center gap-1.5 font-mono text-[10.5px] text-[#8b9099]">
                          <span
                            className="size-1.5 rounded-full"
                            style={{ backgroundColor: LANG_COLORS[repo.language] ?? "#7fa7db" }}
                            aria-hidden="true"
                          />
                          {repo.language}
                        </span>
                      )}
                      {repo.fork && (
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#7e838c]">
                          winner · team
                        </span>
                      )}
                    </div>
                    {repo.description && (
                      <p className="mt-0.5 truncate text-[12.5px] text-[#8b9099]">
                        {repo.description}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-4 font-mono text-[11px] text-[#8b9099] tabular-nums">
                    {repo.stars > 0 && <span>★ {repo.stars}</span>}
                    <span className="hidden sm:inline">{formatDate(repo.pushedAt)}</span>
                    <ArrowUpRight
                      className="size-3.5 text-[#676c75] transition-colors group-hover:text-[var(--steel)]"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

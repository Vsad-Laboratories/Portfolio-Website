"use client";

import { useCallback, useEffect, useMemo, useState, type CSSProperties, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import {
  ArrowUpRight,
  ExternalLink,
  Mail,
  Plus,
  Search,
  X,
} from "lucide-react";

import { ProjectSchematic } from "@/components/project-schematic";
import { SectionHeader } from "@/components/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { mailtoHref, profile } from "@/content/profile";
import {
  evidence,
  featuredProjects,
  projects,
  type Project,
  type ProjectAccess,
  type ProjectCategory,
} from "@/content/projects";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Systems", "AI", "Security", "Product", "Games"] as const;
type Filter = (typeof FILTERS)[number];

const ACCESS_META: Record<
  ProjectAccess,
  {
    label: string;
    hint: string;
    dot: "default" | "ember" | "muted";
    badge: "signal" | "default" | "outline";
  }
> = {
  public: {
    label: "Public",
    hint: "Public source on GitHub",
    dot: "default",
    badge: "signal",
  },
  active: {
    label: "Active R&D",
    hint: "In active development",
    dot: "ember",
    badge: "default",
  },
  private: {
    label: "Private",
    hint: "Walkthrough on request",
    dot: "muted",
    badge: "outline",
  },
};

const CATALOG_NUMBER = new Map(
  projects.map((project, index) => [project.slug, String(index + 1).padStart(2, "0")]),
);

const PAGE_SIZE = 12;

function shortLinkLabel(label: string) {
  return label.replace(/^View\s+/, "").replace(/\s+on GitHub$/, "");
}

function CatalogStamp({ project, className }: { project: Project; className?: string }) {
  return (
    <span
      className={cn(
        "font-mono text-[10px] uppercase tracking-[0.18em] text-[#7f7c75]",
        className,
      )}
    >
      {project.code ?? `CAT / ${CATALOG_NUMBER.get(project.slug) ?? "—"}`}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Featured card                                                       */
/* ------------------------------------------------------------------ */

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  const meta = ACCESS_META[project.access];

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <article
      onMouseMove={handleMove}
      className={cn(
        "project-card spotlight-card group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)] transition-[border-color,translate,box-shadow] duration-500 hover:-translate-y-1 hover:border-[var(--line-strong)] hover:shadow-[0_34px_90px_-38px_rgba(0,0,0,0.95)]",
        project.size === "wide" ? "lg:col-span-7" : "lg:col-span-5",
      )}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="flex flex-1 flex-col text-left focus-visible:outline-offset-[-3px]"
        data-cursor="OPEN"
      >
        <div className="relative h-[260px] w-full overflow-hidden border-b border-[var(--line)] bg-[#050505] sm:h-[310px] lg:h-[360px] xl:h-[385px]">
          {project.schematic ? (
            <ProjectSchematic type={project.schematic} />
          ) : (
            <div className="grid h-full w-full place-items-center bg-[#070707]" aria-hidden="true">
              <span className="display text-6xl text-white/10">{project.name.slice(0, 2)}</span>
            </div>
          )}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <CatalogStamp project={project} />
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#a6a39c]">
              <span className="status-dot" data-tone={meta.dot} aria-hidden="true" />
              {meta.label}
            </span>
          </div>

          <div className="mt-4 flex items-start justify-between gap-4">
            <h3 className="h3 text-[clamp(1.65rem,2.35vw,2.2rem)] text-[var(--ink)]">
              {project.name}
            </h3>
            <span
              className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[#b8b5ae] transition-colors duration-300 group-hover:border-[var(--ember)] group-hover:bg-[var(--ember)] group-hover:text-black"
              aria-hidden="true"
            >
              <ArrowUpRight className="size-4" />
            </span>
          </div>

          <p className="mt-3 max-w-[54ch] text-[14.5px] leading-relaxed text-[#a6a39c]">
            {project.tagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.slice(0, 4).map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
          <span className="sr-only">Open dossier</span>
        </div>
      </button>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[var(--line)] px-5 py-4 sm:px-7">
        <p className="font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.13em] text-[#7f7c75]">
          {project.status}
        </p>
        <div className="flex items-center gap-4">
          {project.links && project.links.length > 0 ? (
            project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline min-h-9 text-[12px] font-medium text-[#d6d3cc] hover:text-white"
                data-cursor="VISIT"
              >
                {shortLinkLabel(link.label)}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))
          ) : (
            <span className="font-mono text-[9.5px] uppercase tracking-[0.13em] text-[#85827b]">
              {meta.hint}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Dossier dialog                                                      */
/* ------------------------------------------------------------------ */

function DossierDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const meta = project ? ACCESS_META[project.access] : null;

  return (
    <Dialog
      open={Boolean(project)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        className="top-1/2 left-1/2 flex max-h-[90dvh] w-[min(94vw,880px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-0 overflow-hidden rounded-2xl border-[var(--line-strong)] bg-[#060606] p-0"
        closeLabel="Close dossier"
      >
        {project && meta && (
          <div
            className="dossier-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain"
            data-lenis-prevent
          >
            {project.schematic ? (
              <div className="relative h-[210px] w-full border-b border-[var(--line)] sm:h-[290px]">
                <ProjectSchematic type={project.schematic} always />
              </div>
            ) : (
              <div className="relative flex h-[132px] items-end overflow-hidden border-b border-[var(--line)] bg-[#070707] px-5 pb-5 sm:h-[156px] sm:px-8">
                <div className="grid-overlay absolute inset-0 opacity-70" aria-hidden="true" />
                <div
                  className="pointer-events-none absolute -top-16 -right-8 font-display text-[11rem] font-extrabold leading-none tracking-[-0.06em] text-white/[0.045] sm:text-[15rem]"
                  aria-hidden="true"
                >
                  {CATALOG_NUMBER.get(project.slug)}
                </div>
                <p className="mono-label relative z-10 text-[var(--ember)]">
                  Dossier / {project.category} / {CATALOG_NUMBER.get(project.slug)}
                </p>
              </div>
            )}

            <div className="p-5 pb-8 sm:p-8 sm:pb-10">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={meta.badge}>
                  <span className="status-dot" data-tone={meta.dot} aria-hidden="true" />
                  {meta.label}
                </Badge>
                <Badge variant="outline">{project.category}</Badge>
                <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.16em] text-[#8f8c85]">
                  VSAD / {CATALOG_NUMBER.get(project.slug)} of {projects.length}
                </span>
              </div>

              <DialogTitle className="display mt-5 text-[clamp(2.1rem,5vw,3.5rem)] leading-[0.92] tracking-[-0.035em] text-[var(--ink)]">
                {project.name}
              </DialogTitle>
              <DialogDescription className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-[#a6a39c]">
                {project.tagline}
              </DialogDescription>

              <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] lg:gap-10">
                <div>
                  <p className="text-[15px] leading-[1.78] text-[#cbc8c1]">{project.summary}</p>

                  {project.proof && (
                    <blockquote className="mt-5 border-l-2 border-[var(--ember)] bg-[var(--ember)]/[0.055] py-3 pr-4 pl-4 text-[14px] leading-relaxed text-[#e6e2da]">
                      {project.proof}
                    </blockquote>
                  )}

                  <h4 className="mono-label mt-8 text-[#8e8b84]">Highlights</h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-[14px] leading-relaxed text-[#c7c4bd]"
                      >
                        <span
                          className="mt-[8px] size-1.5 shrink-0 rotate-45 bg-[var(--ember)]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <aside className="space-y-6">
                  <div className="border border-[var(--line)] bg-white/[0.02] p-4">
                    <h4 className="mono-label text-[#8e8b84]">Status</h4>
                    <p className="mt-2.5 flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#d6d3cc]">
                      <span
                        className="status-dot mt-1.5"
                        data-tone={meta.dot}
                        aria-hidden="true"
                      />
                      <span>{project.status}</span>
                    </p>
                  </div>

                  <div>
                    <h4 className="mono-label text-[#8e8b84]">Stack</h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span key={item} className="chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[var(--line)] pt-5">
                    <h4 className="mono-label text-[#8e8b84]">Links &amp; access</h4>
                    <div className="mt-3 flex flex-col gap-2">
                      {project.links?.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link flex min-h-11 items-center justify-between gap-3 rounded-lg border border-[var(--line)] bg-white/[0.02] px-3.5 text-[13px] text-[#e6e2da] transition-colors hover:border-[var(--line-strong)] hover:bg-white/[0.05]"
                          data-cursor="VISIT"
                        >
                          <span className="truncate">{link.label}</span>
                          <ExternalLink
                            className="size-3.5 shrink-0 text-[var(--ember)]"
                            aria-hidden="true"
                          />
                        </a>
                      ))}
                      {project.access !== "public" && (
                        <a
                          href={mailtoHref(`Question about ${project.name}`)}
                          className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-[var(--ember)]/35 bg-[var(--ember)]/[0.07] px-3.5 text-[13px] text-[var(--ember-soft)] transition-colors hover:bg-[var(--ember)]/[0.13]"
                          data-cursor="MAIL"
                        >
                          <span>
                            {project.access === "active"
                              ? "Discuss this build"
                              : "Request a private walkthrough"}
                          </span>
                          <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                      {project.access === "public" && (
                        <a
                          href={mailtoHref(`Question about ${project.name}`)}
                          className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-[var(--line)] px-3.5 text-[13px] text-[#b8b5ae] transition-colors hover:border-[var(--line-strong)] hover:text-white"
                          data-cursor="MAIL"
                        >
                          <span>Ask about this build</span>
                          <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </aside>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-6">
                <Button asChild>
                  <a
                    href={mailtoHref(`Hard problem — building on ${project.name}`)}
                    data-cursor="MAIL"
                  >
                    Talk about this kind of work
                    <ArrowUpRight className="btn-arrow size-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button variant="ghost" onClick={onClose}>
                  Back to work
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

/* ------------------------------------------------------------------ */
/* Archive row                                                         */
/* ------------------------------------------------------------------ */

function ArchiveRow({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  const meta = ACCESS_META[project.access];

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group relative flex min-h-[138px] w-full flex-col bg-[#060606] p-4 text-left transition-colors duration-300 hover:bg-[#0c0c0c] focus-visible:z-10 focus-visible:outline-offset-[-2px] sm:p-5"
      data-cursor="OPEN"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#8f8c85]">
          IDX {CATALOG_NUMBER.get(project.slug)} / {project.category}
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#8e8b84]">
          <span className="status-dot" data-tone={meta.dot} aria-hidden="true" />
          {meta.label}
        </span>
      </span>

      <span className="mt-2.5 flex items-start justify-between gap-3">
        <span className="font-display text-[1.2rem] font-bold leading-tight tracking-[-0.02em] text-[var(--ink)] transition-colors duration-300 group-hover:text-white sm:text-[1.35rem]">
          {project.name}
        </span>
        <ArrowUpRight
          className="mt-0.5 size-4 shrink-0 text-[#817e77] transition-colors duration-300 group-hover:text-[var(--ember)]"
          aria-hidden="true"
        />
      </span>

      <span className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#96938c]">
        {project.tagline}
      </span>

      <span className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-3 font-mono text-[9px] uppercase tracking-[0.1em] text-[#87847d]">
        {project.stack.slice(0, 3).map((item, index) => (
          <span key={item} className="flex items-center gap-2">
            {index > 0 && (
              <span className="inline-block size-0.5 rounded-full bg-[#4d4b47]" aria-hidden="true" />
            )}
            {item}
          </span>
        ))}
      </span>
      <span className="sr-only">Open dossier</span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Work section                                                        */
/* ------------------------------------------------------------------ */

export function WorkSection() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (selected) lenis.stop();
    else lenis.start();
  }, [selected, lenis]);

  const openDossier = useCallback((project: Project) => setSelected(project), []);
  const closeDossier = useCallback(() => setSelected(null), []);

  const counts = useMemo(() => {
    const result: Record<Filter, number> = {
      All: projects.length,
      Systems: 0,
      AI: 0,
      Security: 0,
      Product: 0,
      Games: 0,
    };
    for (const project of projects) {
      result[project.category as ProjectCategory] += 1;
    }
    return result;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = filter === "All" || project.category === filter;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        project.name,
        project.tagline,
        project.summary,
        project.category,
        project.status,
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, query]);

  const visible = filtered.slice(0, visibleCount);
  const remaining = filtered.length - visible.length;

  const selectFilter = (next: Filter) => {
    setFilter(next);
    setVisibleCount(PAGE_SIZE);
  };

  const clearFilters = () => {
    setFilter("All");
    setQuery("");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="section-shell relative border-t border-[var(--line)]"
    >
      <div className="wrap">
        <div data-reveal>
          <SectionHeader
            id="work-title"
            index="02"
            label="Selected work"
            title={
              <>
                Built, shipped, and proven
                <span className="text-[var(--ember)]">.</span>
              </>
            }
            description="Six featured builds from a catalog of 38. Public repositories link straight to the source; private systems open a dossier, with a walkthrough available on request."
          />
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-b border-[var(--line)] pb-4 sm:mt-12">
          <span className="mono-label text-[#8e8b84]">Featured selection</span>
          <span className="mono-label text-[#87847d]">06 / 38 builds</span>
        </div>

        <div
          className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12"
          data-reveal
          style={{ "--reveal-delay": "80ms" } as CSSProperties}
        >
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} onOpen={openDossier} />
          ))}
        </div>

        {/* Evidence band */}
        <div
          className="panel corner-ticks mt-14 overflow-hidden rounded-2xl sm:mt-20"
          data-reveal
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-4 sm:px-8">
            <span className="mono-label text-[var(--ember)]">Evidence / Verified output</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8f8c85]">
              Numbers that survived the build
            </span>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {evidence.map((item, index) => (
              <div
                key={item.label}
                className={cn(
                  "border-b border-[var(--line)] px-5 py-6 last:border-b-0 sm:px-8 lg:border-b-0 lg:px-7 lg:py-8",
                  index % 2 === 0 && "sm:border-r lg:border-r",
                  index === 1 && "lg:border-r",
                  index === 3 && "sm:border-r-0 lg:border-r-0",
                )}
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#8e8b84]">
                  {item.label}
                </dt>
                <dd className="mt-4">
                  <span className="display block text-[clamp(2rem,3.2vw,2.9rem)] leading-none tracking-[-0.035em] text-[var(--ink)]">
                    {item.value}
                  </span>
                  <span className="mt-3 block text-[12.5px] leading-relaxed text-[#87847d]">
                    {item.detail}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Archive */}
        <div id="archive" className="mt-16 sm:mt-24" data-reveal>
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end">
            <div>
              <p className="mono-label text-[var(--ember)]">Full archive / {projects.length} builds</p>
              <h3 className="h3 mt-3 text-[clamp(1.9rem,3vw,2.75rem)] text-[var(--ink)]">
                The rest of the lab
                <span className="text-[var(--ember)]">.</span>
              </h3>
            </div>
            <p className="body-copy max-w-[48ch] text-[14.5px] lg:justify-self-end">
              Search by name, stack, or domain. Every entry opens a dossier; public repos go
              straight to GitHub.
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter builds by domain"
              >
                {FILTERS.map((item) => {
                  const active = filter === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectFilter(item)}
                      className={cn(
                        "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[13px] transition-colors duration-300",
                        active
                          ? "border-[var(--ember)] bg-[var(--ember)] font-medium text-black"
                          : "border-[var(--line)] bg-white/[0.02] text-[#b8b5ae] hover:border-[var(--line-strong)] hover:text-white",
                      )}
                    >
                      {item}
                      <span
                        className={cn(
                          "font-mono text-[10px]",
                          active ? "text-black/80" : "text-[#87847d]",
                        )}
                      >
                        {counts[item]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-[290px]">
                <label htmlFor="archive-search" className="sr-only">
                  Search the project archive
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#8f8c85]"
                  aria-hidden="true"
                />
                <input
                  id="archive-search"
                  type="search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  placeholder="Search name, stack, domain…"
                  autoComplete="off"
                  className="h-11 w-full rounded-full border border-[var(--line)] bg-white/[0.02] pr-10 pl-10 text-[13px] text-[var(--ink)] outline-none transition-colors placeholder:text-[#87847d] focus:border-[var(--ember)]/60 focus:bg-white/[0.04]"
                  data-cursor="native"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setVisibleCount(PAGE_SIZE);
                    }}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-[#8e8b84] transition-colors hover:bg-white/[0.07] hover:text-white"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <p
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8f8c85]"
                aria-live="polite"
              >
                Showing {visible.length} of {filtered.length}{" "}
                {filtered.length === 1 ? "build" : "builds"}
                {filter !== "All" || query.trim() ? " · filtered" : ""}
              </p>
              {(filter !== "All" || query.trim() !== "") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="link-underline min-h-9 text-[12px] text-[#b8b5ae] hover:text-white"
                >
                  Reset filters
                </button>
              )}
            </div>

            {visible.length > 0 ? (
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
                {visible.map((project) => (
                  <ArchiveRow key={project.slug} project={project} onOpen={openDossier} />
                ))}
              </div>
            ) : (
              <div className="panel flex flex-col items-center justify-center rounded-xl px-6 py-16 text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ember)]">
                  No matches
                </p>
                <p className="mt-3 max-w-[38ch] text-[15px] leading-relaxed text-[#a6a39c]">
                  Nothing in the archive matches{" "}
                  <span className="text-[var(--ink)]">
                    {query.trim() ? `“${query.trim()}”` : "that filter"}
                  </span>{" "}
                  yet. Try a broader term or reset the filters.
                </p>
                <Button variant="ghost" size="sm" className="mt-5" onClick={clearFilters}>
                  Reset filters
                </Button>
              </div>
            )}

            {filtered.length > 0 && (
              <div className="mt-2 flex flex-col items-center gap-2">
                {remaining > 0 ? (
                  <Button
                    variant="ghost"
                    onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                    data-cursor="MORE"
                  >
                    <Plus className="size-4" aria-hidden="true" />
                    Show {Math.min(PAGE_SIZE, remaining)} more
                    <span className="font-mono text-[10px] text-[#8f8c85]">
                      {remaining} remaining
                    </span>
                  </Button>
                ) : (
                  <p className="py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#87847d]">
                    All {filtered.length} {filtered.length === 1 ? "build" : "builds"} shown
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <p className="mt-10 max-w-[70ch] text-[12.5px] leading-relaxed text-[#8f8c85]">
          Private builds are listed without source links or screenshots. For a guided walkthrough,
          email{" "}
          <a
            href={mailtoHref("Private build walkthrough")}
            className="link-underline text-[#c9c6bf]"
          >
            {profile.email}
          </a>
          .
        </p>
      </div>

      <DossierDialog project={selected} onClose={closeDossier} />
    </section>
  );
}

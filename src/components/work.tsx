"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { useLenis } from "lenis/react";
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Mail,
  Plus,
  Search,
  X,
} from "lucide-react";

import { ProjectSchematic } from "@/components/project-schematic";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { mailtoHref } from "@/content/profile";
import {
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
    dot: "live" | "steel" | "muted";
    badge: "signal" | "default" | "outline";
  }
> = {
  public: {
    label: "Public",
    hint: "Source on GitHub",
    dot: "live",
    badge: "signal",
  },
  active: {
    label: "Active",
    hint: "In development",
    dot: "steel",
    badge: "default",
  },
  private: {
    label: "Private",
    hint: "Walkthrough on request",
    dot: "muted",
    badge: "outline",
  },
};

const PAGE_SIZE = 12;

function shortLinkLabel(label: string) {
  return label.replace(/^View\s+/, "").replace(/\s+on GitHub$/, "");
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  const meta = ACCESS_META[project.access];

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <article
      onMouseMove={handleMove}
      className="project-card spotlight-card group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)] transition-[border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-[var(--line-strong)]"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="flex flex-1 flex-col text-left focus-visible:outline-offset-[-2px]"
        data-cursor="OPEN"
      >
        <div className="relative h-[180px] w-full overflow-hidden border-b border-[var(--line)] bg-[#050608] sm:h-[196px]">
          {project.schematic ? (
            <ProjectSchematic type={project.schematic} />
          ) : (
            <div className="grid h-full w-full place-items-center" aria-hidden="true">
              <span className="serif-display text-5xl text-white/10">
                {project.name.slice(0, 2)}
              </span>
            </div>
          )}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#050608] to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8b9099]">
              {project.category}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#9a9fa8]">
              <span className="status-dot" data-tone={meta.dot} aria-hidden="true" />
              {meta.label}
            </span>
          </div>

          <h3 className="mt-3 text-[19px] font-medium tracking-[-0.02em] text-[var(--bone)]">
            {project.name}
          </h3>

          <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-[#9297a0]">
            {project.tagline}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
          <span className="sr-only">Open dossier</span>
        </div>
      </button>

      <div className="relative z-10 flex items-center justify-between gap-3 border-t border-[var(--line)] px-5 py-3">
        <span className="truncate font-mono text-[10px] text-[#7e838c]">{project.status}</span>
        {project.links && project.links.length > 0 ? (
          <a
            href={project.links[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline shrink-0 text-[12px] text-[var(--steel-soft)] hover:text-white"
            data-cursor="VISIT"
          >
            {shortLinkLabel(project.links[0].label)}
            <ArrowUpRight className="size-3" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <span className="shrink-0 font-mono text-[10px] text-[#7e838c]">{meta.hint}</span>
        )}
      </div>
    </article>
  );
}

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
        className="top-1/2 left-1/2 flex max-h-[88dvh] w-[min(94vw,760px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-0 overflow-hidden rounded-2xl border-[var(--line-strong)] bg-[#060709] p-0"
        closeLabel="Close dossier"
      >
        {project && meta && (
          <div
            className="dossier-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain"
            data-lenis-prevent
          >
            {project.schematic && (
              <div className="relative h-[190px] w-full border-b border-[var(--line)] sm:h-[230px]">
                <ProjectSchematic type={project.schematic} always />
              </div>
            )}

            <div className="p-6 pb-8 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={meta.badge}>
                  <span className="status-dot" data-tone={meta.dot} aria-hidden="true" />
                  {meta.label}
                </Badge>
                <Badge variant="outline">{project.category}</Badge>
              </div>

              <DialogTitle className="serif-display mt-4 text-[clamp(2.2rem,5vw,3.3rem)] text-[var(--bone)]">
                {project.name}
              </DialogTitle>
              <DialogDescription className="mt-2 max-w-[54ch] text-[14.5px] leading-relaxed text-[#9ca1aa]">
                {project.tagline}
              </DialogDescription>

              <p className="mt-5 text-[14.5px] leading-[1.7] text-[#c7cbd3]">{project.summary}</p>

              {project.proof && (
                <blockquote className="mt-5 border-l-2 border-[var(--steel)] bg-[var(--steel)]/[0.06] py-2.5 pr-4 pl-4 text-[13.5px] leading-relaxed text-[#dde2ea]">
                  {project.proof}
                </blockquote>
              )}

              <div className="mt-6 grid gap-6 sm:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <h4 className="mono-label text-[#8b9099]">Highlights</h4>
                  <ul className="mt-3 space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-2.5 text-[13.5px] leading-relaxed text-[#c3c7cf]"
                      >
                        <span
                          className="mt-[8px] size-1.5 shrink-0 rounded-full bg-[var(--steel)]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5">
                  <div>
                    <h4 className="mono-label text-[#8b9099]">Stack</h4>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {project.stack.map((item) => (
                        <span key={item} className="chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="mono-label text-[#8b9099]">Links</h4>
                    <div className="mt-2.5 flex flex-col gap-2">
                      {project.links?.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex min-h-10 items-center justify-between gap-2 rounded-lg border border-[var(--line)] bg-white/[0.02] px-3 text-[13px] text-[var(--bone)] transition-colors hover:border-[var(--line-strong)] hover:bg-white/[0.05]"
                          data-cursor="VISIT"
                        >
                          <span className="truncate">{link.label}</span>
                          <ExternalLink
                            className="size-3.5 shrink-0 text-[var(--steel)]"
                            aria-hidden="true"
                          />
                        </a>
                      ))}
                      <a
                        href={mailtoHref(`Question about ${project.name}`)}
                        className="flex min-h-10 items-center justify-between gap-2 rounded-lg border border-[var(--steel)]/30 bg-[var(--steel)]/[0.08] px-3 text-[13px] text-[var(--steel-soft)] transition-colors hover:bg-[var(--steel)]/[0.14]"
                        data-cursor="MAIL"
                      >
                        <span>
                          {project.access === "public"
                            ? "Ask about this build"
                            : "Request walkthrough"}
                        </span>
                        <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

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
      className="group flex w-full items-center justify-between gap-4 bg-[var(--panel)] px-4 py-3.5 text-left transition-colors hover:bg-[#0d1015] focus-visible:z-10 focus-visible:outline-offset-[-2px] sm:px-5"
      data-cursor="OPEN"
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-[14px] font-medium text-[var(--bone)] group-hover:text-white">
            {project.name}
          </span>
          <span className="font-mono text-[10px] text-[#7e838c]">{project.category}</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#8b9099]">
            <span className="status-dot" data-tone={meta.dot} aria-hidden="true" />
            {meta.label}
          </span>
        </div>
        <p className="mt-0.5 truncate text-[12.5px] text-[#8b9099]">{project.tagline}</p>
      </div>
      <ArrowUpRight
        className="size-3.5 shrink-0 text-[#676c75] transition-colors group-hover:text-[var(--steel)]"
        aria-hidden="true"
      />
      <span className="sr-only">Open dossier</span>
    </button>
  );
}

export function WorkSection() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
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
      return [
        project.name,
        project.tagline,
        project.summary,
        project.category,
        project.status,
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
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
      className="section-shell border-t border-[var(--line)]"
    >
      <div className="wrap">
        <div
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          data-reveal
        >
          <div>
            <h2 id="work-title" className="h2 text-[var(--bone)]">
              Selected work
            </h2>
            <p className="body-copy mt-3 max-w-[46ch]">
              Six builds from a catalog of {projects.length}. Click any card for the full dossier.
            </p>
          </div>

          <Button
            variant="ghost"
            size="sm"
            aria-expanded={archiveOpen}
            aria-controls="archive"
            onClick={() => setArchiveOpen((open) => !open)}
            className="self-start sm:self-auto"
          >
            {archiveOpen ? "Hide archive" : `Full archive (${projects.length})`}
            <ChevronDown
              className={cn(
                "size-3.5 transition-transform duration-300",
                archiveOpen && "rotate-180",
              )}
              aria-hidden="true"
            />
          </Button>
        </div>

        {/* Clean 3×2 editorial grid */}
        <div
          className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          data-reveal
          style={{ "--reveal-delay": "80ms" } as CSSProperties}
        >
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} onOpen={openDossier} />
          ))}
        </div>

        {/* Expandable 38-build archive keeps the default page concise */}
        <div
          id="archive"
          inert={!archiveOpen || undefined}
          className={cn(
            "grid transition-[grid-template-rows,opacity,margin] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
            archiveOpen ? "mt-8 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <div className="panel rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div
                  className="flex flex-wrap gap-1.5"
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
                          "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-[12.5px] transition-colors",
                          active
                            ? "border-[var(--bone)] bg-[var(--bone)] font-medium text-[#050608]"
                            : "border-[var(--line)] bg-white/[0.02] text-[#a7acb6] hover:border-[var(--line-strong)] hover:text-white",
                        )}
                      >
                        {item}
                        <span
                          className={cn(
                            "font-mono text-[10px]",
                            active ? "text-[#050608]/75" : "text-[#7e838c]",
                          )}
                        >
                          {counts[item]}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:w-[260px]">
                  <label htmlFor="archive-search" className="sr-only">
                    Search the project archive
                  </label>
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#7e838c]"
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
                    placeholder="Filter by name or stack…"
                    autoComplete="off"
                    className="h-9 w-full rounded-full border border-[var(--line)] bg-white/[0.02] pr-8 pl-9 text-[12.5px] text-[var(--bone)] outline-none transition-colors placeholder:text-[#7e838c] focus:border-[var(--steel)]/60"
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
                      className="absolute top-1/2 right-1.5 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-[#8b9099] hover:text-white"
                    >
                      <X className="size-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <p
                  className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8b9099]"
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
                    className="link-underline text-[12px] text-[#b4b9c2] hover:text-white"
                  >
                    Reset filters
                  </button>
                )}
              </div>

              {visible.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
                  {visible.map((project) => (
                    <ArchiveRow key={project.slug} project={project} onOpen={openDossier} />
                  ))}
                </div>
              ) : (
                <div className="mt-4 rounded-xl border border-[var(--line)] py-12 text-center">
                  <p className="text-[14px] text-[#9a9fa8]">No matching builds found.</p>
                  <Button variant="ghost" size="sm" className="mt-4" onClick={clearFilters}>
                    Reset filters
                  </Button>
                </div>
              )}

              {remaining > 0 && (
                <div className="mt-5 flex justify-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  >
                    <Plus className="size-3.5" aria-hidden="true" />
                    Show {Math.min(PAGE_SIZE, remaining)} more
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <DossierDialog project={selected} onClose={closeDossier} />
    </section>
  );
}

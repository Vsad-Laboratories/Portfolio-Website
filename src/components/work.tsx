"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useLenis } from "lenis/react";
import { ArrowUpRight, ChevronDown, Mail, Search, X } from "lucide-react";

import { ProjectVisual } from "@/components/project-visual";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { mailtoHref } from "@/content/profile";
import {
  featuredProjects,
  projects,
  type Project,
  type ProjectCategory,
} from "@/content/projects";

const FILTERS = ["All", "Systems", "AI", "Security", "Product", "Games"] as const;
type Filter = (typeof FILTERS)[number];

const PAGE_SIZE = 12;

function Dossier({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <Dialog
      open={Boolean(project)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        closeLabel="Close dossier"
        className="dossier"
      >
        {project && (
          <div className="dossier-scroll" data-lenis-prevent>
            <div className="dossier-visual">
              <ProjectVisual
                project={project}
                active
                scope={`dossier-${project.slug}`}
                className="size-full"
              />
            </div>

            <div className="dossier-body">
              <div className="dossier-topline">
                <span>{project.category}</span>
                <span>{project.status}</span>
              </div>

              <DialogTitle className="dossier-title">{project.name}</DialogTitle>
              <DialogDescription className="dossier-tagline">{project.tagline}</DialogDescription>

              <p className="dossier-summary">{project.summary}</p>

              {project.proof && (
                <blockquote className="dossier-proof">
                  <span className="dossier-proof-mark" aria-hidden="true" />
                  <span>{project.proof}</span>
                </blockquote>
              )}

              <div className="dossier-grid">
                <div>
                  <h4 className="dossier-label">Highlights</h4>
                  <ul className="dossier-points">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <div className="dossier-side">
                  <div>
                    <h4 className="dossier-label">Stack</h4>
                    <ul className="dossier-stack">
                      {project.stack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="dossier-label">Links</h4>
                    <div className="dossier-links">
                      {project.links?.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link"
                          data-cursor="VISIT"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight
                            className="text-link-arrow size-3.5"
                            aria-hidden="true"
                          />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ))}
                      <a
                        href={mailtoHref(`Question about ${project.name}`)}
                        className="btn btn-outline btn-sm dossier-cta"
                        data-cursor="MAIL"
                      >
                        <Mail className="size-3.5" aria-hidden="true" />
                        {project.access === "public"
                          ? "Ask about this build"
                          : "Request a walkthrough"}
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

export function WorkSection() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [scrollSlug, setScrollSlug] = useState(featuredProjects[0]?.slug ?? "");
  const [hoverSlug, setHoverSlug] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (selected) lenis.stop();
    else lenis.start();
  }, [selected, lenis]);

  useEffect(() => {
    const root = listRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const rows = Array.from(root.querySelectorAll<HTMLElement>(".work-row"));
    if (rows.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const slug = (entry.target as HTMLElement).dataset.slug;
          if (slug) setScrollSlug(slug);
        }
      },
      { rootMargin: "-44% 0px -44% 0px", threshold: 0 },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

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
      return [project.name, project.tagline, project.summary, project.category, project.status, ...project.stack]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [filter, query]);

  const visible = filtered.slice(0, visibleCount);
  const remaining = filtered.length - visible.length;
  const activeSlug = hoverSlug ?? scrollSlug;
  const activeProject =
    featuredProjects.find((project) => project.slug === activeSlug) ?? featuredProjects[0];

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
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="wrap">
        <div className="work-head">
          <div data-reveal>
            <p className="eyebrow">Work</p>
            <h2 id="work-title" className="h2">
              Built end to end<span className="dot">.</span>
            </h2>
          </div>

          <div
            className="work-head-aside"
            data-reveal
            style={{ "--reveal-delay": "80ms" } as CSSProperties}
          >
            <p className="body-copy">
              Six builds from a catalogue of {projects.length} — compilers and neural systems,
              security tooling and desktop software. Open any row for the full dossier.
            </p>
            <button
              type="button"
              className="archive-toggle"
              aria-expanded={archiveOpen}
              aria-controls="archive"
              onClick={() => setArchiveOpen((open) => !open)}
              data-cursor={archiveOpen ? "CLOSE" : "OPEN"}
            >
              {archiveOpen ? "Hide archive" : `Full archive (${projects.length})`}
              <ChevronDown className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="work-stage"
          data-reveal
          style={{ "--reveal-delay": "130ms" } as CSSProperties}
        >
          <div className="work-list" ref={listRef}>
            {featuredProjects.map((project) => {
              const isActive = activeProject?.slug === project.slug;
              return (
                <button
                  key={project.slug}
                  type="button"
                  className="work-row"
                  data-slug={project.slug}
                  data-active={isActive ? "true" : "false"}
                  aria-haspopup="dialog"
                  onClick={() => openDossier(project)}
                  onMouseEnter={() => setHoverSlug(project.slug)}
                  onMouseLeave={() => setHoverSlug(null)}
                  onFocus={() => setHoverSlug(project.slug)}
                  onBlur={() => setHoverSlug(null)}
                  data-cursor="OPEN"
                >
                  <span className="work-row-visual">
                    <ProjectVisual project={project} active={isActive} scope={`row-${project.slug}`} />
                  </span>
                  <span className="work-row-inner">
                    <span>
                      <span className="work-row-cat">{project.category}</span>
                      <span className="work-row-name">{project.name}</span>
                      <span className="work-row-tagline">{project.tagline}</span>
                    </span>
                    <ArrowUpRight className="work-row-arrow size-5" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>

          {activeProject && (
            <button
              type="button"
              className="work-preview"
              onClick={() => openDossier(activeProject)}
              data-cursor="OPEN"
            >
              <span className="work-preview-visual">
                {featuredProjects.map((project) => (
                  <span
                    key={project.slug}
                    className="work-preview-slide"
                    data-active={activeProject.slug === project.slug ? "true" : "false"}
                  >
                    <ProjectVisual
                      project={project}
                      active={activeProject.slug === project.slug}
                      scope={`preview-${project.slug}`}
                    />
                  </span>
                ))}
              </span>

              <span className="work-preview-body preview-swap" key={activeProject.slug}>
                <span className="work-preview-meta">
                  {activeProject.category} · {activeProject.status}
                </span>
                <span className="work-preview-title">{activeProject.name}</span>
                <span className="work-preview-copy">{activeProject.summary}</span>
                <span className="work-preview-foot">
                  <span className="work-preview-stack">
                    {activeProject.stack.join(" / ")}
                  </span>
                  <span className="work-preview-more">
                    View dossier
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </span>
                </span>
              </span>
            </button>
          )}
        </div>

        <div
          id="archive"
          className="archive-wrap"
          data-open={archiveOpen ? "true" : "false"}
          inert={archiveOpen ? undefined : true}
          aria-hidden={archiveOpen ? undefined : true}
        >
          <div className="archive-inner">
            <div className="archive-panel">
              <div className="archive-toolbar">
                <div
                  className="archive-filters"
                  role="group"
                  aria-label="Filter builds by domain"
                >
                  {FILTERS.map((item) => {
                    const active = filter === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        className="archive-filter"
                        aria-pressed={active}
                        onClick={() => selectFilter(item)}
                      >
                        {item}
                        <span>{counts[item]}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="archive-search">
                  <label htmlFor="archive-search" className="sr-only">
                    Search the project archive
                  </label>
                  <Search className="archive-search-icon size-3.5" aria-hidden="true" />
                  <input
                    id="archive-search"
                    type="search"
                    className="archive-search-input"
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    placeholder="Search builds"
                    autoComplete="off"
                    data-cursor="native"
                  />
                  {query && (
                    <button
                      type="button"
                      className="archive-search-clear"
                      aria-label="Clear search"
                      onClick={() => {
                        setQuery("");
                        setVisibleCount(PAGE_SIZE);
                      }}
                    >
                      <X className="size-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div className="archive-status-row">
                <p aria-live="polite">
                  Showing {visible.length} of {filtered.length}{" "}
                  {filtered.length === 1 ? "build" : "builds"}
                  {filter !== "All" || query.trim() ? " · filtered" : ""}
                </p>
                {(filter !== "All" || query.trim() !== "") && (
                  <button type="button" className="link-button" onClick={clearFilters}>
                    Reset filters
                  </button>
                )}
              </div>

              {visible.length > 0 ? (
                <div className="archive-rows">
                  {visible.map((project) => (
                    <button
                      key={project.slug}
                      type="button"
                      className="archive-row"
                      onClick={() => openDossier(project)}
                      data-cursor="OPEN"
                    >
                      <span className="archive-row-main">
                        <span className="archive-row-name">{project.name}</span>
                        <span className="archive-row-cat">{project.category}</span>
                      </span>
                      <span className="archive-row-tagline">{project.tagline}</span>
                      <ArrowUpRight className="archive-row-arrow size-4" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="archive-empty">
                  <p>No matching builds found.</p>
                  <button type="button" className="link-button mt-4" onClick={clearFilters}>
                    Reset filters
                  </button>
                </div>
              )}

              {remaining > 0 && (
                <div className="archive-more">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  >
                    Show {Math.min(PAGE_SIZE, remaining)} more
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Dossier project={selected} onClose={closeDossier} />
    </section>
  );
}

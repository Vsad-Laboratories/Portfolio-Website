"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Mail, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { ProjectVisual } from "@/components/project-visual";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { SectionHead } from "@/components/ui/section-head";
import { mailtoHref } from "@/content/profile";
import {
  featuredProjects,
  projects,
  type Project,
  type ProjectCategory,
} from "@/content/projects";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "Systems",
  "AI",
  "Security",
  "Product",
  "Games",
];
const PAGE_SIZE = 12;

type Filter = (typeof FILTERS)[number];

export function WorkSection() {
  const reduce = useReducedMotion() ?? false;
  const [selected, setSelected] = useState<Project | null>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>("All");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const triggerRef = useRef<HTMLElement | null>(null);

  const selectFilter = (category: Filter) => {
    setFilter(category);
    setVisibleCount(PAGE_SIZE);
  };

  const updateSearch = (value: string) => {
    setSearch(value);
    setVisibleCount(PAGE_SIZE);
  };

  const counts = useMemo(() => {
    const next: Record<Filter, number> = {
      All: projects.length,
      Systems: 0,
      AI: 0,
      Security: 0,
      Product: 0,
      Games: 0,
    };
    for (const project of projects) {
      next[project.category] += 1;
    }
    return next;
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = filter === "All" || project.category === filter;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        project.name.toLowerCase().includes(query) ||
        project.tagline.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.stack.some((item) => item.toLowerCase().includes(query))
      );
    });
  }, [filter, search]);

  const visible = filtered.slice(0, visibleCount);
  const shown = visible.length;
  const isFiltered = filter !== "All" || search.trim() !== "";
  const status = `Showing ${shown} of ${filtered.length} ${
    filtered.length === 1 ? "build" : "builds"
  }${isFiltered ? " · filtered" : ""}`;

  const openProject = (project: Project, trigger: HTMLElement | null) => {
    triggerRef.current = trigger;
    setSelected(project);
  };

  const resetFilters = () => {
    setFilter("All");
    setSearch("");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <>
      <section id="work" className="section" aria-labelledby="work-title">
        <div className="wrap">
          <SectionHead
            id="work-title"
            index="02"
            label="Selected work"
            title={
              <>
                Built end to end<span className="dot">.</span>
              </>
            }
          >
            Systems I&apos;ve built from first principles — compilers, neural
            networks, security primitives, and desktop tooling that ships.
          </SectionHead>

          <div className="project-grid">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                data={project}
                index={index}
                onOpen={(trigger) => openProject(project, trigger)}
              />
            ))}
          </div>

          <div className="archive-trigger">
            <button
              type="button"
              className="btn btn-secondary"
              aria-expanded={archiveOpen}
              aria-controls={archiveOpen ? "archive" : undefined}
              onClick={() => setArchiveOpen((open) => !open)}
            >
              {archiveOpen
                ? "Hide archive"
                : `Full archive (${projects.length})`}
              <ChevronDown
                className={`size-4 transition-transform duration-200 ${
                  archiveOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          <AnimatePresence initial={false}>
            {archiveOpen && (
              <motion.div
                key="archive"
                id="archive"
                className="archive"
                initial={reduce ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: reduce ? 0 : 0.25, ease: EASE_OUT }}
              >
                <div className="archive-inner">
                  <div className="archive-head">
                    <h3 className="h4">Archive</h3>
                    <p
                      id="archive-status"
                      className="archive-status"
                      role="status"
                      aria-live="polite"
                    >
                      {status}
                    </p>
                  </div>

                  <div className="archive-controls">
                    <div
                      className="archive-filters"
                      role="group"
                      aria-label="Filter builds by domain"
                    >
                      {FILTERS.map((category) => (
                        <button
                          key={category}
                          type="button"
                          className="filter-pill"
                          aria-pressed={filter === category}
                          onClick={() => selectFilter(category)}
                        >
                          {category}
                          <span className="filter-count">{counts[category]}</span>
                        </button>
                      ))}
                    </div>

                    <div className="archive-search">
                      <label htmlFor="archive-search" className="sr-only">
                        Search builds
                      </label>
                      <input
                        id="archive-search"
                        type="search"
                        placeholder="Search builds..."
                        value={search}
                        onChange={(event) => updateSearch(event.target.value)}
                      />
                      {search && (
                        <button
                          type="button"
                          className="archive-search-clear"
                          aria-label="Clear search"
                          onClick={() => updateSearch("")}
                        >
                          <X className="size-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  {visible.length > 0 ? (
                    <div className="archive-list">
                      {visible.map((project) => (
                        <button
                          key={project.slug}
                          type="button"
                          className="archive-row"
                          onClick={(event) =>
                            openProject(project, event.currentTarget)
                          }
                        >
                          <span className="archive-row-index">
                            {String(projects.indexOf(project) + 1).padStart(2, "0")}
                          </span>
                          <span className="archive-row-main">
                            <span className="archive-row-name">{project.name}</span>
                            <span className="archive-row-tagline">
                              {project.tagline}
                            </span>
                          </span>
                          <span className="archive-row-cat">{project.category}</span>
                          <ArrowUpRight
                            className="archive-row-arrow size-4"
                            aria-hidden="true"
                          />
                          <span className="sr-only">Open dossier</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="archive-empty">
                      <p className="body">No matching builds found.</p>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={resetFilters}
                      >
                        Reset filters
                      </button>
                    </div>
                  )}

                  {visibleCount < filtered.length && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm archive-more"
                      onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                    >
                      Show {Math.min(PAGE_SIZE, filtered.length - visibleCount)} more
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent
          className="dossier"
          closeLabel="Close dossier"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            triggerRef.current?.focus();
          }}
        >
          {selected && (
            <div className="dossier-scroll" data-lenis-prevent>
              <div className="dossier-visual">
                <ProjectVisual
                  project={selected}
                  active
                  scope={`dossier-${selected.slug}`}
                />
              </div>

              <div className="dossier-body">
                <div className="dossier-topline">
                  <span>{selected.category}</span>
                  <span className="dossier-topline-sep" aria-hidden="true" />
                  <span className="dossier-status">{selected.status}</span>
                </div>

                <DialogTitle className="dossier-title">{selected.name}</DialogTitle>
                <DialogDescription className="dossier-tagline">
                  {selected.tagline}
                </DialogDescription>

                <p className="dossier-summary">{selected.summary}</p>

                {selected.proof && (
                  <blockquote className="dossier-proof">{selected.proof}</blockquote>
                )}

                <div className="dossier-grid">
                  <div>
                    <h3 className="dossier-label">Highlights</h3>
                    <ul className="dossier-points">
                      {selected.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="dossier-side">
                    <div>
                      <h3 className="dossier-label">Stack</h3>
                      <ul className="dossier-stack">
                        {selected.stack.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="dossier-label">Links</h3>
                      <div className="dossier-links">
                        {selected.links?.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dossier-link"
                          >
                            {link.label}
                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        ))}
                        <a
                          href={mailtoHref(`Question about ${selected.name}`)}
                          className="btn btn-ghost btn-sm -ml-4"
                        >
                          <Mail className="size-4" aria-hidden="true" />
                          Ask about {selected.name}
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
    </>
  );
}

function ProjectCard({
  data,
  index,
  onOpen,
}: {
  data: Project;
  index: number;
  onOpen: (trigger: HTMLElement | null) => void;
}) {
  const reduce = useReducedMotion() ?? false;

  return (
    <motion.article
      className="project-card card card-interactive"
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{
        duration: reduce ? 0 : 0.5,
        delay: reduce ? 0 : index * 0.07,
        ease: EASE_OUT,
      }}
    >
      <div className="project-card-visual">
        <ProjectVisual project={data} active scope={`card-${data.slug}`} />
      </div>

      <div className="project-card-body">
        <div className="project-card-meta">
          <span className="project-card-category">{data.category}</span>
          <span className="project-card-status" title={data.status}>
            {data.status}
          </span>
        </div>

        <h3 className="h4">{data.name}</h3>
        <p className="project-card-tagline">{data.tagline}</p>

        <div className="project-card-foot">
          <span className="min-w-0 truncate">
            {data.stack.slice(0, 2).join(" · ")}
          </span>
          <button
            type="button"
            className="project-card-cta"
            aria-label={`Open dossier for ${data.name}`}
            onClick={(event) => onOpen(event.currentTarget)}
          >
            Dossier
            <ArrowUpRight className="cta-arrow size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

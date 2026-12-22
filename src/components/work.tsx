"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { ProjectDossier } from "@/components/project-dossier";
import { ProjectVisual } from "@/components/project-visual";
import { SectionHead } from "@/components/ui/section-head";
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>("All");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const triggerRef = useRef<HTMLElement | null>(null);
  const desktopRowsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const scrollIndexRef = useRef(0);
  const manualScrollLockRef = useRef<number | null>(null);

  const active = featuredProjects[activeIndex] ?? featuredProjects[0];

  // Explicit selections (ticks, hover, focus) hold until the page actually scrolls.
  const selectManual = (index: number) => {
    manualScrollLockRef.current = window.scrollY;
    setActiveIndex(index);
  };

  // Scroll-synced stage: the row crossing the viewport center drives the preview.
  useEffect(() => {
    const rows = desktopRowsRef.current.filter(
      (element): element is HTMLButtonElement => element !== null,
    );
    if (rows.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (Number.isFinite(index)) {
            scrollIndexRef.current = index;
            if (manualScrollLockRef.current !== null) continue;
            setActiveIndex(index);
          }
        }
      },
      { rootMargin: "-44% 0px -46% 0px", threshold: 0 },
    );

    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const releaseLock = () => {
      if (
        manualScrollLockRef.current !== null &&
        Math.abs(window.scrollY - manualScrollLockRef.current) > 8
      ) {
        manualScrollLockRef.current = null;
      }
    };
    window.addEventListener("scroll", releaseLock, { passive: true });
    return () => window.removeEventListener("scroll", releaseLock);
  }, []);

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
      <section id="work" className="section work-section" aria-labelledby="work-title">
        <div className="wrap">
          <SectionHead
            id="work-title"
            index="02"
            label="Selected work"
            meta={`${String(featuredProjects.length).padStart(2, "0")} featured · ${projects.length} in archive`}
            title={
              <>
                Built end to <em className="serif">end</em>
                <span className="dot">.</span>
              </>
            }
          >
            Systems I&apos;ve built from first principles — compilers, neural
            networks, security primitives, and desktop tooling that ships.
          </SectionHead>

          <div className="work-stage">
            <div className="work-stage-sticky">
              <article className="stage-card instrument">
                <div className="stage-topbar">
                  <span className="stage-fig">Fig. 02 / Selected work</span>
                  <span className="stage-progress-count">
                    {String(activeIndex + 1).padStart(2, "0")}{" "}
                    <span aria-hidden="true">/</span>{" "}
                    {String(featuredProjects.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="stage-visual">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active.slug}
                      className="stage-visual-inner"
                      initial={reduce ? false : { opacity: 0, scale: 1.015 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.32, ease: EASE_OUT }}
                    >
                      <ProjectVisual
                        project={active}
                        active
                        scope={`stage-${active.slug}`}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="stage-info">
                  <div className="stage-meta">
                    <span className="stage-cat">{active.category}</span>
                    <span className="stage-status">{active.status}</span>
                  </div>
                  <h3 className="stage-title">{active.name}</h3>
                  <p className="stage-tagline">{active.tagline}</p>
                  <ul className="stage-stack" aria-label="Stack">
                    {active.stack.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="stage-foot">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm stage-open"
                      onClick={(event) => openProject(active, event.currentTarget)}
                    >
                      Open dossier
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </button>

                    <div
                      className="stage-ticks"
                      role="group"
                      aria-label="Preview featured builds"
                    >
                      {featuredProjects.map((project, index) => (
                        <button
                          key={project.slug}
                          type="button"
                          className="stage-tick"
                          data-active={index === activeIndex}
                          aria-label={`Preview ${project.name}`}
                          aria-pressed={index === activeIndex}
                          onClick={() => selectManual(index)}
                        >
                          <span aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </div>

            <div
              className="work-rows"
              onPointerLeave={() => {
                manualScrollLockRef.current = null;
                setActiveIndex(scrollIndexRef.current);
              }}
            >
              {featuredProjects.map((project, index) => (
                <button
                  key={project.slug}
                  type="button"
                  className="work-row"
                  data-active={index === activeIndex}
                  data-index={index}
                  ref={(element) => {
                    desktopRowsRef.current[index] = element;
                  }}
                  onMouseEnter={() => selectManual(index)}
                  onFocus={() => selectManual(index)}
                  onClick={(event) => openProject(project, event.currentTarget)}
                >
                  <span className="work-row-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="work-row-body">
                    <span className="work-row-meta">
                      <span className="work-row-cat">{project.category}</span>
                      <span className="work-row-status">{project.status}</span>
                    </span>
                    <span className="work-row-name">{project.name}</span>
                    <span className="work-row-tagline">{project.tagline}</span>
                    <span className="work-row-stack">
                      {project.stack.slice(0, 3).join(" · ")}
                    </span>
                    <span className="sr-only">
                      Open dossier for {project.name}
                    </span>
                  </span>
                  <span className="work-row-arrow" aria-hidden="true">
                    <ArrowUpRight className="size-4" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="work-mobile">
            {featuredProjects.map((project, index) => (
              <motion.article
                key={project.slug}
                className="work-mobile-card instrument"
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{
                  duration: reduce ? 0 : 0.5,
                  delay: reduce ? 0 : index * 0.05,
                  ease: EASE_OUT,
                }}
              >
                <div className="work-mobile-visual">
                  <ProjectVisual
                    project={project}
                    active
                    scope={`mobile-${project.slug}`}
                  />
                </div>
                <div className="work-mobile-body">
                  <div className="work-mobile-meta">
                    <span className="work-row-cat">{project.category}</span>
                    <span className="work-row-status">{project.status}</span>
                  </div>
                  <h3 className="h3 work-mobile-title">{project.name}</h3>
                  <p className="work-mobile-tagline">{project.tagline}</p>
                  <div className="work-mobile-foot">
                    <span className="work-mobile-stack">
                      {project.stack.slice(0, 2).join(" · ")}
                    </span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={(event) =>
                        openProject(project, event.currentTarget)
                      }
                    >
                      Dossier
                      <span className="sr-only">
                        {" "}
                        Open dossier for {project.name}
                      </span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="archive-trigger">
            <button
              type="button"
              className="archive-toggle"
              aria-expanded={archiveOpen}
              aria-controls={archiveOpen ? "archive" : undefined}
              onClick={() => setArchiveOpen((open) => !open)}
            >
              <span className="archive-toggle-text">
                <span className="archive-toggle-label">
                  {archiveOpen
                    ? "Hide archive"
                    : `Full archive (${projects.length})`}
                </span>
                <span className="archive-toggle-note">
                  Every build in the lab index — filter, search, open dossier
                </span>
              </span>
              <ChevronDown
                className={`archive-toggle-icon size-5 ${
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
                    <h3 className="h3">Archive</h3>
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
                          <span className="sr-only">
                            Open dossier for {project.name}
                          </span>
                          <ArrowUpRight
                            className="archive-row-arrow size-4"
                            aria-hidden="true"
                          />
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

      <ProjectDossier
        project={selected}
        onClose={() => setSelected(null)}
        onNavigate={(project) => setSelected(project)}
        restoreFocus={() => triggerRef.current?.focus()}
      />
    </>
  );
}

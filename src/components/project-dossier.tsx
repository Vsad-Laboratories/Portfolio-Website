"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { ProjectVisual } from "@/components/project-visual";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { mailtoHref } from "@/content/profile";
import { projects, type Project } from "@/content/projects";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ProjectDossier({
  project,
  onClose,
  onNavigate,
  restoreFocus,
}: {
  project: Project | null;
  onClose: () => void;
  onNavigate: (project: Project) => void;
  restoreFocus: () => void;
}) {
  const reduce = useReducedMotion() ?? false;
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (project) {
      scrollRef.current?.scrollTo({ top: 0 });
    }
  }, [project]);

  const index = project ? projects.findIndex((item) => item.slug === project.slug) : -1;
  const total = projects.length;
  const previous =
    index >= 0 ? projects[(index - 1 + total) % total] : null;
  const next = index >= 0 ? projects[(index + 1) % total] : null;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!project || event.altKey || event.metaKey || event.ctrlKey) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest("a, input, textarea, select")) return;
    if (event.key === "ArrowRight" && next) {
      event.preventDefault();
      onNavigate(next);
    } else if (event.key === "ArrowLeft" && previous) {
      event.preventDefault();
      onNavigate(previous);
    }
  };

  return (
    <Dialog
      open={project !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        className="dossier"
        closeLabel="Close dossier"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          restoreFocus();
        }}
        onKeyDown={handleKeyDown}
      >
        {project && (
          <div ref={scrollRef} className="dossier-scroll" data-lenis-prevent>
            <div className="dossier-visual">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={project.slug}
                  className="dossier-visual-inner"
                  initial={reduce ? false : { opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.3, ease: EASE_OUT }}
                >
                  <ProjectVisual
                    project={project}
                    active
                    scope={`dossier-${project.slug}`}
                  />
                </motion.div>
              </AnimatePresence>
              <span className="dossier-visual-tag" aria-hidden="true">
                Dossier / {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="dossier-body">
              <div className="dossier-topline">
                <span>{project.category}</span>
                <span className="dossier-topline-sep" aria-hidden="true" />
                <span className="dossier-status">{project.status}</span>
                <span className="dossier-index">
                  {String(index + 1).padStart(2, "0")} / {total}
                </span>
              </div>

              <DialogTitle className="dossier-title">{project.name}</DialogTitle>
              <DialogDescription className="dossier-tagline">
                {project.tagline}
              </DialogDescription>

              <p className="dossier-summary">{project.summary}</p>

              {project.proof && (
                <blockquote className="dossier-proof">{project.proof}</blockquote>
              )}

              <div className="dossier-grid">
                <div>
                  <h3 className="dossier-label">Highlights</h3>
                  <ul className="dossier-points">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <div className="dossier-side">
                  <div>
                    <h3 className="dossier-label">Stack</h3>
                    <ul className="dossier-stack">
                      {project.stack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="dossier-label">Links</h3>
                    <div className="dossier-links">
                      {project.links?.map((link) => (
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
                        href={mailtoHref(`Question about ${project.name}`)}
                        className="dossier-link dossier-ask"
                      >
                        <Mail className="size-3.5" aria-hidden="true" />
                        Ask about {project.name}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <nav className="dossier-nav" aria-label="Browse dossiers">
                {previous && (
                  <button
                    type="button"
                    className="dossier-nav-btn dossier-nav-prev"
                    onClick={() => onNavigate(previous)}
                  >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                    <span>
                      <em>Previous</em>
                      {previous.name}
                    </span>
                  </button>
                )}
                <span className="dossier-nav-count" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
                {next && (
                  <button
                    type="button"
                    className="dossier-nav-btn dossier-nav-next"
                    onClick={() => onNavigate(next)}
                  >
                    <span>
                      <em>Next</em>
                      {next.name}
                    </span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                )}
              </nav>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

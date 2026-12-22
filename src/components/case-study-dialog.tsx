"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail } from "lucide-react";

import { ProjectVisual } from "@/components/project-visual";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { mailtoHref } from "@/content/profile";
import { selectedProjects, type Project } from "@/content/projects";

export function CaseStudyDialog({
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
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (project) {
      scrollRef.current?.scrollTo({ top: 0 });
    }
  }, [project]);

  const index = project
    ? selectedProjects.findIndex((item) => item.slug === project.slug)
    : -1;
  const total = selectedProjects.length;
  const previous = index >= 0 ? selectedProjects[(index - 1 + total) % total] : null;
  const next = index >= 0 ? selectedProjects[(index + 1) % total] : null;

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
        className="case-dialog"
        closeLabel="Close case study"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          restoreFocus();
        }}
        onKeyDown={handleKeyDown}
      >
        {project && (
          <div ref={scrollRef} className="case-scroll">
            <div key={project.slug} className="case-visual">
              <ProjectVisual project={project} scope={`case-${project.slug}`} />
            </div>

            <div className="case-body">
              <p className="case-meta">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.status}</span>
                <span className="case-index">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
              </p>

              <DialogTitle className="case-title">{project.name}</DialogTitle>
              <DialogDescription className="case-tagline">
                {project.tagline}
              </DialogDescription>

              <p className="case-summary">{project.summary}</p>

              {project.proof && (
                <p className="case-proof">
                  <span className="case-proof-label">Why it holds</span>
                  {project.proof}
                </p>
              )}

              <div className="case-grid">
                <section>
                  <h3 className="case-label">Highlights</h3>
                  <ul className="case-points">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </section>

                <div className="case-side">
                  <section>
                    <h3 className="case-label">Stack</h3>
                    <ul className="case-stack">
                      {project.stack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h3 className="case-label">Links</h3>
                    <div className="case-links">
                      {project.links?.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="case-link"
                        >
                          {link.label}
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ))}
                      <a
                        href={mailtoHref(`Question about ${project.name}`)}
                        className="case-link case-ask"
                      >
                        <Mail className="size-3.5" aria-hidden="true" />
                        Ask about {project.name}
                      </a>
                    </div>
                  </section>
                </div>
              </div>

              <nav className="case-nav" aria-label="Browse case studies">
                <button
                  type="button"
                  className="case-nav-btn case-nav-prev"
                  aria-label={`Previous case study: ${previous?.name}`}
                  onClick={() => previous && onNavigate(previous)}
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  <span>
                    <em>Previous</em>
                    {previous?.name}
                  </span>
                </button>
                <span className="case-nav-count" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="case-nav-btn case-nav-next"
                  aria-label={`Next case study: ${next?.name}`}
                  onClick={() => next && onNavigate(next)}
                >
                  <span>
                    <em>Next</em>
                    {next?.name}
                  </span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </nav>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

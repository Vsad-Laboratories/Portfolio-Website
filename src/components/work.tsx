"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { CaseStudyDialog } from "@/components/case-study-dialog";
import { ProjectVisual } from "@/components/project-visual";
import { SectionHead } from "@/components/ui/section-head";
import {
  featuredProjects,
  moreProjects,
  selectedProjects,
  type Project,
} from "@/content/projects";

function projectNumber(project: Project) {
  return String(selectedProjects.findIndex((item) => item.slug === project.slug) + 1).padStart(2, "0");
}

export function WorkSection() {
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openProject = (project: Project, trigger: HTMLElement | null) => {
    triggerRef.current = trigger;
    setSelected(project);
  };

  return (
    <>
      <section id="work" className="section work-section" aria-labelledby="work-title">
        <div className="wrap">
          <SectionHead
            id="work-title"
            index="01"
            label="Selected work"
            title={
              <>
                Built end to end<span className="accent">.</span>
              </>
            }
          >
            Four systems shown in full, plus two more from the lab. Every one
            designed, implemented, and tested — not just sketched.
          </SectionHead>

          <div className="work-grid">
            {featuredProjects.map((project) => (
              <article
                key={project.slug}
                id={`work-${project.slug}`}
                className="project-card"
              >
                <div className="project-card-visual">
                  <ProjectVisual project={project} scope={`card-${project.slug}`} />
                </div>
                <div className="project-card-body">
                  <p className="project-meta">
                    <span className="project-num">{projectNumber(project)}</span>
                    <span>{project.category}</span>
                    <span className="project-status">{project.status}</span>
                  </p>
                  <h3 className="project-title">{project.name}</h3>
                  <p className="project-tagline">{project.tagline}</p>
                  <div className="project-foot">
                    <p className="project-stack">
                      {project.stack.slice(0, 3).join(" · ")}
                    </p>
                    <button
                      type="button"
                      className="card-action"
                      aria-label={`Read case study: ${project.name}`}
                      onClick={(event) => openProject(project, event.currentTarget)}
                    >
                      Read case study
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="also">
            <div className="also-head">
              <h3 className="also-title">Also selected</h3>
              <p className="also-note">Two more from the lab</p>
            </div>
            <ul className="also-list">
              {moreProjects.map((project) => (
                <li
                  key={project.slug}
                  id={`work-${project.slug}`}
                  className="also-item"
                >
                  <span className="also-num">{projectNumber(project)}</span>
                  <div className="also-main">
                    <p className="project-meta">
                      <span>{project.category}</span>
                      <span>{project.field}</span>
                    </p>
                    <h4 className="also-name">{project.name}</h4>
                    <p className="also-tagline">{project.tagline}</p>
                  </div>
                  <p className="also-stack">
                    {project.stack.slice(0, 3).join(" · ")}
                  </p>
                  <button
                    type="button"
                    className="card-action"
                    aria-label={`Read case study: ${project.name}`}
                    onClick={(event) => openProject(project, event.currentTarget)}
                  >
                    Read case study
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CaseStudyDialog
        project={selected}
        onClose={() => setSelected(null)}
        onNavigate={(project) => setSelected(project)}
        restoreFocus={() => triggerRef.current?.focus()}
      />
    </>
  );
}

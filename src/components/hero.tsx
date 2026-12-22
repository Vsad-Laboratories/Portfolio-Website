import type { CSSProperties } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { featuredProjects } from "@/content/projects";
import { mailtoHref, profile } from "@/content/profile";

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-wrap">
        <div className="hero-grid">
          <div className="hero-main">
            <p
              className="kicker hero-reveal"
              style={{ "--reveal-delay": "40ms" } as CSSProperties}
            >
              <span className="kicker-mark" aria-hidden="true" />
              VsadLabs · Independent R&amp;D
            </p>

            <h1
              id="hero-title"
              className="hero-title hero-reveal"
              style={{ "--reveal-delay": "120ms" } as CSSProperties}
            >
              Hard parts,
              <br />
              built right<span className="accent">.</span>
            </h1>

            <p
              className="hero-lede hero-reveal"
              style={{ "--reveal-delay": "210ms" } as CSSProperties}
            >
              Independent systems builder and owner of VSAD. I design and ship
              compilers, native Rust tools, security software, and neural
              systems — from first principles to working build.
            </p>

            <div
              className="hero-actions hero-reveal"
              style={{ "--reveal-delay": "300ms" } as CSSProperties}
            >
              <a href="#work" className="btn btn-primary btn-lg">
                See selected work
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-secondary btn-lg">
                Start a conversation
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            <p
              className="hero-status hero-reveal"
              style={{ "--reveal-delay": "370ms" } as CSSProperties}
            >
              <span className="status-dot" aria-hidden="true" />
              <span>
                Currently building <strong>Sloter</strong> — a systems language
                and compiler.
              </span>
            </p>
          </div>

          <aside
            className="hero-index hero-reveal"
            aria-label="Selected work"
            style={{ "--reveal-delay": "260ms" } as CSSProperties}
          >
            <p className="eyebrow">
              <span>Selected work</span>
            </p>
            <ol className="hero-index-list">
              {featuredProjects.map((project, index) => (
                <li key={project.slug}>
                  <a href={`#work-${project.slug}`} className="hero-index-link">
                    <span className="hero-index-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="hero-index-body">
                      <span className="hero-index-name">{project.name}</span>
                      <span className="hero-index-field">{project.field}</span>
                    </span>
                    <ArrowUpRight
                      className="hero-index-arrow size-4"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <div
          className="hero-foot hero-reveal"
          style={{ "--reveal-delay": "440ms" } as CSSProperties}
        >
          <div className="hero-fact">
            <span className="label">Focus</span>
            <span>Compilers · Rust systems · Security · Neural systems</span>
          </div>
          <div className="hero-fact">
            <span className="label">Practice</span>
            <span>Independent, end to end — spec to shipped build</span>
          </div>
          <div className="hero-fact">
            <span className="label">Contact</span>
            <a href={mailtoHref("Inquiry for VsadLabs")}>{profile.email}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

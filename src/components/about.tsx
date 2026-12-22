import { ArrowUpRight } from "lucide-react";

import { BrandIcon } from "@/components/brand-icon";
import { SectionHead } from "@/components/ui/section-head";
import { allLinks, profile } from "@/content/profile";

export function AboutSection() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="wrap">
        <SectionHead
          id="about-title"
          index="02"
          label="About"
          title={
            <>
              The builder behind VsadLabs<span className="accent">.</span>
            </>
          }
        >
          VsadLabs is the handle; VSAD — Vortex Systems and Defenses — is the
          lab. One person, full ownership, from first principles to finished
          build.
        </SectionHead>

        <div className="about-grid">
          <div className="about-story">
            <p className="about-lede">
              I&apos;m a self-taught systems builder. I break problems down to
              constraints, failure modes, and incentives before choosing tools —
              and I&apos;d rather delete code than add it.
            </p>
            <p>
              VSAD spans compilers, native Rust tooling, security software,
              neural systems, and desktop products. Some of the work is public
              and running; some is private research. All of it is designed,
              built, tested, and documented by me.
            </p>

            <blockquote className="about-quote">
              <p>
                &ldquo;If I cannot explain why it works, I do not trust it
                yet.&rdquo;
              </p>
              <cite>Operating principle</cite>
            </blockquote>
          </div>

          <aside className="about-facts" aria-label="Profile">
            <dl className="facts-list">
              <div className="facts-row">
                <dt>Role</dt>
                <dd>Independent systems builder · Owner, VSAD</dd>
              </div>
              <div className="facts-row">
                <dt>Focus</dt>
                <dd>
                  Language &amp; compiler design, Rust systems, security,
                  neural systems
                </dd>
              </div>
              <div className="facts-row">
                <dt>Currently</dt>
                <dd>
                  <span className="status-dot" aria-hidden="true" />
                  Building Sloter — active development
                </dd>
              </div>
              <div className="facts-row">
                <dt>Practice</dt>
                <dd>Spec → smallest real slice → tests → shipped build</dd>
              </div>
            </dl>

            <div className="about-links">
              <p className="label">Elsewhere</p>
              <ul className="about-link-list">
                {allLinks.map((link) => (
                  <li key={link.key}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="about-link"
                    >
                      <span className="about-link-main">
                        <BrandIcon name={link.key} className="size-4" />
                        <span>{link.label}</span>
                      </span>
                      <span className="about-link-handle">
                        {link.handle}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="about-note">
                Direct line:{" "}
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

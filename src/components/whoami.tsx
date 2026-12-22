"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Mail } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { BrandGlyph } from "@/components/brand-glyph";
import { SiteButton } from "@/components/ui/button";
import { mailtoHref, profile } from "@/content/profile";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const FOCUS_AREAS = [
  {
    label: "Compilers & interpreters",
    desc: "Language design, parser architecture, type systems, and code generation.",
  },
  {
    label: "AI & neural systems",
    desc: "Spiking networks, agent orchestration, and evaluation that measures results.",
  },
  {
    label: "Security software",
    desc: "Redaction, network intelligence, and threat models built for real failure modes.",
  },
  {
    label: "Desktop & systems tools",
    desc: "Native Rust and Qt tooling that carries the engineering to the people using it.",
  },
];

const BUILDS = [
  { name: "Sloter", cat: "Systems", desc: "Custom systems language & compiler" },
  { name: "VAM", cat: "Utilities", desc: "Native Rust toolkit for Arch Linux" },
  { name: "Party Panic", cat: "Games", desc: "Round-based Roblox party royale" },
  { name: "PII Redaction Suite", cat: "Security", desc: "Privacy-first data redaction" },
];

export function WhoAmISection() {
  const [expanded, setExpanded] = useState(false);
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded]);

  return (
    <section id="who-am-i" className="section whoami-section" aria-labelledby="whoami-title">
      <div className="wrap">
        <div className="whoami-grid">
          <motion.div
            className="whoami-copy"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
          >
            <div>
              <p className="eyebrow">
                <span className="eyebrow-index">01</span>
                <span className="eyebrow-line" aria-hidden="true" />
                <span>Who I am</span>
              </p>
              <h2 id="whoami-title" className="h2 whoami-title">
                The builder behind <em className="serif">VSAD</em>
                <span className="dot">.</span>
              </h2>
            </div>

            <p className="body-lg whoami-lede">
              Independent systems builder and owner of VSAD. I engineer the tools I
              wish I had — compilers, native Rust tooling, secure distributed
              systems, and reasoning engines that treat constraints as features,
              not friction.
            </p>

            <blockquote className="whoami-quote">
              <p>
                &ldquo;If I cannot explain why it works, I do not trust it
                yet.&rdquo;
              </p>
              <cite>Operating principle</cite>
            </blockquote>

            <div className="whoami-now">
              <span className="now-label">
                <span className="status-dot status-dot-sm" aria-hidden="true" />
                Now
              </span>
              <p>
                Active development on <strong>Sloter</strong> — a systems language
                built to read like English and run like C++.
              </p>
            </div>

            <div className="whoami-actions">
              <SiteButton
                href={mailtoHref("Inquiry for VsadLabs")}
                variant="primary"
              >
                <Mail className="size-4" aria-hidden="true" />
                Get in touch
              </SiteButton>

              <SiteButton
                variant="secondary"
                aria-expanded={expanded}
                aria-controls="bio-panel"
                onClick={() => setExpanded((value) => !value)}
              >
                {expanded ? "Show less" : "Read full bio"}
                <ChevronDown
                  className={`size-4 transition-transform duration-200 ${
                    expanded ? "-rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </SiteButton>
            </div>
          </motion.div>

          <motion.div
            id="bio-panel"
            className="operator instrument"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.55, ease: EASE_OUT, delay: reduce ? 0 : 0.12 }}
          >
            <div className="operator-top">
              <span className="operator-id">
                Operator file <span aria-hidden="true">/</span> 01
              </span>
              <span className="status-pill">
                <span className="status-dot status-dot-sm" aria-hidden="true" />
                Active
              </span>
            </div>

            <div className="operator-identity">
              <div className="operator-seal" aria-hidden="true">
                <span className="operator-seal-ring" />
                <BrandGlyph className="size-10" />
              </div>
              <div>
                <p className="operator-name">VsadLabs</p>
                <p className="operator-role">
                  Independent systems builder · Owner, VSAD
                </p>
              </div>
            </div>

            <div className="operator-rule" aria-hidden="true" />

            <div className="operator-body">
              <AnimatePresence mode="wait" initial={false}>
                {expanded ? (
                  <motion.div
                    key="bio"
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: reduce ? 0 : 0.25, ease: EASE_OUT }}
                    className="operator-panel"
                  >
                    <div>
                      <h3 className="column-title">Profile</h3>
                      <div className="bio-prose">
                        <p>
                          VsadLabs is the handle; <strong>Owner of VSAD</strong> is
                          the role. I am a self-taught builder who breaks problems
                          down to constraints, physics, and incentives before
                          touching a tool. If I cannot explain why it works, I do
                          not trust it yet.
                        </p>
                        <p>
                          I do not wait for a roadmap, team, or budget. I start with
                          the smallest working thing and pull the rope — then keep
                          tightening until the result is explicit, fast, and
                          difficult to break.
                        </p>
                        <p>
                          VSAD is a one-person R&amp;D lab spanning compilers,
                          neural systems, security software, embedded work, and
                          desktop tools. Some divisions are research doctrine; some
                          are running code. All of it is mine.
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="column-title">Selected builds</h3>
                      <div className="selected-builds">
                        {BUILDS.map((build, index) => (
                          <div key={build.name} className="build-card">
                            <span className="build-index">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="caption">{build.cat}</span>
                            <h4 className="build-name">{build.name}</h4>
                            <p className="build-desc">{build.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <a
                      href={mailtoHref("Inquiry for VsadLabs")}
                      className="operator-email"
                    >
                      {profile.email}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </motion.div>
                ) : (
                  <motion.div
                    key="focus"
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: reduce ? 0 : 0.25, ease: EASE_OUT }}
                  >
                    <div className="operator-section-head">
                      <h3 className="column-title">Technical focus</h3>
                      <span className="operator-meta">04 areas</span>
                    </div>
                    <ul className="focus-list">
                      {FOCUS_AREAS.map((area, index) => (
                        <li key={area.label} className="focus-item">
                          <span className="focus-index">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <span className="focus-label">{area.label}</span>
                            <p className="focus-desc">{area.desc}</p>
                          </div>
                          <span className="focus-mark" aria-hidden="true" />
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

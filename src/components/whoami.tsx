"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Mail } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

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
    <section id="who-am-i" className="section" aria-labelledby="whoami-title">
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
                <span>01</span>
                <span className="eyebrow-slash" aria-hidden="true">
                  /
                </span>
                <span>Who I am</span>
              </p>
              <h2 id="whoami-title" className="h2 mt-4">
                VsadLabs<span className="dot">.</span>
              </h2>
            </div>

            <p className="body-lg">
              Independent systems builder and owner of VSAD. I engineer the tools I
              wish I had — compilers, native Rust tooling, secure distributed
              systems, and reasoning engines that treat constraints as features,
              not friction.
            </p>

            <div className="flex flex-wrap gap-3">
              <SiteButton
                href={mailtoHref("Inquiry for VsadLabs")}
                variant="secondary"
              >
                <Mail className="size-4" aria-hidden="true" />
                Get in touch
              </SiteButton>

              <SiteButton
                variant="ghost"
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
            className="whoami-panel"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.55, ease: EASE_OUT, delay: reduce ? 0 : 0.12 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {expanded ? (
                <motion.div
                  key="bio"
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reduce ? 0 : 0.25, ease: EASE_OUT }}
                  className="flex flex-col gap-5"
                >
                  <div>
                    <h3 className="column-title">Profile</h3>
                    <div className="bio-prose">
                      <p>
                        VsadLabs is the handle; <strong>Owner of VSAD</strong> is the
                        role. I am a self-taught builder who breaks problems down to
                        constraints, physics, and incentives before touching a tool.
                        If I cannot explain why it works, I do not trust it yet.
                      </p>
                      <p>
                        I do not wait for a roadmap, team, or budget. I start with
                        the smallest working thing and pull the rope — then keep
                        tightening until the result is explicit, fast, and difficult
                        to break.
                      </p>
                      <p>
                        VSAD is a one-person R&amp;D lab spanning compilers, neural
                        systems, security software, embedded work, and desktop tools.
                        Some divisions are research doctrine; some are running code.
                        All of it is mine.
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="column-title">Selected builds</h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {BUILDS.map((build) => (
                        <div key={build.name} className="card p-4">
                          <span className="caption">{build.cat}</span>
                          <h4 className="h4 mt-1.5">{build.name}</h4>
                          <p className="small mt-1.5">{build.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href={mailtoHref("Inquiry for VsadLabs")}
                    className="link inline-flex items-center gap-1.5 self-start text-sm"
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
                  <h3 className="column-title">Technical focus</h3>
                  <ul className="focus-list">
                    {FOCUS_AREAS.map((area) => (
                      <li key={area.label} className="focus-item">
                        <span className="focus-dot" aria-hidden="true" />
                        <div>
                          <span className="focus-label">{area.label}</span>
                          <p className="focus-desc">{area.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

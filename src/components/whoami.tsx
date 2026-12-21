"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { profile } from "@/content/profile";

export function WhoAmISection() {
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen(!open);

  return (
    <section id="who-am-i" className="section">
      <div className="wrap">
        <div className="whoami-head" style={{ borderBottom: "1px solid var(--line-soft)", paddingBottom: "2rem", marginBottom: "2rem" }}>
          <p className="eyebrow">Who I Am</p>
          <h2 className="h2" style={{ fontFamily: '"Archivo", system-ui, sans-serif', letterSpacing: '-0.02em' }}>
            VsadLabs — Owner of VSAD
          </h2>
          <div className="whoami-actions" style={{ marginTop: "1rem", justifyContent: "flex-end" }}>
            <button
              type="button"
              onClick={toggle}
              className="btn btn-ghost btn-sm"
              style={{ fontFamily: '"Archivo", system-ui, sans-serif', fontSize: "0.875rem", color: "var(--verdigris)" }}
              aria-label="Read bio section"
            >
              Bio
              <ArrowUpRight className="size-3" style={{ color: "var(--verdigris)" }} aria-hidden="true" />
            </button>
          </div>
        </div>

        {open && (
          <div className="whoami-content" style={{ fontFamily: '"Archivo", system-ui, sans-serif', lineHeight: 1.6 }}>
            <p>
              **VsadLabs** is the handle. **Owner of VSAD** is the role. A self-taught builder,
              systems thinker, and founder-at-large of my own universe.
            </p>
            <p>
              - **First-principles thinker.** I break problems down to constraints, physics, and
                incentives before I touch a tool. If I can't explain *why* it works, I don't trust
                it yet.
            </p>
            <p>
              - **High-agency.** I don't wait for a roadmap, a team, or a budget. I start with the
                smallest working thing and pull the rope.
            </p>
            <p>
              - **Systems-obsessed.** I don't want a feature; I want the machine that produces
                features. My vault, my divisions, my coding rules, and my projects are all designed
                as systems that compound.
            </p>
            <p>
              - **Disciplined and self-improving.** My days run on written routines, morning
                training, tracked goals, and reviews. I treat myself as a system worth optimizing.
            </p>
            <p>
              - **Direct and allergic to fluff.** No small talk, no corporate padding, no
                "synergy." Say the problem, show the evidence, ship the fix.
            </p>
            <p>
              - **Private by default.** "Build in silence. Let the empire speak." I prefer the
                work to announce itself.
            </p>
            <p>
              - **Ethics with a spine.** I've dropped ideas that crossed my lines and rebuilt them
                clean (ProveX went from a gambling-shaped idea to a skill-based, proof-before-payout
                competition platform). I'd rather lose a shortcut than hide a compromise.
            </p>
            <p>
              - **Playful in the raw notes, sharp in the output.** I use military codenames,
                empire metaphors, emojis, and short-form slang when I'm thinking out loud; I
                tighten up when the stakes are real.
            </p>
            <h3 className="sub-headline" style={{ margin: "2rem 0 1rem 0" }}>
              What I've Built
            </h3>
            <p>
              I run VSAD as a one-person R&D lab with 15 divisions across aerospace, defense
              tech, AI, cybersecurity, robotics, propulsion, SaaS, and crypto. Some divisions are
              doctrine and research; some are running code. All of it is mine.
            </p>
            <p>
              **Public work** includes: Sloter (custom systems language & compiler backend), VAM
              (native Rust utility platform for Arch Linux), Party Panic (Roblox party royale in
              Luau), SkyTrace (paper-airplane flight tracker), and PII Redaction Suite (Cloudflare
              Workers API for privacy).
            </p>
            <p>
              **Skill Set**: Rust, Python, C/C++ (embedded/Arduino/Win32), TypeScript/JavaScript,
              Luau, SQL, Bash, Sloter (author/designer). Frontend: React, Next.js, Svelte, Vite,
              Tailwind, Three.js. Backend/APIs: Node.js, Express, FastAPI, Flask, Django, REST,
              WebSockets, Zod. Data: PostgreSQL, SQLite, Redis, MongoDB, MySQL. DevOps/OS: Linux,
              Arch Linux, Docker, GitHub Actions, Nginx, Git, CMake.
            </p>
            <p>
              **AI Tools**: I use AI heavily as fast iterators, researchers, and reviewers — not
              as my author. I own the architecture, the constraints, the decisions, and the final
              line of code. Tools: Zed, OpenCode, ChatGPT, Claude, Perplexity, Kilo Code, Jules,
              Cursor, Google Stitch/Figma Make, NotebookLM, Manus, Meshy/Tripo/Hunyuan 3D.
            </p>
            <p>
              **Writing philosophy**: I don't "vibe code" my way to a product. I architect,
              constrain, implement, verify, then delete. My default is to write the design and
              constraints myself, then use AI to accelerate the typing, explore options, and review
              my blind spots. If an AI suggestion doesn't fit the architecture, it gets rewritten
              or deleted. The final code is mine.
            </p>
            <div style={{ marginTop: "2rem", paddingTop: "1rem", borderTop: "1px solid var(--line-soft)" }}>
              <p style={{ fontWeight: 500, marginBottom: "1rem" }}>
                Contact me at{" "}
                <a href={`mailto:${profile.github.handle}`} className="text-link" style={{ color: "var(--verdigris)" }}>
                  vsad.pvt@gmail.com
                </a>
              </p>
              <p>
                I'm available for trial problems, system architecture, compiler design, AI agent
                orchestration, or any hard technical challenge where first-principles engineering
                and clear decision-making matter.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
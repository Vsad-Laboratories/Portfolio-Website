"use client";

import { whoamiData } from "@/content/whoami-impl";

export function WhoAmISection() {
  return (
    <section id="who-am-i" className="section who-am-i-section">
      <div className="wrap">
        <div className="who-am-i-grid">
          {/* Left: Personal narrative */}
          <div className="who-am-i-left">
            <div className="who-am-i-avatar">
              <svg
                viewBox="0 0 200 200"
                fill="none"
                stroke="var(--verdigris)"
                strokeWidth={20}
                aria-hidden="true"
              >
                <circle cx="100" cy="100" r="80" />
                <path
                  d="M 50 100 Q 50 50 100 50 Q 150 50 150 100 Q 150 150 100 150 Q 50 150 50 100"
                  strokeWidth={20}
                  fill="none"
                />
              </svg>
            </div>

            <h2 className="who-am-i-name">VsadLabs</h2>
            <p className="who-am-i-title">
              Owner, VSAD &mdash; Vortex Systems and Defenses
            </p>

            <div className="who-am-i-badge">STATUS-ACTIVE</div>

            <div className="who-am-i-tagline">
              Build in silence. Let the empire speak.
            </div>

            <div className="who-am-i-what-i-believe">
              <h4>What I Believe</h4>
              <ul>
                <li>
                  Question beats three wrong fixes. One question beats three wrong fixes.
                </li>
                <li>
                  Minimal, fast, scalable. Every line must justify its existence.
                </li>
                <li>
                  Delete before adding. The best part is no part.
                </li>
                <li>
                  Progress beats perfection. A shipped 70% beats a perfect 0%.
                </li>
                <li>
                  Truth always. Raw, honest, unfiltered — even when it challenges my own idea.
                </li>
              </ul>
            </div>
          </div>

          {/* Right: What I've Built */}
          <div className="who-am-i-right">
            <h3>What I Built</h3>

            <div className="who-am-i-builds">
              {/* Public work */}
              <div className="who-am-i-category">
                <h4>Public Work</h4>
                <ul>
                  {whoamiData.publicWork.map((project) => (
                    <li key={project.slug}>
                      <strong>{project.name}</strong>: {project.description}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Private work */}
              <div className="who-am-i-category">
                <h4>Private Work</h4>
                <ul>
                  {whoamiData.privateWork.map((project) => (
                    <li key={project.slug}>
                      <strong>{project.name}</strong>: {project.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="who-am-i-skill-set">
              <h3>Skill Set</h3>
              <p>
                <strong>Engineering:</strong> Rust, Python, C/C++ (embedded/Arduino/Win32),
                TypeScript/JavaScript, Luau, SQL, Bash, Sloter (author/designer)
              </p>
              <p>
                <strong>Product & Strategy:</strong> Systems architecture, product design,
                threat modeling, business model design, knowledge management
              </p>
              <p>
                <strong>Tools I live in:</strong> Zed, Linux, Git/GitHub, Obsidian, Figma
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
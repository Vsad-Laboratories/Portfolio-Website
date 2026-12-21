"use client";

import type { CSSProperties } from "react";

import { capabilities } from "@/content/capabilities";
import { methodSteps } from "@/content/method";
import { contributonStats } from "@/content/contributon-stats";
import { ArrowUpRight } from "lucide-react";

export function ApproachSection() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="section">
      <div className="wrap">
        <div className="approach-main">
          <header className="approach-header">
            <p className="eyebrow">Approach</p>
            <h2 className="h2" style={{ fontFamily: '"Archivo", system-ui, sans-serif', letterSpacing: '-0.02em' }}>
              Method over noise<span className="dot">.</span>
            </h2>
            <p className="body-copy-intro" style={{ fontFamily: '"Archivo", system-ui, sans-serif' }}>
              Full-stack technical depth paired with a strict engineering loop. The same
              standard from first sketch to shipped binary.
            </p>
          </header>

          <div className="approach-grid">
            <div className="approach-left">
              <h3 className="sub-headline" style={{ fontFamily: '"Archivo", system-ui, sans-serif', marginBottom: "1.5rem" }}>
                Engineering philosophy
              </h3>
              <p className="body-copy" style={{ fontFamily: '"Archivo", system-ui, sans-serif', marginBottom: "1.5rem" }}>
                I believe the best software is built on first principles — breaking problems down to
                constraints, physics, and incentives before choosing tools. If I can't explain *why*
                something works, I don't trust it yet.
              </p>

              <div className="capabilities" style={{ marginTop: "2rem" }}>
                {capabilities.map((capability) => (
                  <div
                    key={capability.id}
                    className="capability"
                    style={{
                      borderLeft: `4px solid var(--verdigris)`,
                      marginBottom: "1.5rem",
                    }}
                  >
                    <h4
                      className="capability-name"
                      style={{
                        fontFamily: '"Archivo", system-ui, sans-serif',
                        color: "var(--verdigris)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {capability.name}
                    </h4>
                    <p className="capability-copy" style={{ fontFamily: '"Archivo", system-ui, sans-serif' }}>
                      {capability.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="approach-right">
              <h3 className="sub-headline" style={{ fontFamily: '"Archivo", system-ui, sans-serif', marginBottom: "1.5rem" }}>
                Development process
              </h3>
              <ol className="steps" style={{ fontFamily: '"Archivo", system-ui, sans-serif' }}>
                {methodSteps.map((step) => (
                  <li
                    key={step.id}
                    className="step"
                    style={{
                      marginBottom: "1.5rem",
                      paddingLeft: "1.5rem",
                      borderLeft: "3px solid var(--verdigris)",
                    }}
                  >
                    <span
                      className="step-index"
                      aria-hidden="true"
                      style={{
                        fontFamily: '"Archivo", system-ui, sans-serif',
                        color: "var(--verdigris)",
                        marginRight: "0.75rem",
                      }}
                    >
                      {step.index}
                    </span>
                    <div>
                      <h4 className="step-title" style={{ fontFamily: '"Archivo", system-ui, sans-serif', color: "var(--accent)" }}>
                        {step.title}
                      </h4>
                      <p className="step-summary" style={{ fontFamily: '"Archivo", system-ui, sans-serif' }}>
                        {step.summary}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="approach-stats" style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid var(--line-soft)" }}>
            <h3 className="sub-headline" style={{ fontFamily: '"Archivo", system-ui, sans-serif', marginBottom: "1.5rem" }}>
              Real stats
            </h3>
            <dl className="stats-grid" style={{ fontFamily: '"Archivo", system-ui, sans-serif' }}>
              {contributonStats.map((stat) => (
                <div key={stat.id} className="stat stat-small">
                  <span className="stat-rule" aria-hidden="true" />
                  <dt className="sr-only" style={{ fontFamily: '"Archivo", system-ui, sans-serif' }}>
                    {stat.label}
                  </dt>
                  <dd>
                    <span className="stat-value-mask" style={{ fontFamily: '"Archivo", system-ui, sans-serif' }}>
                      <span className="stat-value" style={{ fontFamily: '"Archivo", system-ui, sans-serif' }}>
                        {stat.value.toLocaleString("en-US")}
                      </span>
                    </span>
                    <span className="stat-label" style={{ fontFamily: '"Archivo", system-ui, sans-serif' }}>
                      {stat.label}
                    </span>
                    <span className="stat-note" style={{ fontFamily: '"Archivo", system-ui, sans-serif' }}>
                      {stat.note}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
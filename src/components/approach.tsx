"use client";

import { motion, useReducedMotion } from "motion/react";

import { CapabilityGlyph } from "@/components/capability-glyph";
import { SectionHead } from "@/components/ui/section-head";
import { capabilities } from "@/content/capabilities";
import { methodSteps } from "@/content/method";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ApproachSection() {
  const reduce = useReducedMotion() ?? false;

  return (
    <section id="approach" className="section approach-section" aria-labelledby="approach-title">
      <div className="wrap">
        <SectionHead
          id="approach-title"
          index="04"
          label="Approach"
          meta="Capabilities · Process · Doctrine"
          title={
            <>
              Method over <em className="serif">noise</em>
              <span className="dot">.</span>
            </>
          }
        >
          Full-stack technical depth paired with a strict engineering loop. The
          same standard from first sketch to shipped binary — principled design,
          rigorous testing, complete ownership.
        </SectionHead>

        <ul className="capability-grid">
          {capabilities.map((item, index) => (
            <motion.li
              key={item.id}
              className="capability instrument"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{
                duration: 0.5,
                delay: reduce ? 0 : index * 0.07,
                ease: EASE_OUT,
              }}
            >
              <div className="capability-top">
                <span className="capability-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="capability-glyph">
                  <CapabilityGlyph id={item.id} />
                </span>
              </div>
              <h3 className="h4 capability-name">{item.name}</h3>
              <p className="capability-desc">{item.summary}</p>
              <span className="capability-foot" aria-hidden="true">
                Domain / {item.id}
              </span>
            </motion.li>
          ))}
        </ul>

        <div className="process-block">
          <div className="process-head">
            <h3 className="column-title">Process</h3>
            <span className="caption process-note">Four steps · same standard every time</span>
          </div>

          <ol className="process-list">
            {methodSteps.map((step, index) => (
              <motion.li
                key={step.id}
                className="process-step"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{
                  duration: 0.45,
                  delay: reduce ? 0 : index * 0.08,
                  ease: EASE_OUT,
                }}
              >
                <span className="process-dot" aria-hidden="true" />
                <span className="process-index">{step.index}</span>
                <h4 className="h4 process-title">{step.title}</h4>
                <p className="process-desc">{step.summary}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        <motion.blockquote
          className="doctrine"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-6% 0px" }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
        >
          <p className="doctrine-quote">
            &ldquo;Evidence over intentions; report failures{" "}
            <em className="serif">plainly</em>.&rdquo;
          </p>
          <cite className="doctrine-cite">Operating doctrine · VSAD</cite>
        </motion.blockquote>
      </div>
    </section>
  );
}

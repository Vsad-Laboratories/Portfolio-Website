"use client";

import { motion, useReducedMotion } from "motion/react";

import { SectionHead } from "@/components/ui/section-head";
import { capabilities } from "@/content/capabilities";
import { methodSteps } from "@/content/method";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ApproachSection() {
  const reduce = useReducedMotion() ?? false;

  return (
    <section id="approach" className="section" aria-labelledby="approach-title">
      <div className="wrap">
        <SectionHead
          id="approach-title"
          index="04"
          label="Approach"
          title={
            <>
              Method over noise<span className="dot">.</span>
            </>
          }
        >
          Full-stack technical depth paired with a strict engineering loop. The
          same standard from first sketch to shipped binary — principled design,
          rigorous testing, complete ownership.
        </SectionHead>

        <div className="approach-grid">
          <div>
            <h3 className="column-title">Capabilities</h3>
            <ul className="capability-list">
              {capabilities.map((item, index) => (
                <motion.li
                  key={item.id}
                  className="capability"
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-6% 0px" }}
                  transition={{
                    duration: 0.45,
                    delay: reduce ? 0 : index * 0.08,
                    ease: EASE_OUT,
                  }}
                >
                  <span className="capability-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className="h4">{item.name}</h4>
                  <p>{item.summary}</p>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="column-title">Process</h3>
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
                    delay: reduce ? 0 : 0.1 + index * 0.1,
                    ease: EASE_OUT,
                  }}
                >
                  <span className="process-dot" aria-hidden="true" />
                  <span className="process-index">{step.index}</span>
                  <h4 className="h4">{step.title}</h4>
                  <p>{step.summary}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

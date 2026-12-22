"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function SectionHead({
  id,
  index,
  label,
  meta,
  title,
  children,
}: {
  id: string;
  index: string;
  label: string;
  meta?: string;
  title: ReactNode;
  children: ReactNode;
}) {
  const reduce = useReducedMotion() ?? false;

  return (
    <motion.div
      className="section-head"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.55, ease: EASE_OUT }}
    >
      <div className="section-head-main">
        <p className="eyebrow">
          <span className="eyebrow-index">{index}</span>
          <span className="eyebrow-line" aria-hidden="true" />
          <span>{label}</span>
        </p>
        <h2 id={id} className="h2 section-title">
          {title}
        </h2>
      </div>
      <div className="section-head-side">
        {meta && <p className="section-meta caption">{meta}</p>}
        <p className="body-lg section-head-copy">{children}</p>
      </div>
    </motion.div>
  );
}

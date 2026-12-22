"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function SectionHead({
  id,
  index,
  label,
  title,
  children,
}: {
  id: string;
  index: string;
  label: string;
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
      <div>
        <p className="eyebrow">
          <span>{index}</span>
          <span className="eyebrow-slash" aria-hidden="true">
            /
          </span>
          <span>{label}</span>
        </p>
        <h2 id={id} className="h2">
          {title}
        </h2>
      </div>
      <p className="body-lg section-head-copy">{children}</p>
    </motion.div>
  );
}

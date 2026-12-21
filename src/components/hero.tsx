"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

import { Magnetic } from "@/components/magnetic";
import { PulsarStage } from "@/components/pulsar-stage";
import { mailtoHref } from "@/content/profile";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  useEffect(() => {
    return scrollYProgress.on("change", (value) => {
      scrollProgressRef.current = value;
    });
  }, [scrollYProgress]);

  const copyY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -48]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], reduce ? [1, 1] : [1, 0.2]);
  const stageY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 38]);
  const stageScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 0.93]);

  return (
    <section id="top" ref={sectionRef} className="hero">
      <div className="wrap hero-grid">
        <motion.div style={{ y: copyY, opacity: copyOpacity }} className="hero-copy">
          <p className="eyebrow hero-fade" style={delay(40)}>
            Independent R&amp;D lab
          </p>

          <h1 className="hero-title">
            <span className="hero-line">
              <span style={delay(90)}>Hard parts,</span>
            </span>
            <span className="hero-line">
              <span style={delay(190)}>
                built right<span className="dot">.</span>
              </span>
            </span>
          </h1>

          <p className="hero-lede hero-fade" style={delay(320)}>
            VsadLabs is the independent R&amp;D lab of VSAD — Vortex Systems and Defenses.
            Compilers, neural systems, security software, and desktop tools, built end to end.
          </p>

          <div className="hero-actions hero-fade" style={delay(400)}>
            <Magnetic>
              <a href="#work" className="btn btn-solid btn-lg" data-cursor="EXPLORE">
                Selected work
                <ArrowDown className="btn-arrow btn-arrow-down size-4" aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic strength={0.14}>
              <a
                href={mailtoHref("Hard problem for VsadLabs")}
                className="btn btn-outline btn-lg"
                data-cursor="MAIL"
              >
                Start a conversation
                <ArrowUpRight className="btn-arrow size-4" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>
        </motion.div>

        <motion.div style={{ y: stageY, scale: stageScale }} className="relative">
          <div className="hero-stage-wrap">
            <PulsarStage scrollRef={scrollProgressRef} />
          </div>
        </motion.div>
      </div>

      <div className="wrap hero-foot">
        <a href="#work" className="scroll-cue">
          <span className="scroll-cue-track" aria-hidden="true" />
          Scroll to explore
        </a>
        <span className="stage-hint">
          <span>
            <span className="stage-hint-dot" aria-hidden="true" />
            Drag to rotate
          </span>
          <span>
            <span className="stage-hint-dot" aria-hidden="true" />
            Click to pulse
          </span>
        </span>
      </div>
    </section>
  );
}

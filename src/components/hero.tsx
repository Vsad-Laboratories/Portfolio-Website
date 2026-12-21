"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

import { InstrumentStage } from "@/components/instrument-stage";
import { Magnetic } from "@/components/magnetic";
import { Button } from "@/components/ui/button";
import { mailtoHref } from "@/content/profile";

const delay = (ms: number) => ({ "--reveal-order": `${ms}ms` }) as CSSProperties;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      scrollProgressRef.current = v;
    });
  }, [scrollYProgress]);

  const copyY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -56]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], reduce ? [1, 1] : [1, 0.18]);
  const stageY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 42]);
  const stageScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 0.9]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-x-clip pt-20 pb-10 sm:pt-24 sm:pb-12"
    >
      {/* Calm atmospheric halo — zero neon, zero grid */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-[10%] right-[2%] h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(circle,rgba(127,167,219,0.095),transparent_65%)] blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-6%] h-[42vh] w-[42vh] rounded-full bg-[radial-gradient(circle,rgba(237,234,228,0.035),transparent_68%)] blur-3xl" />
      </div>

      <div className="wrap relative grid flex-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-10">
        {/* Editorial copy — spacious, stripped of filler */}
        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="relative z-10 max-w-xl"
        >
          <h1
            className="serif-display hero-in text-[clamp(3.1rem,6.8vw,6.2rem)] text-[var(--bone)]"
            style={delay(60)}
          >
            Hard systems,{" "}
            <em className="italic text-[var(--steel-soft)]">built</em>
            <br />
            from first principles.
          </h1>

          <p
            className="body-copy hero-in mt-6 max-w-[44ch] text-[clamp(0.98rem,1.08vw,1.08rem)]"
            style={delay(160)}
          >
            VsadLabs is the independent R&amp;D lab of VSAD — Vortex Systems and Defenses. Compilers,
            neural systems, security tooling, and desktop software, owned end to end.
          </p>

          <div
            className="hero-in mt-8 flex flex-wrap items-center gap-3"
            style={delay(240)}
          >
            <Magnetic>
              <Button asChild size="lg">
                <a href="#work" data-cursor="EXPLORE">
                  Selected work
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
              </Button>
            </Magnetic>
            <Magnetic strength={0.14}>
              <Button asChild size="lg" variant="ghost">
                <a href={mailtoHref("Hard problem for VsadLabs")} data-cursor="MAIL">
                  Get in touch
                  <ArrowUpRight className="btn-arrow size-4" aria-hidden="true" />
                </a>
              </Button>
            </Magnetic>
          </div>
        </motion.div>

        {/* Quiet Precision 3D instrument */}
        <motion.div
          style={{ y: stageY, scale: stageScale }}
          className="relative"
        >
          <div className="hero-in" style={delay(140)}>
            <InstrumentStage scrollRef={scrollProgressRef} />
          </div>
        </motion.div>
      </div>

      {/* Subtle bottom cue */}
      <div className="wrap mt-6 flex items-center justify-between pt-4 sm:mt-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7e838c]">
          Build in silence. Let the empire speak.
        </span>
        <a
          href="#work"
          className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7e838c] transition-colors hover:text-[var(--bone)] sm:inline-flex"
        >
          Scroll
          <ArrowDown className="size-3" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

import type { CSSProperties } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";

import { Magnetic } from "@/components/magnetic";
import { Button } from "@/components/ui/button";
import { VortexStage } from "@/components/vortex-stage";
import { stats } from "@/content/profile";
import { cn } from "@/lib/utils";

const delay = (ms: number) => ({ "--reveal-order": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-[72px]">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="grid-overlay absolute inset-0 opacity-70" />
        <div className="absolute top-[-12%] right-[-8%] h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(circle,rgba(255,77,28,0.16),transparent_62%)] blur-2xl" />
        <div className="absolute bottom-[-20%] left-[-12%] h-[55vh] w-[55vh] rounded-full bg-[radial-gradient(circle,rgba(160,160,170,0.09),transparent_64%)] blur-2xl" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black via-black/60 to-transparent" />
      </div>

      {/* Vertical rail */}
      <div
        className="pointer-events-none absolute top-1/2 left-5 hidden -translate-y-1/2 xl:block"
        aria-hidden="true"
      >
        <span className="block [writing-mode:vertical-rl] rotate-180 font-mono text-[9px] uppercase tracking-[0.34em] text-[#817e77]">
          VSAD // Systems dossier // 2026
        </span>
      </div>

      <div className="wrap relative flex min-h-[calc(100svh-72px)] flex-col justify-center pt-8 pb-0 sm:pt-10 lg:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-4 xl:gap-10">
          {/* Copy */}
          <div className="relative z-10 pb-2 lg:pb-8">
            <p className="eyebrow hero-in" style={delay(40)}>
              VsadLabs // Independent R&amp;D lab
            </p>

            <h1
              className="display hero-in mt-6 text-[clamp(2.75rem,6.4vw+0.9rem,6.25rem)] leading-[0.86] tracking-[-0.045em] text-[var(--ink)]"
              style={delay(90)}
            >
              <span className="block">We build</span>
              <span className="block text-[var(--ember)]">the hardest</span>
              <span className="block">
                systems<span className="text-[var(--ember)]">.</span>
              </span>
            </h1>

            <p
              className="body-copy hero-in mt-7 max-w-[55ch] text-[clamp(1rem,1.1vw,1.1rem)]"
              style={delay(180)}
            >
              VsadLabs is the one-person R&amp;D lab behind{" "}
              <strong className="font-medium text-[var(--ink)]">
                VSAD — Vortex Systems and Defenses
              </strong>
              . Fifteen divisions. Eight public projects. Thirty-plus private builds. One owner,
              from architecture to the final line.
            </p>

            <div className="hero-in mt-8 flex flex-wrap items-center gap-3" style={delay(250)}>
              <Magnetic>
                <Button asChild size="lg">
                  <a href="#work" data-cursor="EXPLORE">
                    Explore the work
                    <ArrowDownRight className="btn-arrow size-4" aria-hidden="true" />
                  </a>
                </Button>
              </Magnetic>
              <Magnetic strength={0.16}>
                <Button asChild size="lg" variant="ghost">
                  <a href="#ask" data-cursor="READ">
                    Read the Ask
                    <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
                  </a>
                </Button>
              </Magnetic>
            </div>

            <div
              className="hero-in mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 font-mono text-[10px] uppercase tracking-[0.15em] text-[#8b8881]"
              style={delay(320)}
            >
              <span className="flex items-center gap-2">
                <span className="status-dot" aria-hidden="true" />
                Available for hard problems
              </span>
              <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden="true" />
              <span>Systems · AI · Security · Aerospace</span>
            </div>
          </div>

          {/* 3D stage */}
          <div className="hero-in relative" style={delay(150)}>
            <VortexStage />
          </div>
        </div>

        {/* Motto band */}
        <div
          className="hero-in mt-10 border-y border-[var(--line)] py-5 sm:py-6 lg:mt-12"
          style={delay(360)}
        >
          <p className="display flex flex-col items-start gap-1 text-[clamp(1.3rem,3.1vw,2.7rem)] leading-[1] tracking-[-0.03em] sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-5">
            <span className="text-[var(--ink)]">Build in silence.</span>
            <span className="text-outline">Let the empire speak.</span>
          </p>
        </div>

        {/* Stats */}
        <dl
          className="hero-in grid grid-cols-2 lg:grid-cols-4"
          style={delay(430)}
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                "border-b border-[var(--line)] py-5 sm:py-6 lg:border-b-0 lg:py-8 lg:pr-7",
                index % 2 === 0 ? "pr-4 max-lg:border-r" : "pl-4 lg:pl-7",
                index === 0 && "lg:pl-0",
                index < stats.length - 1 && "lg:border-r",
                index === stats.length - 1 && "lg:pr-0",
              )}
            >
              <dt className="mono-label flex items-center gap-2 text-[#98958e]">
                <span className="text-[var(--ember)]">{String(index + 1).padStart(2, "0")}</span>
                {stat.label}
              </dt>
              <dd className="mt-3">
                <span className="display block text-[clamp(2.35rem,4.3vw,4rem)] leading-[0.85] tracking-[-0.04em] text-[var(--ink)]">
                  {stat.value}
                </span>
                <span className="mt-2.5 block text-[12px] leading-snug text-[#87847d]">
                  {stat.detail}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

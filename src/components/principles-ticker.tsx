"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

import { principles } from "@/content/method";

export function PrinciplesTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="mt-14 sm:mt-18" data-reveal>
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="mono-label text-[#8e8b84]">
          Operating principles <span className="text-[#817e77]">/</span> continuous transmission
        </p>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-[var(--line)] bg-white/[0.02] px-3.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#c9c6bf] transition-colors hover:border-[var(--line-strong)] hover:text-white motion-reduce:hidden"
        >
          {paused ? (
            <Play className="size-3.5" aria-hidden="true" />
          ) : (
            <Pause className="size-3.5" aria-hidden="true" />
          )}
          {paused ? "Resume ticker" : "Pause ticker"}
        </button>
      </div>

      <div className="marquee-wrap relative select-none overflow-hidden border-y border-[var(--ember)] bg-[var(--ember)] py-4 text-black sm:py-5">
        <div className="marquee-track" data-paused={paused ? "true" : "false"}>
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="marquee-group flex shrink-0 items-center"
              aria-hidden={copy === 1 ? "true" : undefined}
            >
              {principles.map((principle) => (
                <span key={`${copy}-${principle}`} className="flex shrink-0 items-center">
                  <span className="display px-6 text-[clamp(1.15rem,2vw,1.65rem)] leading-none tracking-[-0.025em] sm:px-8">
                    {principle}
                  </span>
                  <span
                    className="inline-block size-2 shrink-0 rotate-45 bg-black"
                    aria-hidden="true"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

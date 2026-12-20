import type { CSSProperties } from "react";

import { PrinciplesTicker } from "@/components/principles-ticker";
import { SectionHeader } from "@/components/section-header";
import { aiDoes, iDo, methodSteps } from "@/content/method";
import { cn } from "@/lib/utils";

export function MethodSection() {
  return (
    <section
      id="method"
      aria-labelledby="method-title"
      className="section-shell relative border-t border-[var(--line)]"
    >
      <div className="wrap">
        <div data-reveal>
          <SectionHeader
            id="method-title"
            index="04"
            label="Method"
            title={
              <>
                The loop is the advantage
                <span className="text-[var(--ember)]">.</span>
              </>
            }
            description="A repeatable six-step loop, sharpened across every build. AI multiplies execution speed; one owner keeps the judgment, the architecture, and the final line."
          />
        </div>

        {/* Six-step loop */}
        <ol className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {methodSteps.map((step, index) => (
            <li
              key={step.id}
              data-reveal
              style={{ "--reveal-delay": `${(index % 3) * 70}ms` } as CSSProperties}
            >
              <article className="group panel relative flex h-full flex-col overflow-hidden rounded-2xl p-5 transition-colors duration-500 hover:border-[var(--line-strong)] sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[var(--ember)]">
                    {step.index}
                  </span>
                  <span className="flex items-center gap-1" aria-hidden="true">
                    {Array.from({ length: 6 }).map((_, dot) => (
                      <span
                        key={dot}
                        className={cn(
                          "h-1 rounded-full transition-all duration-500",
                          dot === index
                            ? "w-4 bg-[var(--ember)]"
                            : dot < index
                              ? "w-1.5 bg-[#77746d]"
                              : "w-1.5 bg-white/10",
                        )}
                      />
                    ))}
                  </span>
                </div>

                <h3 className="mt-5 max-w-[18ch] font-display text-[1.35rem] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)] sm:text-[1.45rem]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#a19e97]">{step.summary}</p>

                <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[var(--line)] pt-4">
                  {step.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#8e8b84]"
                    >
                      <span
                        className="inline-block size-1 rotate-45 bg-[var(--ember)]/80"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        {/* AI does / I do */}
        <div
          className="panel corner-ticks mt-14 overflow-hidden rounded-2xl sm:mt-18"
          data-reveal
        >
          <div className="grid lg:grid-cols-2">
            <div className="border-b border-[var(--line)] p-6 sm:p-8 lg:border-r lg:border-b-0 lg:p-10">
              <div className="flex items-center justify-between gap-3">
                <span className="mono-label text-[#8e8b84]">AI does</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#85827b]">
                  01 / Leverage
                </span>
              </div>
              <h3 className="mt-5 font-display text-[clamp(1.8rem,2.8vw,2.4rem)] font-bold leading-none tracking-[-0.03em] text-[#d2cfc8]">
                The multiplier<span className="text-[#8f8c85]">.</span>
              </h3>
              <ul className="mt-6 space-y-3.5">
                {aiDoes.map((item) => (
                  <li key={item} className="flex gap-3 text-[14.5px] leading-relaxed text-[#a19e97]">
                    <span
                      className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#6f6c66]"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden bg-[linear-gradient(180deg,rgba(255,77,28,0.075),transparent_68%)] p-6 sm:p-8 lg:p-10">
              <div className="flex items-center justify-between gap-3">
                <span className="mono-label text-[var(--ember)]">I do</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a6a39c]">
                  02 / Ownership
                </span>
              </div>
              <h3 className="mt-5 font-display text-[clamp(1.8rem,2.8vw,2.4rem)] font-bold leading-none tracking-[-0.03em] text-[var(--ink)]">
                The author<span className="text-[var(--ember)]">.</span>
              </h3>
              <ul className="mt-6 space-y-3.5">
                {iDo.map((item) => (
                  <li key={item} className="flex gap-3 text-[14.5px] leading-relaxed text-[#e2ded7]">
                    <span
                      className="mt-[8px] size-1.5 shrink-0 rotate-45 bg-[var(--ember)]"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--line)] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8 lg:px-10">
            <p className="max-w-[68ch] text-[14px] leading-relaxed text-[#a6a39c]">
              If every AI tool vanished tomorrow, I would still ship. The tools make me faster; they
              do not make me.
            </p>
            <span className="mono-label shrink-0 text-[var(--ember)]">Ownership stays human</span>
          </div>
        </div>

        <PrinciplesTicker />
      </div>
    </section>
  );
}

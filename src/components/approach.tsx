"use client";

import { useState, type CSSProperties } from "react";
import { ChevronDown } from "lucide-react";

import { capabilityLayers } from "@/content/capabilities";
import { aiDoes, iDo, methodSteps } from "@/content/method";
import { cn } from "@/lib/utils";

export function ApproachSection() {
  const [openId, setOpenId] = useState<string | null>(capabilityLayers[1].id);

  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="section-shell border-t border-[var(--line)]"
    >
      <div className="wrap">
        <div className="max-w-xl" data-reveal>
          <h2 id="approach-title" className="h2 text-[var(--bone)]">
            Approach
          </h2>
          <p className="body-copy mt-3">
            Full-stack technical depth, paired with a strict engineering loop.
          </p>
        </div>

        <div
          className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14"
          data-reveal
          style={{ "--reveal-delay": "80ms" } as CSSProperties}
        >
          {/* Left: Compact Capabilities accordion */}
          <div className="lg:col-span-6">
            <h3 className="mono-label text-[#8b9099]">Capabilities</h3>
            <div className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {capabilityLayers.map((layer) => {
                const isOpen = openId === layer.id;
                return (
                  <div key={layer.id}>
                    <button
                      id={`cap-trigger-${layer.id}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`cap-panel-${layer.id}`}
                      onClick={() => setOpenId(isOpen ? null : layer.id)}
                      className="group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-white"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[10.5px] text-[#7e838c] tabular-nums">
                          {layer.index}
                        </span>
                        <span className="text-[16px] font-medium text-[var(--bone)]">
                          {layer.name}
                        </span>
                      </span>
                      <ChevronDown
                        className={cn(
                          "size-4 shrink-0 text-[#7e838c] transition-transform duration-300",
                          isOpen && "rotate-180 text-[var(--steel)]",
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={`cap-panel-${layer.id}`}
                      role="region"
                      aria-labelledby={`cap-trigger-${layer.id}`}
                      inert={!isOpen || undefined}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-5 pl-8">
                          <p className="text-[13.5px] leading-relaxed text-[#9a9fa8]">
                            {layer.blurb}
                          </p>
                          <div className="mt-3.5 flex flex-wrap gap-1.5">
                            {layer.skills.slice(0, 8).map((skill) => (
                              <span key={skill.label} className="chip">
                                {skill.label}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Compact Method steps + AI/Owner split */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div>
              <h3 className="mono-label text-[#8b9099]">Operating loop</h3>
              <ol className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {methodSteps.map((step) => (
                  <li key={step.id} className="border-t border-[var(--line)] pt-3.5">
                    <span className="font-mono text-[10px] text-[var(--steel)] tabular-nums">
                      {step.index}
                    </span>
                    <p className="mt-1.5 text-[14px] font-medium text-[var(--bone)]">
                      {step.title}
                    </p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-[#8b9099]">
                      {step.summary}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="panel grid gap-6 rounded-2xl p-5 sm:grid-cols-2 sm:p-6">
              <div>
                <p className="mono-label text-[var(--steel-soft)]">Owner decides</p>
                <ul className="mt-3 space-y-1.5 text-[12.5px] leading-relaxed text-[#c3c7cf]">
                  {iDo.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mono-label text-[#8b9099]">AI assists</p>
                <ul className="mt-3 space-y-1.5 text-[12.5px] leading-relaxed text-[#8b9099]">
                  {aiDoes.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, type CSSProperties } from "react";
import { Minus, Plus } from "lucide-react";

import { SectionHeader } from "@/components/section-header";
import { capabilityLayers, tools } from "@/content/capabilities";
import { cn } from "@/lib/utils";

export function CapabilitiesSection() {
  const [openId, setOpenId] = useState<string | null>(capabilityLayers[0].id);

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="section-shell relative border-t border-[var(--line)]"
    >
      <div className="wrap">
        <div data-reveal>
          <SectionHeader
            id="capabilities-title"
            index="03"
            label="Capabilities"
            title={
              <>
                Five layers. One stack of understanding
                <span className="text-[var(--ember)]">.</span>
              </>
            }
            description="A system is only as strong as the layer beneath it. I work from the metal up, so the interface, the model, and the business model are designed as one machine — not handed off between silos."
          />
        </div>

        <div
          className="mt-10 border-t border-[var(--line)] sm:mt-12"
          data-reveal
          style={{ "--reveal-delay": "80ms" } as CSSProperties}
        >
          {capabilityLayers.map((layer) => {
            const isOpen = openId === layer.id;
            return (
              <div key={layer.id} className="border-b border-[var(--line)]">
                <h3>
                  <button
                    type="button"
                    id={`cap-trigger-${layer.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`cap-panel-${layer.id}`}
                    onClick={() => setOpenId(isOpen ? null : layer.id)}
                    className="group flex w-full items-center gap-4 py-6 text-left transition-colors duration-300 sm:gap-6 sm:py-7"
                  >
                    <span className="shrink-0 font-mono text-[11px] tracking-[0.12em] text-[var(--ember)]">
                      {layer.index}
                    </span>
                    <span className="shrink-0 font-display text-[clamp(1.65rem,3.5vw,2.85rem)] font-bold uppercase leading-none tracking-[-0.03em] text-[var(--ink)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 sm:min-w-[190px] lg:min-w-[235px]">
                      {layer.name}
                    </span>
                    <span
                      className={cn(
                        "hidden flex-1 text-[14px] leading-snug transition-colors duration-300 md:block",
                        isOpen ? "text-[#b8b5ae]" : "text-[#8f8c85] group-hover:text-[#a6a39c]",
                      )}
                    >
                      {layer.headline}
                    </span>
                    <span
                      className={cn(
                        "ml-auto inline-flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                        isOpen
                          ? "border-[var(--ember)] bg-[var(--ember)] text-black"
                          : "border-[var(--line)] text-[#c9c6bf] group-hover:border-[var(--line-strong)] group-hover:text-white",
                      )}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                    </span>
                  </button>
                </h3>

                <div
                  id={`cap-panel-${layer.id}`}
                  role="region"
                  aria-labelledby={`cap-trigger-${layer.id}`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="grid gap-8 pb-8 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] sm:gap-10 sm:pb-10 lg:pl-[calc(11px+235px+1.5rem+2rem)]">
                      <div>
                        <h4 className="font-display text-[1.35rem] font-bold leading-tight tracking-[-0.02em] text-[var(--ink)] md:hidden">
                          {layer.headline}
                        </h4>
                        <p className="max-w-[52ch] text-[15px] leading-[1.75] text-[#b8b5ae]">
                          {layer.blurb}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {layer.skills.map((skill) => (
                            <span key={skill.label} className="chip">
                              {skill.label}
                              {skill.note && (
                                <span className="text-[var(--ember-soft)]">· {skill.note}</span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="mono-label text-[#8f8c85]">Evidence in the lab</p>
                        <ul className="mt-4 border-t border-[var(--line)]">
                          {layer.proof.map((item) => (
                            <li
                              key={item.name}
                              className="flex flex-col gap-1 border-b border-[var(--line)] py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-5"
                            >
                              <span className="text-[14px] font-medium text-[var(--ink)]">
                                {item.name}
                              </span>
                              <span className="text-[12.5px] leading-snug text-[#877f7a] sm:text-right">
                                {item.detail}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Instruments */}
        <div className="mt-12" data-reveal>
          <div className="panel flex flex-col gap-5 rounded-2xl px-5 py-5 sm:px-7 lg:flex-row lg:items-center lg:gap-8">
            <p className="mono-label shrink-0 text-[var(--ember)]">Daily instruments</p>
            <ul className="flex flex-1 flex-wrap gap-x-7 gap-y-3">
              {tools.map((tool) => (
                <li key={tool.name} className="flex items-baseline gap-2">
                  <span className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--ink)]">
                    {tool.name}
                  </span>
                  <span className="text-[12px] text-[#8f8c85]">{tool.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

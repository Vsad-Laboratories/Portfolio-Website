import type { ReactNode } from "react";

import type { SchematicType } from "@/content/projects";
import { cn } from "@/lib/utils";

function TopBar({ left, right }: { left: string; right?: string }) {
  return (
    <div className="relative z-10 flex items-center justify-between gap-3">
      <span className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-[var(--steel)]">
        {left}
      </span>
      {right && (
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8f8c85]">
          {right}
        </span>
      )}
    </div>
  );
}

function GridBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-60"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
        maskImage: "radial-gradient(ellipse 90% 85% at 50% 45%, black 20%, transparent 85%)",
        WebkitMaskImage: "radial-gradient(ellipse 90% 85% at 50% 45%, black 20%, transparent 85%)",
      }}
    />
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-[8px] font-medium uppercase tracking-[0.16em] text-[#8a919e]">
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Sloter — compiler pipeline                                          */
/* ------------------------------------------------------------------ */
function CompilerSchematic() {
  const docs = ["code.md", "specification.md", "decisions.md"];
  const stages = ["Lexer", "Parser", "Type check", "Code gen"];

  return (
    <div className="absolute inset-0 flex flex-col p-4 sm:p-5">
      <TopBar left="Sloter / Compiler" right="SYS / 001" />
      <GridBackdrop />

      <div className="relative z-10 mt-4 flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-stretch">
        <div className="flex flex-col justify-center sm:w-[29%]">
          <Label>Design docs</Label>
          <div className="mt-2 grid grid-cols-3 gap-1.5 sm:grid-cols-1">
            {docs.map((doc, index) => (
              <div
                key={doc}
                className="relative flex items-center justify-between gap-1 overflow-hidden border border-[var(--line)] bg-white/[0.025] px-2 py-1.5 font-mono text-[8.5px] text-[#c7c4bd] sm:px-2.5 sm:py-2 sm:text-[10px]"
              >
                <span className="truncate">{doc}</span>
                <span
                  className={cn(
                    "size-1.5 shrink-0 rounded-full",
                    index === 0 ? "bg-[var(--steel)]" : "bg-[#58606d]",
                  )}
                />
                {index === 1 && (
                  <span className="sch-scan run absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-[var(--steel)]/20 to-transparent" />
                )}
              </div>
            ))}
          </div>
          <p className="mt-2 hidden font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-[#8f8c85] sm:block">
            Single source of truth.
            <br />
            Decisions record the why.
          </p>
        </div>

        <div className="relative hidden w-5 shrink-0 items-center sm:flex">
          <span className="h-px w-full bg-[var(--line-strong)]" />
          <span className="absolute -right-1 size-1.5 rotate-45 border-t border-r border-[var(--steel)]" />
        </div>

        <div className="flex flex-1 flex-col justify-between gap-3">
          <div>
            <Label>Pipeline</Label>
            <div className="relative mt-2 grid grid-cols-4 gap-1.5">
              {stages.map((stage, index) => (
                <div
                  key={stage}
                  className="relative border border-[var(--line)] bg-[#0b0b0b] px-1 py-2 text-center font-mono text-[8px] uppercase tracking-[0.06em] text-[#d6d3cc] sm:px-1.5 sm:py-2.5 sm:text-[9.5px]"
                >
                  <span className="mb-1 block text-[7px] text-[var(--steel)]">
                    0{index + 1}
                  </span>
                  {stage}
                  {index === 2 && (
                    <span className="absolute inset-x-1 -bottom-px h-px bg-[var(--steel)]" />
                  )}
                </div>
              ))}
              <svg
                className="pointer-events-none absolute inset-0 size-full"
                viewBox="0 0 400 10"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line
                  x1="0"
                  y1="5"
                  x2="400"
                  y2="5"
                  stroke="rgba(127,167,219,0.7)"
                  strokeWidth="1"
                  strokeDasharray="4 8"
                  className="run sch-dash"
                />
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="border border-[var(--line)] bg-black/40 p-2 sm:p-2.5">
              <Label>Memory model</Label>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <span className="border border-[var(--line)] bg-white/[0.025] px-1.5 py-1.5 text-center font-mono text-[8px] uppercase tracking-[0.08em] text-[#c7c4bd]">
                  Arena
                </span>
                <span className="border border-[var(--line)] bg-white/[0.025] px-1.5 py-1.5 text-center font-mono text-[8px] uppercase tracking-[0.08em] text-[#c7c4bd]">
                  RC heap
                </span>
              </div>
              <p className="mt-2 font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#8f8c85]">
                Deterministic · no GC pauses
              </p>
            </div>

            <div className="border border-[var(--line)] bg-black/40 p-2 sm:p-2.5">
              <Label>Type system</Label>
              <div className="mt-2 flex flex-wrap gap-1">
                {["Inference", "Generics?", "Enum / match", "Errors as values"].map((item) => (
                  <span
                    key={item}
                    className="border border-[var(--line)] bg-white/[0.025] px-1.5 py-1 font-mono text-[7.5px] uppercase tracking-[0.06em] text-[#c7c4bd]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-3 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-2.5 font-mono text-[8px] uppercase tracking-[0.14em] text-[#8f8c85]">
        <span>Read short / run fast</span>
        <span className="text-[var(--steel-soft)]">C++-class speed target</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* VAM — native Rust terminal platform                                 */
/* ------------------------------------------------------------------ */
function TerminalSchematic() {
  return (
    <div className="absolute inset-0 flex flex-col p-4 sm:p-5">
      <TopBar left="VAM / Arch platform" right="SYS / 002" />
      <GridBackdrop />

      <div className="relative z-10 mt-4 flex flex-1 flex-col overflow-hidden rounded-lg border border-[var(--line-strong)] bg-[#060606]/90 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-3 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-[#3d3b37]" />
            <span className="size-2 rounded-full bg-[#3d3b37]" />
            <span className="size-2 rounded-full bg-[var(--steel)]/80" />
          </div>
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#8a919e]">
            vam · one core · two surfaces
          </span>
          <span className="font-mono text-[8px] text-[#817e77]">RUST</span>
        </div>

        <div className="grid flex-1 grid-cols-[1fr_auto_1fr] items-center gap-2 p-3 sm:gap-3 sm:p-4">
          <div className="space-y-2">
            {["CLI surface", "TUI surface"].map((surface, index) => (
              <div
                key={surface}
                className="border border-[var(--line)] bg-white/[0.025] p-2 sm:p-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#d6d3cc] sm:text-[9px]">
                    {surface}
                  </span>
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      index === 0 ? "bg-[var(--steel)]" : "bg-[#8a919e]",
                    )}
                  />
                </div>
                <div className="mt-2 space-y-1">
                  <span className="block h-1 w-4/5 bg-white/10" />
                  <span className="block h-1 w-3/5 bg-white/[0.07]" />
                  <span className="block h-1 w-2/3 bg-white/[0.05]" />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center">
            <svg width="22" height="90" viewBox="0 0 22 90" className="hidden sm:block" aria-hidden="true">
              <path
                d="M0 20 H11 V70 H0 M11 45 H22"
                fill="none"
                stroke="rgba(127,167,219,0.75)"
                strokeWidth="1"
                strokeDasharray="3 4"
                className="run sch-dash"
              />
            </svg>
            <div className="relative flex size-[70px] flex-col items-center justify-center rounded-full border border-[var(--steel)]/50 bg-[#080b10] text-center sm:size-[92px]">
              <span className="absolute inset-1.5 rounded-full border border-dashed border-[var(--steel)]/30 sch-orbit run" />
              <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-[var(--steel)]">
                One
              </span>
              <span className="font-display text-[13px] font-bold uppercase leading-none tracking-[-0.02em] text-white sm:text-base">
                Core
              </span>
              <span className="mt-0.5 font-mono text-[6.5px] uppercase tracking-[0.1em] text-[#9b9891]">
                ~1 MB target
              </span>
            </div>
          </div>

          <div className="space-y-2">
            {[
              { title: ".vampkg", note: "Package format" },
              { title: "Registry", note: "Declarative configs" },
              { title: "Trust", note: "Least privilege" },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-2 border border-[var(--line)] bg-white/[0.025] px-2 py-1.5 sm:px-2.5 sm:py-2"
              >
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#d6d3cc] sm:text-[9px]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.08em] text-[#8f8c85]">
                    {item.note}
                  </p>
                </div>
                <span className="size-1.5 rounded-full bg-[#525a67]" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-[var(--line)] bg-black/60 px-3 py-2 font-mono text-[8px] sm:text-[9px]">
          <span className="flex items-center gap-2 text-[#a6a39c]">
            <span className="text-[var(--steel)]">›</span>
            One binary · offline-first · Arch Linux
            <span className="sch-blink run inline-block h-3 w-[5px] bg-[var(--steel)]/80" />
          </span>
          <span className="hidden uppercase tracking-[0.14em] text-[#85827b] sm:inline">
            No duplicated logic
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SkyTrace — trajectory tracking                                      */
/* ------------------------------------------------------------------ */
function TrajectorySchematic() {
  return (
    <div className="absolute inset-0 flex flex-col p-4 sm:p-5">
      <TopBar left="SkyTrace / Flight tracker" right="AI / 003" />
      <GridBackdrop />

      <div className="relative z-10 mt-3 flex flex-1 items-stretch">
        <svg
          viewBox="0 0 600 280"
          preserveAspectRatio="xMidYMid meet"
          className="absolute inset-0 size-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sky-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7fa7db" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#7fa7db" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="sky-soft" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7fa7db" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#7fa7db" stopOpacity="0" />
            </radialGradient>
          </defs>

          {Array.from({ length: 9 }).map((_, index) => (
            <line
              key={`v-${index}`}
              x1={50 + index * 62}
              y1="24"
              x2={50 + index * 62}
              y2="238"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 6 }).map((_, index) => (
            <line
              key={`h-${index}`}
              x1="30"
              y1={30 + index * 42}
              x2="572"
              y2={30 + index * 42}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          ))}

          <path
            d="M 66 218 C 150 206, 176 96, 270 120 C 350 140, 386 206, 512 74 L 512 236 L 66 236 Z"
            fill="url(#sky-fill)"
          />
          <path
            d="M 82 228 C 178 244, 218 160, 306 168 C 384 174, 430 152, 526 128"
            fill="none"
            stroke="#77746d"
            strokeWidth="1.4"
            strokeDasharray="4 7"
            opacity="0.8"
          />
          <path
            d="M 66 218 C 150 206, 176 96, 270 120 C 350 140, 386 206, 512 74"
            fill="none"
            stroke="#7fa7db"
            strokeWidth="1.8"
            opacity="0.55"
          />
          <path
            d="M 66 218 C 150 206, 176 96, 270 120 C 350 140, 386 206, 512 74"
            fill="none"
            stroke="#b8cde8"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeDasharray="10 16"
            className="run sch-dash"
          />

          <circle cx="270" cy="120" r="3.5" fill="#f2efe9" />
          <circle cx="270" cy="120" r="10" fill="none" stroke="#f2efe9" strokeOpacity="0.35" />

          <circle cx="512" cy="74" r="36" fill="url(#sky-soft)" className="run sch-pulse" />
          <circle cx="512" cy="74" r="16" fill="none" stroke="#a4c1e6" strokeWidth="1.3" />
          <circle cx="512" cy="74" r="5" fill="#ffd4bd" />
          <line x1="512" y1="48" x2="512" y2="64" stroke="#a4c1e6" strokeWidth="1" />
          <line x1="512" y1="84" x2="512" y2="100" stroke="#a4c1e6" strokeWidth="1" />
          <line x1="486" y1="74" x2="502" y2="74" stroke="#a4c1e6" strokeWidth="1" />
          <line x1="522" y1="74" x2="538" y2="74" stroke="#a4c1e6" strokeWidth="1" />

          <text x="40" y="258" fill="#77746d" fontSize="9" fontFamily="var(--font-geist-mono), monospace" letterSpacing="1.6">
            RELEASE
          </text>
          <text x="560" y="258" textAnchor="end" fill="#77746d" fontSize="9" fontFamily="var(--font-geist-mono), monospace" letterSpacing="1.6">
            LANDING
          </text>
        </svg>

        <div className="pointer-events-none relative z-10 flex w-full flex-col justify-between py-0.5">
          <div className="flex items-start justify-between gap-3">
            <div className="border border-[var(--line)] bg-black/65 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-[#c7c4bd] backdrop-blur-sm">
              Webcam → Track → Smoothness
            </div>
            <div className="hidden border border-[var(--steel)]/35 bg-[#0a0f17]/85 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--steel-soft)] backdrop-blur-sm sm:block">
              hackPHS 2026 winner
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["OpenCV tracking", "Trajectory chart", "Arduino LCD", "ElevenLabs coach"].map(
              (item, index) => (
                <span
                  key={item}
                  className={cn(
                    "border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] backdrop-blur-sm",
                    index === 3
                      ? "border-[var(--steel)]/35 bg-[#0a0f17]/85 text-[var(--steel-soft)]"
                      : "border-[var(--line)] bg-black/65 text-[#b8b5ae]",
                  )}
                >
                  {item}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PII Redaction Suite — pipeline                                      */
/* ------------------------------------------------------------------ */
function RedactionSchematic() {
  return (
    <div className="absolute inset-0 flex flex-col p-4 sm:p-5">
      <TopBar left="PII Redaction Suite" right="SEC / 004" />
      <GridBackdrop />

      <div className="relative z-10 mt-4 grid flex-1 grid-cols-1 items-stretch gap-2 min-[440px]:grid-cols-[1fr_auto_1fr]">
        <div className="relative flex flex-col justify-center overflow-hidden border border-[var(--line)] bg-black/50 p-2.5">
          <div className="flex items-center justify-between">
            <Label>Raw input</Label>
            <span className="size-1.5 rounded-full bg-[#77746d]" />
          </div>
          <div className="mt-2 space-y-1.5 font-mono text-[9px] leading-none text-[#b8b5ae] sm:text-[10px]">
            <p className="truncate">
              <span className="text-[#8f8c85]">email:</span> jane@example.com
            </p>
            <p className="truncate">
              <span className="text-[#8f8c85]">token:</span> test_xxxxxxxxxxxx
            </p>
            <p className="truncate">
              <span className="text-[#8f8c85]">phone:</span> +1 555 0100
            </p>
          </div>
          <span className="sch-scan run pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[var(--steel)]/20 to-transparent" />
        </div>

        <div className="flex items-center justify-center">
          <div className="flex h-full min-h-[28px] w-full min-[440px]:w-7 items-center justify-center">
            <svg
              width="28"
              height="44"
              viewBox="0 0 28 44"
              className="rotate-90 min-[440px]:rotate-0"
              aria-hidden="true"
            >
              <path
                d="M1 22 H26"
                stroke="rgba(127,167,219,0.8)"
                strokeWidth="1.2"
                strokeDasharray="4 5"
                className="run sch-dash"
              />
              <path d="M21 17 L27 22 L21 27" fill="none" stroke="#7fa7db" strokeWidth="1.2" />
            </svg>
          </div>
        </div>

        <div className="flex flex-col justify-center border border-[var(--line-strong)] bg-[#0b0b0b]/80 p-2.5">
          <div className="flex items-center justify-between">
            <Label>Sanitized output</Label>
            <span className="size-1.5 rounded-full bg-[var(--signal)]" />
          </div>
          <div className="mt-2 space-y-1.5 font-mono text-[9px] leading-none sm:text-[10px]">
            <p className="truncate">
              <span className="text-[#8f8c85]">email:</span>{" "}
              <span className="rounded-sm border border-[var(--steel)]/40 bg-[var(--steel)]/10 px-1 py-0.5 text-[var(--steel-soft)]">
                [REDACTED]
              </span>
            </p>
            <p className="truncate">
              <span className="text-[#8f8c85]">token:</span>{" "}
              <span className="rounded-sm border border-[var(--steel)]/40 bg-[var(--steel)]/10 px-1 py-0.5 text-[var(--steel-soft)]">
                [REDACTED]
              </span>
            </p>
            <p className="truncate">
              <span className="text-[#8f8c85]">phone:</span>{" "}
              <span className="rounded-sm border border-[var(--steel)]/40 bg-[var(--steel)]/10 px-1 py-0.5 text-[var(--steel-soft)]">
                [REDACTED]
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
        <div className="flex flex-wrap gap-1.5">
          {["Workers API", "Python client", "Express / Fastify", "Uptime monitor"].map((item) => (
            <span
              key={item}
              className="border border-[var(--line)] bg-white/[0.02] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-[#b8b5ae]"
            >
              {item}
            </span>
          ))}
        </div>
        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--steel-soft)]">
          Zyla listing 16371
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Leed Studio — desktop studio layout                                 */
/* ------------------------------------------------------------------ */
function StudioSchematic() {
  return (
    <div className="absolute inset-0 flex flex-col p-4 sm:p-5">
      <TopBar left="Leed Studio" right="PRD / 005" />
      <GridBackdrop />

      <div className="relative z-10 mt-4 flex flex-1 flex-col overflow-hidden rounded-lg border border-[var(--line-strong)] bg-[#060606]/95">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-3 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-[var(--steel)]/80" />
            <span className="size-2 rounded-full bg-[#35332f]" />
            <span className="size-2 rounded-full bg-[#35332f]" />
          </div>
          <div className="flex items-center gap-1">
            <span className="bg-white/[0.06] px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#d6d3cc]">
              workspace
            </span>
            <span className="px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#87847d]">
              git
            </span>
            <span className="px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#87847d]">
              command
            </span>
          </div>
          <span className="hidden font-mono text-[7.5px] uppercase tracking-[0.14em] text-[#8f8c85] sm:inline">
            Tauri v2 · local-first
          </span>
        </div>

        <div className="grid flex-1 grid-cols-[0.62fr_1.25fr_0.9fr] min-h-0">
          {/* File tree */}
          <div className="border-r border-[var(--line)] p-2 sm:p-2.5">
            <Label>Files</Label>
            <div className="mt-2 space-y-1.5 font-mono text-[8px] text-[#9b9891]">
              {[
                { name: "src", indent: 0, active: false },
                { name: "app", indent: 1, active: false },
                { name: "page.tsx", indent: 2, active: true },
                { name: "core", indent: 1, active: false },
                { name: "git.rs", indent: 2, active: false },
                { name: "agent.rs", indent: 2, active: false },
              ].map((file) => (
                <div
                  key={file.name}
                  className={cn(
                    "flex items-center gap-1.5 truncate rounded-sm px-1 py-0.5",
                    file.active && "bg-[var(--steel)]/10 text-[var(--steel-soft)]",
                  )}
                  style={{ paddingLeft: `${4 + file.indent * 9}px` }}
                >
                  <span
                    className={cn(
                      "size-1 shrink-0 rounded-[1px]",
                      file.active ? "bg-[var(--steel)]" : "bg-[#525a67]",
                    )}
                  />
                  {file.name}
                </div>
              ))}
            </div>
            <div className="mt-3 border-t border-[var(--line)] pt-2">
              <Label>Git</Label>
              <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[8px] text-[#9b9891]">
                <span className="size-1.5 rounded-full bg-[var(--signal)]" />
                main · clean
              </div>
            </div>
          </div>

          {/* Editor */}
          <div className="relative overflow-hidden border-r border-[var(--line)] bg-black/40 p-2 sm:p-2.5">
            <div className="flex items-center justify-between">
              <Label>Editor</Label>
              <span className="font-mono text-[7.5px] text-[#85827b]">Rust 2021</span>
            </div>
            <div className="mt-3 space-y-[7px] font-mono text-[8px] leading-none">
              {[
                [0, 44, "#77746d"],
                [12, 62, "#c7c4bd"],
                [12, 48, "#a4c1e6"],
                [24, 56, "#9b9891"],
                [24, 36, "#77746d"],
                [12, 52, "#c7c4bd"],
                [0, 26, "#77746d"],
                [0, 38, "#77746d"],
              ].map(([indent, width, color], index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="w-3 text-right text-[7px] text-[#7d7a74]">{index + 1}</span>
                  <span
                    className="h-1.5 rounded-[1px]"
                    style={{
                      marginLeft: indent as number,
                      width: `${width}%`,
                      backgroundColor: color as string,
                      opacity: 0.75,
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 border border-[var(--line)] bg-[#090909] px-2 py-1.5">
              <span className="truncate font-mono text-[8px] text-[#9b9891]">
                <span className="text-[var(--steel)]">›</span> command panel
              </span>
              <span className="sch-blink run h-2.5 w-[4px] bg-[var(--steel)]" />
            </div>
            <span className="sch-scan run pointer-events-none absolute inset-x-0 top-6 h-10 bg-gradient-to-b from-transparent via-[var(--steel)]/8 to-transparent" />
          </div>

          {/* Agent chat */}
          <div className="p-2 sm:p-2.5">
            <div className="flex items-center justify-between">
              <Label>Agent</Label>
              <span className="flex items-center gap-1 font-mono text-[7px] uppercase tracking-[0.1em] text-[#8a919e]">
                <span className="status-dot" aria-hidden="true" />
                ready
              </span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1">
              {["Model", "Effort", "Mode"].map((control) => (
                <div
                  key={control}
                  className="border border-[var(--line)] bg-white/[0.025] px-1 py-1 text-center font-mono text-[7px] uppercase tracking-[0.06em] text-[#b8b5ae]"
                >
                  {control}
                  <span className="mx-auto mt-1 block h-0.5 w-3/5 bg-[var(--steel)]/70" />
                </div>
              ))}
            </div>
            <div className="mt-2.5 space-y-2">
              <div className="ml-auto w-[86%] rounded-md rounded-br-sm border border-[var(--line)] bg-white/[0.04] p-2">
                <span className="block h-1 w-11/12 bg-white/20" />
                <span className="mt-1.5 block h-1 w-3/5 bg-white/10" />
              </div>
              <div className="w-[92%] rounded-md rounded-bl-sm border border-[var(--steel)]/25 bg-[var(--steel)]/[0.07] p-2">
                <span className="block h-1 w-full bg-[var(--steel)]/40" />
                <span className="mt-1.5 block h-1 w-4/5 bg-[var(--steel)]/25" />
                <span className="mt-1.5 block h-1 w-2/3 bg-[var(--steel)]/15" />
                <span className="sch-blink run mt-2 block h-2 w-[4px] bg-[var(--steel)]" />
              </div>
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 border-t border-[var(--line)] pt-2 font-mono text-[7px] uppercase tracking-[0.1em] text-[#8f8c85]">
              <span>Side chat</span>
              <span className="text-[var(--steel)]">·</span>
              <span>OpenCode CLI</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Neurin — spiking graph + capacity curve                             */
/* ------------------------------------------------------------------ */
function NeuralSchematic() {
  const layers = [
    { x: 58, ys: [78, 122, 166, 210] },
    { x: 152, ys: [58, 96, 134, 172, 210] },
    { x: 252, ys: [82, 128, 174, 214] },
    { x: 348, ys: [98, 146, 194] },
  ];
  const edges: { x1: number; y1: number; x2: number; y2: number; hot?: boolean }[] = [];
  layers.forEach((layer, li) => {
    const next = layers[li + 1];
    if (!next) return;
    layer.ys.forEach((y, yi) => {
      next.ys.forEach((ny, ni) => {
        if ((yi + ni + li) % 2 === 0 || (yi + ni) % 3 === 0) {
          edges.push({
            x1: layer.x,
            y1: y,
            x2: next.x,
            y2: ny,
            hot: (li === 1 && yi === 2 && ni === 1) || (li === 2 && yi === 1 && ni === 2),
          });
        }
      });
    });
  });

  return (
    <div className="absolute inset-0 flex flex-col p-4 sm:p-5">
      <TopBar left="Neurin / Spiking graph" right="AI / 006" />
      <GridBackdrop />

      <div className="relative z-10 mt-3 grid flex-1 grid-cols-1 gap-3 min-[460px]:grid-cols-[1.15fr_0.85fr]">
        <div className="relative overflow-hidden border border-[var(--line)] bg-black/40">
          <div className="flex items-center justify-between px-2.5 pt-2">
            <Label>Event-driven graph</Label>
            <span className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-[#8f8c85]">
              std only · 0 deps
            </span>
          </div>
          <svg
            viewBox="0 0 410 280"
            preserveAspectRatio="xMidYMid meet"
            className="absolute inset-x-0 bottom-0 h-[86%] w-full"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="neuron-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#7fa7db" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#7fa7db" stopOpacity="0" />
              </radialGradient>
            </defs>
            {edges.map((edge, index) => (
              <line
                key={index}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                stroke={edge.hot ? "#7fa7db" : "#525b6a"}
                strokeOpacity={edge.hot ? 0.85 : 0.32}
                strokeWidth={edge.hot ? 1.2 : 0.8}
                strokeDasharray={edge.hot ? "4 5" : undefined}
                className={edge.hot ? "run sch-dash" : undefined}
              />
            ))}
            {layers.map((layer, li) =>
              layer.ys.map((y, yi) => {
                const hot =
                  (li === 1 && yi === 2) || (li === 2 && yi === 1) || (li === 3 && yi === 2);
                return (
                  <g key={`${li}-${yi}`}>
                    {hot && (
                      <circle cx={layer.x} cy={y} r="19" fill="url(#neuron-glow)" className="run sch-pulse" />
                    )}
                    <circle
                      cx={layer.x}
                      cy={y}
                      r={hot ? 6 : 4.3}
                      fill={hot ? "#ffb28c" : "#77746d"}
                      stroke={hot ? "#7fa7db" : "#262c36"}
                      strokeWidth="1.6"
                    />
                  </g>
                );
              }),
            )}
            <text x="40" y="272" fill="#6f6c66" fontSize="8" fontFamily="var(--font-geist-mono), monospace" letterSpacing="1.4">
              INPUT
            </text>
            <text x="368" y="272" textAnchor="end" fill="#6f6c66" fontSize="8" fontFamily="var(--font-geist-mono), monospace" letterSpacing="1.4">
              RECALL
            </text>
          </svg>
        </div>

        <div className="flex flex-col gap-2">
          <div className="border border-[var(--line)] bg-black/40 p-2.5">
            <div className="flex items-center justify-between">
              <Label>Word recall</Label>
              <span className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-[var(--signal)]">
                67 tests
              </span>
            </div>
            <p className="mt-2 font-display text-[clamp(1.55rem,3vw,2.05rem)] font-bold leading-none tracking-[-0.03em] text-[var(--ink)]">
              0.98 <span className="text-[var(--steel)]">± 0.01</span>
            </p>
            <p className="mt-1.5 font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-[#8a919e]">
              16 words · deep feedback
            </p>
            <svg viewBox="0 0 220 64" className="mt-2 h-auto w-full" aria-hidden="true">
              <line x1="6" y1="14" x2="214" y2="14" stroke="#77746d" strokeDasharray="3 4" strokeWidth="1" />
              <line x1="6" y1="58" x2="214" y2="58" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              <path
                d="M8 54 C 44 52, 62 30, 96 22 C 126 15, 150 18, 212 15"
                fill="none"
                stroke="#7fa7db"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="212" cy="15" r="3" fill="#ffd4bd" className="run sch-pulse" />
              <text x="8" y="11" fill="#8a919e" fontSize="7" fontFamily="var(--font-geist-mono), monospace" letterSpacing="1.1">
                0.99 READOUT CEILING
              </text>
            </svg>
          </div>
          <div className="flex items-center justify-between gap-2 border border-[var(--line)] bg-black/40 px-2.5 py-2">
            <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#9b9891]">
              Homeostatic · reward-modulated STDP
            </span>
            <span className="size-1.5 shrink-0 rounded-full bg-[var(--steel)]" />
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-3 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-2.5 font-mono text-[8px] uppercase tracking-[0.12em] text-[#8f8c85]">
        <span>Sparse · event-driven · measured</span>
        <span className="hidden text-[var(--steel-soft)] sm:inline">Failure modes documented</span>
      </div>
    </div>
  );
}

const SCHEMATICS: Record<SchematicType, () => ReactNode> = {
  compiler: CompilerSchematic,
  terminal: TerminalSchematic,
  trajectory: TrajectorySchematic,
  redaction: RedactionSchematic,
  studio: StudioSchematic,
  neural: NeuralSchematic,
};

export function ProjectSchematic({
  type,
  always = false,
  className,
}: {
  type: SchematicType;
  always?: boolean;
  className?: string;
}) {
  const Component = SCHEMATICS[type];
  return (
    <div
      className={cn(
        "schematic relative h-full w-full overflow-hidden bg-[#050505]",
        className,
      )}
      data-always={always ? "true" : undefined}
      aria-hidden="true"
    >
      <div className="noise-panel pointer-events-none absolute inset-0 opacity-[0.035]" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 68% 40%, rgba(127,167,219,0.08), transparent 62%)",
        }}
      />
      <Component />
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { toast } from "sonner";
import { ArrowUpRight, Check, Copy, FileText } from "lucide-react";

import { BrandIcon } from "@/components/brand-icon";
import { SectionHeader } from "@/components/section-header";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { letter } from "@/content/letter";
import { mailtoHref, profile, socials } from "@/content/profile";
import { copyText } from "@/lib/clipboard";

const SOCIAL_KEY = {
  GitHub: "github",
  X: "x",
  YouTube: "youtube",
} as const;

const MAIL_SUBJECT = "Hard problem for VsadLabs";

export function AskSection() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (letterOpen) lenis.stop();
    else lenis.start();
  }, [letterOpen, lenis]);

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const handleCopy = async () => {
    const ok = await copyText(profile.email);
    if (!ok) {
      toast.error("Clipboard unavailable", { description: `Email: ${profile.email}` });
      return;
    }
    setCopied(true);
    toast.success("Email copied", { description: profile.email });
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  const paragraphs = letter.paragraphs;
  const signature = paragraphs[paragraphs.length - 1];

  return (
    <section
      id="ask"
      aria-labelledby="ask-title"
      className="section-shell relative overflow-hidden border-t border-[var(--line)]"
    >
      <div
        className="pointer-events-none absolute top-[8%] left-1/2 -z-0 h-[560px] w-[min(92vw,900px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,77,28,0.1),transparent_66%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="wrap relative">
        <div data-reveal>
          <SectionHeader
            id="ask-title"
            index="05"
            label="The Ask"
            title={
              <>
                Give me the hardest problem on your desk
                <span className="text-[var(--ember)]">.</span>
              </>
            }
            description={
              <>
                {letter.note} No job title, no comfortable seat — just the least-specified problem
                in the room and a chance to turn it into a working system.
              </>
            }
          />
        </div>

        {/* Letter preview */}
        <div className="panel corner-ticks mt-10 overflow-hidden rounded-2xl sm:mt-12" data-reveal>
          <div className="grid lg:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)]">
            <aside className="flex flex-col justify-between gap-8 border-b border-[var(--line)] p-6 sm:p-8 lg:border-r lg:border-b-0 lg:p-10">
              <div>
                <p className="mono-label text-[var(--ember)]">The Ask / A letter to Elon</p>
                <dl className="mt-7 space-y-5">
                  <div>
                    <dt className="mono-label text-[#87847d]">To</dt>
                    <dd className="mt-1.5 font-display text-[1.35rem] font-bold uppercase leading-none tracking-[-0.02em] text-[var(--ink)]">
                      Elon
                    </dd>
                  </div>
                  <div>
                    <dt className="mono-label text-[#87847d]">From</dt>
                    <dd className="mt-1.5">
                      <span className="block font-display text-[1.35rem] font-bold uppercase leading-none tracking-[-0.02em] text-[var(--ink)]">
                        VsadLabs
                      </span>
                      <span className="mt-1.5 block text-[12.5px] leading-relaxed text-[#8e8b84]">
                        Owner, VSAD — Vortex Systems and Defenses
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="mono-label text-[#87847d]">Subject</dt>
                    <dd className="mt-1.5 text-[14px] leading-relaxed text-[#c1beb7]">
                      The hardest, least-specified problem on your desk.
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <p className="text-[12.5px] leading-relaxed text-[#8f8c85]">{letter.note}</p>
                <Button
                  className="mt-5 w-full sm:w-auto"
                  onClick={() => setLetterOpen(true)}
                  data-cursor="READ"
                >
                  <FileText className="size-4" aria-hidden="true" />
                  Read the full letter
                </Button>
              </div>
            </aside>

            <div className="relative p-6 sm:p-8 lg:p-10 xl:p-12">
              <span
                className="display pointer-events-none absolute top-1 right-5 text-[9rem] leading-none text-[var(--ember)]/15"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <div className="relative space-y-5">
                <p className="text-[clamp(1.18rem,1.75vw,1.5rem)] font-medium leading-snug tracking-[-0.015em] text-[var(--ink)]">
                  {paragraphs[1]}
                </p>
                <p className="text-[15px] leading-[1.8] text-[#b8b5ae]">{paragraphs[2]}</p>
                <p
                  className="flex items-center gap-2 py-1 font-mono text-[13px] tracking-[0.3em] text-[#87847d]"
                  aria-hidden="true"
                >
                  <span>·</span>
                  <span>·</span>
                  <span>·</span>
                </p>
                <p className="text-[15px] leading-[1.8] text-[#b8b5ae]">{paragraphs[6]}</p>
                <p className="whitespace-pre-line border-t border-[var(--line)] pt-5 font-display text-[15px] font-semibold leading-relaxed tracking-[-0.005em] text-[var(--ink)]">
                  {signature}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Deliverables */}
        <div className="mt-14 sm:mt-18" data-reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <div>
              <p className="mono-label text-[var(--ember)]">Trial problem / Four deliverables</p>
              <h3 className="h3 mt-3 text-[clamp(1.9rem,3vw,2.75rem)] text-[var(--ink)]">
                What I hand back<span className="text-[var(--ember)]">.</span>
              </h3>
            </div>
            <p className="max-w-[42ch] text-[14px] leading-relaxed text-[#96938c]">
              A real problem, not a toy. Judge me by the output — not by the résumé.
            </p>
          </div>

          <ol className="mt-8 grid gap-px overflow-hidden border-y border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {letter.deliverables.map((item) => (
              <li
                key={item.index}
                className="group bg-black p-6 transition-colors duration-500 hover:bg-[#070707] lg:p-7"
              >
                <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[var(--ember)]">
                  {item.index}
                </span>
                <h4 className="mt-4 max-w-[20ch] font-display text-[1.2rem] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
                  {item.title}
                </h4>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#96938c]">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Direct contact */}
        <div
          className="panel corner-ticks relative mt-14 overflow-hidden rounded-2xl sm:mt-18"
          data-reveal
        >
          <div
            className="pointer-events-none absolute -top-44 -right-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(255,77,28,0.22),transparent_66%)] blur-2xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-10 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:p-12">
            <div>
              <p className="eyebrow">Direct line</p>
              <h3 className="h3 mt-5 max-w-[17ch] text-[clamp(2rem,3.6vw,3.15rem)] leading-[0.98] text-[var(--ink)]">
                Bring me the problem nobody has a ticket for
                <span className="text-[var(--ember)]">.</span>
              </h3>
              <p className="body-copy mt-5 max-w-[46ch] text-[15px]">
                No forms, no gatekeepers. Email works. Tell me what is broken, what is missing, or
                what should exist and doesn&apos;t.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <a href={mailtoHref(MAIL_SUBJECT)} data-cursor="MAIL">
                    Send the brief
                    <ArrowUpRight className="btn-arrow size-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={handleCopy}
                  data-cursor={copied ? "COPIED" : "COPY"}
                >
                  {copied ? (
                    <Check className="size-4 text-[var(--signal)]" aria-hidden="true" />
                  ) : (
                    <Copy className="size-4" aria-hidden="true" />
                  )}
                  {copied ? "Copied" : "Copy email"}
                </Button>
                <span className="sr-only" role="status" aria-live="polite">
                  {copied ? `Copied ${profile.email} to clipboard` : ""}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8 border-t border-[var(--line)] pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div>
                <p className="mono-label text-[#8f8c85]">Direct email</p>
                <a
                  href={mailtoHref(MAIL_SUBJECT)}
                  className="link-underline mt-2 inline-block break-all text-[clamp(1.05rem,1.6vw,1.35rem)] font-medium tracking-[-0.01em] text-[var(--ink)]"
                  data-cursor="MAIL"
                >
                  {profile.email}
                </a>
                <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8f8c85]">
                  Direct line to the owner
                </p>
              </div>

              <div>
                <p className="mono-label text-[#8f8c85]">Elsewhere</p>
                <div className="mt-3 grid gap-2">
                  {socials.map((social) => {
                    const key = SOCIAL_KEY[social.label as keyof typeof SOCIAL_KEY];
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-h-[54px] items-center justify-between gap-4 rounded-lg border border-[var(--line)] bg-black/30 px-4 transition-colors duration-300 hover:border-[var(--line-strong)] hover:bg-white/[0.04]"
                        data-cursor="VISIT"
                      >
                        <span className="flex items-center gap-3">
                          <BrandIcon name={key} className="size-4 text-[#d6d3cc]" />
                          <span>
                            <span className="block text-[14px] font-medium leading-tight text-[var(--ink)]">
                              {social.label}
                            </span>
                            <span className="mt-0.5 block font-mono text-[10px] tracking-[0.08em] text-[#8f8c85]">
                              {social.handle}
                            </span>
                          </span>
                        </span>
                        <ArrowUpRight
                          className="size-4 text-[#87847d] transition-colors duration-300 group-hover:text-[var(--ember)]"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full letter dialog */}
      <Dialog open={letterOpen} onOpenChange={setLetterOpen}>
        <DialogContent
          className="top-1/2 left-1/2 flex max-h-[90dvh] w-[min(94vw,760px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-0 overflow-hidden rounded-2xl border-[var(--line-strong)] bg-[#060606] p-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95"
          closeLabel="Close letter"
        >
          <div
            className="dossier-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain p-6 sm:p-10 sm:pb-12"
            data-lenis-prevent
          >
            <p className="mono-label text-[var(--ember)]">The Ask / Full letter</p>
            <DialogTitle className="h3 mt-4 text-[clamp(1.9rem,4vw,2.75rem)] leading-[1.02] tracking-[-0.03em] text-[var(--ink)]">
              A Letter to Elon
            </DialogTitle>
            <DialogDescription className="mt-3 max-w-[52ch] text-[13.5px] leading-relaxed text-[#8e8b84]">
              {letter.note}
            </DialogDescription>

            <div className="mt-7 h-px w-full bg-[var(--line)]" aria-hidden="true" />

            <div className="mt-7 space-y-5">
              <p className="font-display text-[1.5rem] font-bold leading-none tracking-[-0.02em] text-[var(--ink)]">
                {paragraphs[0]}
              </p>
              {paragraphs.slice(1, -1).map((paragraph) => (
                <p key={paragraph.slice(0, 36)} className="text-[15.5px] leading-[1.85] text-[#cfccc5]">
                  {paragraph}
                </p>
              ))}
              <p className="whitespace-pre-line border-t border-[var(--line)] pt-6 font-display text-[16px] font-semibold leading-relaxed tracking-[-0.005em] text-[var(--ink)]">
                {signature}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild>
                <a href={mailtoHref("Re: The Ask — a hard problem")} data-cursor="MAIL">
                  Reply to the letter
                  <ArrowUpRight className="btn-arrow size-4" aria-hidden="true" />
                </a>
              </Button>
              <Button variant="ghost" onClick={() => setLetterOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}

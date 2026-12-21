"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { toast } from "sonner";

import { BrandIcon } from "@/components/brand-icon";
import { Button } from "@/components/ui/button";
import { copyText } from "@/lib/clipboard";
import { mailtoHref, navItems, profile, socials } from "@/content/profile";

const SOCIAL_KEY = {
  GitHub: "github",
  X: "x",
  YouTube: "youtube",
} as const;

export function Footer() {
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();

  const handleCopy = async () => {
    const ok = await copyText(profile.email);
    if (ok) {
      setCopied(true);
      toast.success("Email copied", { description: profile.email });
      window.setTimeout(() => setCopied(false), 2200);
    } else {
      toast.error("Copy unavailable", { description: profile.email });
    }
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-[var(--line)] bg-black pt-20 pb-10 sm:pt-24"
    >
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
          <div>
            <h2 className="serif-display text-[clamp(2.8rem,6vw,5.1rem)] text-[var(--bone)]">
              Have a <em className="italic text-[var(--steel-soft)]">hard</em> problem?
            </h2>
            <p className="body-copy mt-4 max-w-[44ch]">
              Direct line only — no forms, no tracking, no noise. Email works best for technical
              inquiries or private build walkthroughs.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <a href={mailtoHref("Hard problem for VsadLabs")} data-cursor="MAIL">
                  {profile.email}
                  <ArrowUpRight className="btn-arrow size-4" aria-hidden="true" />
                </a>
              </Button>
              <Button variant="ghost" size="lg" onClick={handleCopy} data-cursor="COPY">
                {copied ? (
                  <>
                    <Check className="size-4 text-[var(--signal)]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-4" aria-hidden="true" />
                    Copy email
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:justify-between lg:justify-end lg:gap-14">
            <div>
              <p className="mono-label text-[#7e838c]">Index</p>
              <ul className="mt-3.5 space-y-2">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="link-underline text-[13.5px] text-[#b4b9c2] hover:text-[var(--bone)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mono-label text-[#7e838c]">Elsewhere</p>
              <ul className="mt-3.5 space-y-2">
                {socials.map((social) => {
                  const key = SOCIAL_KEY[social.label as keyof typeof SOCIAL_KEY];
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[13.5px] text-[#b4b9c2] transition-colors hover:text-[var(--bone)]"
                        data-cursor="VISIT"
                      >
                        <BrandIcon name={key} className="size-3.5 text-[#7e838c]" />
                        <span className="link-underline">{social.label}</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10.5px] text-[#7e838c]">
            © {year} VsadLabs · VSAD — Vortex Systems and Defenses
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--line)] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#b4b9c2] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--bone)] sm:self-auto"
            data-cursor="TOP"
          >
            Top
            <ArrowUp className="size-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

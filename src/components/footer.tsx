import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";

import { BrandIcon } from "@/components/brand-icon";
import { CommandTrigger } from "@/components/command-trigger";
import { mailtoHref, navItems, profile, socials } from "@/content/profile";

const SOCIAL_KEY = {
  GitHub: "github",
  X: "x",
  YouTube: "youtube",
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[var(--line)] bg-black">
      <div className="wrap relative pt-16 pb-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-16">
          <div>
            <a
              href="#top"
              className="group inline-flex items-center gap-3"
            >
              <span className="relative flex size-11 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-black">
                <Image
                  src="/brand/vsad-mark.png"
                  alt=""
                  width={52}
                  height={52}
                  className="size-12 object-cover transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"
                />
              </span>
              <span className="flex flex-col">
                <span className="font-display text-[1.15rem] font-extrabold leading-none tracking-[-0.02em] text-[var(--ink)]">
                  VSAD<span className="text-[var(--ember)]">LABS</span>
                </span>
                <span className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.17em] text-[#8f8c85]">
                  Vortex Systems and Defenses
                </span>
              </span>
              <span className="sr-only">— back to top</span>
            </a>

            <p className="display mt-7 max-w-[13ch] text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[0.9] tracking-[-0.04em] text-[var(--ink)]">
              Build in silence.
              <br />
              <span className="text-outline">Let the empire speak.</span>
            </p>

            <p className="mt-6 max-w-[44ch] text-[13.5px] leading-relaxed text-[#8e8b84]">
              One owner. Fifteen divisions. Architecture, implementation, verification, and the final
              call — all under one roof.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:pt-2">
            <div>
              <p className="mono-label text-[#87847d]">Index</p>
              <ul className="mt-4 space-y-1">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="group inline-flex min-h-8 items-center gap-2.5 text-[14px] text-[#b8b5ae] transition-colors hover:text-white"
                    >
                      <span className="font-mono text-[10px] tracking-[0.08em] text-[#817e77] transition-colors group-hover:text-[var(--ember)]">
                        {item.index}
                      </span>
                      <span className="link-underline">{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mono-label text-[#87847d]">Elsewhere</p>
              <ul className="mt-4 space-y-2">
                {socials.map((social) => {
                  const key = SOCIAL_KEY[social.label as keyof typeof SOCIAL_KEY];
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-8 items-center gap-2 text-[14px] text-[#b8b5ae] transition-colors hover:text-white"
                        data-cursor="VISIT"
                      >
                        <BrandIcon name={key} className="size-3.5 text-[#8e8b84]" />
                        <span className="link-underline">
                          {social.label}
                          <ArrowUpRight className="size-3" aria-hidden="true" />
                        </span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                      <span className="block pl-[22px] font-mono text-[10px] tracking-[0.06em] text-[#85827b]">
                        {social.handle}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="mono-label text-[#87847d]">Direct</p>
              <a
                href={mailtoHref("Hard problem for VsadLabs")}
                className="link-underline mt-4 min-h-8 break-all text-[14px] text-[#b8b5ae] transition-colors hover:text-white"
                data-cursor="MAIL"
              >
                {profile.email}
              </a>
              <p className="mt-3 max-w-[26ch] text-[12.5px] leading-relaxed text-[#8f8c85]">
                No forms. No analytics. No tracking cookies on this site.
              </p>
              <CommandTrigger className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--line)] bg-white/[0.02] px-3.5 font-mono text-[10px] tracking-[0.14em] whitespace-nowrap text-[#a6a39c] uppercase transition-colors hover:border-[var(--line-strong)] hover:text-white" />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--line)] pt-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.13em] text-[#87847d]">
            © {year} VsadLabs · VSAD — Vortex Systems and Defenses
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#87847d]">
              Built from first principles
            </p>
            <a
              href="#top"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--line)] px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#c9c6bf] transition-colors hover:border-[var(--line-strong)] hover:text-white"
              data-cursor="TOP"
            >
              Back to top
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none relative select-none overflow-hidden pb-2 sm:pb-4" aria-hidden="true">
        <p className="display text-center whitespace-nowrap text-[clamp(3.25rem,16.3vw,16.5rem)] leading-[0.8] tracking-[-0.055em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.095)]">
          VSADLABS
        </p>
      </div>
    </footer>
  );
}

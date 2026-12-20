"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MenuIcon, SearchIcon, ArrowUpRight } from "lucide-react";
import { useLenis } from "lenis/react";

import { BrandIcon } from "@/components/brand-icon";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { mailtoHref, navItems, profile, socials } from "@/content/profile";
import { cn } from "@/lib/utils";

const SECTION_IDS = ["top", ...navItems.map((item) => item.id)];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const frame = useRef(0);
  const lenis = useLenis();

  useEffect(() => {
    const update = () => {
      frame.current = 0;
      const scrollY = window.scrollY;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrolled(scrollY > 28);
      setProgress(Math.min(1, Math.max(0, scrollY / max)));

      const probe = scrollY + window.innerHeight * 0.34;
      let current = "top";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (frame.current) return;
      frame.current = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame.current) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  useEffect(() => {
    if (!lenis) return;
    if (menuOpen) lenis.stop();
    else lenis.start();
  }, [menuOpen, lenis]);

  const openCommand = useCallback(() => {
    window.dispatchEvent(new CustomEvent("vsad:open-command"));
  }, []);

  const closeMenuAndScroll = useCallback(
    (id: string) => {
      setMenuOpen(false);
      window.setTimeout(() => {
        lenis?.start();
        lenis?.scrollTo(`#${id}`, { duration: 1.1 });
      }, 80);
    },
    [lenis],
  );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || menuOpen
            ? "glass border-b border-[var(--line)]"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-4">
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-3"
          >
            <span className="relative flex size-9 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-black">
              <Image
                src="/brand/vsad-mark.png"
                alt=""
                width={44}
                height={44}
                className="size-10 object-cover transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"
                priority
              />
            </span>
            <span className="flex items-baseline gap-1.5">
              <span className="font-display text-[1.3rem] font-extrabold leading-none tracking-[-0.03em] text-[var(--ink)]">
                VSAD
              </span>
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-[var(--ember)]">
                Labs
              </span>
              <span className="sr-only">— back to top</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "group relative flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] transition-colors duration-300",
                    isActive ? "text-[var(--ink)]" : "text-[#96938c] hover:text-[var(--ink)]",
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[9px] tracking-[0.08em] transition-colors",
                      isActive ? "text-[var(--ember)]" : "text-[#85827b] group-hover:text-[#96938c]",
                    )}
                  >
                    {item.index}
                  </span>
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-3.5 -bottom-[1px] h-px origin-left bg-[var(--ember)] transition-transform duration-300",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCommand}
              className="hidden h-10 items-center gap-2 rounded-full border border-[var(--line)] bg-white/[0.025] px-3 text-[12px] text-[#a8a59e] transition-colors hover:border-[var(--line-strong)] hover:bg-white/[0.06] hover:text-[var(--ink)] sm:flex"
            >
              <span className="sr-only">Open command palette:</span>
              <SearchIcon className="size-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Command</span>
              <kbd className="ml-1 rounded border border-white/10 bg-black/50 px-1.5 py-0.5 font-mono text-[10px] text-[#8b8881]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={openCommand}
              aria-label="Open command palette"
              className="inline-flex size-11 items-center justify-center rounded-full border border-[var(--line)] bg-white/[0.025] text-[#c9c6bf] transition-colors hover:border-[var(--line-strong)] hover:text-white sm:hidden"
            >
              <SearchIcon className="size-4" aria-hidden="true" />
            </button>

            <Button asChild size="sm" className="hidden md:inline-flex">
              <a href={mailtoHref("Hard problem for VsadLabs")} data-cursor="MAIL">
                Let&apos;s talk
                <ArrowUpRight className="btn-arrow size-4" aria-hidden="true" />
              </a>
            </Button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="inline-flex size-11 items-center justify-center rounded-full border border-[var(--line)] bg-white/[0.025] text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] hover:bg-white/[0.07] lg:hidden"
            >
              <MenuIcon className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-[var(--ember)]"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      </header>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          id="mobile-nav"
          side="right"
          className="w-[min(94vw,440px)] gap-0 border-l border-[var(--line-strong)] bg-[#040404] p-0"
          closeLabel="Close menu"
        >
          <SheetTitle className="sr-only">Site navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Jump to a section, open the command palette, or contact VsadLabs.
          </SheetDescription>

          <div className="flex h-full flex-col overflow-y-auto dossier-scroll">
            <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-5 pr-20">
              <span className="mono-label text-[var(--ember)]">Index // 05 sections</span>
              <span className="mono-label text-[#8f8c85]">2026</span>
            </div>

            <nav aria-label="Mobile" className="flex flex-col px-3 py-4">
              {navItems.map((item) => (
                <SheetClose asChild key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      closeMenuAndScroll(item.id);
                    }}
                    className="group flex items-center justify-between gap-4 rounded-lg px-3 py-4 transition-colors hover:bg-white/[0.04]"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px] tracking-[0.12em] text-[var(--ember)]">
                        {item.index}
                      </span>
                      <span className="font-display text-[2rem] font-bold uppercase leading-none tracking-[-0.03em] text-[var(--ink)] transition-transform duration-300 group-hover:translate-x-1">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="size-5 text-[#87847d] transition-colors group-hover:text-[var(--ember)]"
                      aria-hidden="true"
                    />
                  </a>
                </SheetClose>
              ))}
            </nav>

            <div className="mt-auto space-y-5 border-t border-[var(--line)] px-6 py-6">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  window.setTimeout(openCommand, 120);
                }}
                className="flex w-full items-center justify-between rounded-full border border-[var(--line)] bg-white/[0.025] px-4 py-3 text-left text-[13px] text-[#c9c6bf] transition-colors hover:border-[var(--line-strong)] hover:text-white"
              >
                <span className="flex items-center gap-2">
                  <SearchIcon className="size-4" aria-hidden="true" />
                  Command palette
                </span>
                <kbd className="font-mono text-[10px] text-[#8f8c85]">⌘K</kbd>
              </button>

              <div className="flex flex-wrap gap-2">
                {socials.map((social) => {
                  const key =
                    social.label === "GitHub" ? "github" : social.label === "X" ? "x" : "youtube";
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] px-4 text-[13px] text-[#c9c6bf] transition-colors hover:border-[var(--line-strong)] hover:text-white"
                    >
                      <BrandIcon name={key} className="size-3.5" />
                      {social.label}
                    </a>
                  );
                })}
              </div>

              <div className="space-y-1">
                <p className="mono-label text-[#8f8c85]">Direct line</p>
                <a
                  href={mailtoHref("Hard problem for VsadLabs")}
                  className="link-underline break-all text-[15px] text-[var(--ink)]"
                >
                  {profile.email}
                </a>
              </div>

              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8d8a84]">
                <span className="status-dot" aria-hidden="true" />
                Available for hard problems
              </p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, MenuIcon } from "lucide-react";
import { useLenis } from "lenis/react";

import { BrandIcon } from "@/components/brand-icon";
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
      setScrolled(scrollY > 24);
      setProgress(Math.min(1, Math.max(0, scrollY / max)));

      const probe = scrollY + window.innerHeight * 0.36;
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

  const closeMenuAndScroll = useCallback(
    (id: string) => {
      setMenuOpen(false);
      window.setTimeout(() => {
        lenis?.start();
        lenis?.scrollTo(`#${id}`, { duration: 1.05 });
      }, 70);
    },
    [lenis],
  );

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4 sm:pt-5">
        <div
          className={cn(
            "pointer-events-auto relative flex h-12 items-center gap-1 overflow-hidden rounded-full px-2 transition-[background-color,border-color,box-shadow,max-width] duration-500 sm:h-[50px] sm:gap-2 sm:px-2.5",
            "glass-pill",
            scrolled && "border-white/[0.13] bg-[#08090c]/82",
          )}
        >
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-2 rounded-full py-1 pr-2.5 pl-1 transition-colors hover:bg-white/[0.04]"
          >
            <span className="flex size-7 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-black">
              <Image
                src="/brand/vsad-mark.png"
                alt=""
                width={32}
                height={32}
                className="size-8 object-cover grayscale contrast-125 transition-transform duration-500 group-hover:scale-110"
                priority
              />
            </span>
            <span className="text-[13px] font-medium tracking-[-0.015em] text-[var(--bone)]">
              VsadLabs
            </span>
            <span className="sr-only">— back to top</span>
          </a>

          <span className="hidden h-4 w-px bg-white/10 md:block" aria-hidden="true" />

          <nav aria-label="Primary" className="hidden items-center gap-0.5 md:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-250",
                    isActive
                      ? "bg-white/[0.08] text-[var(--bone)]"
                      : "text-[#9a9fa8] hover:bg-white/[0.04] hover:text-[var(--bone)]",
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href="#contact"
            className="hidden h-8 items-center gap-1.5 rounded-full bg-[var(--bone)] px-3.5 text-[12.5px] font-medium text-[#050608] transition-colors hover:bg-white md:inline-flex"
            data-cursor="MAIL"
          >
            Contact
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="inline-flex size-9 items-center justify-center rounded-full text-[var(--bone)] transition-colors hover:bg-white/[0.08] md:hidden"
          >
            <MenuIcon className="size-4" aria-hidden="true" />
          </button>

          {/* Hairline scroll progress along the pill bottom */}
          <span
            className="pointer-events-none absolute inset-x-3 bottom-0 h-px origin-left bg-[var(--steel)]/85 transition-opacity duration-300"
            style={{
              transform: `scaleX(${progress})`,
              opacity: progress > 0.01 ? 1 : 0,
            }}
            aria-hidden="true"
          />
        </div>
      </header>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          id="mobile-nav"
          side="right"
          className="w-[min(92vw,380px)] gap-0 border-l border-[var(--line-strong)] bg-[#050608] p-0"
          closeLabel="Close menu"
        >
          <SheetTitle className="sr-only">Site navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Navigate to a section or contact VsadLabs.
          </SheetDescription>

          <div className="flex h-full flex-col overflow-y-auto dossier-scroll">
            <div className="flex items-center border-b border-[var(--line)] px-6 py-5 pr-16">
              <span className="text-[13px] font-medium text-[var(--bone)]">VsadLabs</span>
            </div>

            <nav aria-label="Mobile" className="flex flex-col px-3 py-5">
              {navItems.map((item) => (
                <SheetClose asChild key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      closeMenuAndScroll(item.id);
                    }}
                    className="group flex items-center justify-between rounded-xl px-4 py-4 transition-colors hover:bg-white/[0.04]"
                  >
                    <span className="serif-display text-[2.1rem] text-[var(--bone)] transition-transform duration-300 group-hover:translate-x-1">
                      {item.label}
                    </span>
                    <ArrowUpRight
                      className="size-4 text-[#7e838c] transition-colors group-hover:text-[var(--steel)]"
                      aria-hidden="true"
                    />
                  </a>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    closeMenuAndScroll("contact");
                  }}
                  className="group flex items-center justify-between rounded-xl px-4 py-4 transition-colors hover:bg-white/[0.04]"
                >
                  <span className="serif-display text-[2.1rem] text-[var(--steel-soft)] transition-transform duration-300 group-hover:translate-x-1">
                    Contact
                  </span>
                  <ArrowUpRight
                    className="size-4 text-[var(--steel)]"
                    aria-hidden="true"
                  />
                </a>
              </SheetClose>
            </nav>

            <div className="mt-auto space-y-5 border-t border-[var(--line)] px-6 py-6">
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
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--line)] px-3.5 text-[13px] text-[#c3c7cf] transition-colors hover:border-[var(--line-strong)] hover:text-white"
                    >
                      <BrandIcon name={key} className="size-3.5" />
                      {social.label}
                    </a>
                  );
                })}
              </div>
              <a
                href={mailtoHref("Inquiry for VsadLabs")}
                className="link-underline break-all text-[14px] text-[var(--bone)]"
              >
                {profile.email}
              </a>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

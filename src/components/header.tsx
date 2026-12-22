"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Menu } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";

import { BrandGlyph } from "@/components/brand-glyph";
import { BrandIcon } from "@/components/brand-icon";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { allLinks, mailtoHref, navItems, profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const SCROLL_THRESHOLD = 24;
const ACTIVE_MARKER = 140;

export function Header() {
  const reduce = useReducedMotion() ?? false;
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > SCROLL_THRESHOLD);

      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 8;
      if (atBottom) {
        setActive(navItems[navItems.length - 1].id);
        return;
      }

      let current = "top";
      for (const { id } of navItems) {
        const section = document.getElementById(id);
        if (!section) continue;
        if (section.getBoundingClientRect().top <= ACTIVE_MARKER) {
          current = id;
        }
      }
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const goToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (lenis) {
      lenis.scrollTo(target, {
        immediate: reduce,
        duration: reduce ? 0 : 0.9,
      });
    } else {
      target.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const handleSheetNavigate = (id: string) => {
    setMenuOpen(false);
    window.setTimeout(() => goToSection(id), 80);
  };

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
          scrolled
            ? "border-[var(--border-subtle)] bg-[var(--bg-deep)]/85 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
        initial={reduce ? false : { y: -72 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      >
        <div className="wrap">
          <nav
            className="flex h-16 items-center justify-between gap-6"
            aria-label="Primary"
          >
            <a
              href="#top"
              className="flex items-center gap-2.5 text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
              aria-label="VsadLabs — back to top"
            >
              <BrandGlyph className="size-7" />
              <span className="font-display text-[1.0625rem] font-semibold tracking-tight">
                VsadLabs
              </span>
            </a>

            <div className="hidden items-center gap-7 md:flex">
              {navItems.map(({ id, label }) => {
                const isActive = active === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    className={cn(
                      "relative py-1 text-sm font-medium transition-colors",
                      isActive
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
                    )}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {label}
                    <span
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[var(--accent)] transition-transform duration-300",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <a
                href="#contact"
                className="hidden items-center gap-1.5 rounded-md px-2 py-2 text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] sm:inline-flex"
              >
                Contact
                <ArrowDown className="size-3.5" aria-hidden="true" />
              </a>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen(true)}
                className="inline-flex size-10 items-center justify-center rounded-md text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)] md:hidden"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls={menuOpen ? "mobile-nav" : undefined}
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          id="mobile-nav"
          side="right"
          className="w-full max-w-sm p-6"
          closeLabel="Close menu"
        >
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Jump to a section of the site or open a profile link.
          </SheetDescription>

          <div className="mt-8 flex flex-col gap-8">
            <a
              href="#top"
              onClick={(event) => {
                event.preventDefault();
                handleSheetNavigate("top");
              }}
              className="inline-flex items-center gap-3 self-start"
              aria-label="VsadLabs — back to top"
            >
              <BrandGlyph className="size-9" />
              <span className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                VsadLabs
              </span>
            </a>

            <nav className="flex flex-col" aria-label="Mobile">
              {navItems.map(({ id, label }, index) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    handleSheetNavigate(id);
                  }}
                  className="flex items-baseline gap-4 border-b border-[var(--border-subtle)] py-3.5 text-lg font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                >
                  <span className="font-mono text-[0.6875rem] tracking-widest text-[var(--text-muted)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  handleSheetNavigate("contact");
                }}
                className="flex items-baseline gap-4 py-3.5 text-lg font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="font-mono text-[0.6875rem] tracking-widest text-[var(--text-muted)]">
                  {String(navItems.length + 1).padStart(2, "0")}
                </span>
                Contact
              </a>
            </nav>

            <div className="border-t border-[var(--border-subtle)] pt-6">
              <p className="caption mb-3">Elsewhere</p>
              <div className="flex flex-col gap-1">
                {allLinks.map((link) => (
                  <a
                    key={link.key}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-lg px-2 py-2.5 text-sm text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                  >
                    <span className="flex items-center gap-3">
                      <BrandIcon name={link.key} className="size-4" />
                      <span>{link.label}</span>
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[0.6875rem] text-[var(--text-muted)]">
                      {link.handle}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-6">
              <p className="caption mb-2">Direct</p>
              <a
                href={mailtoHref("Inquiry for VsadLabs")}
                className="text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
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

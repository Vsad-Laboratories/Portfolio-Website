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
        setActive("contact");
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
      const contact = document.getElementById("contact");
      if (contact && contact.getBoundingClientRect().top <= ACTIVE_MARKER) {
        current = "contact";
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
        className={cn("site-header", scrolled && "is-scrolled")}
        initial={reduce ? false : { y: -72 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      >
        <div className="wrap">
          <nav className="header-inner" aria-label="Primary">
            <a
              href="#top"
              className="brand"
            >
              <span className="brand-glyph">
                <BrandGlyph className="size-7" />
              </span>
              <span className="brand-name">VsadLabs</span>
              <span className="brand-tag" aria-hidden="true">
                R&amp;D Lab
              </span>
            </a>

            <div className="primary-nav">
              {navItems.map(({ id, label }, index) => {
                const isActive = active === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    className={cn("nav-link", isActive && "is-active")}
                    aria-current={isActive ? "location" : undefined}
                  >
                    <span className="nav-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {label}
                    <span className="nav-underline" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <div className="header-actions">
              <a
                href="#contact"
                className={cn(
                  "header-contact",
                  active === "contact" && "is-active",
                )}
                aria-current={active === "contact" ? "location" : undefined}
              >
                <span className="status-dot status-dot-sm" aria-hidden="true" />
                Contact
                <ArrowDown className="size-3.5" aria-hidden="true" />
              </a>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen(true)}
                className="menu-button"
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
          className="mobile-sheet"
          closeLabel="Close menu"
        >
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Jump to a section of the site or open a profile link.
          </SheetDescription>

          <div className="sheet-inner">
            <a
              href="#top"
              onClick={(event) => {
                event.preventDefault();
                handleSheetNavigate("top");
              }}
              className="sheet-brand"
            >
              <BrandGlyph className="size-9" />
              <span>
                VsadLabs
                <em>Independent R&amp;D</em>
              </span>
            </a>

            <nav className="sheet-nav" aria-label="Mobile">
              {navItems.map(({ id, label }, index) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    handleSheetNavigate(id);
                  }}
                  className="sheet-link"
                >
                  <span className="sheet-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {label}
                  <ArrowUpRight className="sheet-arrow size-4" aria-hidden="true" />
                </a>
              ))}
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  handleSheetNavigate("contact");
                }}
                className="sheet-link"
              >
                <span className="sheet-index" aria-hidden="true">
                  {String(navItems.length + 1).padStart(2, "0")}
                </span>
                Contact
                <ArrowUpRight className="sheet-arrow size-4" aria-hidden="true" />
              </a>
            </nav>

            <div className="sheet-section">
              <p className="caption sheet-section-title">Elsewhere</p>
              <div className="sheet-socials">
                {allLinks.map((link) => (
                  <a
                    key={link.key}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sheet-social"
                  >
                    <span className="sheet-social-label">
                      <BrandIcon name={link.key} className="size-4" />
                      <span>{link.label}</span>
                    </span>
                    <span className="sheet-social-handle">
                      {link.handle}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="sheet-section">
              <p className="caption sheet-section-title">Direct</p>
              <a href={mailtoHref("Inquiry for VsadLabs")} className="sheet-email">
                {profile.email}
              </a>
              <p className="sheet-note">
                Open to hard problems, trial builds, and systems architecture.
              </p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

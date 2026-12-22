"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";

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

const SCROLL_THRESHOLD = 24;
const ACTIVE_MARKER = 140;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const [menuOpen, setMenuOpen] = useState(false);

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
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleSheetNavigate = (id: string) => {
    setMenuOpen(false);
    window.setTimeout(() => goToSection(id), 80);
  };

  return (
    <>
      <header className={cn("site-header", scrolled && "is-scrolled")}>
        <div className="wrap">
          <div className="header-inner">
            <a href="#top" className="brand">
              <span className="brand-mark">
                <BrandGlyph className="size-4" />
              </span>
              <span className="brand-name">VsadLabs</span>
              <span className="brand-tag" aria-hidden="true">
                Independent R&amp;D
              </span>
            </a>

            <nav className="primary-nav" aria-label="Primary">
              {navItems.map(({ id, label }) => {
                const isActive = active === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    className={cn("nav-link", isActive && "is-active")}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {label}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="menu-button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "mobile-nav" : undefined}
            >
              Menu
              <Menu className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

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
              <span className="brand-mark brand-mark-lg">
                <BrandGlyph className="size-5" />
              </span>
              <span>
                <span className="sheet-brand-name">VsadLabs</span>
                <span className="sheet-brand-tag">Independent R&amp;D</span>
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
            </nav>

            <div className="sheet-section">
              <p className="label">Elsewhere</p>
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
              <p className="label">Direct</p>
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

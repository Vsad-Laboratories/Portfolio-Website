"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, MenuIcon, X } from "lucide-react";
import { useLenis } from "lenis/react";

import { BrandGlyph } from "@/components/brand-glyph";
import { BrandIcon } from "@/components/brand-icon";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { allLinks, mailtoHref, navItems, profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const SECTION_IDS = ["top", ...navItems.map((item) => item.id)];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const frame = useRef(0);
  const lenis = useLenis();

  useEffect(() => {
    const update = () => {
      frame.current = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      const probe = window.innerHeight * 0.38;
      let current = "top";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (top <= scrollY + probe) current = id;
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
        if (lenis) {
          lenis.scrollTo(`#${id}`, { duration: 1.05 });
        } else {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }
      }, 70);
    },
    [lenis],
  );

  return (
    <>
      <header
        className={cn(
          "site-header",
          scrolled && "is-scrolled",
          "transition-colors",
          "duration-300",
          "border-b",
          "border-t",
        )}
      >
        <div className="wrap site-header-inner">
          <a
            href="#top"
            className="wordmark"
            aria-label="VsadLabs — back to top"
            style={{
              fontFamily: '"Archivo", system-ui, sans-serif',
              fontWeight: 600,
              letterSpacing: "-0.02em",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <BrandGlyph className="wordmark-mark" />
            <span style={{ fontFamily: '"Archivo", system-ui, sans-serif' }}>VsadLabs</span>
          </a>

          <nav
            aria-label="Primary"
            className={cn(
              "hidden",
              "items-center",
              "gap-8",
              "md:flex",
              "transition-all",
              "duration-200",
            )}
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                className={cn(
                  "nav-link",
                  "transition-colors",
                  "duration-200",
                  active === item.id ? "text-[var(--accent)]" : "",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className={cn(
                "btn",
                "btn-solid",
                "btn-sm",
                "hidden",
                "sm:inline-flex",
                "transition-colors",
                "duration-200",
                "hover:text-[var(--accent)]",
              )}
              data-cursor="MAIL"
            >
              Contact
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className={cn(
                "menu-button",
                "md:hidden",
                "transition-transform",
                "duration-200",
              )}
            >
              {menuOpen ? <X className="size-4" aria-hidden="true" /> : <MenuIcon className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          id="mobile-nav"
          side="right"
          closeLabel="Close menu"
          className={cn(
            "mobile-nav",
            "w-[min(92vw,380px)]",
            "gap-0",
            "p-0",
            "border-y",
            "border-[var(--line)]",
          )}
        >
          <SheetTitle className="sr-only">Site navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Jump to a section or get in touch with VsadLabs.
          </SheetDescription>

          <div className="dossier-scroll flex h-full flex-col overflow-y-auto" data-lenis-prevent>
            <div className="flex h-[64px] items-center gap-2.5 border-b border-[var(--line)] px-6 pr-16">
              <BrandGlyph className="wordmark-mark" />
              <span className="font-display text-[0.95rem] font-semibold tracking-[-0.02em]">
                VsadLabs
              </span>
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
                    className={cn(
                      "mobile-nav-link",
                      "transition-colors",
                      "duration-200",
                      "hover:text-[var(--paper)]",
                    )}
                  >
                    {item.label}
                    <ArrowUpRight
                      className="size-5 text-[var(--paper-faint)]"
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
                  className={cn(
                    "mobile-nav-link",
                    "transition-colors",
                    "duration-200",
                    "border-t",
                    "border-[var(--line)]",
                    "pt-4",
                  )}
                >
                  Contact
                  <ArrowUpRight
                    className="size-5 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                </a>
              </SheetClose>
            </nav>

            <div className="mt-auto border-t border-[var(--line)] px-6 py-6">
              <p className="text-[0.8rem] text-[var(--paper-faint)]">Elsewhere</p>
              <div className="mt-3 grid gap-1.5">
                {allLinks.map((link) => (
                  <a
                    key={link.key}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "flex",
                      "items-center",
                      "justify-between",
                      "gap-3",
                      "py-1.5",
                      "text-[0.88rem]",
                      "text-[var(--paper-dim)]",
                      "transition-colors",
                      "duration-200",
                      "hover:text-[var(--paper)]",
                    )}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <BrandIcon name={link.key} className="size-3.5" />
                      {link.label}
                      <span className="text-[var(--paper-faint)]">{link.handle}</span>
                    </span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
              <a
                href={mailtoHref("Inquiry for VsadLabs")}
                className={cn(
                  "mt-5",
                  "inline-block",
                  "break-all",
                  "text-[0.86rem]",
                  "text-[var(--paper)]",
                  "underline",
                  "underline-offset-4",
                  "underline-decoration-[var(--line-strong)]",
                  "transition-colors",
                  "duration-200",
                  "hover:underline-decoration-[var(--accent)]",
                )}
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
"use client";

import { useState, useEffect, type CSSProperties } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { toast } from "sonner";

import { BrandIcon } from "@/components/brand-icon";
import {
  developerLinks,
  mailtoHref,
  profile,
  socialLinks,
  type DirectoryLink,
} from "@/content/profile";
import { copyText } from "@/lib/clipboard";

function LinkCard({ link }: { link: DirectoryLink }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="link-card"
      data-cursor="VISIT"
    >
      <span className="link-card-icon">
        <BrandIcon name={link.key} className="size-4" />
      </span>
      <span className="link-card-content">
        <span className="link-card-title">
          {link.label}
          <span className="link-card-handle">{link.handle}</span>
        </span>

        <span className="link-card-note">{link.note}</span>
      </span>
      <ArrowUpRight className="link-card-arrow size-4" aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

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

  // Scroll progress indicator
  useEffect(() => {
    const updateProgress = () => {
      const scrollY = window.scrollY;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollY / max));
      const element = document.querySelector(
        '.pointer-events-none.abs.inset-x-0.bottom-0.h-px.origin-left',
      ) as HTMLElement;
      if (element) {
        element.style.transform = `scaleX(${String(progress)})`;
        element.style.opacity = progress > 0.01 ? "1" : "0";
      }
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <footer id="contact" className="site-footer" role="contentinfo">
      <div className="wrap">
        {/* Main footer section with visual separator */}
        <div className="footer-main">
          <div className="contact-grid">
            <div data-reveal>
              <p className="footer-section-eyebrow">Contact</p>
              <h2 className="footer-section-title">
                Have a hard problem<span className="dot">?</span>
              </h2>
              <p className="footer-section-copy">
                Direct line only — no forms, no tracking, no noise. Email works best for
                technical inquiries or private build walkthroughs.
              </p>
              <div className="contact-actions">
                <a
                  href={mailtoHref("Hard problem for VsadLabs")}
                  className="btn btn-solid btn-lg"
                  data-cursor="MAIL"
                >
                  {profile.email}
                  <ArrowUpRight className="btn-arrow size-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn btn-outline btn-lg"
                  data-cursor="COPY"
                >
                  {copied ? (
                    <>
                      <Check className="size-4 text-[var(--accent)]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-4" aria-hidden="true" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
            </div>

            <div
              className="directory-grid"
              data-reveal
              style={{ "--reveal-delay": "100ms" } as CSSProperties}
            >
              <div className="footer-nav-col">
                <p className="footer-nav-group-title">Developer</p>
                <div className="footer-nav-stack">
                  {developerLinks.map((link) => (
                    <LinkCard key={link.key} link={link} />
                  ))}
                </div>
              </div>
              <div className="footer-nav-col">
                <p className="footer-nav-group-title">Social</p>
                <div className="footer-nav-stack">
                  {socialLinks.map((link) => (
                    <LinkCard key={link.key} link={link} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer divider */}
        <div className="footer-divider">
          <hr className="footer-divider-line" />
        </div>

        {/* Bottom footer section */}
        <div className="site-footer-bottom">
          <div className="wrap">
            <div className="footer-bottom-grid">
              <div className="footer-bottom-col">
                <h4 className="footer-bottom-title">VsadLabs</h4>
                <p className="footer-bottom-desc">
                  Independent R&amp;D lab of VSAD — Vortex Systems and Defenses. Compilers, neural
                  systems, security software, and desktop tools, built end to end.
                </p>
              </div>

              <div className="footer-bottom-col">
                <h4 className="footer-bottom-title">Sections</h4>
                <ul className="footer-bottom-links">
                  <li>
                    <a href="#top" className="footer-bottom-link">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#work" className="footer-bottom-link">
                      Work
                    </a>
                  </li>
                  <li>
                    <a href="#contribution" className="footer-bottom-link">
                      Contribution
                    </a>
                  </li>
                  <li>
                    <a href="#approach" className="footer-bottom-link">
                      Approach
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="footer-bottom-link">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              <div className="footer-bottom-col">
                <h4 className="footer-bottom-title">Legal</h4>
                <ul className="footer-bottom-links">
                  <li>
                    <a href="#top" className="footer-bottom-link">
                      Back to top
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/Vsad-Laboratories"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-bottom-link"
                    >
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://x.com/VsadTech"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-bottom-link"
                    >
                      X
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.youtube.com/@thevsad"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-bottom-link"
                    >
                      YouTube
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
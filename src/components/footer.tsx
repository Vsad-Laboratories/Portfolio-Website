"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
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

  return (
    <footer id="contact" className="site-footer">
      <div className="wrap">
        <div className="contact-grid">
          <div data-reveal>
            <p className="eyebrow">Contact</p>
            <h2 className="contact-title">
              Have a hard problem<span className="dot">?</span>
            </h2>
            <p className="contact-copy">
              Direct line only — no forms, no tracking, no noise. Email works best for technical
              inquiries or private build walkthroughs.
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
            <div className="directory-col">
              <p className="directory-group-title">Developer</p>
              <div className="directory-stack">
                {developerLinks.map((link) => (
                  <LinkCard key={link.key} link={link} />
                ))}
              </div>
            </div>
            <div className="directory-col">
              <p className="directory-group-title">Social</p>
              <div className="directory-stack">
                {socialLinks.map((link) => (
                  <LinkCard key={link.key} link={link} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} VsadLabs · {profile.legalName}
          </p>
          <a href="#top" className="back-to-top" data-cursor="TOP">
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

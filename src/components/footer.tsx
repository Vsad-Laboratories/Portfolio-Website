"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { toast } from "sonner";

import { BrandIcon } from "@/components/brand-icon";
import {
  developerLinks,
  mailtoHref,
  navItems,
  profile,
  socialLinks,
  type DirectoryLink,
} from "@/content/profile";
import { copyText } from "@/lib/clipboard";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Footer() {
  const reduce = useReducedMotion() ?? false;
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const ok = await copyText(profile.email);
    if (!ok) {
      toast.error("Couldn't copy email", { description: profile.email });
      return;
    }

    setCopied(true);
    toast.success("Email copied", { description: profile.email });

    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current);
    }
    resetTimer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer id="contact" className="site-footer" aria-labelledby="contact-title">
      <div className="wrap">
        <motion.div
          className="footer-main"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8% 0px" }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
        >
          <div className="footer-lead">
            <p className="eyebrow">
              <span className="eyebrow-index">05</span>
              <span className="eyebrow-line" aria-hidden="true" />
              <span>Contact</span>
            </p>
            <h2 id="contact-title" className="footer-title">
              Have a hard <em className="serif">problem</em>
              <span className="dot">?</span>
            </h2>
            <p className="footer-copy">
              Trial builds, systems architecture, compiler work, AI
              orchestration, security tooling — bring the constraints and the
              failure modes. I&apos;ll tell you plainly whether it&apos;s worth
              building.
            </p>

            <div className="footer-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleCopy}
                aria-label={
                  copied ? `Copied ${profile.email}` : `Copy email ${profile.email}`
                }
              >
                {copied ? (
                  <Check className="size-4" aria-hidden="true" />
                ) : (
                  <Copy className="size-4" aria-hidden="true" />
                )}
                {copied ? "Copied" : "Copy email"}
              </button>

              <a
                href={mailtoHref("Inquiry for VsadLabs")}
                className="btn btn-secondary"
              >
                <Mail className="size-4" aria-hidden="true" />
                Email directly
              </a>
            </div>

            <p className="footer-email">{profile.email}</p>
          </div>

          <div className="directory-grid">
            <div>
              <h3 className="directory-title">Developer</h3>
              {developerLinks.map((link) => (
                <DirectoryCard key={link.key} link={link} />
              ))}
            </div>
            <div>
              <h3 className="directory-title">Elsewhere</h3>
              {socialLinks.map((link) => (
                <DirectoryCard key={link.key} link={link} />
              ))}
            </div>
          </div>
        </motion.div>

        <div className="footer-mark" aria-hidden="true">
          <p className="footer-word">
            <span>VSAD</span>
            <span className="footer-word-outline">LABS</span>
          </p>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2026 VsadLabs · VSAD — Vortex Systems and Defenses
          </p>

          <nav className="footer-nav" aria-label="Footer">
            {navItems.map(({ id, label }) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
            <a href="#contact">Contact</a>
          </nav>

          <a href="#top" className="to-top">
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function DirectoryCard({ link }: { link: DirectoryLink }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="link-card"
    >
      <span className="link-card-icon">
        <BrandIcon name={link.key} className="size-4" />
      </span>
      <span className="link-card-body">
        <span className="link-card-head">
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

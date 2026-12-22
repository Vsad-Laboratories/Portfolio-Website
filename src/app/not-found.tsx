import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "404 — Not found",
  description: "This route isn't in the lab.",
};

export default function NotFound() {
  return (
    <main className="notfound">
      <div className="notfound-bg" aria-hidden="true">
        <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" fill="none">
          <g stroke="rgba(244,243,240,0.06)" strokeWidth="1">
            {Array.from({ length: 21 }, (_, index) => (
              <line key={`v${index}`} x1={index * 50} y1="0" x2={index * 50} y2="1000" />
            ))}
            {Array.from({ length: 21 }, (_, index) => (
              <line key={`h${index}`} x1="0" y1={index * 50} x2="1000" y2={index * 50} />
            ))}
          </g>
          <circle cx="500" cy="470" r="250" stroke="rgba(158,223,197,0.12)" strokeWidth="1" />
          <circle
            cx="500"
            cy="470"
            r="198"
            stroke="rgba(158,223,197,0.18)"
            strokeWidth="1"
            strokeDasharray="2 9"
          />
          <circle cx="500" cy="470" r="70" stroke="rgba(244,243,240,0.14)" strokeWidth="1" />
          <line x1="180" y1="470" x2="820" y2="470" stroke="rgba(244,243,240,0.06)" />
          <line x1="500" y1="150" x2="500" y2="790" stroke="rgba(244,243,240,0.06)" />
          <circle cx="500" cy="470" r="5" fill="#9edfc5" />
        </svg>
      </div>

      <div className="wrap notfound-inner">
        <div className="notfound-card instrument">
          <div className="notfound-top">
            <span className="notfound-code">Error 404</span>
            <span className="status-pill">
              <span className="status-dot status-dot-sm" aria-hidden="true" />
              Signal lost
            </span>
          </div>
          <p className="eyebrow notfound-eyebrow">
            <span className="eyebrow-index">404</span>
            <span className="eyebrow-line" aria-hidden="true" />
            <span>Outside the index</span>
          </p>
          <h1 className="h2 notfound-title">
            This route isn&apos;t in the <em className="serif">lab</em>
            <span className="dot">.</span>
          </h1>
          <p className="body-lg notfound-copy">
            The page you asked for doesn&apos;t exist or remains private. The
            instruments are still running back at the index.
          </p>
          <Link href="/" className="btn btn-primary group notfound-cta">
            <ArrowLeft
              className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}

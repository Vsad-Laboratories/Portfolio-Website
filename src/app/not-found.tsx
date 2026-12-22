import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { BrandGlyph } from "@/components/brand-glyph";

export const metadata: Metadata = {
  title: "404 — Not found",
  description: "This page isn't here.",
};

export default function NotFound() {
  return (
    <main className="notfound">
      <div className="wrap notfound-inner">
        <Link href="/" className="brand notfound-brand" aria-label="VsadLabs home">
          <span className="brand-mark">
            <BrandGlyph className="size-4" />
          </span>
          <span className="brand-name">VsadLabs</span>
        </Link>

        <p className="notfound-code">404</p>
        <h1 className="notfound-title">
          This page isn&apos;t here<span className="accent">.</span>
        </h1>
        <p className="notfound-copy">
          The route you asked for doesn&apos;t exist or isn&apos;t public. Head
          back to the portfolio.
        </p>
        <Link href="/" className="btn btn-primary">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Return home
        </Link>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "404 — Not found",
  description: "This route isn't in the lab.",
};

export default function NotFound() {
  return (
    <main className="relative isolate grid min-h-[100svh] place-items-center overflow-hidden bg-[var(--bg-deep)] px-6 py-20">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute top-1/2 left-1/2 h-[52vh] w-[min(86vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(158,223,197,0.12),transparent_66%)] blur-3xl" />
      </div>

      <div className="relative flex w-full max-w-lg flex-col items-start">
        <p className="eyebrow">404</p>
        <h1 className="h2 mt-5">
          This route isn&apos;t in the lab<span className="dot">.</span>
        </h1>
        <p className="body-lg mt-4 max-w-[40ch]">
          The page you asked for doesn&apos;t exist or remains private.
        </p>
        <Link href="/" className="btn btn-primary group mt-8">
          <ArrowLeft
            className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          Return home
        </Link>
      </div>
    </main>
  );
}

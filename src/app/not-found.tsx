import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "404 — Not found",
  description: "This route isn't in the lab.",
};

export default function NotFound() {
  return (
    <main className="relative isolate grid min-h-[100svh] place-items-center overflow-hidden bg-black px-6 py-20">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 h-[52vh] w-[min(86vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(127,167,219,0.11),transparent_65%)] blur-3xl" />
      </div>

      <div className="relative flex w-full max-w-lg flex-col items-start">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--steel-soft)]">
          404
        </p>
        <h1 className="serif-display mt-4 text-[clamp(2.8rem,7vw,4.5rem)] text-[var(--bone)]">
          This route isn&apos;t in the <em className="italic text-[var(--steel-soft)]">lab</em>.
        </h1>
        <p className="body-copy mt-4 max-w-[40ch]">
          The page you asked for doesn&apos;t exist or remains private.
        </p>
        <Link href="/" className="btn-base btn-primary group mt-8" data-cursor="HOME">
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

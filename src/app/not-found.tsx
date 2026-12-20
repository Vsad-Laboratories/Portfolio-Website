import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "404 — Off the map",
  description: "This route isn't in the lab.",
};

export default function NotFound() {
  return (
    <main className="relative isolate grid min-h-[100svh] place-items-center overflow-hidden px-6 py-20">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="grid-overlay absolute inset-0 opacity-70" />
        <div className="absolute top-1/2 left-1/2 h-[60vh] w-[min(90vw,700px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,77,28,0.14),transparent_66%)] blur-3xl" />
      </div>

      <div className="relative flex w-full max-w-2xl flex-col items-start">
        <p className="eyebrow">Error 404 / Route not found</p>
        <p className="display mt-8 text-[clamp(5.5rem,20vw,11rem)] leading-[0.78] tracking-[-0.06em] text-[var(--ink)]">
          4<span className="text-[var(--ember)]">0</span>4
        </p>
        <h1 className="h3 mt-8 max-w-[16ch] text-[clamp(1.9rem,4vw,2.75rem)] leading-[1.02] tracking-[-0.03em] text-[var(--ink)]">
          This route isn&apos;t in the lab
          <span className="text-[var(--ember)]">.</span>
        </h1>
        <p className="body-copy mt-4 max-w-[46ch]">
          The page you asked for doesn&apos;t exist — or it is still classified. Either way, the
          work you were looking for is back at base.
        </p>
        <Link href="/" className="btn-base btn-ember group mt-8" data-cursor="HOME">
          <ArrowLeft
            className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          Return to base
        </Link>
        <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.18em] text-[#87847d]">
          VsadLabs // VSAD — Vortex Systems and Defenses
        </p>
      </div>
    </main>
  );
}

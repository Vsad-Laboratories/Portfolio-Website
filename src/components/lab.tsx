import type { CSSProperties } from "react";

import { SectorField } from "@/components/sector-field";
import { SectionHeader } from "@/components/section-header";

export function LabSection() {
  return (
    <section
      id="lab"
      aria-labelledby="lab-title"
      className="section-shell relative border-t border-[var(--line)]"
    >
      <div
        className="pointer-events-none absolute top-0 right-0 -z-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(255,77,28,0.08),transparent_66%)] blur-2xl"
        aria-hidden="true"
      />
      <div className="wrap relative">
        <div data-reveal>
          <SectionHeader
            id="lab-title"
            index="01"
            label="The Lab"
            title={
              <>
                Fifteen divisions. One connected lab
                <span className="text-[var(--ember)]">.</span>
              </>
            }
            description={
              <>
                VSAD is a one-person R&amp;D lab that operates like a full engineering org. Some
                divisions are doctrine and research; some are running code. All of it is mine — and
                the map below is the territory.
              </>
            }
          />
        </div>

        <div data-reveal style={{ "--reveal-delay": "100ms" } as CSSProperties}>
          <SectorField />
        </div>
      </div>
    </section>
  );
}

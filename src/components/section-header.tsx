import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHeader({
  id,
  index,
  label,
  title,
  description,
  className,
}: {
  id?: string;
  index: string;
  label: string;
  title: ReactNode;
  description: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-6 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:items-end lg:gap-14",
        className,
      )}
    >
      <div>
        <p className="eyebrow">
          {index} / {label}
        </p>
        <h2 id={id} className="h2 mt-5 max-w-[17ch] text-[var(--ink)]">
          {title}
        </h2>
      </div>
      <div className="lg:pb-1.5">
        <div className="body-copy max-w-[48ch]">{description}</div>
      </div>
    </div>
  );
}

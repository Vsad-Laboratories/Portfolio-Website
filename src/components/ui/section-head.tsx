import type { ReactNode } from "react";

export function SectionHead({
  id,
  index,
  label,
  title,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <header className="section-head">
      <p className="eyebrow">
        <span className="eyebrow-num">{index}</span>
        <span>{label}</span>
      </p>
      <div className="section-head-grid">
        <h2 id={id} className="section-title">
          {title}
        </h2>
        <div className="section-head-copy">
          <p>{children}</p>
        </div>
      </div>
    </header>
  );
}

import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, id }: { eyebrow?: string; title: ReactNode; id?: string }) {
  return (
    <div className="mb-8">
      {eyebrow && <p className="mb-2 text-xs font-medium tracking-[0.18em] text-muted uppercase">{eyebrow}</p>}
      <h2 id={id} className="text-4xl sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}

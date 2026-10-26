import type { ReactNode } from "react";

export type FaqEntry = { question: string; answer: ReactNode };

/** Native <details> so it works with keyboard and screen readers, with or without JavaScript. */
export function Faq({ items }: { items: FaqEntry[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="faq-item group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
            {item.question}
            <span aria-hidden className="faq-icon grid size-7 shrink-0 place-items-center rounded-full border border-line text-xl leading-none">
              +
            </span>
          </summary>
          <div className="pb-6 pr-12 leading-relaxed text-muted">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}

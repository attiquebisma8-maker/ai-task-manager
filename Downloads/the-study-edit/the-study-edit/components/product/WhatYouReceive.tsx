export function WhatYouReceive({ items, format }: { items: string[]; format: string }) {
  return (
    <section aria-labelledby="receive-heading" className="mt-10">
      <h2 id="receive-heading" className="mb-1 font-sans text-xs font-medium tracking-[0.18em] text-muted uppercase">
        What you receive
      </h2>
      <p className="mb-4 text-sm text-muted">{format}</p>
      <ul className="divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3 py-3">
            <svg aria-hidden viewBox="0 0 16 16" className="size-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 8.5l3 3 7-7" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

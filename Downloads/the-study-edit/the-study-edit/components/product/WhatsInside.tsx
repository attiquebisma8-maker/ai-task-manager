import type { Product } from "@/lib/schema";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhatsInside({ items }: { items: Product["inside"] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="inside-heading">
      <SectionHeading id="inside-heading" eyebrow={`${items.length} files`} title="What's inside" />
      <ol className="grid gap-x-12 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.number} className="flex gap-5 border-t border-line py-5">
            <span aria-hidden className="w-10 shrink-0 font-serif text-3xl leading-none text-display">
              {item.number}
            </span>
            <div>
              <h3 className="font-sans text-base font-medium">
                <span className="sr-only">{item.number}. </span>
                {item.title}
              </h3>
              <p className="mt-1 text-muted">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

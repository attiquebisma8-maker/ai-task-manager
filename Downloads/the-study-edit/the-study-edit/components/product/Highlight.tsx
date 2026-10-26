import type { Product } from "@/lib/schema";

export function Highlight({ highlight }: { highlight: NonNullable<Product["highlight"]> }) {
  return (
    <figure className="rounded-3xl bg-surface px-6 py-14 text-center sm:px-16 sm:py-20">
      <blockquote>
        <p className="mx-auto max-w-3xl font-serif text-4xl leading-tight text-display italic sm:text-6xl">{highlight.quote}</p>
      </blockquote>
      <figcaption className="mx-auto mt-6 max-w-xl text-muted">{highlight.text}</figcaption>
    </figure>
  );
}

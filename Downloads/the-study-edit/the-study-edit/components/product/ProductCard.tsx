import Link from "next/link";
import type { CardProduct } from "@/lib/cards";
import { formatPrice } from "@/lib/format";
import { categoryLabel } from "@/lib/site";
import { ProductCover } from "./ProductCover";

export function ProductCard({ product, headingLevel = 3 }: { product: CardProduct; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  return (
    <article className="group relative">
      <ProductCover
        image={product.cover}
        title={product.title}
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
        className="transition-transform duration-300 motion-safe:group-hover:-translate-y-1"
      />
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <Heading className="text-2xl tracking-[0.04em]">
            <Link href={`/shop/${product.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {product.title}
            </Link>
          </Heading>
          <p className="mt-1 font-serif text-lg text-muted italic">{product.tagline}</p>
        </div>
        <p className="shrink-0 pt-1 text-sm">
          {product.available ? (
            product.price !== null && formatPrice(product.price)
          ) : (
            <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">Coming soon</span>
          )}
        </p>
      </div>
      <p className="mt-2 text-xs tracking-[0.14em] text-muted uppercase">{categoryLabel(product.category)}</p>
    </article>
  );
}

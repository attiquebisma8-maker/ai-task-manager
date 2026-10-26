"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDeferredValue, useState } from "react";
import { ProductGrid } from "@/components/product/ProductGrid";
import type { CardProduct } from "@/lib/cards";
import { categories, type CategoryId } from "@/lib/site";

const isCategory = (v: string | null): v is CategoryId => categories.some((c) => c.id === v);

export function ShopBrowser({ products }: { products: CardProduct[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const rawCategory = params.get("category");
  const category = isCategory(rawCategory) ? rawCategory : null;
  const [query, setQuery] = useState(params.get("q") ?? "");
  const deferredQuery = useDeferredValue(query);

  const update = (next: { category?: CategoryId | null; q?: string }) => {
    const sp = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(next)) {
      if (value) sp.set(key, value);
      else sp.delete(key);
    }
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const needle = deferredQuery.trim().toLowerCase();
  const results = products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!needle || [p.title, p.tagline, p.description, p.category].join(" ").toLowerCase().includes(needle)),
  );

  return (
    <>
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter by category" className="-mx-1 flex flex-wrap gap-2">
          {[{ id: null, label: "All" }, ...categories].map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.label}
                type="button"
                aria-pressed={active}
                onClick={() => update({ category: c.id })}
                className={`min-h-10 rounded-full border px-4 text-sm transition-colors ${
                  active ? "border-accent bg-accent text-accent-fg" : "border-line hover:border-fg"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div className="relative sm:w-72">
          <label htmlFor="shop-search" className="sr-only">
            Search products
          </label>
          <input
            id="shop-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              update({ q: e.target.value.trim() });
            }}
            placeholder="Search"
            className="min-h-11 w-full rounded-full border border-fg/25 bg-bg px-5 text-base placeholder:text-muted/80"
          />
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {results.length} {results.length === 1 ? "product" : "products"}
      </p>

      {results.length > 0 ? (
        <ProductGrid products={results} headingLevel={2} />
      ) : (
        <div className="rounded-2xl border border-dashed border-line px-6 py-16 text-center">
          <p className="font-serif text-3xl">Nothing here yet.</p>
          <p className="mt-2 text-muted">
            {needle
              ? `No products match "${deferredQuery.trim()}".`
              : "We're still making these. Join the list at the bottom of the page to hear when they're ready."}
          </p>
          <Link href="/shop" onClick={() => setQuery("")} className="mt-4 inline-block text-accent underline underline-offset-4">
            See everything
          </Link>
        </div>
      )}
    </>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ShopBrowser } from "@/components/shop/ShopBrowser";
import { Container } from "@/components/ui/Container";
import { toCardProducts } from "@/lib/cards";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description: "Planners, printables and templates for university students.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const products = await toCardProducts(getAllProducts());

  return (
    <Container className="pt-14">
      <h1 className="mb-3 text-6xl">Shop</h1>
      <p className="mb-10 max-w-xl text-lg text-muted">
        Planners, printables and templates. Each one is a file you download, fill in on a tablet, or print.
      </p>
      {/* The full grid is in the static HTML; filtering takes over once the page loads. */}
      <Suspense fallback={<ProductGrid products={products} headingLevel={2} />}>
        <ShopBrowser products={products} />
      </Suspense>
    </Container>
  );
}

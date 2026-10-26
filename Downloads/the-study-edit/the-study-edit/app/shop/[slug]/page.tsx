import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyBox } from "@/components/product/BuyBox";
import { Gallery } from "@/components/product/Gallery";
import { Highlight } from "@/components/product/Highlight";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductJsonLd } from "@/components/product/ProductJsonLd";
import { StickyBuyBar } from "@/components/product/StickyBuyBar";
import { WhatsInside } from "@/components/product/WhatsInside";
import { WhatYouReceive } from "@/components/product/WhatYouReceive";
import { Container } from "@/components/ui/Container";
import { Faq } from "@/components/ui/Faq";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { toCardProducts } from "@/lib/cards";
import { getCheckout } from "@/lib/checkout";
import { formatPrice } from "@/lib/format";
import { getProductImages } from "@/lib/images";
import { getAllProducts, getProduct, getRelatedProducts } from "@/lib/products";
import { categoryLabel } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return {
    title: `${product.title}: ${product.tagline}`,
    description: product.description,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: { title: product.title, description: product.description, url: `/shop/${product.slug}` },
  };
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const [images, related] = await Promise.all([
    getProductImages(product),
    toCardProducts(getRelatedProducts(product)),
  ]);
  const checkout = getCheckout(product);

  return (
    <div className="pb-24 md:pb-0">
      <ProductJsonLd product={product} />

      <Container>
        <nav aria-label="Breadcrumb" className="py-6 text-sm text-muted">
          <ol className="flex gap-2">
            <li>
              <Link href="/shop" className="underline-offset-4 hover:underline">Shop</Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={`/shop?category=${product.category}`} className="underline-offset-4 hover:underline">
                {categoryLabel(product.category)}
              </Link>
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 md:grid-cols-2 md:gap-14 [&>*]:min-w-0">
          <div className="md:sticky md:top-6 md:self-start">
            <Gallery images={images} title={product.title} />
          </div>

          <div>
            <h1 className="text-[2.6rem] tracking-[0.04em] break-words sm:text-6xl">{product.title}</h1>
            <p className="mt-2 font-serif text-2xl text-muted italic">{product.tagline}</p>
            <p className="mt-6 text-lg leading-relaxed">{product.description}</p>
            <div className="mt-8">
              <BuyBox product={product} />
            </div>
            <WhatYouReceive items={product.receive} format={product.format} />
          </div>
        </div>

        {product.highlight && (
          <div className="mt-24">
            <Highlight highlight={product.highlight} />
          </div>
        )}

        <div className="mt-24">
          <WhatsInside items={product.inside} />
        </div>

        {product.faq.length > 0 && (
          <section aria-labelledby="faq-heading" className="mt-24 max-w-3xl">
            <SectionHeading id="faq-heading" title="Questions" />
            <Faq items={product.faq} />
          </section>
        )}

        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-24">
            <SectionHeading id="related-heading" title="You might also like" />
            <ProductGrid products={related} />
          </section>
        )}
      </Container>

      <StickyBuyBar
        title={product.title}
        priceLabel={product.price !== null ? formatPrice(product.price) : null}
        href={checkout.status === "available" ? checkout.href : null}
      />
    </div>
  );
}

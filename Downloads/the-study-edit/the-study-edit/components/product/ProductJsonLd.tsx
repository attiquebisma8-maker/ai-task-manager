import { getCheckout } from "@/lib/checkout";
import type { Product } from "@/lib/schema";
import { site } from "@/lib/site";

/** schema.org Product. No ratings or reviews. An offer is only added once a price and buy link exist. */
export function ProductJsonLd({ product }: { product: Product }) {
  const url = `${site.url}/shop/${product.slug}`;
  const sellable = product.price !== null && getCheckout(product).status === "available";

  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.images.map((img) => `${site.url}${img.src}`),
    brand: { "@type": "Brand", name: site.name },
    category: product.category,
    url,
    ...(sellable && {
      offers: {
        "@type": "Offer",
        price: product.price,
        priceCurrency: site.currency,
        availability: "https://schema.org/InStock",
        url,
      },
    }),
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so product text can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

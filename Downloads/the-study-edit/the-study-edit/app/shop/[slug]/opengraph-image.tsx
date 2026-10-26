import { ogSize, renderOgImage } from "@/lib/og";
import { getAllProducts, getProduct } from "@/lib/products";
import { site } from "@/lib/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Product cover and title";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  return renderOgImage({
    eyebrow: site.name,
    title: product?.title ?? site.name,
    subtitle: product?.tagline ?? "",
    imagePath: product?.images[0]?.src,
  });
}

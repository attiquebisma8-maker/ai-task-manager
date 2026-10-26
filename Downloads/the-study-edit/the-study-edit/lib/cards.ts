import { getCheckout } from "./checkout";
import { getProductImages, type ResolvedImage } from "./images";
import type { Product } from "./schema";

/** The small, serialisable slice of a product that cards need (also used in client components). */
export type CardProduct = {
  slug: string;
  title: string;
  tagline: string;
  category: Product["category"];
  description: string;
  price: number | null;
  available: boolean;
  cover: ResolvedImage | null;
};

export async function toCardProduct(product: Product): Promise<CardProduct> {
  const [cover] = await getProductImages(product);
  return {
    slug: product.slug,
    title: product.title,
    tagline: product.tagline,
    category: product.category,
    description: product.description,
    price: product.price,
    available: getCheckout(product).status === "available",
    cover: cover ?? null,
  };
}

export function toCardProducts(products: Product[]) {
  return Promise.all(products.map(toCardProduct));
}

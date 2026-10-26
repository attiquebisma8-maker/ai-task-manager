import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { productSchema, type Product } from "./schema";

const PRODUCTS_DIR = path.join(process.cwd(), "content", "products");

let cache: Product[] | undefined;

/** Reads, validates and sorts every file in content/products. Runs at build time. */
export function getAllProducts(): Product[] {
  if (cache) return cache;

  const files = fs.readdirSync(PRODUCTS_DIR).filter((f) => f.endsWith(".json"));

  const products = files.map((file) => {
    const where = `content/products/${file}`;
    let raw: unknown;
    try {
      raw = JSON.parse(fs.readFileSync(path.join(PRODUCTS_DIR, file), "utf8"));
    } catch (err) {
      throw new Error(`${where} is not valid JSON: ${(err as Error).message}`);
    }
    const parsed = productSchema.safeParse(raw);
    if (!parsed.success) {
      throw new Error(`${where} has problems:\n${z.prettifyError(parsed.error)}`);
    }
    const expected = file.replace(/\.json$/, "");
    if (parsed.data.slug !== expected) {
      throw new Error(`${where}: "slug" must match the file name ("${expected}")`);
    }
    return parsed.data;
  });

  cache = products.sort(
    (a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title),
  );
  return cache;
}

export function getProduct(slug: string): Product | undefined {
  return getAllProducts().find((p) => p.slug === slug);
}

export function getFeaturedProduct(): Product | undefined {
  const all = getAllProducts();
  return all.find((p) => p.featured) ?? all[0];
}

/** Same category first, then everything else. Never includes the product itself. */
export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const others = getAllProducts().filter((p) => p.slug !== product.slug);
  const same = others.filter((p) => p.category === product.category);
  const rest = others.filter((p) => p.category !== product.category);
  return [...same, ...rest].slice(0, limit);
}

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import type { Product } from "./schema";

export type ResolvedImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL: string;
};

const cache = new Map<string, Promise<ResolvedImage | null>>();

async function resolve(src: string, alt: string): Promise<ResolvedImage | null> {
  const file = path.join(process.cwd(), "public", src);
  if (!fs.existsSync(file)) {
    console.warn(`[images] Missing ${src}. Add it to /public${src}.`);
    return null;
  }
  const image = sharp(file);
  const { width, height } = await image.metadata();
  if (!width || !height) return null;
  const blur = await image.clone().resize(16).blur().toFormat("png").toBuffer();
  return {
    src,
    alt,
    width,
    height,
    blurDataURL: `data:image/png;base64,${blur.toString("base64")}`,
  };
}

/** Reads size and a tiny blur preview for each product image. Missing files are skipped. */
export async function getProductImages(product: Product): Promise<ResolvedImage[]> {
  const results = await Promise.all(
    product.images.map(({ src, alt }) => {
      const key = `${src}|${alt}`;
      if (!cache.has(key)) cache.set(key, resolve(src, alt));
      return cache.get(key)!;
    }),
  );
  return results.filter((img): img is ResolvedImage => img !== null);
}

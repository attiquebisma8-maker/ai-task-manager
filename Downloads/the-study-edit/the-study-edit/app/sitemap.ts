import type { MetadataRoute } from "next";
import { getAllProducts } from "@/lib/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/about", "/faq", "/contact", "/terms", "/privacy", "/refund-policy"];
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...getAllProducts().map((p) => ({ url: `${site.url}/shop/${p.slug}` })),
  ];
}

/**
 * The only file that knows how a product's buyUrl becomes a checkout.
 * To change payment platform, add a provider here or change how `href` is built.
 */
import type { Product } from "./schema";

type Provider = { name: string; matches: (host: string) => boolean };

const providers: Provider[] = [
  { name: "Dodo Payments", matches: (h) => h === "dodopayments.com" || h.endsWith(".dodopayments.com") },
  { name: "Whop", matches: (h) => h === "whop.com" || h.endsWith(".whop.com") },
];

export type Checkout =
  | { status: "available"; href: string; providerName: string | null }
  | { status: "coming-soon" };

export function getCheckout(product: Pick<Product, "buyUrl">): Checkout {
  if (!product.buyUrl) return { status: "coming-soon" };
  const url = new URL(product.buyUrl);
  const provider = providers.find((p) => p.matches(url.hostname));
  return { status: "available", href: url.toString(), providerName: provider?.name ?? null };
}

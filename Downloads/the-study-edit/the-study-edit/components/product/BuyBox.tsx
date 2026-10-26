import { buttonClass } from "@/components/ui/button";
import { EmailSignup } from "@/components/ui/EmailSignup";
import { getCheckout } from "@/lib/checkout";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/schema";

export function BuyBox({ product }: { product: Product }) {
  const checkout = getCheckout(product);

  if (checkout.status === "coming-soon") {
    return (
      <div id="buy-box" className="rounded-2xl border border-line p-6">
        <p className="inline-block rounded-full bg-surface px-3 py-1 text-xs font-medium tracking-[0.14em] uppercase">
          Coming soon
        </p>
        <p className="mt-4 mb-4 text-muted">
          Leave your email and we&apos;ll tell you the day it&apos;s ready.
        </p>
        <EmailSignup source={`product:${product.slug}`} />
      </div>
    );
  }

  return (
    <div id="buy-box" className="rounded-2xl border border-line p-6">
      {product.price !== null && <p className="font-serif text-4xl">{formatPrice(product.price)}</p>}
      <a href={checkout.href} className={buttonClass("primary", "mt-4 w-full min-h-13 text-base")}>
        Buy now
      </a>
      <ul className="mt-4 space-y-1 text-sm text-muted">
        <li>Instant download after checkout</li>
        {checkout.providerName && <li>Secure checkout by {checkout.providerName}</li>}
      </ul>
    </div>
  );
}

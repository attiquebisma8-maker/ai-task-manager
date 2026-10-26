"use client";

import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/button";

type Props = { title: string; priceLabel: string | null; href: string | null };

/** Mobile-only bar that appears while the main buy box is off screen. */
export function StickyBuyBar({ title, priceLabel, href }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("buy-box");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div className="fade-in fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate font-serif text-lg leading-tight tracking-[0.04em]">{title}</p>
          <p className="text-xs text-muted">{href ? priceLabel ?? "Instant download" : "Coming soon"}</p>
        </div>
        <a href={href ?? "#buy-box"} className={buttonClass("primary", "min-h-11 shrink-0 px-5 py-2")}>
          {href ? "Buy now" : "Notify me"}
        </a>
      </div>
    </div>
  );
}

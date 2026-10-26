const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-medium transition-colors duration-150 disabled:opacity-60";

const variants = {
  primary: "bg-accent text-accent-fg hover:bg-[color-mix(in_oklab,var(--accent)_88%,var(--fg))]",
  secondary: "border border-fg/25 text-fg hover:border-fg hover:bg-fg/5",
} as const;

/** Shared button look for <a>, <Link> and <button>. */
export function buttonClass(variant: keyof typeof variants = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

import type { ReactNode } from "react";

/** Visible placeholder for content you still need to write. Search the project for "TODO" to find them all. */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded-sm border border-dashed border-current bg-transparent px-1 py-0.5 text-[0.9em] text-accent">
      TODO: {children}
    </mark>
  );
}

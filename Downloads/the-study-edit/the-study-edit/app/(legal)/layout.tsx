import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <Container className="pt-14">
      <aside className="mb-10 max-w-[68ch] rounded-xl border border-dashed border-accent px-5 py-4 text-sm">
        <strong>Draft for review.</strong> This page was written as a starting point and isn&apos;t legal advice.
        Fill in every TODO and have it checked before you launch.
      </aside>
      <article className="prose">{children}</article>
    </Container>
  );
}

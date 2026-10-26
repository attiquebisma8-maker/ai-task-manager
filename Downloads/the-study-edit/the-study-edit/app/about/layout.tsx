import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export default function AboutLayout({ children }: { children: ReactNode }) {
  return (
    <Container className="pt-14">
      <article className="prose text-lg">{children}</article>
    </Container>
  );
}

import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-24 text-center sm:py-32">
      <p className="mb-4 text-xs font-medium tracking-[0.18em] text-muted uppercase">Error 404</p>
      <h1 className="mx-auto max-w-2xl text-5xl sm:text-7xl">This page got away from you.</h1>
      <p className="mx-auto mt-5 max-w-md text-lg text-muted">It happens. It&apos;s fixable. Here&apos;s a way back.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonClass("primary")}>Home</Link>
        <Link href="/shop" className={buttonClass("secondary")}>Shop</Link>
      </div>
    </Container>
  );
}

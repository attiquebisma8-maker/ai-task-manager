import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="border-b border-line">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-serif text-lg font-semibold tracking-[0.1em] whitespace-nowrap sm:text-2xl">
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-3.5 text-sm sm:gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="py-2 underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

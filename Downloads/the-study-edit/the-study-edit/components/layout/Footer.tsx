import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { EmailSignup } from "@/components/ui/EmailSignup";
import { site } from "@/lib/site";

const groups = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All products" },
      { href: "/shop?category=planners", label: "Planners" },
      { href: "/shop?category=printables", label: "Printables" },
      { href: "/shop?category=templates", label: "Templates" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
      { href: "/about", label: "About" },
    ],
  },
  {
    title: "Policies",
    links: [
      { href: "/terms", label: "Terms" },
      { href: "/privacy", label: "Privacy" },
      { href: "/refund-policy", label: "Refund policy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <Container className="grid gap-12 py-14 md:grid-cols-[1.3fr_2fr]">
        <div>
          <p className="font-serif text-3xl">New planners, when they&apos;re ready.</p>
          <p className="mt-2 mb-5 text-sm text-muted">One email when something new comes out. Nothing else.</p>
          <EmailSignup source="footer" />
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="mb-3 font-sans text-xs font-medium tracking-[0.18em] text-muted uppercase">{group.title}</h2>
              <ul className="space-y-1 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-1 underline-offset-4 hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
      <Container className="border-t border-line py-6 text-xs text-muted">
        © {new Date().getFullYear()} {site.name}
      </Container>
    </footer>
  );
}

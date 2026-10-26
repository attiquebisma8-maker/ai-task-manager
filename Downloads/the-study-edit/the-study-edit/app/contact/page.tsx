import type { Metadata } from "next";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { Todo } from "@/components/ui/Todo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach THE STUDY EDIT.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Container className="max-w-3xl pt-14">
      <h1 className="mb-6 text-6xl">Contact</h1>
      <p className="text-lg leading-relaxed">
        Questions about a planner, a download that won&apos;t open, or anything else: send us an email. If it&apos;s about an
        order, include your order number and the email address you used at checkout.
      </p>
      <div className="mt-8">
        {site.contactEmail ? (
          <a href={`mailto:${site.contactEmail}`} className={buttonClass("primary")}>
            {site.contactEmail}
          </a>
        ) : (
          <Todo>add your contact email in lib/site.ts</Todo>
        )}
      </div>
      <p className="mt-6 text-muted">
        We usually reply within <Todo>number</Todo> working days.
      </p>
    </Container>
  );
}

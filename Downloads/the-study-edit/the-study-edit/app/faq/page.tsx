import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Faq, type FaqEntry } from "@/components/ui/Faq";
import { Todo } from "@/components/ui/Todo";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Downloads, devices, printing, payments and refunds.",
  alternates: { canonical: "/faq" },
};

const link = "text-accent underline underline-offset-4";

const items: FaqEntry[] = [
  {
    question: "How do I get my file after I buy?",
    answer: (
      <>
        Our checkout partner gives you a download link as soon as payment goes through, and emails it to you.{" "}
        <Todo>confirm this matches what your checkout sends</Todo>
      </>
    ),
  },
  {
    question: "What do I need to use it?",
    answer:
      "Any PDF reader opens it. To write on it digitally, use a PDF app that supports handwriting, such as GoodNotes or Notability. Or print it.",
  },
  {
    question: "Can I print it?",
    answer: "Yes. Every planner comes in A4 and US Letter, and you can print pages as often as you need for your own use.",
  },
  {
    question: "Can I share it with a friend?",
    answer: (
      <>
        Each purchase is for one person. If a friend wants a copy, send them to the <Link href="/shop" className={link}>shop</Link>. The details are in our{" "}
        <Link href="/terms" className={link}>terms</Link>.
      </>
    ),
  },
  {
    question: "Which payment methods do you accept?",
    answer: <Todo>list the payment methods your checkout supports</Todo>,
  },
  {
    question: "Can I get a refund?",
    answer: (
      <>
        Because the files are digital, sales are final, but we&apos;ll always fix a broken download or a double charge. See the{" "}
        <Link href="/refund-policy" className={link}>refund policy</Link>.
      </>
    ),
  },
  {
    question: "I lost my download link.",
    answer: (
      <>
        <Link href="/contact" className={link}>Write to us</Link> with your order number and the email you used at checkout, and we&apos;ll send it again.
      </>
    ),
  },
];

export default function FaqPage() {
  return (
    <Container className="max-w-3xl pt-14">
      <h1 className="mb-10 text-6xl">Questions</h1>
      <Faq items={items} />
    </Container>
  );
}

import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Todo } from "@/components/ui/Todo";

const components: MDXComponents = {
  a: ({ href = "", ...props }) =>
    href.startsWith("/") ? <Link href={href} {...props} /> : <a href={href} {...props} />,
  Todo,
};

export function useMDXComponents(): MDXComponents {
  return components;
}

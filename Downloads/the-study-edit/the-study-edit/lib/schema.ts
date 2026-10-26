import { z } from "zod";
import { categoryIds } from "./site";

const text = z.string().trim().min(1);

export const productSchema = z
  .object({
    slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes"),
    title: text,
    tagline: text,
    category: z.enum(categoryIds),
    format: text,
    /** Price in your site currency, e.g. 12 or 12.5. null = not set yet (price is hidden). */
    price: z.number().positive().nullable(),
    /** Hosted checkout link from Whop or Dodo Payments. Empty string = "Coming soon". */
    buyUrl: z.union([z.literal(""), z.url({ protocol: /^https$/, message: "buyUrl must be an https:// link or empty" })]),
    description: text,
    /** Shown as the featured product on the home page. If several are featured, the first wins. */
    featured: z.boolean().default(false),
    highlight: z.object({ quote: text, text }).strict().optional(),
    inside: z.array(z.object({ number: text, title: text, description: text }).strict()).default([]),
    receive: z.array(text).min(1),
    faq: z.array(z.object({ question: text, answer: text }).strict()).default([]),
    /** First image is the cover. Paths are relative to /public. */
    images: z
      .array(
        z
          .object({
            src: z.string().regex(/^\/products\/.+\.(jpe?g|png|webp|avif)$/i, "Image src must start with /products/ and be jpg, png, webp or avif"),
            alt: text,
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

export type Product = z.infer<typeof productSchema>;

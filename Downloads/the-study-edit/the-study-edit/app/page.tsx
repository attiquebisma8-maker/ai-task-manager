import Link from "next/link";
import { Highlight } from "@/components/product/Highlight";
import { ProductCover } from "@/components/product/ProductCover";
import { ProductGrid } from "@/components/product/ProductGrid";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Todo } from "@/components/ui/Todo";
import { toCardProducts } from "@/lib/cards";
import { getCheckout } from "@/lib/checkout";
import { formatPrice } from "@/lib/format";
import { getProductImages } from "@/lib/images";
import { getAllProducts, getFeaturedProduct } from "@/lib/products";

export default async function HomePage() {
  const featured = getFeaturedProduct();
  const [cards, featuredImages] = await Promise.all([
    toCardProducts(getAllProducts()),
    featured ? getProductImages(featured) : Promise.resolve([]),
  ]);
  const featuredAvailable = featured ? getCheckout(featured).status === "available" : false;

  return (
    <>
      {/* Hero */}
      <Container className="pt-16 pb-20 sm:pt-24 sm:pb-28">
        <p className="mb-5 text-xs font-medium tracking-[0.18em] text-muted uppercase">
          Planners and printables for university students
        </p>
        <h1 className="max-w-4xl text-[3.25rem] sm:text-7xl lg:text-8xl">
          Planners for the semester you <em className="text-display">actually</em> have.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Write-in PDF planners for deadlines, exams and study sessions. Fill them in on an iPad, or print them.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/shop" className={buttonClass("primary")}>
            Browse the shop
          </Link>
          {featured && (
            <Link href={`/shop/${featured.slug}`} className={buttonClass("secondary")}>
              See {featured.title}
            </Link>
          )}
        </div>
      </Container>

      {/* Featured product */}
      {featured && (
        <section aria-labelledby="featured-heading" className="border-y border-line bg-surface py-16 sm:py-24">
          <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-16 [&>*]:min-w-0">
            <ProductCover
              image={featuredImages[0] ?? null}
              title={featured.title}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="bg-bg"
            />
            <div>
              <p className="mb-3 text-xs font-medium tracking-[0.18em] text-muted uppercase">Featured</p>
              <h2 id="featured-heading" className="text-[2.6rem] tracking-[0.04em] break-words sm:text-6xl">
                {featured.title}
              </h2>
              <p className="mt-2 font-serif text-2xl text-muted italic">{featured.tagline}</p>
              <p className="mt-6 text-lg leading-relaxed">{featured.description}</p>
              <p className="mt-3 text-sm text-muted">{featured.format}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href={`/shop/${featured.slug}`} className={buttonClass("primary")}>
                  {featuredAvailable ? "View and buy" : "Take a look"}
                </Link>
                {featuredAvailable && featured.price !== null && (
                  <span className="font-serif text-2xl">{formatPrice(featured.price)}</span>
                )}
                {!featuredAvailable && <span className="text-sm text-muted">Coming soon</span>}
              </div>
            </div>
          </Container>
        </section>
      )}

      {featured?.highlight && (
        <Container className="mt-20">
          <Highlight highlight={featured.highlight} />
        </Container>
      )}

      {/* All products */}
      <section aria-labelledby="products-heading" className="mt-24">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <SectionHeading id="products-heading" eyebrow="The shop" title="All products" />
            <Link href="/shop" className="mb-9 shrink-0 text-sm underline underline-offset-4">
              Shop all
            </Link>
          </div>
          <ProductGrid products={cards} />
        </Container>
      </section>

      {/* About */}
      <section aria-labelledby="about-heading" className="mt-28">
        <Container className="grid gap-8 border-t border-line pt-16 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <h2 id="about-heading" className="text-5xl">
            Made for the messy middle of a semester.
          </h2>
          <div className="space-y-5 text-lg leading-relaxed">
            <p>
              THE STUDY EDIT makes write-in planners and printables for university students. They&apos;re built
              around how a semester really goes: deadlines that pile up, exams that come sooner than you&apos;d
              like, and the weeks when you fall behind and need a plan to catch up.
            </p>
            <p className="text-muted">
              <Todo>one or two sentences about who makes these and why</Todo>
            </p>
            <Link href="/about" className="inline-block text-base underline underline-offset-4">
              More about us
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

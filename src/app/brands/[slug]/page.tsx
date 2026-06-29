import Link from "next/link";
import { notFound } from "next/navigation";
import { brands, products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = brands.find((item) => item.slug === slug);

  if (!brand) {
    notFound();
  }

  const related = products.filter((product) => product.brand === brand.name).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2.5rem] border border-[var(--line)] bg-[var(--hero)] p-6 sm:p-8 lg:p-10">
          <p className="text-xs uppercase tracking-[0.4em] text-muted">{brand.founded}</p>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl">{brand.name}</h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">{brand.headline}</p>
        </div>
        <div className="panel rounded-[2.5rem] p-6 sm:p-8">
          <p className="text-[10px] uppercase tracking-[0.35em] text-muted">Influence on modern fashion</p>
          <p className="mt-4 text-sm leading-7">{brand.impact}</p>
          <div className="mt-8 space-y-3">
            {brand.icons.map((item) => (
              <div key={item} className="flex items-center justify-between border-b border-[var(--line)] pb-3 text-sm">
                <span>{item}</span>
                <span className="text-muted">Cult item</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <div className="panel rounded-[2rem] p-6">
          <p className="text-xs uppercase tracking-[0.35em] text-muted">Brand history</p>
          <div className="mt-5 space-y-5 text-sm leading-7 text-muted">
            {brand.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="panel rounded-[2rem] p-6">
          <p className="text-xs uppercase tracking-[0.35em] text-muted">Significant collections</p>
          <div className="mt-5 space-y-4">
            {brand.collections.map((item, index) => (
              <div key={item} className="border-b border-[var(--line)] pb-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted">Chapter {index + 1}</p>
                <p className="mt-2 font-display text-2xl">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="panel rounded-[2rem] p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted">Selected pieces</p>
            <h2 className="mt-2 font-display text-4xl">Objects currently in the archive.</h2>
          </div>
          <Link href={`/catalog?brand=${brand.name}`} className="text-xs uppercase tracking-[0.3em] text-muted">
            Browse catalog
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {related.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 2} />
          ))}
        </div>
      </section>
    </div>
  );
}

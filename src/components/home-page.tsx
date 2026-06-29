import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/data";
import { MotionDiv, MotionSection, fadeUp } from "@/components/motion";
import { ProductCard } from "@/components/product-card";

export function HomePage() {
  const newArrivals = [...products].sort((a, b) => b.year - a.year).slice(0, 8);

  return (
    <div className="mx-auto max-w-[1680px] space-y-24 px-4 pb-16 pt-6 sm:px-6 lg:px-10 xl:px-14 lg:space-y-32">
      <MotionSection
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative bg-transparent py-4"
      >
        <div className="grid gap-8 lg:min-h-[76vh] lg:grid-cols-[minmax(360px,32vw)_minmax(360px,30vw)_minmax(300px,24vw)] lg:items-center lg:gap-12 xl:grid-cols-[minmax(400px,34vw)_minmax(420px,31vw)_minmax(340px,23vw)] xl:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/5] min-h-[26rem] sm:min-h-[34rem] lg:min-h-[43rem]">
              <Image
                src="/maison-margiela-portrait-clean.png"
                alt="Maison Margiela editorial portrait"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain object-center"
              />
            </div>
          </div>
          <div className="relative z-10 flex items-center lg:min-h-[43rem]">
            <MotionDiv {...fadeUp} className="max-w-[34rem] space-y-5 sm:space-y-6">
              <h1 className="max-w-3xl font-display text-[clamp(2.8rem,5.7vw,6.4rem)] leading-[0.92] tracking-[-0.045em] text-[var(--foreground)]">
                MAISON MARGIELA, SAINT LAURENT PARIS + MORE
              </h1>
              <p className="text-lg uppercase tracking-[0.32em] text-[var(--foreground)]/80 sm:text-xl">NOW IN DEMAND</p>
              <Link
                href="/catalog"
                className="inline-flex border border-[rgba(16,16,16,0.72)] bg-transparent px-7 py-4 text-center text-xs uppercase tracking-[0.34em] text-[var(--foreground)] transition hover:bg-[var(--foreground)] hover:text-white"
              >
                SHOP NOW
              </Link>
            </MotionDiv>
          </div>
          <div aria-hidden className="hidden lg:block" />
        </div>
      </MotionSection>

      <MotionSection {...fadeUp} className="space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted">New arrivals</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Recent acquisitions for the private rack.</h2>
          </div>
          <Link
            href="/catalog"
            className="group relative inline-flex pb-2 text-xs uppercase tracking-[0.3em] text-black"
          >
            <span>VIEW FULL INVENTORY</span>
            <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-black transition-transform duration-200 group-hover:scale-x-100" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {newArrivals.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 4} />
          ))}
        </div>
      </MotionSection>

    </div>
  );
}

import Image from "next/image";
import { notFound } from "next/navigation";
import { products, sellerProfiles } from "@/lib/data";
import { formatPrice, getProductImage } from "@/lib/utils";
import { ProductActions } from "@/components/product-actions";
import { ProductSellerCard } from "@/components/product-seller-card";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const seller = sellerProfiles.find((item) => item.id === product.sellerId);

  const heroImage = getProductImage(product, 0);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative aspect-[4/5] overflow-hidden border border-[var(--foreground)]/14 bg-white">
          <Image src={heroImage} alt={product.name} fill priority sizes="100vw" className="object-contain" />
        </div>
        <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="border border-[var(--foreground)]/14 bg-white p-6 sm:p-8">
            <p className="text-[10px] uppercase tracking-[0.32em] text-muted">{product.brand}</p>
            <h1 className="mt-3 font-display text-[clamp(2.6rem,4.5vw,4.2rem)] leading-[0.94] tracking-[-0.045em] text-black">
              {product.name}
            </h1>
            <p className="mt-5 max-w-[34rem] text-[15px] leading-8 text-muted">{product.description}</p>
            <p className="mt-8 text-[3.1rem] leading-none tracking-[-0.05em] text-black">{formatPrice(product.price)}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                ["Collection", product.collection],
                ["Season", product.season],
                ["Size", product.size],
                ["Condition", product.condition],
                ["Year", String(product.year)]
              ].map(([label, value]) => (
                <div key={label} className="border border-[var(--foreground)]/14 px-4 py-4">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-muted">{label}</p>
                  <p className="mt-2 text-[15px] text-black">{value}</p>
                </div>
              ))}
            </div>
            <ProductActions productId={product.id} productSlug={product.slug} productPrice={product.price} />
            {seller ? <ProductSellerCard seller={seller} /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}

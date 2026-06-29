import Link from "next/link";
import { notFound } from "next/navigation";
import { products, sellerProfiles } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function PurchasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const seller = sellerProfiles.find((item) => item.id === product.sellerId);

  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      <div className="border border-[var(--foreground)]/12 bg-white p-8 sm:p-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">Purchase</p>
        <h1 className="mt-4 text-[34px] leading-[1] tracking-[-0.04em] text-black">Checkout preview</h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted">
          This purchase flow is intentionally non-live for now. It shows how a direct buy experience will feel once payment is enabled.
        </p>

        <div className="mt-8 grid gap-4 border-t border-[var(--foreground)]/12 pt-8 sm:grid-cols-2">
          <div className="border border-[var(--foreground)]/12 p-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-muted">Listing</p>
            <p className="mt-2 text-[18px] text-black">{product.name}</p>
          </div>
          <div className="border border-[var(--foreground)]/12 p-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-muted">Seller</p>
            <p className="mt-2 text-[18px] text-black">{seller?.name ?? "Archivum Seller"}</p>
          </div>
          <div className="border border-[var(--foreground)]/12 p-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-muted">Item total</p>
            <p className="mt-2 text-[28px] leading-none tracking-[-0.04em] text-black">{formatPrice(product.price)}</p>
          </div>
          <div className="border border-[var(--foreground)]/12 p-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-muted">Status</p>
            <p className="mt-2 text-[18px] text-black">Payment disabled for now</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            disabled
            className="inline-flex min-w-[12rem] items-center justify-center border border-black bg-black px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white opacity-60"
          >
            Complete purchase soon
          </button>
          <Link
            href={`/offers/new?product=${product.slug}`}
            className="inline-flex min-w-[12rem] items-center justify-center border border-[var(--foreground)]/12 bg-white px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-black"
          >
            Make offer instead
          </Link>
        </div>
      </div>
    </div>
  );
}

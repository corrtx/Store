import Link from "next/link";
import { notFound } from "next/navigation";
import { products, sellerProfiles } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export default async function NewOfferPage({
  searchParams
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const params = await searchParams;
  const productSlug = params.product;
  const product = products.find((item) => item.slug === productSlug);

  if (!product) {
    notFound();
  }

  const seller = sellerProfiles.find((item) => item.id === product.sellerId);
  const suggestedOffer = Math.round(product.price * 0.88);

  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      <div className="border border-[var(--foreground)]/12 bg-white p-8 sm:p-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">Offer</p>
        <h1 className="mt-4 text-[34px] leading-[1] tracking-[-0.04em] text-black">Make an offer</h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted">
          This is a non-live offer flow for now. It frames the negotiation screen and the proposed price without processing a real deal yet.
        </p>

        <div className="mt-8 grid gap-4 border-t border-[var(--foreground)]/12 pt-8 sm:grid-cols-3">
          <InfoCard label="Listing" value={product.name} />
          <InfoCard label="Ask" value={formatPrice(product.price)} />
          <InfoCard label="Seller" value={seller?.name ?? "Archivum Seller"} />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="border border-[var(--foreground)]/12 p-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-muted">Your offer</p>
            <div className="mt-3 border border-black px-4 py-4 text-[24px] leading-none text-black">
              {formatPrice(suggestedOffer)}
            </div>
          </div>
          <div className="border border-[var(--foreground)]/12 p-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-muted">Message to seller</p>
            <div className="mt-3 min-h-[96px] border border-[var(--foreground)]/12 px-4 py-4 text-[14px] text-muted">
              Mention condition, preferred shipping, or why your offer is fair.
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            disabled
            className="inline-flex min-w-[12rem] items-center justify-center border border-black bg-black px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white opacity-60"
          >
            Submit soon
          </button>
          <Link
            href={`/messages/new?product=${product.slug}`}
            className="inline-flex min-w-[12rem] items-center justify-center border border-[var(--foreground)]/12 bg-white px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-black"
          >
            Open chat
          </Link>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-[var(--foreground)]/12 p-4">
      <p className="text-[10px] uppercase tracking-[0.24em] text-muted">{label}</p>
      <p className="mt-2 text-[18px] text-black">{value}</p>
    </div>
  );
}

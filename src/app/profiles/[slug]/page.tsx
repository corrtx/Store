import Link from "next/link";
import { notFound } from "next/navigation";
import { FollowSellerButton } from "@/components/follow-seller-button";
import { ShareIcon } from "@/components/icons";
import { products, sellerProfiles } from "@/lib/data";

const publicTabs = [
  { label: "Selling", key: "selling" },
  { label: "Saved", key: "saved", privacyKey: "favoritesPublic" as const },
  { label: "Purchases", key: "purchases", privacyKey: "purchasesPublic" as const },
  { label: "Reviews", key: "reviews" }
];

export function generateStaticParams() {
  return sellerProfiles.map((seller) => ({ slug: seller.slug }));
}

export default async function SellerProfilePage({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const seller = sellerProfiles.find((item) => item.slug === slug);

  if (!seller) {
    notFound();
  }

  const listingsCount = products.filter((item) => item.sellerId === seller.id).length;
  const requestedTab = resolvedSearchParams.tab ?? "selling";
  const allowedTabs = new Set(["selling", "saved", "purchases", "reviews"]);
  const visibleTabs = publicTabs.filter((tab) => !tab.privacyKey || seller.privacy[tab.privacyKey]);
  const activeTab =
    visibleTabs.some((tab) => tab.key === requestedTab) && allowedTabs.has(requestedTab)
      ? requestedTab
      : "selling";

  return (
    <div className="mx-auto max-w-[1200px] px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="space-y-10">
        <div className="flex flex-col gap-6 border-b border-[var(--foreground)]/12 pb-8 xl:flex-row xl:items-start xl:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-black text-xl font-semibold uppercase text-white">
              {seller.name.slice(0, 2)}
            </div>
            <div className="space-y-4">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-0">
                <div className="min-w-[160px] pr-6">
                  <p className="text-[40px] font-semibold leading-none text-black">{seller.name}</p>
                  <p className="mt-2 text-sm text-muted">{seller.location}</p>
                </div>
                <RatingMetric rating={seller.rating} reviews={seller.reviews} />
                <Metric label="Transactions" value={String(seller.transactions)} />
                <Metric label="Followers" value={String(seller.followers)} />
              </div>
              <div className="inline-flex border border-[var(--foreground)]/12 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4d4d4d]">
                Joined in {seller.joinedYear}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <FollowSellerButton
              sellerId={seller.id}
              className="inline-flex h-[48px] min-w-[118px] items-center justify-center border px-6 text-[10px] font-semibold uppercase tracking-[0.22em]"
              followingClassName="border-black bg-black text-white"
              idleClassName="border-black bg-white text-black hover:bg-black hover:text-white"
            />
            <button
              type="button"
              className="inline-flex h-[48px] w-[48px] items-center justify-center border border-[var(--foreground)]/12 text-black transition hover:border-[var(--foreground)]/28"
              aria-label="Share profile"
            >
              <ShareIcon />
            </button>
          </div>
        </div>

        <div className="border-b border-[var(--foreground)]/12">
          <div className="flex flex-wrap items-center gap-8">
            {visibleTabs.map((tab) => {
              const isActive = activeTab === tab.key;

              return (
                <Link
                  key={tab.key}
                  href={`/profiles/${seller.slug}?tab=${tab.key}`}
                  className={`flex items-center gap-2 border-b-2 py-3 text-[15px] font-medium transition ${
                    isActive ? "border-black text-black" : "border-transparent text-[#2f2f2f] hover:text-black"
                  }`}
                >
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="space-y-5">
          <h1 className="text-[20px] font-semibold tracking-[-0.02em] text-black">
            {activeTab === "saved"
              ? "Saved"
              : activeTab === "purchases"
                ? "Purchases"
                : activeTab === "reviews"
                  ? "Reviews"
                  : "Selling"}
          </h1>
          <div>{renderPublicTabContent(activeTab, seller, listingsCount)}</div>
        </div>
      </div>
    </div>
  );
}

function renderPublicTabContent(
  activeTab: string,
  seller: (typeof sellerProfiles)[number],
  listingsCount: number
) {
  if (activeTab === "saved") {
    return <p className="text-[15px] text-muted">No public saved items available.</p>;
  }

  if (activeTab === "purchases") {
    return <p className="text-[15px] text-muted">No public purchases available.</p>;
  }

  if (activeTab === "reviews") {
    return seller.reviews > 0 ? (
      <p className="text-[15px] text-muted">No written reviews available yet.</p>
    ) : (
      <p className="text-[15px] text-muted">You have no reviews.</p>
    );
  }

  return listingsCount > 0 ? (
    <p className="text-[15px] text-muted">{seller.name} currently has {listingsCount} items for sale.</p>
  ) : (
    <p className="text-[15px] text-muted">No active listings right now.</p>
  );
}

function RatingMetric({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="min-w-[132px] border-l border-[var(--foreground)]/12 pl-6 pr-5">
      <p className="text-[13px] font-semibold leading-none text-black">
        {rating.toFixed(1)} {Array.from({ length: 5 }, (_, index) => (
          <span key={index}>&#9734;</span>
        ))}
      </p>
      <p className="mt-1 text-sm text-muted">{reviews > 0 ? `${reviews} Reviews` : "No Reviews"}</p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-[126px] border-l border-[var(--foreground)]/12 pl-6 pr-5">
      <p className="text-[13px] font-semibold leading-none text-black">{value}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { AccountDashboard } from "@/components/account-dashboard";
import { HeartIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { useStore } from "@/components/store-provider";
import { products } from "@/lib/data";

export default function FavoritesPage() {
  const { favorites, savedSearches, isHydrated, isAuthenticated } = useStore();
  const router = useRouter();
  const searchParams = useSearchParams();
  const items = products.filter((product) => favorites.includes(product.id));
  const activeTab = searchParams.get("tab") === "searches" ? "searches" : "listings";

  if (!isHydrated) return null;

  if (!isAuthenticated) {
    return (
      <Fallback>
        <p className="text-[18px] text-muted">Sign in to view saved items.</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/profile/sign-in"
            className="inline-flex min-w-[11rem] justify-center border border-[var(--foreground)]/18 bg-white px-6 py-4 text-xs uppercase tracking-[0.28em] text-black transition hover:bg-black hover:text-white"
          >
            Sign in
          </Link>
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">OR</span>
          <Link
            href="/profile"
            className="inline-flex min-w-[11rem] justify-center border border-[var(--foreground)]/18 bg-white px-6 py-4 text-xs uppercase tracking-[0.28em] text-black transition hover:bg-black hover:text-white"
          >
            Create account
          </Link>
        </div>
      </Fallback>
    );
  }

  if (items.length === 0 && savedSearches.length === 0) {
    return (
      <div className="mx-auto flex min-h-[72vh] max-w-3xl flex-col items-center justify-center px-4 pb-20 pt-12 text-center sm:px-6">
        <HeartIcon className="h-20 w-20 text-black/12" />
        <p className="mt-10 text-[11px] font-semibold uppercase tracking-[0.34em] text-muted">ARCHIVUM DEPARTMENT</p>
        <h1 className="mt-6 font-display text-[clamp(2rem,4.8vw,3.5rem)] leading-[0.96] tracking-[-0.04em] text-black">
          You haven&apos;t favorited any items yet.
        </h1>
        <p className="mt-4 max-w-[36rem] text-base leading-relaxed text-muted sm:text-lg">
          Explore ARCHIVUM DEPARTMENT and save archive pieces to build a private shortlist worth returning to.
        </p>
        <Link
          href="/catalog"
          className="mt-10 inline-flex border border-black px-7 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-black transition hover:bg-black hover:text-white"
        >
          Browse the feed
        </Link>
      </div>
    );
  }

  return (
    <AccountDashboard
      activeHref="/favorites"
      title="Saved"
      body={
        <div className="space-y-10">
          <div className="flex items-center justify-center border-b border-[var(--foreground)]/12">
            <button
              type="button"
              onClick={() => router.push("/favorites?tab=listings")}
              className={`border-b-2 px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.24em] ${
                activeTab === "listings" ? "border-black text-black" : "border-transparent text-muted"
              }`}
            >
              Listings
            </button>
            <button
              type="button"
              onClick={() => router.push("/favorites?tab=searches")}
              className={`border-b-2 px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.24em] ${
                activeTab === "searches" ? "border-black text-black" : "border-transparent text-muted"
              }`}
            >
              Searches
            </button>
          </div>

          {activeTab === "listings" ? (
            <section className="space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--foreground)]/12 pb-3">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">Listings</h2>
                <p className="text-sm text-muted">{items.length}</p>
              </div>
              {items.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {items.map((product, index) => (
                    <ProductCard key={product.id} product={product} priority={index < 3} />
                  ))}
                </div>
              ) : (
                <p className="text-[17px] text-muted">No saved listings yet.</p>
              )}
            </section>
          ) : (
            <section className="space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--foreground)]/12 pb-3">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">Searches</h2>
                <p className="text-sm text-muted">{savedSearches.length}</p>
              </div>
              {savedSearches.length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {savedSearches.map((query) => (
                    <Link
                      key={query}
                      href={`/catalog?q=${encodeURIComponent(query)}`}
                      className="border border-[var(--foreground)]/12 px-5 py-4 text-sm text-black transition hover:border-[var(--foreground)]/28"
                    >
                      {query}
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-[17px] text-muted">No saved searches yet.</p>
              )}
            </section>
          )}
        </div>
      }
    />
  );
}

function Fallback({ children }: { children?: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-[72vh] max-w-5xl items-center justify-center px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-[40rem] border border-[var(--foreground)]/12 bg-white px-8 py-12 text-center sm:px-12 sm:py-14">
        {children}
      </div>
    </div>
  );
}

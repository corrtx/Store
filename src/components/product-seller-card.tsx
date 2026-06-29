"use client";

import Link from "next/link";
import { FollowSellerButton } from "@/components/follow-seller-button";
import { products } from "@/lib/data";
import { SellerProfile } from "@/lib/types";

export function ProductSellerCard({ seller }: { seller: SellerProfile }) {
  const listingsCount = products.filter((item) => item.sellerId === seller.id).length;

  return (
    <div className="mt-8 border-t border-[var(--line)] pt-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">Seller</p>
      <div className="mt-4 border-b border-[var(--foreground)]/12 pb-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <Link href={`/profiles/${seller.slug}`} className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-black text-sm font-semibold uppercase text-white">
              {seller.name.slice(0, 1)}
            </div>
            <div className="space-y-1.5">
              <p className="text-[24px] font-semibold leading-none tracking-[-0.03em] text-black">
                {seller.name}
              </p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-black">
                <span>{seller.transactions} Transactions</span>
                <span className="text-muted">&bull;</span>
                <span className="underline underline-offset-2">{listingsCount} items for sale</span>
              </div>
            </div>
          </Link>

          <FollowSellerButton
            sellerId={seller.id}
            className="inline-flex h-[48px] min-w-[118px] items-center justify-center border px-6 text-[10px] font-semibold uppercase tracking-[0.22em]"
            followingClassName="border-black bg-black text-white"
            idleClassName="border-black bg-white text-black hover:bg-black hover:text-white"
          />
        </div>
      </div>
    </div>
  );
}

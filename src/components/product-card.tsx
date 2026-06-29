"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Product } from "@/lib/types";
import { formatPrice, getProductImage } from "@/lib/utils";
import { HeartIcon } from "@/components/icons";
import { useStore } from "@/components/store-provider";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const router = useRouter();
  const { favorites, toggleFavorite, isAuthenticated } = useStore();
  const saved = favorites.includes(product.id);
  const [favoriteFlash, setFavoriteFlash] = useState(false);

  useEffect(() => {
    if (!favoriteFlash) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setFavoriteFlash(false);
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, [favoriteFlash]);

  const requestAuth = () => {
    router.push("/profile");
  };

  const handleFavorite = () => {
    if (!isAuthenticated) {
      requestAuth();
      return;
    }

    if (!saved) {
      setFavoriteFlash(true);
    }

    toggleFavorite(product.id);
  };

  const handleBuy = () => {
    if (!isAuthenticated) {
      requestAuth();
      return;
    }

    router.push(`/purchase/${product.slug}`);
  };

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="group overflow-hidden border border-[var(--foreground)]/14 bg-white"
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="image-shell relative aspect-[4/5] overflow-hidden border-b border-[var(--foreground)]/10 bg-[#fafafa]">
          <Image
            src={getProductImage(product)}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-contain p-4 transition duration-500 group-hover:scale-[1.012]"
          />
        </div>
      </Link>
      <div className="space-y-4 p-4">
        <div className="space-y-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-black">{product.brand}</p>
          <h3 className="min-h-[2.9rem] text-[20px] font-medium leading-[1.05] tracking-[-0.03em] text-black">
            {product.name}
          </h3>
        </div>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1 text-[12px] text-muted">
            <p>{product.size}</p>
            <p>{product.condition}</p>
            <p>{product.year}</p>
          </div>
          <div className="text-right">
            <p className="text-[28px] leading-none tracking-[-0.04em] text-black">{formatPrice(product.price)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleFavorite}
            className="flex min-w-0 flex-1 items-center justify-center gap-2 border border-[var(--foreground)]/14 bg-white px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-black transition hover:border-black"
          >
            <HeartIcon filled={saved} />
            {favoriteFlash ? "Saved" : saved ? "Remove favorite" : "Favorite"}
          </button>
          <button
            onClick={handleBuy}
            className="flex h-[44px] min-w-[68px] shrink-0 items-center justify-center border border-black bg-black px-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white transition hover:opacity-88"
            aria-label="Buy now"
          >
            Buy
          </button>
        </div>
      </div>
    </motion.article>
  );
}

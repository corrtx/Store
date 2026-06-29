"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { HeartIcon } from "@/components/icons";
import { useStore } from "@/components/store-provider";
import { products, sellerProfiles } from "@/lib/data";
import {
  buildSeedConversations,
  Conversation,
  readStoredConversations,
  writeStoredConversations
} from "@/lib/messages";
import { formatPrice } from "@/lib/utils";

export function ProductActions({
  productId,
  productSlug,
  productPrice
}: {
  productId: string;
  productSlug: string;
  productPrice: number;
}) {
  const router = useRouter();
  const { favorites, toggleFavorite, isAuthenticated, user } = useStore();
  const saved = favorites.includes(productId);
  const [favoriteFlash, setFavoriteFlash] = useState(false);
  const [activeModal, setActiveModal] = useState<"buy" | "offer" | null>(null);
  const [offerValue, setOfferValue] = useState(String(productPrice));
  const [offerSubmitted, setOfferSubmitted] = useState(false);
  const minimumOffer = Math.ceil(productPrice * 0.65);

  useEffect(() => {
    if (!favoriteFlash) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setFavoriteFlash(false);
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, [favoriteFlash]);

  useEffect(() => {
    if (!activeModal) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveModal(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [activeModal]);

  const requestAuth = () => {
    router.push("/profile");
  };

  const handleBuy = () => {
    setActiveModal("buy");
  };

  const handleOffer = () => {
    setOfferSubmitted(false);
    setOfferValue(String(productPrice));
    setActiveModal("offer");
  };

  const handleChat = () => {
    if (!isAuthenticated) {
      requestAuth();
      return;
    }

    router.push(`/messages/new?product=${encodeURIComponent(productSlug)}`);
  };

  const handleFavorite = () => {
    if (!isAuthenticated) {
      requestAuth();
      return;
    }

    if (!saved) {
      setFavoriteFlash(true);
    }

    toggleFavorite(productId);
  };

  const closeModal = () => {
    setActiveModal(null);
    setOfferSubmitted(false);
  };

  const confirmBuy = () => {
    if (!isAuthenticated) {
      requestAuth();
      return;
    }

    closeModal();
  };

  const applyOfferDiscount = (percent: number) => {
    const nextValue = Math.max(minimumOffer, Math.round(productPrice * (1 - percent / 100)));
    setOfferValue(String(nextValue));
  };

  const handleOfferInput = (value: string) => {
    const digitsOnly = value.replace(/[^\d]/g, "");

    if (!digitsOnly) {
      setOfferValue("");
      return;
    }

    const numericValue = Number(digitsOnly);
    const clampedValue = Math.min(productPrice, Math.max(minimumOffer, numericValue));
    setOfferValue(String(clampedValue));
  };

  const submitOffer = () => {
    if (!isAuthenticated) {
      requestAuth();
      return;
    }

    const numericValue = Number(offerValue);

    if (!numericValue) {
      setOfferValue(String(minimumOffer));
      return;
    }

    const finalOffer = Math.min(productPrice, Math.max(minimumOffer, numericValue));
    setOfferValue(String(finalOffer));
    setOfferSubmitted(true);

    if (!user) {
      return;
    }

    const product = products.find((item) => item.slug === productSlug);

    if (!product) {
      return;
    }

    const seller = sellerProfiles.find((item) => item.id === product.sellerId);
    const seedConversation = buildSeedConversations().find((conversation) => conversation.productSlug === productSlug);
    const conversationId = seedConversation?.id ?? `conversation-${product.slug}`;
    const offerMessage = {
      id: `${conversationId}-offer-${Date.now()}`,
      sender: "buyer" as const,
      timestamp: "Now",
      kind: "offer" as const,
      text: `Offer sent: ${formatPrice(finalOffer)}`,
      offer: {
        productSlug,
        originalPrice: productPrice,
        amount: finalOffer,
        status: "pending" as const
      }
    };

    const stored = readStoredConversations(user.id);
    const existingIndex = stored.findIndex(
      (conversation) => conversation.id === conversationId || conversation.productSlug === productSlug
    );
    const existingConversation = existingIndex >= 0 ? stored[existingIndex] : seedConversation;

    const nextConversation: Conversation =
      existingConversation
        ? {
            ...existingConversation,
            id: conversationId,
            productSlug,
            productName: product.name,
            sellerId: seller?.id ?? existingConversation.sellerId,
            sellerName: seller?.name ?? existingConversation.sellerName,
            sellerHandle: seller?.handle ?? existingConversation.sellerHandle,
            messages: [...existingConversation.messages, offerMessage],
            lastMessage: `Offer sent: ${formatPrice(finalOffer)}`,
            updatedAt: "Now",
            unread: false
          }
        : {
            id: conversationId,
            sellerId: seller?.id ?? "seller-new",
            sellerName: seller?.name ?? "Archivum Seller",
            sellerHandle: seller?.handle ?? "@archivumseller",
            productSlug,
            productName: product.name,
            messages: [offerMessage],
            lastMessage: `Offer sent: ${formatPrice(finalOffer)}`,
            updatedAt: "Now",
            unread: false
          };

    const nextStored =
      existingIndex >= 0
        ? stored.map((conversation, index) => (index === existingIndex ? nextConversation : conversation))
        : [nextConversation, ...stored];

    writeStoredConversations(user.id, nextStored);
    closeModal();
    router.push(`/messages?conversation=${encodeURIComponent(conversationId)}&product=${encodeURIComponent(productSlug)}`);
  };

  return (
    <>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <button
          onClick={handleBuy}
          className="flex flex-1 items-center justify-center gap-2 border border-black bg-[var(--foreground)] px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--background)]"
        >
          Buy now
        </button>
        <button
          onClick={handleOffer}
          className="flex flex-1 items-center justify-center gap-2 border border-[var(--foreground)]/14 bg-white px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-black transition hover:border-black"
        >
          Make offer
        </button>
        <button
          onClick={handleChat}
          className="flex flex-1 items-center justify-center gap-2 border border-[var(--foreground)]/14 bg-white px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-black transition hover:border-black"
        >
          Chat with seller
        </button>
        <button
          onClick={handleFavorite}
          className="flex flex-1 items-center justify-center gap-2 border border-[var(--foreground)]/14 bg-white px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-black transition hover:border-black"
        >
          <HeartIcon filled={saved} />
          {favoriteFlash ? "Saved" : saved ? "Remove favorite" : "Save item"}
        </button>
      </div>

      {activeModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4" onClick={closeModal}>
          <div
            className="w-full max-w-[34rem] border border-[var(--foreground)]/14 bg-white p-6 shadow-[0_24px_80px_rgba(0,0,0,0.2)] sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-muted">
                  {activeModal === "buy" ? "Buy now" : "Make offer"}
                </p>
                <h2 className="mt-3 text-[1.9rem] font-semibold uppercase tracking-[-0.04em] text-black">
                  {activeModal === "buy" ? "Direct checkout" : "Set your offer"}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="border border-[var(--foreground)]/14 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-black"
              >
                Close
              </button>
            </div>

            {activeModal === "buy" ? (
              <div className="mt-8 space-y-5">
                <div className="border border-black px-5 py-5">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-muted">Total</p>
                  <p className="mt-3 text-[2.6rem] leading-none tracking-[-0.06em] text-black">{formatPrice(productPrice)}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={confirmBuy}
                    className="border border-black bg-black px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white"
                  >
                    {isAuthenticated ? "Confirm order" : "Sign in to continue"}
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="border border-[var(--foreground)]/14 bg-white px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-black"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-8 space-y-5">
                <div className="border border-black px-5 py-5">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-muted">Your price</p>
                  <label className="mt-3 flex items-center border border-[var(--foreground)]/14 px-4 py-4 text-black">
                    <span className="mr-3 text-[1.4rem] leading-none">$</span>
                    <input
                      value={offerValue}
                      onChange={(event) => handleOfferInput(event.target.value)}
                      inputMode="numeric"
                      className="w-full bg-transparent text-[2rem] leading-none tracking-[-0.06em] outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[5, 10, 20].map((percent) => (
                    <button
                      key={percent}
                      type="button"
                      onClick={() => applyOfferDiscount(percent)}
                      className="border border-[var(--foreground)]/14 bg-white px-4 py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-black transition hover:border-black"
                    >
                      -{percent}%
                    </button>
                  ))}
                </div>

                <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                  Lowest allowed offer: {formatPrice(minimumOffer)}
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={submitOffer}
                    className="border border-black bg-black px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white"
                  >
                    {isAuthenticated ? "Send offer" : "Sign in to send"}
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="border border-[var(--foreground)]/14 bg-white px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-black"
                  >
                    Cancel
                  </button>
                </div>

                {offerSubmitted ? (
                  <p className="text-[11px] uppercase tracking-[0.22em] text-black">
                    Offer prepared at {formatPrice(Number(offerValue) || minimumOffer)}
                  </p>
                ) : null}
              </div>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}

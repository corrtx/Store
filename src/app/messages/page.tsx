"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { MoreIcon, ProfileIcon } from "@/components/icons";
import { useStore } from "@/components/store-provider";
import { products, sellerProfiles } from "@/lib/data";
import {
  buildSeedConversations,
  Conversation,
  readDeletedConversationIds,
  readStoredConversations,
  writeDeletedConversationIds,
  writeStoredConversations
} from "@/lib/messages";
import { formatPrice, getProductImage } from "@/lib/utils";

export default function MessagesPage() {
  const { isHydrated, isAuthenticated, user } = useStore();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [deletedConversationIds, setDeletedConversationIds] = useState<string[]>([]);
  const [storedConversations, setStoredConversations] = useState<Conversation[]>([]);
  const [chatMenuOpen, setChatMenuOpen] = useState(false);
  const [reportNotice, setReportNotice] = useState("");
  const chatMenuRef = useRef<HTMLDivElement | null>(null);
  const scopeId = user?.id ?? "guest";

  useEffect(() => {
    if (!isHydrated) return;
    setDeletedConversationIds(readDeletedConversationIds(scopeId));
    setStoredConversations(readStoredConversations(scopeId));
  }, [isHydrated, scopeId]);

  useEffect(() => {
    if (!isHydrated || scopeId === "guest") return;
    writeStoredConversations(scopeId, storedConversations);
  }, [isHydrated, scopeId, storedConversations]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!chatMenuRef.current?.contains(event.target as Node)) {
        setChatMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const conversations = useMemo(() => {
    const productSlug = searchParams.get("product");
    const deletedIds = new Set(deletedConversationIds);
    const storedById = new Map(
      storedConversations
        .filter((conversation) => !deletedIds.has(conversation.id))
        .map((conversation) => [conversation.id, conversation] as const)
    );
    const storedByProductSlug = new Map(
      storedConversations
        .filter((conversation) => !deletedIds.has(conversation.id))
        .map((conversation) => [conversation.productSlug, conversation] as const)
    );

    const baseConversations = buildSeedConversations()
      .filter((conversation) => !deletedIds.has(conversation.id))
      .map(
        (conversation) =>
          storedById.get(conversation.id) ?? storedByProductSlug.get(conversation.productSlug) ?? conversation
      );

    const customConversations = storedConversations.filter((conversation) => {
      return (
        !deletedIds.has(conversation.id) &&
        !baseConversations.some(
          (item) => item.id === conversation.id || item.productSlug === conversation.productSlug
        )
      );
    });

    const mergedConversations = [...customConversations, ...baseConversations];

    if (!productSlug) {
      return mergedConversations;
    }

    const existing = mergedConversations.find((conversation) => conversation.productSlug === productSlug);
    if (existing) {
      return mergedConversations;
    }

    const product = products.find((item) => item.slug === productSlug);
    if (!product) {
      return mergedConversations;
    }

    const seller = sellerProfiles.find((item) => item.id === product.sellerId);
    const freshConversation: Conversation = {
      id: `conversation-${product.slug}`,
      sellerId: seller?.id ?? "seller-new",
      sellerName: seller?.name ?? "Archivum Seller",
      sellerHandle: seller?.handle ?? "@archivumseller",
      productSlug: product.slug,
      productName: product.name,
      lastMessage: "",
      updatedAt: "Now",
      unread: false,
      messages: []
    };

    return [freshConversation, ...mergedConversations];
  }, [deletedConversationIds, searchParams, storedConversations]);

  const selectedConversationId =
    searchParams.get("conversation") ??
    (searchParams.get("product")
      ? conversations.find((item) => item.productSlug === searchParams.get("product"))?.id
      : conversations[0]?.id) ??
    conversations[0]?.id;

  const activeConversation = conversations.find((item) => item.id === selectedConversationId) ?? conversations[0];
  const activeProduct = activeConversation ? products.find((item) => item.slug === activeConversation.productSlug) : null;
  const activeProductImage = activeProduct ? getProductImage(activeProduct, 0) : "";
  const activeSeller = activeConversation ? sellerProfiles.find((item) => item.id === activeConversation.sellerId) : null;
  const currentDraft = activeConversation ? drafts[activeConversation.id] ?? "" : "";

  useEffect(() => {
    if (!isHydrated || !isAuthenticated || !activeConversation || scopeId === "guest") {
      return;
    }

    setStoredConversations((current) => {
      if (current.some((conversation) => conversation.id === activeConversation.id)) {
        return current;
      }

      return [activeConversation, ...current];
    });
  }, [activeConversation, isAuthenticated, isHydrated, scopeId]);

  if (!isHydrated) return null;

  if (!isAuthenticated) {
    return (
      <Fallback text="Sign in to access messages.">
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

  const openConversation = (conversation: Conversation) => {
    const params = new URLSearchParams();
    params.set("conversation", conversation.id);
    params.set("product", conversation.productSlug);
    router.push(`/messages?${params.toString()}`);
  };

  const sendMessage = () => {
    if (!activeConversation) return;

    const text = currentDraft.trim();
    if (!text) return;

    const nextMessage = {
      id: `${activeConversation.id}-${Date.now()}`,
      sender: "buyer" as const,
      text,
      timestamp: "Now"
    };

    const nextConversation: Conversation = {
      ...activeConversation,
      messages: [...activeConversation.messages, nextMessage],
      lastMessage: text,
      updatedAt: "Now",
      unread: false
    };

    setStoredConversations((current) => {
      const existingIndex = current.findIndex((conversation) => conversation.id === activeConversation.id);

      if (existingIndex === -1) {
        return [nextConversation, ...current];
      }

      const next = [...current];
      next[existingIndex] = nextConversation;
      return next;
    });

    setDrafts((current) => ({
      ...current,
      [activeConversation.id]: ""
    }));
  };

  const deleteConversation = (conversationId: string) => {
    const nextDeletedIds = Array.from(new Set([...deletedConversationIds, conversationId]));
    setDeletedConversationIds(nextDeletedIds);
    setStoredConversations((current) => current.filter((conversation) => conversation.id !== conversationId));
    writeDeletedConversationIds(scopeId, nextDeletedIds);
    setChatMenuOpen(false);
    setReportNotice("");

    const remainingConversations = conversations.filter((conversation) => conversation.id !== conversationId);
    const nextConversation = remainingConversations[0];

    if (nextConversation) {
      const params = new URLSearchParams();
      params.set("conversation", nextConversation.id);
      params.set("product", nextConversation.productSlug);
      router.push(`/messages?${params.toString()}`);
      return;
    }

    router.push("/messages");
  };

  const reportUser = () => {
    if (!activeConversation) return;
    setReportNotice(`${activeConversation.sellerName} has been reported.`);
    setChatMenuOpen(false);
  };

  const updateOfferStatus = (messageId: string, status: "accepted" | "declined") => {
    if (!activeConversation) return;

    setStoredConversations((current) =>
      current.map((conversation) => {
        if (conversation.id !== activeConversation.id) {
          return conversation;
        }

        const nextMessages = conversation.messages.map((message) => {
          if (message.id !== messageId || message.kind !== "offer" || !message.offer) {
            return message;
          }

          return {
            ...message,
            offer: {
              ...message.offer,
              status
            },
            text: `Offer ${status === "accepted" ? "accepted" : "declined"}: ${formatPrice(message.offer.amount)}`
          };
        });

        const latestMessage = nextMessages[nextMessages.length - 1];

        return {
          ...conversation,
          messages: nextMessages,
          lastMessage: latestMessage?.text ?? conversation.lastMessage,
          updatedAt: "Now"
        };
      })
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">Messages</p>
        <h1 className="mt-3 text-[clamp(2.4rem,5vw,4.6rem)] font-display leading-[0.94] text-black">Inbox</h1>
      </div>

      <div className="overflow-hidden border border-[var(--foreground)]/12 bg-white">
        <div className="grid min-h-[72vh] lg:grid-cols-[340px_minmax(0,1fr)]">
          <aside className="border-b border-[var(--foreground)]/12 lg:border-b-0 lg:border-r">
            <div className="border-b border-[var(--foreground)]/12 px-5 py-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">All chats</p>
            </div>
            <div className="max-h-[72vh] overflow-y-auto">
              {conversations.map((conversation) => {
                const active = conversation.id === activeConversation?.id;
                const product = products.find((item) => item.slug === conversation.productSlug);
                const productImage = product ? getProductImage(product, 0) : "";

                return (
                  <div
                    key={conversation.id}
                    className={`border-b border-[var(--foreground)]/10 px-5 py-4 transition ${
                      active ? "bg-[#f5f5f5]" : "bg-white hover:bg-[#fafafa]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => openConversation(conversation)}
                        className="flex min-w-0 flex-1 items-start gap-3 text-left"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-[var(--foreground)]/10 bg-[#f6f6f6]">
                          {productImage ? (
                            <Image
                              src={productImage}
                              alt={conversation.productName}
                              fill
                              sizes="64px"
                              className="object-contain"
                            />
                          ) : null}
                        </div>
                        <div className="min-w-0 space-y-1">
                          <p className="truncate text-[15px] font-semibold text-black">{conversation.sellerName}</p>
                          <p className="truncate text-[12px] uppercase tracking-[0.18em] text-muted">
                            {conversation.productName}
                          </p>
                          <p className="truncate text-[13px] text-[#555]">{conversation.lastMessage}</p>
                        </div>
                      </button>
                      <div className="shrink-0 text-right">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-muted">{conversation.updatedAt}</p>
                        {conversation.unread ? <span className="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-[#c40000]" /> : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>

          <section className="flex min-h-[72vh] flex-col">
            {activeConversation ? (
              <>
                <div className="border-b border-[var(--foreground)]/12 px-6 py-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <Link
                        href={activeSeller ? `/profiles/${activeSeller.slug}` : "#"}
                        className="inline-flex items-center gap-2 text-[22px] font-semibold leading-none text-black transition hover:opacity-60"
                      >
                        <ProfileIcon />
                        {activeConversation.sellerName}
                      </Link>
                      <Link
                        href={`/product/${activeConversation.productSlug}`}
                        className="mt-4 flex max-w-[26rem] items-center gap-4 border border-[var(--foreground)]/12 p-3 transition hover:border-black"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-[#f6f6f6]">
                          {activeProductImage ? (
                            <Image
                              src={activeProductImage}
                              alt={activeConversation.productName}
                              fill
                              sizes="64px"
                              className="object-contain"
                            />
                          ) : null}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-[0.22em] text-muted">Listing</p>
                          <p className="mt-1 text-[15px] font-medium leading-snug text-black">
                            {activeConversation.productName}
                          </p>
                        </div>
                      </Link>
                    </div>
                    <div className="relative self-start" ref={chatMenuRef}>
                      <button
                        type="button"
                        onClick={() => setChatMenuOpen((current) => !current)}
                        className="inline-flex h-11 w-11 items-center justify-center border border-[var(--foreground)]/12 text-black transition hover:border-black"
                        aria-label="Chat options"
                      >
                        <MoreIcon />
                      </button>
                      {chatMenuOpen ? (
                        <div className="absolute right-0 top-[calc(100%+0.6rem)] z-20 min-w-[12rem] border border-[var(--foreground)]/12 bg-white p-2 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
                          <button
                            type="button"
                            onClick={reportUser}
                            className="block w-full px-3 py-3 text-left text-[12px] font-semibold uppercase tracking-[0.18em] text-black transition hover:bg-[#f5f5f5]"
                          >
                            Report user
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteConversation(activeConversation.id)}
                            className="block w-full px-3 py-3 text-left text-[12px] font-semibold uppercase tracking-[0.18em] text-[#c40000] transition hover:bg-[#fff5f5]"
                          >
                            Delete chat
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </div>
                  {reportNotice ? <p className="mt-4 text-[12px] uppercase tracking-[0.18em] text-[#c40000]">{reportNotice}</p> : null}
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
                  {activeConversation.messages.map((message) => {
                    const sellerMessage = message.sender === "seller";
                    const messageProduct =
                      message.kind === "offer" && message.offer
                        ? products.find((item) => item.slug === message.offer?.productSlug)
                        : null;
                    const messageProductImage = messageProduct ? getProductImage(messageProduct, 0) : "";

                    return (
                      <div
                        key={message.id}
                        className={`flex ${sellerMessage ? "justify-start" : "justify-end"}`}
                      >
                        {message.kind === "offer" && message.offer && messageProduct ? (
                          <div className="max-w-[38rem] bg-white p-0 text-black shadow-[0_18px_45px_rgba(0,0,0,0.08)] ring-1 ring-black/6">
                            <div className="flex items-stretch">
                              <div className="relative h-auto min-h-[10.5rem] w-[7.75rem] shrink-0 overflow-hidden bg-[#f3f3ef]">
                                {messageProductImage ? (
                                  <Image
                                    src={messageProductImage}
                                    alt={messageProduct.name}
                                    fill
                                    sizes="124px"
                                    className="object-contain"
                                  />
                                ) : null}
                              </div>
                              <div className="min-w-0 flex-1 p-4">
                                <div className="flex items-start justify-between gap-4">
                                  <div className="min-w-0">
                                    <p className="text-[11px] tracking-[0.04em] text-[#7a7a74]">Offer</p>
                                    <p className="mt-1 text-[14px] font-medium leading-snug text-black">
                                      {messageProduct.brand}
                                    </p>
                                  </div>
                                  <div
                                    className={`shrink-0 px-2.5 py-1 text-[10px] tracking-[0.12em] ${
                                      message.offer.status === "pending"
                                        ? "bg-[#f1efe8] text-[#6d6450]"
                                        : message.offer.status === "accepted"
                                          ? "bg-[#edf4ec] text-[#4f684e]"
                                          : "bg-[#f7ecec] text-[#8a5555]"
                                    }`}
                                  >
                                    {message.offer.status === "pending"
                                      ? "Waiting"
                                      : message.offer.status === "accepted"
                                        ? "Accepted"
                                        : "Declined"}
                                  </div>
                                </div>

                                <p className="mt-3 text-[15px] leading-snug text-black">
                                  {messageProduct.name}
                                </p>

                                <div className="mt-4 flex items-end gap-2">
                                  <p className="text-[13px] text-[#8b8b84] line-through decoration-[1.5px]">
                                    {formatPrice(message.offer.originalPrice)}
                                  </p>
                                  <p className="text-[24px] font-semibold leading-none tracking-[-0.035em] text-black">
                                    {formatPrice(message.offer.amount)}
                                  </p>
                                </div>

                                <p className="mt-2 text-[12px] leading-6 text-[#6f6f69]">
                                  {message.offer.status === "pending"
                                    ? "Awaiting seller response."
                                    : message.offer.status === "accepted"
                                      ? "Seller accepted this offer."
                                      : "Seller declined this offer."}
                                </p>

                                {message.offer.status === "pending" ? (
                                  <div className="mt-4 flex flex-wrap gap-3">
                                    <button
                                      type="button"
                                      onClick={() => updateOfferStatus(message.id, "accepted")}
                                      className="bg-black px-4 py-3 text-[10px] font-semibold tracking-[0.12em] text-white"
                                    >
                                      Accept
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => updateOfferStatus(message.id, "declined")}
                                      className="bg-[#f4f4f1] px-4 py-3 text-[10px] font-semibold tracking-[0.12em] text-black"
                                    >
                                      Decline
                                    </button>
                                  </div>
                                ) : null}

                                <p className="mt-4 text-[10px] tracking-[0.04em] text-[#8b8b84]">
                                  {message.timestamp}
                                </p>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div
                            className={`max-w-[38rem] border px-4 py-3 ${
                              sellerMessage
                                ? "border-[var(--foreground)]/12 bg-white text-black"
                                : "border-black bg-black text-white"
                            }`}
                          >
                            <p className="text-[14px] leading-7">{message.text}</p>
                            <p
                              className={`mt-2 text-[10px] uppercase tracking-[0.18em] ${
                                sellerMessage ? "text-muted" : "text-white/70"
                              }`}
                            >
                              {message.timestamp}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-[var(--foreground)]/12 px-6 py-5">
                  <div className="flex flex-col gap-3">
                    <textarea
                      value={currentDraft}
                      onChange={(event) =>
                        setDrafts((current) => ({
                          ...current,
                          [activeConversation.id]: event.target.value
                        }))
                      }
                      onKeyDown={(event) => {
                        if (event.key === "Enter" && !event.shiftKey) {
                          event.preventDefault();
                          sendMessage();
                        }
                      }}
                      placeholder="Write a message..."
                      className="min-h-[120px] w-full resize-none border border-[var(--foreground)]/12 px-4 py-4 text-[14px] outline-none placeholder:text-muted focus:border-black"
                    />
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={sendMessage}
                        className="inline-flex min-w-[11rem] items-center justify-center border border-black bg-black px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white"
                      >
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
                <div className="flex flex-1 items-center justify-center px-6 text-center text-[16px] text-muted">
                No conversations yet.
                </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function Fallback({ text, children }: { text: string; children?: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-[72vh] max-w-5xl items-center justify-center px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-[40rem] border border-[var(--foreground)]/12 bg-white px-8 py-12 text-center sm:px-12 sm:py-14">
        <p className="text-[18px] text-muted">{text}</p>
        {children}
      </div>
    </div>
  );
}

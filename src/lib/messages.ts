import { products, sellerProfiles } from "@/lib/data";

export type Message = {
  id: string;
  sender: "buyer" | "seller";
  text?: string;
  timestamp: string;
  kind?: "text" | "offer";
  offer?: {
    productSlug: string;
    originalPrice: number;
    amount: number;
    status: "pending" | "accepted" | "declined";
  };
};

export type Conversation = {
  id: string;
  sellerId: string;
  sellerName: string;
  sellerHandle: string;
  productSlug: string;
  productName: string;
  lastMessage: string;
  updatedAt: string;
  unread?: boolean;
  messages: Message[];
};

const baseConversationSeeds = [
  {
    productSlug: "balenciaga-graffiti-crest-zip-hoodie",
    messages: [
      { sender: "buyer" as const, text: "Hi, can you confirm the fit on this hoodie?", timestamp: "10:14" },
      { sender: "seller" as const, text: "It fits oversized, closer to a relaxed XL than a standard L.", timestamp: "10:19" },
      { sender: "buyer" as const, text: "Perfect. Any flaws beyond normal wear?", timestamp: "10:21" }
    ]
  },
  {
    productSlug: "saint-laurent-court-classic-high-blue",
    messages: [
      { sender: "buyer" as const, text: "Would you consider an offer on these?", timestamp: "Yesterday" },
      { sender: "seller" as const, text: "Open to reasonable offers, especially if you can pay quickly.", timestamp: "Yesterday" }
    ]
  },
  {
    productSlug: "maison-margiela-future-metallic-blue",
    messages: [
      { sender: "seller" as const, text: "Still available. Original box is not included.", timestamp: "Mon" },
      { sender: "buyer" as const, text: "Understood. Could you send outsole measurements later?", timestamp: "Mon" }
    ]
  },
  {
    productSlug: "vivienne-westwood-orb-tie-dye-zip-hoodie",
    messages: [
      { sender: "buyer" as const, text: "Interested in the color and wash. Is it closer to neon or olive in person?", timestamp: "Sun" },
      { sender: "seller" as const, text: "More neon-chartreuse in daylight, slightly muted indoors.", timestamp: "Sun" }
    ]
  }
];

export const MESSAGES_UPDATED_EVENT = "archivum-messages-updated";
const deletedKey = (scopeId: string) => `archivum-deleted-conversations-v2:${scopeId}`;
const conversationsKey = (scopeId: string) => `archivum-conversations-v2:${scopeId}`;

export function buildSeedConversations(): Conversation[] {
  return baseConversationSeeds.flatMap((seed, index) => {
    const product = products.find((item) => item.slug === seed.productSlug);

    if (!product) {
      return [];
    }

    const seller = sellerProfiles.find((item) => item.id === product.sellerId);

    return [
      {
        id: `conversation-${index + 1}`,
        sellerId: seller?.id ?? `seller-${index + 1}`,
        sellerName: seller?.name ?? "Archivum Seller",
        sellerHandle: seller?.handle ?? "@archivumseller",
        productSlug: product.slug,
        productName: product.name,
        lastMessage: seed.messages[seed.messages.length - 1]?.text ?? "",
        updatedAt: seed.messages[seed.messages.length - 1]?.timestamp ?? "Today",
        unread: false,
        messages: seed.messages.map((message, messageIndex) => ({
          id: `${index + 1}-${messageIndex + 1}`,
          ...message
        }))
      }
    ];
  });
}

export function readDeletedConversationIds(scopeId: string) {
  if (typeof window === "undefined") {
    return [] as string[];
  }

  const raw = window.localStorage.getItem(deletedKey(scopeId));
  if (!raw) {
    return [] as string[];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function writeDeletedConversationIds(scopeId: string, ids: string[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(deletedKey(scopeId), JSON.stringify(ids));
  window.dispatchEvent(new Event(MESSAGES_UPDATED_EVENT));
}

export function readStoredConversations(scopeId: string) {
  if (typeof window === "undefined") {
    return [] as Conversation[];
  }

  const raw = window.localStorage.getItem(conversationsKey(scopeId));
  if (!raw) {
    return [] as Conversation[];
  }

  try {
    const parsed = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [] as Conversation[];
    }

    return parsed.filter((item): item is Conversation => {
      return (
        typeof item === "object" &&
        item !== null &&
        typeof item.id === "string" &&
        typeof item.sellerId === "string" &&
        typeof item.sellerName === "string" &&
        typeof item.sellerHandle === "string" &&
        typeof item.productSlug === "string" &&
        typeof item.productName === "string" &&
        typeof item.lastMessage === "string" &&
        typeof item.updatedAt === "string" &&
        Array.isArray(item.messages)
      );
    });
  } catch {
    return [] as Conversation[];
  }
}

export function writeStoredConversations(scopeId: string, conversations: Conversation[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(conversationsKey(scopeId), JSON.stringify(conversations));
  window.dispatchEvent(new Event(MESSAGES_UPDATED_EVENT));
}

export function getUnreadConversationCount(scopeId: string) {
  if (scopeId === "guest") {
    return 0;
  }

  const deletedIds = new Set(readDeletedConversationIds(scopeId));
  return buildSeedConversations().filter((conversation) => conversation.unread && !deletedIds.has(conversation.id)).length;
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon, ChevronRightIcon, HeartIcon, MessageIcon, ProfileIcon, SearchIcon } from "@/components/icons";
import { getUnreadConversationCount, MESSAGES_UPDATED_EVENT } from "@/lib/messages";
import { useStore } from "@/components/store-provider";

const categoryMenus = {
  DESIGNERS: {
    title: "Shop Popular Designers",
    sections: [
      {
        heading: "",
        items: [
          { label: "YSL", href: "/catalog?brand=Saint%20Laurent" },
          { label: "Balenciaga", href: "/catalog?brand=Balenciaga" }
        ]
      },
      {
        heading: "",
        items: [
          { label: "Maison Margiela", href: "/catalog?brand=Maison%20Margiela" },
          { label: "Number Nine", href: "/catalog?q=number%20nine" }
        ]
      },
      {
        heading: "",
        items: [
          { label: "Gucci", href: "/catalog?q=gucci" },
          { label: "Bottega Veneta", href: "/catalog?q=bottega%20veneta" }
        ]
      },
      {
        heading: "",
        items: [{ label: "Chrome Hearts", href: "/catalog?q=chrome%20hearts" }]
      }
    ],
    seeAllHref: "/catalog"
  },
  MENSWEAR: {
    title: "Shop By Category",
    sections: [
      { heading: "Tops", items: ["Long Sleeve T-Shirts", "Polos", "Shirts (Button Ups)", "Short Sleeve T-Shirts", "Sweaters & Knitwear", "Sweatshirts & Hoodies", "Tank Tops & Sleeveless", "Jerseys"] },
      { heading: "Bottoms", items: ["Casual Pants", "Cropped Pants", "Denim", "Leggings", "Overalls & Jumpsuits", "Shorts", "Sweatpants & Joggers", "Swimwear"] },
      { heading: "Outerwear", items: ["Bombers", "Cloaks & Capes", "Denim Jackets", "Heavy Coats", "Leather Jackets", "Light Jackets", "Parkas", "Raincoats", "Vests"] },
      { heading: "Footwear", items: ["Boots", "Casual Leather Shoes", "Formal Shoes", "Hi-Top Sneakers", "Low-Top Sneakers", "Sandals", "Slip Ons"] },
      { heading: "Accessories", items: ["Bags & Luggage", "Belts", "Glasses", "Gloves & Scarves", "Hats", "Jewelry & Watches", "Wallets", "Miscellaneous", "Socks & Underwear", "Sunglasses", "Ties & Pocketsquares"] },
      { heading: "Tailoring", items: ["Blazers", "Formal Shirting", "Formal Trousers", "Suits", "Tuxedos", "Vests"] }
    ],
    seeAllHref: "/catalog?department=menswear"
  },
  WOMENSWEAR: {
    title: "Shop By Category",
    sections: [
      { heading: "Tops", items: ["Blouses", "Bodysuits", "Button Ups", "Crop Tops", "Hoodies", "Long Sleeve T-Shirts", "Polos", "Short Sleeve T-Shirts", "Sweaters", "Sweatshirts", "Tank Tops"] },
      { heading: "Bottoms", items: ["Jeans", "Jumpsuits", "Leggings", "Maxi Skirts", "Midi Skirts", "Mini Skirts", "Pants", "Shorts"] },
      { heading: "Dresses", items: ["Mini Dresses", "Midi Dresses", "Maxi Dresses", "Gowns"] },
      { heading: "Outerwear", items: ["Blazers", "Bombers", "Coats", "Denim Jackets", "Down Jackets", "Fur & Faux Fur", "Jackets", "Leather Jackets", "Rain Jackets", "Vests"] },
      { heading: "Footwear", items: ["Boots", "Heels", "Platforms", "Mules", "Flats", "Hi-Top Sneakers", "Low-Top Sneakers", "Sandals", "Slip Ons"] },
      { heading: "Accessories", items: ["Belts", "Glasses", "Gloves", "Hair Accessories", "Hats", "Miscellaneous", "Scarves", "Socks & Intimates", "Sunglasses", "Wallets", "Watches"] },
      { heading: "Jewelry", items: ["Bracelets", "Earrings", "Necklaces", "Rings"] },
      { heading: "Bags & Luggage", items: ["Backpacks", "Belt Bags", "Bucket Bags", "Clutches", "Crossbody Bags", "Handle Bags", "Hobo Bags", "Luggage & Travel", "Messengers & Satchels", "Mini Bags", "Shoulder Bags", "Tote Bags", "Other"] }
    ],
    seeAllHref: "/catalog?department=womenswear"
  }
} as const;

function menuItemToLink(menu: keyof typeof categoryMenus, item: string | { label: string; href: string }) {
  if (typeof item !== "string") {
    return item;
  }

  const department = menu === "MENSWEAR" ? "menswear" : "womenswear";
  return {
    label: item,
    href: `/catalog?department=${department}&category=${encodeURIComponent(item)}`
  };
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, favorites, logout } = useStore();
  const [openMenu, setOpenMenu] = useState<keyof typeof categoryMenus | null>(null);
  const [isProfileMenuOpen, setProfileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [unreadCount, setUnreadCount] = useState(0);
  const navRef = useRef<HTMLDivElement | null>(null);
  const profileMenuRef = useRef<HTMLDivElement | null>(null);

  const isAuthenticated = Boolean(user);
  const scopeId = user?.id ?? "guest";

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
      }

      if (!profileMenuRef.current?.contains(event.target as Node)) {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    const syncUnread = () => {
      if (!user) {
        setUnreadCount(0);
        return;
      }

      setUnreadCount(getUnreadConversationCount(scopeId));
    };

    syncUnread();
    window.addEventListener("storage", syncUnread);
    window.addEventListener(MESSAGES_UPDATED_EVENT, syncUnread);

    return () => {
      window.removeEventListener("storage", syncUnread);
      window.removeEventListener(MESSAGES_UPDATED_EVENT, syncUnread);
    };
  }, [scopeId, user]);

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchQuery.trim();

    if (!query) {
      router.push("/catalog");
      return;
    }

    router.push(`/catalog?q=${encodeURIComponent(query)}`);
  };

  const navigateFromProfileMenu = (href: string) => {
    setProfileMenuOpen(false);
    router.push(href);
  };

  return (
    <div className="grain min-h-screen">
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[color:var(--background)]/92 backdrop-blur-2xl">
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center">
            <Link href="/" className="font-display text-sm uppercase sm:text-base">
              <span className="logo-shell" aria-label="ARCHIVUM">
                <span className="logo-base">ARCHIVUM</span>
                <span className="logo-echo">ARCHIVUM</span>
              </span>
            </Link>
          </div>
          <div className="hidden justify-center lg:flex">
            <form onSubmit={handleSearchSubmit} className="w-full max-w-[22rem] xl:max-w-[24rem]">
              <label className="panel flex items-center gap-3 rounded-full px-4 py-3">
                <SearchIcon />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search archive pieces"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
                />
              </label>
            </form>
          </div>
          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <Link
              href="/messages"
              className="panel relative flex h-11 w-11 items-center justify-center rounded-full text-black"
            >
              <MessageIcon />
              {unreadCount > 0 ? <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[#c40000]" /> : null}
              <span className="sr-only">Messages</span>
            </Link>
            <Link
              href="/favorites"
              className="panel flex h-11 w-11 items-center justify-center rounded-full text-black"
            >
              <HeartIcon />
              <span className="sr-only">Favorites {favorites.length}</span>
            </Link>
            <div className="relative" ref={profileMenuRef}>
              <button
                onClick={() => setProfileMenuOpen((current) => !current)}
                className="panel relative flex h-11 w-11 items-center justify-center rounded-full"
                aria-label="Open profile menu"
              >
                <ProfileIcon />
              </button>
              <AnimatePresence>
                {isProfileMenuOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[18rem] border border-[var(--foreground)]/12 bg-white p-4 shadow-[0_24px_80px_rgba(0,0,0,0.08)]"
                  >
                    {isAuthenticated ? (
                      <div className="space-y-0 text-left">
                        <div className="space-y-1 pb-4">
                          <button
                            onClick={() => navigateFromProfileMenu("/profile/account")}
                            className="flex w-full items-center justify-between text-left text-[15px] font-semibold text-[var(--foreground)] transition hover:opacity-60"
                          >
                            <span>{user?.name}</span>
                            <ChevronRightIcon className="h-4 w-4" />
                          </button>
                          <Link
                            href="/favorites"
                            onClick={() => setProfileMenuOpen(false)}
                            className="block py-1 text-[15px] text-[#2f2f2f] transition hover:text-black"
                          >
                            Saved
                          </Link>
                          <button
                            onClick={() => navigateFromProfileMenu("/messages")}
                            className="block w-full py-1 text-left text-[15px] text-[#2f2f2f] transition hover:text-black"
                          >
                            Messages
                          </button>
                          <button
                            onClick={() => navigateFromProfileMenu("/purchases")}
                            className="block w-full py-1 text-left text-[15px] text-[#2f2f2f] transition hover:text-black"
                          >
                            Purchases
                          </button>
                        </div>

                        <div className="border-t border-[var(--foreground)]/12 py-4">
                          <button
                            onClick={() => navigateFromProfileMenu("/selling")}
                            className="flex w-full items-center justify-between text-left text-[15px] font-semibold uppercase tracking-[0.08em] text-[var(--foreground)] transition hover:opacity-60"
                          >
                            <span>Selling</span>
                            <ChevronRightIcon className="h-4 w-4" />
                          </button>
                          <Link
                            href="/selling/for-sale"
                            onClick={() => setProfileMenuOpen(false)}
                            className="mt-2 block py-1 text-[15px] text-[#2f2f2f] transition hover:text-black"
                          >
                            For sale
                          </Link>
                          <Link
                            href="/selling/offers"
                            onClick={() => setProfileMenuOpen(false)}
                            className="block py-1 text-[15px] text-[#2f2f2f] transition hover:text-black"
                          >
                            Offers
                          </Link>
                          <Link
                            href="/selling/sold"
                            onClick={() => setProfileMenuOpen(false)}
                            className="block py-1 text-[15px] text-[#2f2f2f] transition hover:text-black"
                          >
                            Sold
                          </Link>
                        </div>

                        <div className="border-t border-[var(--foreground)]/12 pt-4">
                          <button
                            onClick={() => navigateFromProfileMenu("/profile/settings")}
                            className="flex w-full items-center justify-between text-left text-[15px] font-semibold uppercase tracking-[0.08em] text-[var(--foreground)] transition hover:opacity-60"
                          >
                            <span>Settings</span>
                            <ChevronRightIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              logout();
                              setProfileMenuOpen(false);
                              router.push("/profile");
                            }}
                            className="mt-2 block w-full py-1 text-left text-[15px] text-[#2f2f2f] transition hover:text-black"
                          >
                            Sign out
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4 text-left">
                        <div className="space-y-2">
                          <p className="text-[15px] font-semibold text-[var(--foreground)]">Create account</p>
                          <p className="text-sm text-muted">Register or sign in to save pieces and manage your archive.</p>
                        </div>
                        <div className="border-t border-[var(--foreground)]/12 pt-4">
                          <Link
                            href="/profile"
                            onClick={() => setProfileMenuOpen(false)}
                            className="block py-1 text-[15px] text-[#2f2f2f] transition hover:text-black"
                          >
                            Create account
                          </Link>
                          <Link
                            href="/profile/sign-in"
                            onClick={() => setProfileMenuOpen(false)}
                            className="block py-1 text-[15px] text-[#2f2f2f] transition hover:text-black"
                          >
                            Sign in to account
                          </Link>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:hidden lg:px-8">
          <form onSubmit={handleSearchSubmit}>
            <label className="panel flex items-center gap-3 rounded-full px-4 py-3">
              <SearchIcon />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search archive pieces"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
              />
            </label>
          </form>
        </div>
        <div className="relative border-t border-[var(--line)]" ref={navRef}>
          <div className="hide-scrollbar mx-auto flex max-w-7xl items-center justify-center gap-8 overflow-x-auto px-4 py-3 text-[11px] uppercase tracking-[0.28em] sm:px-6 lg:px-8">
            {(Object.keys(categoryMenus) as Array<keyof typeof categoryMenus>).map((label) => {
              const open = openMenu === label;

              return (
                <div key={label} className="relative">
                  <button
                    onClick={() => setOpenMenu((current) => (current === label ? null : label))}
                    className="flex items-center gap-2 whitespace-nowrap text-[var(--foreground)]"
                  >
                    <span>{label}</span>
                    <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronDownIcon />
                    </motion.span>
                  </button>
                </div>
              );
            })}
            <Link href="/catalog?category=Sneakers" className="whitespace-nowrap">
              SNEAKERS
            </Link>
          </div>
          <AnimatePresence>
            {openMenu ? (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="absolute left-0 top-full z-50 w-full border-b border-t border-[var(--line)] bg-[var(--background)]"
              >
                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                  <div className="space-y-6">
                    <div>
                      <p className="text-[1.05rem] font-semibold normal-case tracking-normal text-[var(--foreground)]">
                        {categoryMenus[openMenu].title}
                      </p>
                    </div>
                    <div
                      className={`grid gap-x-14 gap-y-6 ${
                        openMenu === "DESIGNERS"
                          ? "sm:grid-cols-2 lg:grid-cols-4"
                          : openMenu === "MENSWEAR"
                            ? "sm:grid-cols-2 lg:grid-cols-6"
                            : "sm:grid-cols-2 lg:grid-cols-6 xl:grid-cols-8"
                      }`}
                    >
                      {categoryMenus[openMenu].sections.map((section, columnIndex) => (
                        <div key={`${openMenu}-${columnIndex}`} className="space-y-4">
                          {section.heading ? <p className="text-[15px] font-semibold normal-case text-[var(--foreground)]">{section.heading}</p> : null}
                          <div className="space-y-4">
                            {section.items.map((item) => {
                              const linkItem = menuItemToLink(openMenu, item);
                              return (
                                <Link
                                  key={linkItem.label}
                                  href={linkItem.href}
                                  onClick={() => setOpenMenu(null)}
                                  className="block w-full text-left text-[15px] normal-case tracking-normal text-[#2f2f2f] transition hover:text-black"
                                >
                                  {linkItem.label}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                    <Link
                      href={categoryMenus[openMenu].seeAllHref}
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex text-[11px] font-semibold uppercase tracking-[0.18em]"
                    >
                      See All {openMenu}
                    </Link>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}

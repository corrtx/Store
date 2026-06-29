"use client";

import Link from "next/link";
import { LockIcon, ShareIcon } from "@/components/icons";
import { useStore } from "@/components/store-provider";

type SectionLink = {
  label: string;
  href: string;
};

type AccountDashboardProps = {
  activeHref: string;
  title: string;
  body: React.ReactNode;
};

const savedLinks: SectionLink[] = [
  { label: "Saved", href: "/favorites" },
  { label: "Messages", href: "/messages" },
  { label: "Purchases", href: "/purchases" }
];

const sellingLinks: SectionLink[] = [
  { label: "For sale", href: "/selling/for-sale" },
  { label: "Offers", href: "/selling/offers" },
  { label: "Sold", href: "/selling/sold" }
];

const profileTabs = [
  { label: "Selling", href: "/selling" },
  { label: "Saved", href: "/favorites", privacyKey: "favoritesPublic" as const },
  { label: "Purchases", href: "/purchases", privacyKey: "purchasesPublic" as const },
  { label: "Reviews", href: "/profile/reviews" }
];

export function AccountDashboard({ activeHref, title, body }: AccountDashboardProps) {
  const { user } = useStore();

  const joinedYear = user?.createdAt ? new Date(user.createdAt).getFullYear() : 2026;
  const profileInitials = (user?.name ?? "A").slice(0, 2);

  return (
    <div className="mx-auto max-w-[1200px] px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[180px_minmax(0,1fr)]">
        <aside className="space-y-6">
          <SidebarSection links={savedLinks} activeHref={activeHref} />
          <SidebarSection title="Selling" links={sellingLinks} activeHref={activeHref} />
          <div className="border-t border-[var(--foreground)]/12 pt-4">
            <p className="cursor-default select-none py-1 text-[15px] font-semibold uppercase tracking-[0.08em] text-black">
              Settings
            </p>
            <div className="mt-2 space-y-2">
              <Link
                href="/profile/settings"
                className={`block py-1 text-[15px] font-medium transition ${
                  activeHref === "/profile/settings"
                    ? "text-black underline decoration-black underline-offset-[5px]"
                    : "text-[#808080] hover:text-black"
                }`}
              >
                Profile
              </Link>
              <Link
                href="/profile/settings/privacy"
                className={`block py-1 text-[15px] font-medium transition ${
                  activeHref === "/profile/settings/privacy"
                    ? "text-black underline decoration-black underline-offset-[5px]"
                    : "text-[#808080] hover:text-black"
                }`}
              >
                Privacy
              </Link>
            </div>
          </div>
        </aside>

        <div className="space-y-10">
          <div className="flex flex-col gap-6 border-b border-[var(--foreground)]/12 pb-8 xl:flex-row xl:items-start xl:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-black text-xl font-semibold uppercase text-white">
                {profileInitials}
              </div>
              <div className="space-y-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-0">
                  <div className="min-w-[160px] pr-6">
                    <p className="text-[40px] font-semibold leading-none text-black">{user?.name ?? "Archivum"}</p>
                    <p className="mt-2 text-sm text-muted">{user?.email}</p>
                  </div>
                  <RatingMetric />
                  <Metric label="Transactions" value="0" />
                  <Metric label="Followers" value="0" />
                </div>
                <div className="inline-flex border border-[var(--foreground)]/12 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4d4d4d]">
                  Joined in {joinedYear}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/profile/settings"
                className="inline-flex h-[48px] items-center border border-[var(--foreground)]/12 px-7 text-xs font-semibold uppercase tracking-[0.18em] text-black transition hover:border-[var(--foreground)]/28"
              >
                Edit profile
              </Link>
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
              {profileTabs.map((tab) => {
                const isLocked = tab.privacyKey ? !user?.privacy[tab.privacyKey] : false;
                const isActive = activeHref === tab.href;

                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    className={`flex items-center gap-2 border-b-2 py-3 text-[15px] font-medium transition ${
                      isActive ? "border-black text-black" : "border-transparent text-[#2f2f2f] hover:text-black"
                    }`}
                  >
                    {isLocked ? <LockIcon className="h-3.5 w-3.5" /> : null}
                    <span>{tab.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="space-y-5">
            <h1 className="text-[20px] font-semibold tracking-[-0.02em] text-black">{title}</h1>
            <div>{body}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarSection({
  links,
  activeHref,
  title
}: {
  links: SectionLink[];
  activeHref: string;
  title?: string;
}) {
  return (
    <div className="border-t border-[var(--foreground)]/12 pt-4 first:border-t-0 first:pt-0">
      {title ? (
        <p className="cursor-default select-none pb-2 text-[15px] font-semibold uppercase tracking-[0.08em] text-black">
          {title}
        </p>
      ) : null}
      <div className="space-y-2">
        {links.map((link) => {
          const active = activeHref === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`block py-1 text-[15px] font-medium transition ${
                active
                  ? "text-black underline decoration-black underline-offset-[5px]"
                  : "text-[#808080] hover:text-black"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function RatingMetric() {
  return (
    <div className="min-w-[132px] border-l border-[var(--foreground)]/12 pl-6 pr-5">
      <p className="text-[13px] font-semibold leading-none text-black">
        0.0 {Array.from({ length: 5 }, (_, index) => (
          <span key={index}>&#9734;</span>
        ))}
      </p>
      <p className="mt-1 text-sm text-muted">No Reviews</p>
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

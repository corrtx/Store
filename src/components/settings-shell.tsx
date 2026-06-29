"use client";

import Link from "next/link";
import type { ReactNode } from "react";

export function SettingsShell({
  activeHref,
  children
}: {
  activeHref: "/profile/settings" | "/profile/settings/privacy";
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[1100px] px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[180px_minmax(0,1fr)]">
        <aside className="border-t border-[var(--foreground)]/12 pt-4">
          <div className="space-y-2">
            <Link
              href="/profile/settings"
              className={`block py-1 text-[15px] font-medium transition ${
                activeHref === "/profile/settings" ? "text-black" : "text-[#808080] hover:text-black"
              }`}
            >
              Profile
            </Link>
            <Link
              href="/profile/settings/privacy"
              className={`block py-1 text-[15px] font-medium transition ${
                activeHref === "/profile/settings/privacy" ? "text-black" : "text-[#808080] hover:text-black"
              }`}
            >
              Privacy
            </Link>
          </div>
        </aside>
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
}

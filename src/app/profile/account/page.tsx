"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { AccountDashboard } from "@/components/account-dashboard";
import { useStore } from "@/components/store-provider";

export default function ProfileAccountPage() {
  const { isHydrated, isAuthenticated } = useStore();

  if (!isHydrated) return null;

  if (!isAuthenticated) {
    return (
      <Fallback text="Sign in to view your account.">
        <Link
          href="/profile/sign-in"
          className="mt-6 inline-block bg-[var(--foreground)] px-5 py-4 text-xs uppercase tracking-[0.28em] text-[var(--background)]"
        >
          Sign in
        </Link>
      </Fallback>
    );
  }

  return (
    <AccountDashboard
      activeHref="/profile/account"
      title="Profile"
      body={<p className="text-[18px] font-medium text-black">Your archive account is active.</p>}
    />
  );
}

function Fallback({ text, children }: { text: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      <div className="border border-[var(--foreground)]/12 bg-white p-8 text-sm text-muted">
        <p>{text}</p>
        {children}
      </div>
    </div>
  );
}

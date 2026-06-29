"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AccountDashboard } from "@/components/account-dashboard";
import { useStore, type PrivacySettings } from "@/components/store-provider";

export default function PrivacySettingsPage() {
  const { user, isHydrated, isAuthenticated, updatePrivacy } = useStore();
  const [privacy, setPrivacy] = useState<PrivacySettings>({
    favoritesPublic: false,
    purchasesPublic: false,
    followersPublic: false
  });
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setPrivacy(user?.privacy ?? {
      favoritesPublic: false,
      purchasesPublic: false,
      followersPublic: false
    });
  }, [user]);

  if (!isHydrated) return null;

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <div className="border border-[var(--foreground)]/12 bg-white p-8 text-sm text-muted">
          <p>Sign in to edit privacy settings.</p>
          <Link
            href="/profile/sign-in"
            className="mt-6 inline-block bg-[var(--foreground)] px-5 py-4 text-xs uppercase tracking-[0.28em] text-[var(--background)]"
          >
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  const savePrivacy = () => {
    const result = updatePrivacy(privacy);

    if (!result.ok) {
      setMessage(result.error ?? "Unable to update privacy.");
      return;
    }

    setMessage("Privacy updated.");
  };

  return (
    <AccountDashboard
      activeHref="/profile/settings/privacy"
      title="Privacy"
      body={
        <>
          {message ? <div className="border border-[var(--foreground)]/12 bg-white px-5 py-4 text-sm text-muted">{message}</div> : null}
          <div className="border border-[var(--foreground)]/12 bg-white p-7 sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black">Privacy</p>
            <div className="mt-6 space-y-5">
              <PrivacyToggle
                label="Make my Favorites public"
                checked={privacy.favoritesPublic}
                onChange={(value) => setPrivacy((current) => ({ ...current, favoritesPublic: value }))}
              />
              <PrivacyToggle
                label="Make my Purchases public"
                description="This includes purchases and pricing."
                checked={privacy.purchasesPublic}
                onChange={(value) => setPrivacy((current) => ({ ...current, purchasesPublic: value }))}
              />
              <PrivacyToggle
                label="Make my Followers list public"
                checked={privacy.followersPublic}
                onChange={(value) => setPrivacy((current) => ({ ...current, followersPublic: value }))}
              />
            </div>
            <button
              type="button"
              onClick={savePrivacy}
              className="mt-8 bg-[var(--foreground)] px-5 py-4 text-xs uppercase tracking-[0.28em] text-[var(--background)]"
            >
              Save privacy
            </button>
          </div>
        </>
      }
    />
  );
}

function PrivacyToggle({
  label,
  description,
  checked,
  onChange
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-[var(--foreground)]/8 pb-5 last:border-b-0 last:pb-0">
      <div>
        <p className="text-[15px] font-medium text-black">{label}</p>
        {description ? <p className="mt-1 text-sm text-muted">{description}</p> : null}
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 rounded-full transition ${checked ? "bg-black" : "bg-[#d9d9d9]"}`}
        aria-pressed={checked}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${checked ? "left-6" : "left-1"}`}
        />
      </button>
    </div>
  );
}

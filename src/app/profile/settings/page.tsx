"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState, type ReactNode } from "react";
import { AccountDashboard } from "@/components/account-dashboard";
import { useStore } from "@/components/store-provider";

const CONTINENTS = [
  "Africa",
  "Antarctica",
  "Asia",
  "Europe",
  "North America",
  "Oceania",
  "South America"
] as const;

export default function ProfileSettingsPage() {
  const { user, isHydrated, isAuthenticated, updateProfile } = useStore();
  const [form, setForm] = useState({ name: "", location: "", email: "", password: "" });
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setForm({
      name: user?.name ?? "",
      location: user?.location ?? "Europe",
      email: user?.email ?? "",
      password: ""
    });
  }, [user]);

  if (!isHydrated) return null;

  if (!isAuthenticated) {
    return (
      <Fallback text="Sign in to edit settings.">
        <Link
          href="/profile/sign-in"
          className="mt-6 inline-block bg-[var(--foreground)] px-5 py-4 text-xs uppercase tracking-[0.28em] text-[var(--background)]"
        >
          Sign in
        </Link>
      </Fallback>
    );
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = updateProfile(form);

    if (!result.ok) {
      setMessage(result.error ?? "Unable to save settings.");
      return;
    }

    setForm((current) => ({ ...current, password: "" }));
    setMessage("Profile updated.");
  };

  return (
    <AccountDashboard
      activeHref="/profile/settings"
      title="Profile"
      body={
        <>
          {message ? <div className="border border-[var(--foreground)]/12 bg-white px-5 py-4 text-sm text-muted">{message}</div> : null}
          <div className="border border-[var(--foreground)]/12 bg-white p-7 sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black">Profile</p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <Field label="Name" value={form.name} onChange={(value) => setForm((current) => ({ ...current, name: value }))} />

              <label className="block">
                <span className="mb-2 block text-[11px] uppercase tracking-[0.28em] text-muted">Continent</span>
                <select
                  value={form.location}
                  onChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))}
                  className="w-full border border-[var(--foreground)]/12 bg-white px-4 py-4 text-sm outline-none transition focus:border-[var(--foreground)]"
                >
                  {CONTINENTS.map((continent) => (
                    <option key={continent} value={continent}>
                      {continent}
                    </option>
                  ))}
                </select>
              </label>

              <Field label="Email" type="email" value={form.email} onChange={(value) => setForm((current) => ({ ...current, email: value }))} />
              <Field label="New Password" type="password" value={form.password} onChange={(value) => setForm((current) => ({ ...current, password: value }))} />
              <button className="bg-[var(--foreground)] px-5 py-4 text-xs uppercase tracking-[0.28em] text-[var(--background)]">
                Save changes
              </button>
            </form>
          </div>
        </>
      }
    />
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text"
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] uppercase tracking-[0.28em] text-muted">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full border border-[var(--foreground)]/12 bg-white px-4 py-4 text-sm outline-none transition focus:border-[var(--foreground)]"
      />
    </label>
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

"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/store-provider";

export default function SignInPage() {
  const router = useRouter();
  const { login, isHydrated, isAuthenticated } = useStore();
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState<string | null>(null);

  if (!isHydrated) return null;

  if (isAuthenticated) {
    return (
      <div className="mx-auto max-w-xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <div className="border border-[var(--foreground)]/12 bg-white p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-muted">Signed In</p>
          <p className="mt-4 text-sm text-muted">This account is already active.</p>
          <Link
            href="/profile"
            className="mt-6 inline-block bg-[var(--foreground)] px-5 py-4 text-xs uppercase tracking-[0.28em] text-[var(--background)]"
          >
            Back To Profile
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = login(form);

    if (!result.ok) {
      setMessage(result.error ?? "Unable to sign in.");
      return;
    }

    router.push("/profile");
  };

  return (
    <div className="mx-auto max-w-xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      {message ? (
        <div className="mb-4 border border-[var(--foreground)]/12 bg-white px-5 py-4 text-sm text-muted">
          {message}
        </div>
      ) : null}
      <div className="border border-[var(--foreground)]/12 bg-white p-7 shadow-[0_24px_80px_rgba(0,0,0,0.04)] sm:p-8">
        <p className="text-xs uppercase tracking-[0.35em] text-muted">Sign In To Account</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <Field
            label="Email"
            type="email"
            value={form.email}
            onChange={(value) => setForm((current) => ({ ...current, email: value }))}
          />
          <Field
            label="Password"
            type="password"
            value={form.password}
            onChange={(value) => setForm((current) => ({ ...current, password: value }))}
          />
          <button className="w-full bg-[var(--foreground)] px-5 py-4 text-xs uppercase tracking-[0.28em] text-[var(--background)] transition hover:opacity-92">
            Sign In
          </button>
        </form>
        <div className="mt-8 border-t border-[var(--foreground)]/12 pt-6">
          <Link
            href="/profile"
            className="text-xs uppercase tracking-[0.35em] text-muted transition hover:text-[var(--foreground)]"
          >
            Back To Create Account
          </Link>
        </div>
      </div>
    </div>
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

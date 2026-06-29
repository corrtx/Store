"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { useStore } from "@/components/store-provider";

export default function ProfilePage() {
  const router = useRouter();
  const { isHydrated, isAuthenticated, register } = useStore();
  const [registerForm, setRegisterForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [message, setMessage] = useState<string | null>(null);
  const passwordMismatch = useMemo(
    () => Boolean(registerForm.confirmPassword) && registerForm.password !== registerForm.confirmPassword,
    [registerForm.confirmPassword, registerForm.password]
  );

  useEffect(() => {
    if (isHydrated && isAuthenticated) {
      router.replace("/profile/account");
    }
  }, [isAuthenticated, isHydrated, router]);

  if (!isHydrated) return null;

  const handleRegister = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (passwordMismatch) {
      return;
    }

    const result = register({
      name: registerForm.name,
      email: registerForm.email,
      password: registerForm.password
    });

    if (!result.ok) {
      setMessage(result.error ?? "Unable to create account.");
      return;
    }

    setRegisterForm({ name: "", email: "", password: "", confirmPassword: "" });
    router.push("/profile/account");
  };

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      {message ? (
        <div className="mx-auto max-w-xl border border-[var(--foreground)]/12 bg-white px-5 py-4 text-sm text-muted">
          {message}
        </div>
      ) : null}

      {!isAuthenticated ? (
        <div className="mx-auto max-w-xl">
          <div className="border border-[var(--foreground)]/12 bg-white p-7 shadow-[0_24px_80px_rgba(0,0,0,0.04)] sm:p-8">
            <form onSubmit={handleRegister}>
              <p className="text-xs uppercase tracking-[0.35em] text-muted">Create Account</p>
              <div className="mt-6 space-y-5">
                <Field
                  label="Name"
                  value={registerForm.name}
                  onChange={(value) => setRegisterForm((current) => ({ ...current, name: value }))}
                />
                <Field
                  label="Email"
                  type="email"
                  value={registerForm.email}
                  onChange={(value) => setRegisterForm((current) => ({ ...current, email: value }))}
                />
                <Field
                  label="Password"
                  type="password"
                  value={registerForm.password}
                  onChange={(value) => setRegisterForm((current) => ({ ...current, password: value }))}
                />
                <Field
                  label="Confirm Password"
                  type="password"
                  value={registerForm.confirmPassword ?? ""}
                  onChange={(value) => {
                    setRegisterForm((current) => ({ ...current, confirmPassword: value }));
                    if (message) {
                      setMessage(null);
                    }
                  }}
                />
                {passwordMismatch ? (
                  <p className="-mt-2 text-xs text-[#c1121f]">Passwords do not match</p>
                ) : null}
              </div>
              <button className="mt-8 w-full bg-[var(--foreground)] px-5 py-4 text-xs uppercase tracking-[0.28em] text-[var(--background)] transition hover:opacity-92">
                Create Account
              </button>
            </form>

            <div className="my-8 border-t border-[var(--foreground)]/12 pt-7 text-center">
              <p className="text-[11px] uppercase tracking-[0.35em] text-muted">Or</p>
              <Link
                href="/profile/sign-in"
                className="mt-4 inline-block text-xs uppercase tracking-[0.35em] text-[var(--foreground)] transition hover:opacity-60"
              >
                Sign In To Account
              </Link>
            </div>
          </div>
        </div>
      ) : null}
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

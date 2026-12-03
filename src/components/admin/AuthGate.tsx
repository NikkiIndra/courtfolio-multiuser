"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, KeyRound, ShieldCheck, UserPlus, Users } from "lucide-react";

interface CreatorOption {
  slug: string;
  fullName: string;
  headline: string;
  brandMark: string;
  email: string;
  userId: string;
}

interface AuthGateProps {
  mode: "supabase" | "local";
  creators: CreatorOption[];
  onAuthenticated: () => Promise<void>;
}

export function AuthGate({ mode, creators, onAuthenticated }: AuthGateProps) {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("alex@courtfelio.dev");
  const [password, setPassword] = useState("demo1234");
  const [fullName, setFullName] = useState("");
  const [headline, setHeadline] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const endpoint =
        tab === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        tab === "login"
          ? { email, password }
          : { email, password, fullName, headline };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Authentication failed.");
      }
      await onAuthenticated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleQuickSwitch(userId: string) {
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/switch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Switch failed.");
      await onAuthenticated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Switch failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] px-4 py-10 text-[#1A1A1A] sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D4D4D4] bg-white px-4 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors duration-200 hover:border-[#1A1A1A]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Showcase</span>
          </Link>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1A1A1A]">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>
              {mode === "supabase"
                ? "Supabase Auth + RLS"
                : "Local Multi-User Mode"}
            </span>
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#737373]">
              Editorial Admin Studio
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.98] text-[#1A1A1A] sm:text-5xl">
              ISOLATED MULTI-USER WORKSPACE.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#525252] sm:text-base">
              Sign in or create a new account to edit your own portfolio hero,
              bio, video settings, and project highlights without affecting
              anyone else.
            </p>

            {mode === "local" && creators.length > 0 && (
              <div className="mt-8 rounded-2xl border border-[#E5E5E5] bg-white p-5 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1A1A1A]">
                  <Users className="h-4 w-4 text-[#525252]" />
                  <span>Instant Demo Account Switcher</span>
                </div>
                <p className="mt-1.5 text-xs text-[#666666]">
                  Demo password: <code className="text-[#1A1A1A]">demo1234</code>
                </p>
                <div className="mt-4 space-y-2">
                  {creators.map((creator) => (
                    <button
                      key={creator.userId}
                      type="button"
                      disabled={submitting}
                      onClick={() => handleQuickSwitch(creator.userId)}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#E5E5E5] bg-[#F8F8F8] px-3.5 py-2.5 text-left transition-colors duration-200 hover:border-[#1A1A1A] hover:bg-white"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#1A1A1A]">
                          {creator.fullName}
                        </p>
                        <p className="truncate text-xs text-[#666666]">
                          {creator.email} — /u/{creator.slug}
                        </p>
                      </div>
                      <span className="ml-3 shrink-0 rounded-lg bg-[#1A1A1A] px-2.5 py-1 text-[11px] font-semibold text-white">
                        Enter
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E5E5E5] bg-white p-6 text-[#1A1A1A] shadow-sm sm:p-8">
              <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F5F5F5] p-1">
                <button
                  type="button"
                  onClick={() => setTab("login")}
                  className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition-colors duration-200 ${
                    tab === "login"
                      ? "bg-[#1A1A1A] text-white"
                      : "text-[#525252] hover:text-[#1A1A1A]"
                  }`}
                >
                  <KeyRound className="h-4 w-4" />
                  <span>Sign In</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab("register")}
                  className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition-colors duration-200 ${
                    tab === "register"
                      ? "bg-[#1A1A1A] text-white"
                      : "text-[#525252] hover:text-[#1A1A1A]"
                  }`}
                >
                  <UserPlus className="h-4 w-4" />
                  <span>New Creator Account</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {tab === "register" && (
                  <>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Raka Pratama"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0B3B8C]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Role / Headline
                      </label>
                      <input
                        type="text"
                        value={headline}
                        onChange={(e) => setHeadline(e.target.value)}
                        placeholder="e.g. Full-Stack UI Engineer"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0B3B8C]"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="creator@example.com"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0B3B8C]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#0B3B8C]"
                  />
                </div>

                {error && (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer rounded-xl bg-[#1A1A1A] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-opacity duration-200 hover:opacity-90 disabled:opacity-60"
                >
                  {submitting
                    ? "Authenticating..."
                    : tab === "login"
                    ? "Enter Admin Studio"
                    : "Create Isolated Portfolio"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

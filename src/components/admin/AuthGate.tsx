"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, KeyRound, ShieldCheck, UserPlus } from "lucide-react";

interface AuthGateProps {
  mode: "supabase" | "local";
  onAuthenticated: () => Promise<void>;
}

export function AuthGate({ mode, onAuthenticated }: AuthGateProps) {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [headline, setHeadline] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");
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
        credentials: "include",
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        error?: string;
        pendingApproval?: boolean;
        message?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "Autentikasi gagal.");
      }
      if (data.pendingApproval) {
        setNotice(
          data.message ||
            "Pendaftaran terkirim! Tunggu persetujuan admin sebelum login."
        );
        setTab("login");
        setPassword("");
        return;
      }
      await onAuthenticated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Autentikasi gagal.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] px-4 py-10 text-[#1A1A1A] sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D4D4D4] bg-white px-4 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors duration-200 hover:border-[#1A1A1A]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Portofolio</span>
          </Link>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1A1A1A]">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>
              {mode === "supabase"
                ? "Supabase Auth + RLS"
                : "Private Multi-User Mode"}
            </span>
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#737373]">
              Portfolio Admin Studio
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.98] text-[#1A1A1A]">
              AKSES PRIVAT PENGELOLAAN KONTEN.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#525252]">
              Masuk dengan akun Anda untuk mengelola profil, riwayat karya, dan
              pengaturan portofolio, atau buat akun baru yang terisolasi untuk
              portofolio Anda sendiri.
            </p>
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
                  <span>Masuk</span>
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
                  <span>Buat Akun Baru</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {tab === "register" && (
                  <>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Nama lengkap Anda"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#1A1A1A]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Peran / Bidang Utama
                      </label>
                      <input
                        type="text"
                        value={headline}
                        onChange={(e) => setHeadline(e.target.value)}
                        placeholder="mis. IT Support & UI/UX Designer"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#1A1A1A]"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#1A1A1A]"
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
                    placeholder="Minimal 6 karakter"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                {notice && (
                  <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800">
                    {notice}
                  </p>
                )}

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
                    ? "Memproses..."
                    : tab === "login"
                    ? "Masuk ke Studio"
                    : "Daftar & Buat Portofolio"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

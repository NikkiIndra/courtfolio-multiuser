"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Clock, ShieldCheck, X } from "lucide-react";

interface AccountApprovalRow {
  userId: string;
  email: string;
  fullName: string;
  headline: string;
  slug: string;
  approvalStatus: "pending" | "approved" | "rejected";
  isAdmin: boolean;
  updatedAt: string;
}

export function ApprovalManager() {
  const [accounts, setAccounts] = useState<AccountApprovalRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const fetchAccounts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/approvals", { cache: "no-store" });
      const data = (await res.json()) as {
        accounts?: AccountApprovalRow[];
        error?: string;
      };
      if (!res.ok) throw new Error(data.error || "Gagal memuat pendaftar.");
      setAccounts(data.accounts ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchAccounts();
  }, [fetchAccounts]);

  async function decide(
    targetUserId: string,
    status: "approved" | "rejected"
  ) {
    setBusyId(targetUserId);
    setError("");
    try {
      const res = await fetch("/api/admin/approvals", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetUserId, status }),
      });
      if (!res.ok) throw new Error("Gagal memperbarui status akun.");
      await fetchAccounts();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memproses.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6 rounded-3xl border border-[#E5E5E5] bg-white p-6 text-[#1A1A1A] shadow-sm sm:p-8">
      <div className="border-b border-[#E5E5E5] pb-4">
        <h2 className="font-display text-2xl font-bold uppercase text-[#1A1A1A]">
          Persetujuan Akun Pendaftar
        </h2>
        <p className="mt-1 text-sm text-[#666666]">
          Hanya Anda sebagai admin yang melihat daftar ini. Setujui (Accept)
          atau tolak akun baru sebelum mereka dapat mengakses Studio.
        </p>
      </div>

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
          {error}
        </p>
      )}

      {loading ? (
        <p className="py-6 text-sm text-[#666666]">Memuat daftar akun...</p>
      ) : accounts.length === 0 ? (
        <p className="py-6 text-sm text-[#666666]">Belum ada akun terdaftar.</p>
      ) : (
        <div className="divide-y divide-[#E5E5E5]">
          {accounts.map((acc) => (
            <div
              key={acc.userId}
              className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-bold text-[#1A1A1A]">
                    {acc.fullName}
                  </p>
                  {acc.isAdmin ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#1A1A1A] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                      <ShieldCheck className="h-3 w-3" />
                      Admin Utama
                    </span>
                  ) : acc.approvalStatus === "pending" ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold text-amber-800">
                      <Clock className="h-3 w-3" />
                      Menunggu Accept
                    </span>
                  ) : acc.approvalStatus === "approved" ? (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                      Disetujui
                    </span>
                  ) : (
                    <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[10px] font-semibold text-red-800">
                      Ditolak
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-[#666666]">
                  {acc.email} · /u/{acc.slug}
                </p>
                {acc.headline && (
                  <p className="mt-1 text-xs text-[#525252]">{acc.headline}</p>
                )}
              </div>

              {!acc.isAdmin && (
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    disabled={
                      busyId === acc.userId || acc.approvalStatus === "approved"
                    }
                    onClick={() => decide(acc.userId, "approved")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-45"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Accept</span>
                  </button>
                  <button
                    type="button"
                    disabled={
                      busyId === acc.userId || acc.approvalStatus === "rejected"
                    }
                    onClick={() => decide(acc.userId, "rejected")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-45"
                  >
                    <X className="h-3.5 w-3.5" />
                    <span>Tolak</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

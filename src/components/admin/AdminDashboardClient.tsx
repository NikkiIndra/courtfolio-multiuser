"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  FolderKanban,
  LogOut,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
} from "lucide-react";
import type {
  AuthUserSession,
  PortfolioProfile,
  PortfolioProject,
} from "@/types/portfolio";
import { ApprovalManager } from "@/components/admin/ApprovalManager";
import { AuthGate } from "@/components/admin/AuthGate";
import { ProfileCustomizer } from "@/components/admin/ProfileCustomizer";
import { ProjectManager } from "@/components/admin/ProjectManager";

export function AdminDashboardClient() {
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"supabase" | "local">("local");
  const [user, setUser] = useState<AuthUserSession | null>(null);
  const [profile, setProfile] = useState<PortfolioProfile | null>(null);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [workspaceError, setWorkspaceError] = useState("");
  const [activeTab, setActiveTab] = useState<
    "profile" | "projects" | "approvals"
  >("profile");

  const loadSessionAndWorkspace = useCallback(async () => {
    setLoading(true);
    setWorkspaceError("");
    try {
      const sessionRes = await fetch("/api/auth/session", {
        cache: "no-store",
        credentials: "include",
      });
      const sessionData = (await sessionRes.json()) as {
        user: AuthUserSession | null;
        mode: "supabase" | "local";
      };

      setMode(sessionData.mode);
      setUser(sessionData.user);

      if (sessionData.user) {
        const wsRes = await fetch("/api/admin/workspace", {
          cache: "no-store",
          credentials: "include",
        });
        if (wsRes.ok) {
          const wsData = (await wsRes.json()) as {
            profile: PortfolioProfile;
            projects: PortfolioProject[];
          };
          setProfile(wsData.profile);
          setProjects(wsData.projects);
        } else {
          const errData = (await wsRes.json().catch(() => ({}))) as {
            error?: string;
          };
          setWorkspaceError(
            errData.error || "Gagal memuat data workspace setelah login."
          );
        }
      } else {
        setProfile(null);
        setProjects([]);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSessionAndWorkspace();
  }, [loadSessionAndWorkspace]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    await loadSessionAndWorkspace();
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F5F5] text-[#1A1A1A]">
        <div className="rounded-xl border border-[#E5E5E5] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-widest">
          Memuat Studio...
        </div>
      </div>
    );
  }

  if (user && !profile && workspaceError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F5F5] px-4 text-[#1A1A1A]">
        <div className="max-w-md rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm">
          <p className="text-sm font-semibold text-red-700">
            {workspaceError}
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <button
              type="button"
              onClick={() => void loadSessionAndWorkspace()}
              className="cursor-pointer rounded-lg bg-[#1A1A1A] px-4 py-2 text-xs font-semibold text-white"
            >
              Coba Muat Ulang
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="cursor-pointer rounded-lg border border-[#D4D4D4] bg-white px-4 py-2 text-xs font-semibold text-[#1A1A1A]"
            >
              Keluar / Login Ulang
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    return (
      <AuthGate
        mode={mode}
        onAuthenticated={loadSessionAndWorkspace}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-16 text-[#1A1A1A]">
      <header className="border-b border-[#E5E5E5] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1A1A] font-display text-lg font-bold text-white">
              {profile.brandMark}
            </span>
            <div>
              <p className="font-display text-xl font-bold uppercase leading-none text-[#1A1A1A]">
                {profile.fullName} — Studio
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-[#666666]">
                <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
                <span>
                  {user.email} · Terisolasi ({mode})
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={profile.isFeatured ? "/" : `/u/${profile.slug}`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1A1A1A] px-4 py-2 text-xs font-semibold text-white transition-opacity duration-200 hover:opacity-85"
            >
              <span>Lihat Portofolio</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4D4D4] bg-white px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors duration-200 hover:border-[#1A1A1A]"
            >
              <LogOut className="h-4 w-4" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setActiveTab("profile")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold transition-colors duration-200 ${
              activeTab === "profile"
                ? "bg-[#1A1A1A] text-white"
                : "border border-[#D4D4D4] bg-white text-[#525252] hover:text-[#1A1A1A]"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Profil &amp; Pengaturan Hero</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("projects")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold transition-colors duration-200 ${
              activeTab === "projects"
                ? "bg-[#1A1A1A] text-white"
                : "border border-[#D4D4D4] bg-white text-[#525252] hover:text-[#1A1A1A]"
            }`}
          >
            <FolderKanban className="h-4 w-4" />
            <span>Karya / Proyek ({projects.length})</span>
          </button>

          {user.isAdmin && (
            <button
              type="button"
              onClick={() => setActiveTab("approvals")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold transition-colors duration-200 ${
                activeTab === "approvals"
                  ? "bg-[#1A1A1A] text-white"
                  : "border border-[#D4D4D4] bg-white text-[#525252] hover:text-[#1A1A1A]"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Persetujuan Akun</span>
            </button>
          )}
        </div>

        {activeTab === "profile" ? (
          <ProfileCustomizer
            profile={profile}
            onSaved={(updated) => setProfile(updated)}
          />
        ) : activeTab === "projects" ? (
          <ProjectManager
            projects={projects}
            onRefresh={loadSessionAndWorkspace}
          />
        ) : (
          <ApprovalManager />
        )}
      </main>
    </div>
  );
}

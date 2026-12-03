"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  FolderKanban,
  LogOut,
  SlidersHorizontal,
  UserCheck,
} from "lucide-react";
import type {
  AuthUserSession,
  PortfolioProfile,
  PortfolioProject,
} from "@/types/portfolio";
import { AuthGate } from "@/components/admin/AuthGate";
import { ProfileCustomizer } from "@/components/admin/ProfileCustomizer";
import { ProjectManager } from "@/components/admin/ProjectManager";

interface CreatorItem {
  slug: string;
  fullName: string;
  headline: string;
  brandMark: string;
  email: string;
  userId: string;
}

export function AdminDashboardClient() {
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"supabase" | "local">("local");
  const [user, setUser] = useState<AuthUserSession | null>(null);
  const [creators, setCreators] = useState<CreatorItem[]>([]);
  const [profile, setProfile] = useState<PortfolioProfile | null>(null);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [activeTab, setActiveTab] = useState<"profile" | "projects">("profile");

  const loadSessionAndWorkspace = useCallback(async () => {
    setLoading(true);
    try {
      const sessionRes = await fetch("/api/auth/session", { cache: "no-store" });
      const sessionData = (await sessionRes.json()) as {
        user: AuthUserSession | null;
        mode: "supabase" | "local";
        creators: CreatorItem[];
      };

      setMode(sessionData.mode);
      setCreators(sessionData.creators ?? []);
      setUser(sessionData.user);

      if (sessionData.user) {
        const wsRes = await fetch("/api/admin/workspace", {
          cache: "no-store",
        });
        if (wsRes.ok) {
          const wsData = (await wsRes.json()) as {
            profile: PortfolioProfile;
            projects: PortfolioProject[];
          };
          setProfile(wsData.profile);
          setProjects(wsData.projects);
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

  async function handleSwitchUser(userId: string) {
    await fetch("/api/auth/switch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });
    await loadSessionAndWorkspace();
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F5F5] text-[#1A1A1A]">
        <div className="rounded-xl border border-[#E5E5E5] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-widest">
          Loading Studio Workspace...
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    return (
      <AuthGate
        mode={mode}
        creators={creators}
        onAuthenticated={loadSessionAndWorkspace}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-16 text-[#1A1A1A]">
      {/* Top Studio Bar */}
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
                  {user.email} · Isolated ({mode})
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {mode === "local" && creators.length > 1 && (
              <select
                aria-label="Switch active demo creator"
                value={user.userId}
                onChange={(e) => handleSwitchUser(e.target.value)}
                className="cursor-pointer rounded-lg border border-[#D4D4D4] bg-[#F8F8F8] px-3 py-2 text-xs font-semibold text-[#1A1A1A] outline-none"
              >
                {creators.map((c) => (
                  <option key={c.userId} value={c.userId}>
                    User: {c.fullName}
                  </option>
                ))}
              </select>
            )}

            <Link
              href={`/u/${profile.slug}`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1A1A1A] px-4 py-2 text-xs font-semibold text-white transition-opacity duration-200 hover:opacity-85"
            >
              <span>View Public Portfolio</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4D4D4] bg-white px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors duration-200 hover:border-[#1A1A1A]"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tabs */}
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
            <span>Profile &amp; Hero Settings</span>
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
            <span>Projects CRUD ({projects.length})</span>
          </button>
        </div>

        {activeTab === "profile" ? (
          <ProfileCustomizer
            profile={profile}
            onSaved={(updated) => setProfile(updated)}
          />
        ) : (
          <ProjectManager
            projects={projects}
            onRefresh={loadSessionAndWorkspace}
          />
        )}
      </main>
    </div>
  );
}

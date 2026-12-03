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
      <div className="flex min-h-screen items-center justify-center bg-[#0B3B8C] text-white">
        <div className="rounded-2xl border border-white/20 bg-white/10 px-6 py-4 text-sm font-bold uppercase tracking-widest">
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
    <div className="min-h-screen bg-[#0B3B8C] pb-16 text-white">
      {/* Top Studio Bar */}
      <header className="border-b border-white/15 bg-[#07255B]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FACC15] font-display text-lg font-extrabold text-[#07255B]">
              {profile.brandMark}
            </span>
            <div>
              <p className="font-display text-xl font-extrabold uppercase leading-none">
                {profile.fullName} — Studio
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-white/75">
                <UserCheck className="h-3.5 w-3.5 text-[#FACC15]" />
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
                className="cursor-pointer rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white outline-none"
              >
                {creators.map((c) => (
                  <option
                    key={c.userId}
                    value={c.userId}
                    className="bg-[#07255B] text-white"
                  >
                    User: {c.fullName}
                  </option>
                ))}
              </select>
            )}

            <Link
              href={`/u/${profile.slug}`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#FACC15] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#07255B] transition-opacity duration-200 hover:opacity-90"
            >
              <span>View Public Portfolio</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-white hover:text-[#07255B]"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="mb-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("profile")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold uppercase tracking-wider transition-colors duration-200 ${
              activeTab === "profile"
                ? "bg-white text-[#0B3B8C] shadow-lg"
                : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Profile & Hero Settings</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("projects")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold uppercase tracking-wider transition-colors duration-200 ${
              activeTab === "projects"
                ? "bg-white text-[#0B3B8C] shadow-lg"
                : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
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

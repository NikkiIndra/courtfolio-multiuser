"use client";

import { useState } from "react";
import { CheckCircle2, Save } from "lucide-react";
import type { PortfolioProfile, ProfileUpdateInput } from "@/types/portfolio";

interface ProfileCustomizerProps {
  profile: PortfolioProfile;
  onSaved: (updated: PortfolioProfile) => void;
}

export function ProfileCustomizer({
  profile,
  onSaved,
}: ProfileCustomizerProps) {
  const [form, setForm] = useState<ProfileUpdateInput>({
    fullName: profile.fullName,
    slug: profile.slug,
    brandMark: profile.brandMark,
    headline: profile.headline,
    heroKicker: profile.heroKicker,
    heroTitle: profile.heroTitle,
    heroSubtitle: profile.heroSubtitle,
    bio: profile.bio,
    location: profile.location,
    availabilityLabel: profile.availabilityLabel,
    ctaPrimaryText: profile.ctaPrimaryText,
    ctaSecondaryText: profile.ctaSecondaryText,
    heroVideoUrl: profile.heroVideoUrl,
    heroPosterUrl: profile.heroPosterUrl,
    accentColor: profile.accentColor,
    courtBlueColor: profile.courtBlueColor,
    socialGithub: profile.socialGithub,
    socialLinkedin: profile.socialLinkedin,
    socialInstagram: profile.socialInstagram,
    socialWebsite: profile.socialWebsite,
    statYears: profile.statYears,
    statProjects: profile.statProjects,
    statFocus: profile.statFocus,
  });
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );

  function setField<K extends keyof ProfileUpdateInput>(
    key: K,
    value: ProfileUpdateInput[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/admin/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        profile?: PortfolioProfile;
        error?: string;
      };
      if (!res.ok || !data.profile) {
        throw new Error(data.error || "Failed to update profile.");
      }
      onSaved(data.profile);
      setStatus({
        type: "ok",
        msg: "Profile & visual settings synced to your public portfolio.",
      });
    } catch (err) {
      setStatus({
        type: "err",
        msg: err instanceof Error ? err.message : "Save failed.",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="font-display text-3xl font-extrabold uppercase text-slate-900">
            Profile, Hero & Visual Controls
          </h2>
          <p className="text-sm text-slate-600">
            Changes apply strictly to your portfolio URL (
            <code>/u/{form.slug}</code>).
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#FACC15] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#07255B] transition-opacity duration-200 hover:opacity-90 disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save Changes"}</span>
        </button>
      </div>

      {status && (
        <div
          className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold ${
            status.type === "ok"
              ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {status.type === "ok" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
          <span>{status.msg}</span>
        </div>
      )}

      {/* Identity */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Full Name
          </label>
          <input
            type="text"
            required
            value={form.fullName ?? ""}
            onChange={(e) => setField("fullName", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B8C]"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Public URL Slug
          </label>
          <input
            type="text"
            required
            value={form.slug ?? ""}
            onChange={(e) => setField("slug", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B8C]"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Brand Monogram (2 chars)
          </label>
          <input
            type="text"
            maxLength={3}
            value={form.brandMark ?? ""}
            onChange={(e) => setField("brandMark", e.target.value.toUpperCase())}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B8C]"
          />
        </div>
      </div>

      {/* Hero Copy */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Role / Headline
          </label>
          <input
            type="text"
            value={form.headline ?? ""}
            onChange={(e) => setField("headline", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B8C]"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Availability Badge
          </label>
          <input
            type="text"
            value={form.availabilityLabel ?? ""}
            onChange={(e) => setField("availabilityLabel", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B8C]"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
          Hero Display Title
        </label>
        <input
          type="text"
          value={form.heroTitle ?? ""}
          onChange={(e) => setField("heroTitle", e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-[#0B3B8C]"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Hero Subtitle
          </label>
          <textarea
            rows={3}
            value={form.heroSubtitle ?? ""}
            onChange={(e) => setField("heroSubtitle", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B8C]"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            About Bio
          </label>
          <textarea
            rows={3}
            value={form.bio ?? ""}
            onChange={(e) => setField("bio", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3B8C]"
          />
        </div>
      </div>

      {/* Media & 60-30-10 Theme */}
      <div className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Hero Video URL (.webm/.mp4)
          </label>
          <input
            type="text"
            value={form.heroVideoUrl ?? ""}
            onChange={(e) => setField("heroVideoUrl", e.target.value)}
            placeholder="/media/court-loop.webm"
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs outline-none focus:border-[#0B3B8C]"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Hero Poster URL
          </label>
          <input
            type="text"
            value={form.heroPosterUrl ?? ""}
            onChange={(e) => setField("heroPosterUrl", e.target.value)}
            placeholder="/media/court-poster.svg"
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs outline-none focus:border-[#0B3B8C]"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Court Blue (60%)
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={form.courtBlueColor ?? "#0B3B8C"}
              onChange={(e) => setField("courtBlueColor", e.target.value)}
              className="h-9 w-12 cursor-pointer rounded border border-slate-300"
            />
            <input
              type="text"
              value={form.courtBlueColor ?? "#0B3B8C"}
              onChange={(e) => setField("courtBlueColor", e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs uppercase"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Accent Yellow (10%)
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={form.accentColor ?? "#FACC15"}
              onChange={(e) => setField("accentColor", e.target.value)}
              className="h-9 w-12 cursor-pointer rounded border border-slate-300"
            />
            <input
              type="text"
              value={form.accentColor ?? "#FACC15"}
              onChange={(e) => setField("accentColor", e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs uppercase"
            />
          </div>
        </div>
      </div>

      {/* Telemetry & Socials */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Location
          </label>
          <input
            type="text"
            value={form.location ?? ""}
            onChange={(e) => setField("location", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Stat: Years
          </label>
          <input
            type="text"
            value={form.statYears ?? ""}
            onChange={(e) => setField("statYears", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Stat: Shipped
          </label>
          <input
            type="text"
            value={form.statProjects ?? ""}
            onChange={(e) => setField("statProjects", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Stat: Perf Score
          </label>
          <input
            type="text"
            value={form.statFocus ?? ""}
            onChange={(e) => setField("statFocus", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            GitHub URL
          </label>
          <input
            type="url"
            value={form.socialGithub ?? ""}
            onChange={(e) => setField("socialGithub", e.target.value)}
            placeholder="https://github.com/..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            LinkedIn URL
          </label>
          <input
            type="url"
            value={form.socialLinkedin ?? ""}
            onChange={(e) => setField("socialLinkedin", e.target.value)}
            placeholder="https://linkedin.com/in/..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Instagram URL
          </label>
          <input
            type="url"
            value={form.socialInstagram ?? ""}
            onChange={(e) => setField("socialInstagram", e.target.value)}
            placeholder="https://instagram.com/..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Website URL
          </label>
          <input
            type="url"
            value={form.socialWebsite ?? ""}
            onChange={(e) => setField("socialWebsite", e.target.value)}
            placeholder="https://..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
          />
        </div>
      </div>
    </form>
  );
}

"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Film,
  ImagePlus,
  Moon,
  Save,
  Sun,
} from "lucide-react";
import {
  DEFAULT_EDUCATION,
  DEFAULT_EXPERIENCES,
  DEFAULT_SKILLS_GROUPS,
  DEFAULT_TESTIMONIALS,
} from "@/lib/seed-data";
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
    avatarUrl: profile.avatarUrl ?? "",
    themeMode: profile.themeMode ?? "light",
    accentColor: profile.accentColor,
    courtBlueColor: profile.courtBlueColor,
    socialGithub: profile.socialGithub,
    socialLinkedin: profile.socialLinkedin,
    socialInstagram: profile.socialInstagram,
    socialWebsite: profile.socialWebsite,
    whatsappNumber: profile.whatsappNumber ?? "",
    cvUrl: profile.cvUrl ?? "/cv/nikki-indra-syaputra-iot.pdf",
    statYears: profile.statYears,
    statProjects: profile.statProjects,
    statFocus: profile.statFocus,
    aboutApproachTitle: profile.aboutApproachTitle ?? "Pendekatan Kerja",
    aboutApproachBody: profile.aboutApproachBody ?? "",
    aboutValueTitle: profile.aboutValueTitle ?? "Nilai Untuk Tim & Klien",
    aboutValueBody: profile.aboutValueBody ?? "",
  });

  const [skillsJson, setSkillsJson] = useState(
    JSON.stringify(profile.skillsGroups ?? DEFAULT_SKILLS_GROUPS, null, 2)
  );
  const [expJson, setExpJson] = useState(
    JSON.stringify(profile.experiences ?? DEFAULT_EXPERIENCES, null, 2)
  );
  const [eduJson, setEduJson] = useState(
    JSON.stringify(profile.education ?? DEFAULT_EDUCATION, null, 2)
  );
  const [testiJson, setTestiJson] = useState(
    JSON.stringify(profile.testimonials ?? DEFAULT_TESTIMONIALS, null, 2)
  );

  const [videoStart, setVideoStart] = useState(0);
  const [videoDuration, setVideoDuration] = useState(5);
  const [uploadingMedia, setUploadingMedia] = useState(false);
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

  async function handleImageUpload(
    event: React.ChangeEvent<HTMLInputElement>,
    target: "avatarUrl" | "heroPosterUrl"
  ) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadingMedia(true);
    setStatus(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload-image", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error || "Upload gagal.");
      setField(target, data.url);
      setStatus({
        type: "ok",
        msg: "Gambar berhasil diunggah. Klik Simpan Perubahan untuk menerapkan.",
      });
    } catch (err) {
      setStatus({
        type: "err",
        msg: err instanceof Error ? err.message : "Upload gambar gagal.",
      });
    } finally {
      setUploadingMedia(false);
    }
  }

  async function handleCvUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadingMedia(true);
    setStatus(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload-cv", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error || "Upload CV gagal.");
      setField("cvUrl", data.url);
      setStatus({
        type: "ok",
        msg: "File CV (PDF) berhasil diunggah. Klik Simpan Perubahan.",
      });
    } catch (err) {
      setStatus({
        type: "err",
        msg: err instanceof Error ? err.message : "Upload CV gagal.",
      });
    } finally {
      setUploadingMedia(false);
    }
  }

  async function handleVideoProcess(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadingMedia(true);
    setStatus(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("startSec", String(videoStart));
      fd.append("durationSec", String(videoDuration));
      const res = await fetch("/api/admin/process-video", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as {
        url?: string;
        compressedBytes?: number;
        savedPercent?: number;
        error?: string;
      };
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Konversi video gagal.");
      }
      setField("heroVideoUrl", data.url);
      const kb = Math.round((data.compressedBytes ?? 0) / 1024);
      setStatus({
        type: "ok",
        msg: `Video berhasil dipotong (${videoDuration}s) & dikonversi ke WebM ringan (${kb} KB, hemat ${data.savedPercent ?? 0}%). Klik Simpan Perubahan.`,
      });
    } catch (err) {
      setStatus({
        type: "err",
        msg: err instanceof Error ? err.message : "Konversi video gagal.",
      });
    } finally {
      setUploadingMedia(false);
    }
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      let parsedPayload: ProfileUpdateInput = { ...form };
      try {
        parsedPayload = {
          ...form,
          skillsGroups: JSON.parse(skillsJson),
          experiences: JSON.parse(expJson),
          education: JSON.parse(eduJson),
          testimonials: JSON.parse(testiJson),
        };
      } catch {
        throw new Error(
          "Format JSON pada Keahlian / Pengalaman / Pendidikan / Testimoni tidak valid."
        );
      }

      const res = await fetch("/api/admin/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsedPayload),
      });
      const data = (await res.json()) as {
        profile?: PortfolioProfile;
        error?: string;
      };
      if (!res.ok || !data.profile) {
        throw new Error(data.error || "Gagal menyimpan profil.");
      }
      onSaved(data.profile);
      setStatus({
        type: "ok",
        msg: "Semua perubahan profil, tema, media, dan bagian portofolio berhasil disimpan.",
      });
    } catch (err) {
      setStatus({
        type: "err",
        msg: err instanceof Error ? err.message : "Simpan gagal.",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-[#E5E5E5] bg-white p-6 text-[#1A1A1A] shadow-sm sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E5] pb-4">
        <div>
          <h2 className="font-display text-2xl font-bold uppercase sm:text-3xl">
            Kustomisasi Lengkap Portofolio
          </h2>
          <p className="text-sm text-[#666666]">
            Ubah tema gelap/terang, warna, foto, video (otomatis potong &amp;
            kompres), serta seluruh isi bagian portofolio Anda.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving || uploadingMedia}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#1A1A1A] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-85 disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Menyimpan..." : "Simpan Perubahan"}</span>
        </button>
      </div>

      {status && (
        <div
          className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium ${
            status.type === "ok"
              ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {status.type === "ok" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
          <span>{status.msg}</span>
        </div>
      )}

      {/* Tema & Warna */}
      <div className="grid gap-4 rounded-2xl border border-[#E5E5E5] bg-[#F8F8F8] p-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Tema Tampilan Default
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setField("themeMode", "light")}
              className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold ${
                form.themeMode !== "dark"
                  ? "bg-[#1A1A1A] text-white"
                  : "border border-slate-300 bg-white text-slate-700"
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              <span>Terang</span>
            </button>
            <button
              type="button"
              onClick={() => setField("themeMode", "dark")}
              className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold ${
                form.themeMode === "dark"
                  ? "bg-[#1A1A1A] text-white"
                  : "border border-slate-300 bg-white text-slate-700"
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
              <span>Gelap</span>
            </button>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Warna Frame Showcase
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={form.courtBlueColor ?? "#0F172A"}
              onChange={(e) => setField("courtBlueColor", e.target.value)}
              className="h-9 w-12 cursor-pointer rounded border border-slate-300"
            />
            <input
              type="text"
              value={form.courtBlueColor ?? "#0F172A"}
              onChange={(e) => setField("courtBlueColor", e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs uppercase"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Warna Aksen Utama
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={form.accentColor ?? "#FAEE78"}
              onChange={(e) => setField("accentColor", e.target.value)}
              className="h-9 w-12 cursor-pointer rounded border border-slate-300"
            />
            <input
              type="text"
              value={form.accentColor ?? "#FAEE78"}
              onChange={(e) => setField("accentColor", e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs uppercase"
            />
          </div>
        </div>
      </div>

      {/* Upload Foto & Konversi Video Otomatis */}
      <div className="grid gap-4 rounded-2xl border border-[#E5E5E5] bg-[#F8F8F8] p-4 lg:grid-cols-2">
        <div className="space-y-3">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-800">
            <ImagePlus className="h-4 w-4" />
            <span>Foto Profil &amp; Poster Hero</span>
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                Upload Foto Profil
              </label>
              <input
                type="file"
                accept="image/*"
                disabled={uploadingMedia}
                onChange={(e) => handleImageUpload(e, "avatarUrl")}
                className="w-full cursor-pointer text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-[#1A1A1A] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
              />
              <input
                type="text"
                value={form.avatarUrl ?? ""}
                onChange={(e) => setField("avatarUrl", e.target.value)}
                placeholder="Atau tempel URL foto profil"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                Upload Poster Hero
              </label>
              <input
                type="file"
                accept="image/*"
                disabled={uploadingMedia}
                onChange={(e) => handleImageUpload(e, "heroPosterUrl")}
                className="w-full cursor-pointer text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-[#1A1A1A] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
              />
              <input
                type="text"
                value={form.heroPosterUrl ?? ""}
                onChange={(e) => setField("heroPosterUrl", e.target.value)}
                placeholder="/media/court-poster.svg"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-800">
            <Film className="h-4 w-4" />
            <span>Video Latar (Auto-Cut &amp; Kompres WebM Paling Ringan)</span>
          </p>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                Mulai Detik ke-
              </label>
              <input
                type="number"
                min={0}
                value={videoStart}
                onChange={(e) => setVideoStart(Number(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                Durasi Potong (1-10 dtk)
              </label>
              <input
                type="number"
                min={1}
                max={10}
                value={videoDuration}
                onChange={(e) =>
                  setVideoDuration(
                    Math.min(10, Math.max(1, Number(e.target.value) || 5))
                  )
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
          </div>
          <input
            type="file"
            accept="video/*"
            disabled={uploadingMedia}
            onChange={handleVideoProcess}
            className="w-full cursor-pointer text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-[#1A1A1A] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
          />
          <input
            type="text"
            value={form.heroVideoUrl ?? ""}
            onChange={(e) => setField("heroVideoUrl", e.target.value)}
            placeholder="/media/court-loop.webm"
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
          />

          <div className="border-t border-slate-200 pt-2.5">
            <label className="mb-1 block text-[11px] font-semibold text-slate-600">
              Upload File CV (.pdf) untuk Tombol Unduh CV
            </label>
            <input
              type="file"
              accept="application/pdf,.pdf"
              disabled={uploadingMedia}
              onChange={handleCvUpload}
              className="w-full cursor-pointer text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-[#1A1A1A] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
            />
            <input
              type="text"
              value={form.cvUrl ?? ""}
              onChange={(e) => setField("cvUrl", e.target.value)}
              placeholder="/cv/nikki-indra-syaputra-iot.pdf"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Identitas & Hero */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Nama Lengkap
          </label>
          <input
            type="text"
            required
            value={form.fullName ?? ""}
            onChange={(e) => setField("fullName", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            URL Slug (/u/...)
          </label>
          <input
            type="text"
            required
            value={form.slug ?? ""}
            onChange={(e) => setField("slug", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Inisial / Monogram
          </label>
          <input
            type="text"
            maxLength={3}
            value={form.brandMark ?? ""}
            onChange={(e) => setField("brandMark", e.target.value.toUpperCase())}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Bidang / Peran Utama
          </label>
          <input
            type="text"
            value={form.headline ?? ""}
            onChange={(e) => setField("headline", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Status Ketersediaan
          </label>
          <input
            type="text"
            value={form.availabilityLabel ?? ""}
            onChange={(e) => setField("availabilityLabel", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
          Judul Utama Hero
        </label>
        <input
          type="text"
          value={form.heroTitle ?? ""}
          onChange={(e) => setField("heroTitle", e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Tagline / Sub-judul Hero
          </label>
          <textarea
            rows={3}
            value={form.heroSubtitle ?? ""}
            onChange={(e) => setField("heroSubtitle", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Tentang Saya (Bio)
          </label>
          <textarea
            rows={3}
            value={form.bio ?? ""}
            onChange={(e) => setField("bio", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Pendekatan Kerja
          </label>
          <textarea
            rows={2}
            value={form.aboutApproachBody ?? ""}
            onChange={(e) => setField("aboutApproachBody", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Nilai Untuk Tim &amp; Klien
          </label>
          <textarea
            rows={2}
            value={form.aboutValueBody ?? ""}
            onChange={(e) => setField("aboutValueBody", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
          />
        </div>
      </div>

      {/* Kontak & Statistik */}
      <div className="grid gap-4 sm:grid-cols-5">
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Lokasi
          </label>
          <input
            type="text"
            value={form.location ?? ""}
            onChange={(e) => setField("location", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            No. WhatsApp (628...)
          </label>
          <input
            type="text"
            value={form.whatsappNumber ?? ""}
            onChange={(e) => setField("whatsappNumber", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Stat: Pengalaman
          </label>
          <input
            type="text"
            value={form.statYears ?? ""}
            onChange={(e) => setField("statYears", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Stat: Proyek
          </label>
          <input
            type="text"
            value={form.statProjects ?? ""}
            onChange={(e) => setField("statProjects", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Stat: IPK / Skor
          </label>
          <input
            type="text"
            value={form.statFocus ?? ""}
            onChange={(e) => setField("statFocus", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
          />
        </div>
      </div>

      {/* Sosmed */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            GitHub URL
          </label>
          <input
            type="url"
            value={form.socialGithub ?? ""}
            onChange={(e) => setField("socialGithub", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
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
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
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
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Website / Figma URL
          </label>
          <input
            type="url"
            value={form.socialWebsite ?? ""}
            onChange={(e) => setField("socialWebsite", e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
          />
        </div>
      </div>

      {/* Editor Bagian Dinamis (Keahlian, Pengalaman, Pendidikan, Testimoni) */}
      <details className="rounded-2xl border border-[#E5E5E5] bg-[#F8F8F8] p-4">
        <summary className="cursor-pointer text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">
          Edit Isi Bagian Keahlian, Pengalaman, Pendidikan &amp; Testimoni
          (Opsional / Lanjutan)
        </summary>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Keahlian &amp; Layanan (JSON)
            </label>
            <textarea
              rows={7}
              value={skillsJson}
              onChange={(e) => setSkillsJson(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-[11px]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Pengalaman Kerja &amp; Organisasi (JSON)
            </label>
            <textarea
              rows={7}
              value={expJson}
              onChange={(e) => setExpJson(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-[11px]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Pendidikan (JSON)
            </label>
            <textarea
              rows={6}
              value={eduJson}
              onChange={(e) => setEduJson(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-[11px]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Testimoni (JSON)
            </label>
            <textarea
              rows={6}
              value={testiJson}
              onChange={(e) => setTestiJson(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-[11px]"
            />
          </div>
        </div>
      </details>
    </form>
  );
}

"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import type { PortfolioProfile } from "@/types/portfolio";

interface HeroSectionProps {
  profile: PortfolioProfile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) =>
      setReducedMotion(event.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const videoSrc = profile.heroVideoUrl?.trim();
  const isLocalCourtLoop = videoSrc === "/media/court-loop.webm";
  const cvHref = profile.cvUrl?.trim() || "/cv/nikki-indra-syaputra-iot.pdf";
  const isDirectCvFile = cvHref.startsWith("/") || cvHref.startsWith("http") || cvHref.startsWith("data:");

  return (
    <section id="top" className="bg-[var(--pg-bg)] pt-8 pb-12 text-[var(--pg-ink)] sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--pg-muted)]">
            {profile.heroKicker}
          </p>

          <h1 className="mx-auto mt-3 max-w-4xl font-display text-[2.15rem] font-bold uppercase leading-[1.06] tracking-tight sm:text-6xl lg:text-[4.25rem]">
            {profile.fullName}
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed font-medium text-[var(--pg-muted)] sm:text-base">
            {profile.headline}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex max-w-full items-center gap-3 rounded-full border border-[var(--pg-border)] bg-[var(--pg-surface)] py-1.5 pl-2 pr-4 shadow-2xs">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  className="h-9 w-9 shrink-0 rounded-full object-cover ring-2"
                  style={{ ["--tw-ring-color" as string]: profile.accentColor }}
                />
              ) : (
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F172A] font-display text-xs font-bold text-white ring-2"
                  style={{ ["--tw-ring-color" as string]: profile.accentColor }}
                >
                  {profile.brandMark}
                </span>
              )}
              <div className="min-w-0 text-left leading-tight">
                <span className="flex items-center gap-1.5 truncate text-xs font-semibold text-[var(--pg-ink)]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span className="truncate">{profile.availabilityLabel}</span>
                </span>
                <span className="flex items-center gap-1 text-[11px] text-[var(--pg-muted)]">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span>{profile.location}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 print:hidden">
            <a
              href="#karya"
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--pg-ink)] px-5 py-2.5 text-xs font-semibold text-[var(--pg-bg)] transition-opacity duration-200 hover:opacity-85"
            >
              <span>{profile.ctaPrimaryText || "Lihat Karya"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {isDirectCvFile ? (
              <a
                href={cvHref}
                download
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--pg-border)] bg-[var(--pg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--pg-ink)] transition-colors duration-200"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{profile.ctaSecondaryText || "Unduh CV"}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--pg-border)] bg-[var(--pg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--pg-ink)] transition-colors duration-200"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{profile.ctaSecondaryText || "Unduh CV"}</span>
              </button>
            )}
          </div>
        </div>

        {/* Framed Dark Showcase Stage with Lightweight Looping Video */}
        <div
          className="relative mt-8 overflow-hidden rounded-2xl border border-[var(--pg-border)] shadow-2xl sm:mt-10 print:hidden"
          style={{ backgroundColor: profile.courtBlueColor || "#0F172A" }}
        >
          <div className="relative aspect-[4/3] w-full sm:aspect-[16/9]">
            {!reducedMotion && videoSrc ? (
              <video
                key={videoSrc}
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
                poster={profile.heroPosterUrl || "/media/court-poster.svg"}
                className="h-full w-full object-cover opacity-55"
              >
                <source
                  src={videoSrc}
                  type={videoSrc.endsWith(".mp4") ? "video/mp4" : "video/webm"}
                />
                {isLocalCourtLoop && (
                  <source src="/media/court-loop.mp4" type="video/mp4" />
                )}
              </video>
            ) : (
              <img
                src={profile.heroPosterUrl || "/media/court-poster.svg"}
                alt={profile.fullName}
                className="h-full w-full object-cover opacity-70"
              />
            )}

            <div className="editorial-grid-lines absolute inset-0 opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090D16]/95 via-[#0F172A]/40 to-[#090D16]/55" />

            <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 text-[10px] font-medium uppercase tracking-widest text-white/80 sm:px-8 sm:py-6 sm:text-[11px]">
              <span className="truncate">{profile.location}</span>
              <span className="font-display text-xs font-bold tracking-[0.2em] text-white sm:text-sm">
                {profile.brandMark} STUDIO
              </span>
              <span className="hidden sm:inline">
                {profile.statYears} EXP · {profile.statProjects} PROYEK
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-end sm:p-10">
              <div className="max-w-2xl">
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-[11px]"
                  style={{ color: profile.accentColor || "#FAEE78" }}
                >
                  Dokumentasi &amp; Karya Pilihan
                </p>
                <h2 className="mt-1.5 font-display text-xl font-bold leading-snug text-white sm:mt-2 sm:text-4xl">
                  {profile.heroTitle}
                </h2>
              </div>

              <a
                href="#tentang"
                aria-label="Gulir ke bagian Tentang Saya"
                className="scroll-cue-anim hidden cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-white/90 backdrop-blur-sm sm:inline-flex"
              >
                <span>Scroll</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center font-display text-base font-normal leading-relaxed text-[var(--pg-ink)] sm:mt-10 sm:text-2xl">
          {profile.heroSubtitle}
        </p>
      </div>
    </section>
  );
}

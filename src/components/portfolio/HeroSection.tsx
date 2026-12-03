"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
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

  return (
    <section id="top" className="bg-[#F5F5F5] pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Title Block (Awwwards Style) */}
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#737373]">
            {profile.heroKicker}
          </p>

          <h1 className="mx-auto mt-3 max-w-4xl font-display text-4xl font-bold uppercase tracking-tight text-[#1A1A1A] sm:text-6xl lg:text-[4.25rem]">
            {profile.fullName} <span className="text-[#737373]">|</span>{" "}
            {profile.headline.split("&")[0].trim()}
          </h1>

          {/* Creator Badge */}
          <div className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-[#E5E5E5] bg-white px-3.5 py-1.5 shadow-2xs">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1A1A1A] font-display text-[10px] font-bold text-white">
              {profile.brandMark}
            </span>
            <span className="text-xs font-semibold text-[#1A1A1A]">
              @{profile.slug}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="text-[11px] text-[#666666]">
              {profile.availabilityLabel}
            </span>
          </div>
        </div>

        {/* Framed Dark Alpine Showcase Stage */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#0F172A] shadow-2xl">
          <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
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
            <div className="absolute inset-0 bg-gradient-to-t from-[#090D16]/95 via-[#0F172A]/45 to-[#090D16]/60" />

            {/* Top Inner Frame Chrome */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 text-[11px] font-medium uppercase tracking-widest text-white/75 sm:px-8 sm:py-6">
              <span>{profile.location}</span>
              <span className="font-display text-sm font-bold tracking-[0.22em] text-white">
                {profile.brandMark} STUDIO
              </span>
              <span>
                {profile.statYears} EXP · {profile.statProjects} WORKS
              </span>
            </div>

            {/* Inner Frame Editorial Headline & CTAs */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-end sm:p-10">
              <div className="max-w-xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
                  Interactive Case Showcase
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-white sm:text-4xl">
                  {profile.heroTitle}
                </h2>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href="#highlights"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#1A1A1A] transition-opacity duration-200 hover:opacity-90"
                  >
                    <span>{profile.ctaPrimaryText}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="#directory"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/20"
                  >
                    <span>{profile.ctaSecondaryText}</span>
                  </a>
                </div>
              </div>

              <a
                href="#highlights"
                aria-label="Scroll down to highlights"
                className="scroll-cue-anim hidden cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-white/90 backdrop-blur-sm sm:inline-flex"
              >
                <span>Scroll</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Centered Editorial Lead Statement Below Frame */}
        <p className="mx-auto mt-12 max-w-3xl text-center font-display text-xl font-normal leading-snug text-[#222222] sm:text-3xl">
          {profile.heroSubtitle}
        </p>
      </div>
    </section>
  );
}

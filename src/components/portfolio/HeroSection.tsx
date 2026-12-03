"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, PlayCircle } from "lucide-react";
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
    <section
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-10 text-white"
      style={{ backgroundColor: profile.courtBlueColor || "#0B3B8C" }}
    >
      {/* Lightweight background video with poster fallback & reduced-motion protection */}
      <div className="pointer-events-none absolute inset-0 z-0">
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
            <source src={videoSrc} type={videoSrc.endsWith(".mp4") ? "video/mp4" : "video/webm"} />
            {isLocalCourtLoop && (
              <source src="/media/court-loop.mp4" type="video/mp4" />
            )}
          </video>
        ) : (
          <img
            src={profile.heroPosterUrl || "/media/court-poster.svg"}
            alt=""
            className="h-full w-full object-cover opacity-70"
          />
        )}

        {/* Architectural court overlay lines */}
        <div className="court-grid-pattern absolute inset-0 opacity-65" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07255B]/70 via-[#0B3B8C]/45 to-[#07255B]/90" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Kicker + Availability Indicator (10% Accent) */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-5">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: profile.accentColor }}
            />
            <span className="text-xs font-bold uppercase tracking-widest text-white">
              {profile.availabilityLabel}
            </span>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            {profile.heroKicker}
          </p>
        </div>

        {/* Main Display Composition */}
        <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-[#FACC15]">
              {profile.headline}
            </p>
            <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-white sm:text-7xl lg:text-[6.25rem]">
              {profile.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
              {profile.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#showcase"
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#07255B] shadow-lg transition-opacity duration-200 hover:opacity-90"
                style={{ backgroundColor: profile.accentColor }}
              >
                <span>{profile.ctaPrimaryText}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#about"
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white hover:text-[#07255B]"
              >
                <PlayCircle className="h-4 w-4" />
                <span>{profile.ctaSecondaryText}</span>
              </a>
            </div>
          </div>

          {/* Crisp White Scoreboard Card (30% White counterbalance) */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl bg-white p-6 text-slate-900 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#0B3B8C]">
                  Player Telemetry
                </span>
                <span className="rounded-md bg-[#0B3B8C] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {profile.location}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-4">
                <div>
                  <p className="font-display text-4xl font-extrabold text-[#0B3B8C]">
                    {profile.statYears}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Years Exp
                  </p>
                </div>
                <div>
                  <p className="font-display text-4xl font-extrabold text-[#0B3B8C]">
                    {profile.statProjects}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Shipped
                  </p>
                </div>
                <div>
                  <p className="font-display text-4xl font-extrabold text-[#0B3B8C]">
                    {profile.statFocus}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Perf Score
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-100 px-3.5 py-2.5 text-xs font-semibold text-slate-700">
                <span>60-30-10 Court System</span>
                <span
                  className="inline-block h-3 w-8 rounded-full"
                  style={{ backgroundColor: profile.accentColor }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <div className="relative z-10 mx-auto mt-12 flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/75">
          Scroll to enter the rally
        </span>
        <a
          href="#philosophy"
          aria-label="Scroll down to discipline section"
          className="scroll-cue-anim inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-200 hover:border-[#FACC15] hover:text-[#FACC15]"
        >
          <span>Scroll Down</span>
          <ArrowDown className="h-4 w-4 text-[#FACC15]" />
        </a>
      </div>
    </section>
  );
}

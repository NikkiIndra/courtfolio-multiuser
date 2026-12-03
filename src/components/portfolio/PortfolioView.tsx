"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp, LogIn } from "lucide-react";
import type { PublicPortfolioBundle } from "@/types/portfolio";
import { StickyHeader } from "@/components/portfolio/StickyHeader";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { HorizontalShowcase } from "@/components/portfolio/HorizontalShowcase";
import { SkillsServicesSection } from "@/components/portfolio/SkillsServicesSection";
import { ExperienceEducationSection } from "@/components/portfolio/ExperienceEducationSection";
import { TestimonialsSection } from "@/components/portfolio/TestimonialsSection";
import { AboutContactSection } from "@/components/portfolio/AboutContactSection";

interface PortfolioViewProps {
  bundle: PublicPortfolioBundle;
}

export function PortfolioView({ bundle }: PortfolioViewProps) {
  const { profile, projects } = bundle;
  const [themeMode, setThemeMode] = useState<"light" | "dark">(
    profile.themeMode === "dark" ? "dark" : "light"
  );

  const aggregatedTags = Array.from(
    new Set(projects.flatMap((p) => p.tags))
  ).slice(0, 14);

  return (
    <div
      data-theme={themeMode}
      className="min-h-screen bg-[var(--pg-bg)] text-[var(--pg-ink)] transition-colors duration-200"
      style={
        profile.accentColor
          ? ({ ["--pg-accent"]: profile.accentColor } as React.CSSProperties)
          : undefined
      }
    >
      <StickyHeader
        brandMark={profile.brandMark}
        fullName={profile.fullName}
        currentSlug={profile.slug}
        themeMode={themeMode}
        onToggleTheme={() =>
          setThemeMode((prev) => (prev === "dark" ? "light" : "dark"))
        }
      />

      <main>
        <HeroSection profile={profile} />
        <AboutSection profile={profile} />
        <HorizontalShowcase projects={projects} />
        <SkillsServicesSection
          tags={aggregatedTags}
          skillsGroups={profile.skillsGroups}
        />
        <ExperienceEducationSection
          experiences={profile.experiences}
          education={profile.education}
          cvUrl={profile.cvUrl}
        />
        <TestimonialsSection testimonials={profile.testimonials} />
        <AboutContactSection profile={profile} />
      </main>

      <footer className="border-t border-[var(--pg-border)] bg-[var(--pg-surface)] pb-24 pt-10 text-[var(--pg-ink)] print:hidden">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="font-display text-xl font-bold">
              {profile.brandMark}.
            </span>
            <p className="text-xs text-[var(--pg-muted)]">
              © 2026 {profile.fullName} · {profile.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[var(--pg-muted)]">
            <a href="#tentang" className="hover:text-[var(--pg-ink)]">
              Tentang
            </a>
            <a href="#karya" className="hover:text-[var(--pg-ink)]">
              Karya
            </a>
            <a href="#keahlian" className="hover:text-[var(--pg-ink)]">
              Keahlian
            </a>
            <a href="#pengalaman" className="hover:text-[var(--pg-ink)]">
              Pengalaman
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--pg-ink)] hover:underline"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Login</span>
            </Link>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 print:hidden">
        <nav
          aria-label="Navigasi cepat"
          className="flex items-center gap-1 rounded-xl border border-white/15 bg-[#1C1C1C]/95 p-1.5 text-xs text-white shadow-2xl backdrop-blur-md"
        >
          <a
            href="#top"
            aria-label="Kembali ke atas"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white transition-colors duration-150 hover:bg-white/20"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
          <a
            href="#karya"
            className="rounded-lg px-2.5 py-1.5 font-medium text-white/85 transition-colors duration-150 hover:bg-white/10 hover:text-white"
          >
            Karya
          </a>
          <a
            href="#keahlian"
            className="rounded-lg px-2.5 py-1.5 font-medium text-white/85 transition-colors duration-150 hover:bg-white/10 hover:text-white"
          >
            Keahlian
          </a>
          <a
            href="#pengalaman"
            className="rounded-lg px-2.5 py-1.5 font-medium text-white/85 transition-colors duration-150 hover:bg-white/10 hover:text-white"
          >
            CV
          </a>
          <a
            href="#kontak"
            className="rounded-lg px-3 py-1.5 font-semibold text-[#1A1A1A] transition-opacity duration-150 hover:opacity-90"
            style={{ backgroundColor: profile.accentColor || "#FAEE78" }}
          >
            Kontak
          </a>
        </nav>
      </div>
    </div>
  );
}

import Link from "next/link";
import { ArrowUp, LayoutDashboard } from "lucide-react";
import type { PublicPortfolioBundle } from "@/types/portfolio";
import { StickyHeader } from "@/components/portfolio/StickyHeader";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { PinnedStorySection } from "@/components/portfolio/PinnedStorySection";
import { HorizontalShowcase } from "@/components/portfolio/HorizontalShowcase";
import { AboutContactSection } from "@/components/portfolio/AboutContactSection";

interface PortfolioViewProps {
  bundle: PublicPortfolioBundle;
}

export function PortfolioView({ bundle }: PortfolioViewProps) {
  const { profile, projects, availableCreators } = bundle;

  const aggregatedTags = Array.from(
    new Set(projects.flatMap((p) => p.tags))
  ).slice(0, 12);

  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#1A1A1A]">
      <StickyHeader
        brandMark={profile.brandMark}
        fullName={profile.fullName}
        currentSlug={profile.slug}
        accentColor={profile.accentColor}
        creators={availableCreators}
      />

      <main>
        <HeroSection profile={profile} />
        <HorizontalShowcase
          projects={projects}
          accentColor={profile.accentColor}
          courtBlueColor={profile.courtBlueColor}
        />
        <PinnedStorySection
          fullName={profile.fullName}
          accentColor={profile.accentColor}
          tags={aggregatedTags}
        />
        <AboutContactSection
          profile={profile}
          creators={availableCreators}
        />
      </main>

      <footer className="border-t border-[#E5E5E5] bg-[#F5F5F5] pb-24 pt-12 text-[#1A1A1A]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="font-display text-xl font-bold">
              {profile.brandMark}.
            </span>
            <p className="text-xs text-[#666666]">
              {profile.fullName} — Multi-User Editorial Portfolio
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#525252]">
            <a href="#highlights" className="hover:text-[#1A1A1A]">
              Highlights
            </a>
            <a href="#stack" className="hover:text-[#1A1A1A]">
              Built With
            </a>
            <a href="#directory" className="hover:text-[#1A1A1A]">
              Directory
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 font-semibold text-[#1A1A1A] hover:underline"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>Admin Studio</span>
            </Link>
          </div>
        </div>
      </footer>

      {/* Floating Bottom Editorial Dock */}
      <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2">
        <nav
          aria-label="Quick section jump"
          className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#1C1C1C]/95 p-1.5 text-xs text-white shadow-2xl backdrop-blur-md"
        >
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white transition-colors duration-150 hover:bg-white/20"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
          <a
            href="#highlights"
            className="rounded-lg px-3 py-1.5 font-medium text-white/85 transition-colors duration-150 hover:bg-white/10 hover:text-white"
          >
            Highlights
          </a>
          <a
            href="#stack"
            className="rounded-lg px-3 py-1.5 font-medium text-white/85 transition-colors duration-150 hover:bg-white/10 hover:text-white"
          >
            Stack
          </a>
          <Link
            href="/admin"
            className="rounded-lg bg-[#FAEE78] px-3 py-1.5 font-semibold text-[#1A1A1A] transition-opacity duration-150 hover:opacity-90"
          >
            Studio
          </Link>
        </nav>
      </div>
    </div>
  );
}

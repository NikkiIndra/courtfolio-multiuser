import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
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

  return (
    <div className="min-h-screen bg-[#07255B]">
      <StickyHeader
        brandMark={profile.brandMark}
        fullName={profile.fullName}
        currentSlug={profile.slug}
        accentColor={profile.accentColor}
        creators={availableCreators}
      />

      <main>
        <HeroSection profile={profile} />
        <PinnedStorySection
          fullName={profile.fullName}
          accentColor={profile.accentColor}
        />
        <HorizontalShowcase
          projects={projects}
          accentColor={profile.accentColor}
          courtBlueColor={profile.courtBlueColor}
        />
        <AboutContactSection
          profile={profile}
          creators={availableCreators}
        />
      </main>

      <footer className="border-t border-white/15 bg-[#07255B] py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg font-display text-sm font-extrabold text-[#07255B]"
              style={{ backgroundColor: profile.accentColor }}
            >
              {profile.brandMark}
            </span>
            <p className="text-sm text-white/80">
              {profile.fullName} — CourtFolio Multi-User Edition
            </p>
          </div>

          <Link
            href="/admin"
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-white hover:text-[#07255B]"
          >
            <LayoutDashboard className="h-4 w-4 text-[#FACC15]" />
            <span>Manage Portfolio in Admin</span>
          </Link>
        </div>
      </footer>
    </div>
  );
}

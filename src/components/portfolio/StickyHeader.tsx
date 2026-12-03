"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, Users, X } from "lucide-react";

interface StickyHeaderProps {
  brandMark: string;
  fullName: string;
  currentSlug: string;
  accentColor: string;
  creators: Array<{
    slug: string;
    fullName: string;
    headline: string;
    brandMark: string;
  }>;
}

export function StickyHeader({
  brandMark,
  fullName,
  currentSlug,
  creators,
}: StickyHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E5E5] bg-[#F5F5F5]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={`/u/${currentSlug}`}
          className="flex items-center gap-2.5 text-[#1A1A1A] transition-opacity duration-200 hover:opacity-75"
        >
          <span className="font-display text-2xl font-bold tracking-tight">
            {brandMark}.
          </span>
          <span className="hidden text-xs font-medium text-[#666666] sm:inline">
            / {fullName}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-xs font-medium text-[#525252] md:flex"
        >
          <a
            href="#highlights"
            className="transition-colors duration-200 hover:text-[#1A1A1A]"
          >
            Highlights
          </a>
          <a
            href="#stack"
            className="transition-colors duration-200 hover:text-[#1A1A1A]"
          >
            Built With
          </a>
          <a
            href="#directory"
            className="transition-colors duration-200 hover:text-[#1A1A1A]"
          >
            Creators &amp; Metrics
          </a>
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <div className="relative">
            <button
              type="button"
              onClick={() => setSwitcherOpen((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D4D4D4] bg-white px-3.5 py-2 text-xs font-medium text-[#1A1A1A] transition-colors duration-200 hover:border-[#1A1A1A]"
            >
              <Users className="h-3.5 w-3.5 text-[#525252]" />
              <span>Switch Creator</span>
            </button>

            {switcherOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl border border-[#E5E5E5] bg-white p-1.5 text-[#1A1A1A] shadow-xl">
                <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#737373]">
                  Published Portfolios
                </p>
                <div className="space-y-0.5">
                  {creators.map((creator) => {
                    const isActive = creator.slug === currentSlug;
                    return (
                      <Link
                        key={creator.slug}
                        href={`/u/${creator.slug}`}
                        onClick={() => setSwitcherOpen(false)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors duration-150 ${
                          isActive
                            ? "bg-[#1A1A1A] text-white"
                            : "text-[#1A1A1A] hover:bg-[#F5F5F5]"
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold">
                            {creator.fullName}
                          </p>
                          <p
                            className={`truncate text-[11px] ${
                              isActive ? "text-white/75" : "text-[#737373]"
                            }`}
                          >
                            @{creator.slug}
                          </p>
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/admin"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1A1A1A] px-4 py-2 text-xs font-semibold text-white transition-opacity duration-200 hover:opacity-85"
          >
            <span>Admin Studio</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle mobile menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#D4D4D4] bg-white text-[#1A1A1A] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E5E5E5] bg-white px-4 py-4 text-[#1A1A1A] md:hidden">
          <div className="flex flex-col gap-1 text-sm font-medium">
            <a
              href="#highlights"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-[#F5F5F5]"
            >
              Highlights
            </a>
            <a
              href="#stack"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-[#F5F5F5]"
            >
              Built With
            </a>
            <a
              href="#directory"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-[#F5F5F5]"
            >
              Creators &amp; Metrics
            </a>
          </div>
          <div className="mt-3 border-t border-[#E5E5E5] pt-3">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
              Switch Creator
            </p>
            <div className="flex flex-wrap gap-2">
              {creators.map((c) => (
                <Link
                  key={c.slug}
                  href={`/u/${c.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                    c.slug === currentSlug
                      ? "bg-[#1A1A1A] text-white"
                      : "bg-[#F5F5F5] text-[#1A1A1A]"
                  }`}
                >
                  {c.fullName}
                </Link>
              ))}
            </div>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1A1A1A] px-4 py-2.5 text-xs font-semibold text-white"
            >
              <span>Open Admin Studio</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

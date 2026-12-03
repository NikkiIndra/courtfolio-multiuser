"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, LayoutDashboard, Menu, Users, X } from "lucide-react";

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
  accentColor,
  creators,
}: StickyHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);

  return (
    <header className="fixed top-3 left-3 right-3 z-50 mx-auto max-w-7xl">
      <div className="flex h-16 items-center justify-between rounded-2xl border border-white/20 bg-[#07255B]/90 px-4 text-white shadow-xl backdrop-blur-md sm:px-6">
        <Link
          href={`/u/${currentSlug}`}
          className="flex items-center gap-3 transition-opacity duration-200 hover:opacity-90"
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-xl font-display text-lg font-extrabold tracking-tight text-[#07255B]"
            style={{ backgroundColor: accentColor }}
          >
            {brandMark}
          </span>
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold uppercase tracking-wide">
              {fullName}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-widest text-white/75">
              Court Edition
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-semibold uppercase tracking-wider md:flex"
        >
          <a
            href="#philosophy"
            className="text-white/85 transition-colors duration-200 hover:text-[#FACC15]"
          >
            Discipline
          </a>
          <a
            href="#showcase"
            className="text-white/85 transition-colors duration-200 hover:text-[#FACC15]"
          >
            Projects
          </a>
          <a
            href="#about"
            className="text-white/85 transition-colors duration-200 hover:text-[#FACC15]"
          >
            Profile
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="relative">
            <button
              type="button"
              onClick={() => setSwitcherOpen((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-white/20"
            >
              <Users className="h-4 w-4 text-[#FACC15]" />
              <span>Switch Creator</span>
            </button>

            {switcherOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-2 text-slate-900 shadow-2xl">
                <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-500">
                  Active Portfolios
                </p>
                <div className="space-y-1">
                  {creators.map((creator) => {
                    const isActive = creator.slug === currentSlug;
                    return (
                      <Link
                        key={creator.slug}
                        href={`/u/${creator.slug}`}
                        onClick={() => setSwitcherOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors duration-200 ${
                          isActive
                            ? "bg-[#0B3B8C] text-white"
                            : "text-slate-900 hover:bg-slate-100"
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold">
                            {creator.fullName}
                          </p>
                          <p
                            className={`truncate text-xs ${
                              isActive ? "text-white/80" : "text-slate-600"
                            }`}
                          >
                            @{creator.slug}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/admin"
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#07255B] transition-opacity duration-200 hover:opacity-90"
            style={{ backgroundColor: accentColor }}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Admin Studio</span>
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle mobile menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="mt-2 rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl md:hidden">
          <div className="flex flex-col gap-2 text-sm font-semibold uppercase tracking-wide">
            <a
              href="#philosophy"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 hover:bg-slate-100"
            >
              Discipline
            </a>
            <a
              href="#showcase"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 hover:bg-slate-100"
            >
              Projects
            </a>
            <a
              href="#about"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 hover:bg-slate-100"
            >
              Profile
            </a>
          </div>
          <div className="mt-3 border-t border-slate-200 pt-3">
            <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-slate-500">
              Switch Portfolio
            </p>
            <div className="flex flex-wrap gap-2">
              {creators.map((c) => (
                <Link
                  key={c.slug}
                  href={`/u/${c.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    c.slug === currentSlug
                      ? "bg-[#0B3B8C] text-white"
                      : "bg-slate-100 text-slate-900"
                  }`}
                >
                  {c.fullName}
                </Link>
              ))}
            </div>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#07255B]"
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Open Admin Studio</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

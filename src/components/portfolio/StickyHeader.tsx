"use client";

import Link from "next/link";
import { useState } from "react";
import { LogIn, Menu, X } from "lucide-react";

interface StickyHeaderProps {
  brandMark: string;
  fullName: string;
  currentSlug: string;
}

const NAV_ITEMS = [
  { label: "Tentang", href: "#tentang" },
  { label: "Karya", href: "#karya" },
  { label: "Keahlian", href: "#keahlian" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "Kontak", href: "#kontak" },
];

export function StickyHeader({
  brandMark,
  fullName,
  currentSlug,
}: StickyHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E5E5] bg-[#F5F5F5]/95 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={currentSlug === "nikki-indra" ? "/" : `/u/${currentSlug}`}
          className="flex items-center gap-2.5 text-[#1A1A1A] transition-opacity duration-200 hover:opacity-75"
        >
          <span className="font-display text-2xl font-bold tracking-tight">
            {brandMark}.
          </span>
          <span className="hidden text-xs font-medium text-[#666666] sm:inline">
            {fullName}
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-6 text-xs font-medium text-[#525252] md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors duration-200 hover:text-[#1A1A1A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <Link
            href="/admin"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4D4D4] bg-white px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors duration-200 hover:border-[#1A1A1A]"
          >
            <LogIn className="h-3.5 w-3.5" />
            <span>Login</span>
          </Link>
        </div>

        <button
          type="button"
          aria-label="Buka menu navigasi"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#D4D4D4] bg-white text-[#1A1A1A] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E5E5E5] bg-white px-4 py-4 text-[#1A1A1A] md:hidden">
          <div className="flex flex-col gap-1 text-sm font-medium">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#F5F5F5]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1A1A1A] px-4 py-2.5 text-xs font-semibold text-white"
          >
            <LogIn className="h-3.5 w-3.5" />
            <span>Login</span>
          </Link>
        </div>
      )}
    </header>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { LogIn, Menu, Moon, Sun, X } from "lucide-react";

interface StickyHeaderProps {
  brandMark: string;
  fullName: string;
  currentSlug: string;
  themeMode: "light" | "dark";
  onToggleTheme: () => void;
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
  themeMode,
  onToggleTheme,
}: StickyHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--pg-border)] bg-[var(--pg-bg)]/95 text-[var(--pg-ink)] backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={currentSlug === "nikki-indra" ? "/" : `/u/${currentSlug}`}
          className="flex items-center gap-2.5 transition-opacity duration-200 hover:opacity-75"
        >
          <span className="font-display text-2xl font-bold tracking-tight">
            {brandMark}.
          </span>
          <span className="hidden text-xs font-medium text-[var(--pg-muted)] sm:inline">
            {fullName}
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-6 text-xs font-medium text-[var(--pg-muted)] md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors duration-200 hover:text-[var(--pg-ink)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              themeMode === "dark" ? "Aktifkan tema terang" : "Aktifkan tema gelap"
            }
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--pg-border)] bg-[var(--pg-surface)] text-[var(--pg-ink)] transition-colors duration-200"
          >
            {themeMode === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <Link
            href="/admin"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--pg-border)] bg-[var(--pg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--pg-ink)] transition-colors duration-200"
          >
            <LogIn className="h-3.5 w-3.5" />
            <span>Login</span>
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Ganti tema"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--pg-border)] bg-[var(--pg-surface)] text-[var(--pg-ink)]"
          >
            {themeMode === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            aria-label="Buka menu navigasi"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--pg-border)] bg-[var(--pg-surface)] text-[var(--pg-ink)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--pg-border)] bg-[var(--pg-surface)] px-4 py-4 text-[var(--pg-ink)] md:hidden">
          <div className="flex flex-col gap-1 text-sm font-medium">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[var(--pg-surface-alt)]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--pg-ink)] px-4 py-2.5 text-xs font-semibold text-[var(--pg-bg)]"
          >
            <LogIn className="h-3.5 w-3.5" />
            <span>Login</span>
          </Link>
        </div>
      )}
    </header>
  );
}

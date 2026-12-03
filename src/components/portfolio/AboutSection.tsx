"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PortfolioProfile } from "@/types/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  profile: PortfolioProfile;
}

export function AboutSection({ profile }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        section.querySelectorAll(".about-reveal"),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="tentang"
      ref={sectionRef}
      className="border-t border-[var(--pg-border)] bg-[var(--pg-surface)] py-16 text-[var(--pg-ink)] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="about-reveal lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--pg-muted)]">
              Tentang Saya
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">
              Pendekatan terstruktur dari infrastruktur hingga antarmuka.
            </h2>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[var(--pg-border)] pt-6">
              <div>
                <p className="font-display text-3xl font-bold">
                  {profile.statYears}
                </p>
                <p className="mt-1 text-[11px] font-medium text-[var(--pg-muted)]">
                  Pengalaman
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold">
                  {profile.statProjects}
                </p>
                <p className="mt-1 text-[11px] font-medium text-[var(--pg-muted)]">
                  Proyek
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold">
                  {profile.statFocus}
                </p>
                <p className="mt-1 text-[11px] font-medium text-[var(--pg-muted)]">
                  Skor / IPK
                </p>
              </div>
            </div>
          </div>

          <div className="about-reveal space-y-4 lg:col-span-7">
            <p className="text-base leading-relaxed sm:text-lg">
              {profile.bio}
            </p>
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--pg-border)] bg-[var(--pg-surface-alt)] p-4">
                <p className="text-xs font-bold uppercase tracking-wider">
                  {profile.aboutApproachTitle || "Pendekatan Kerja"}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--pg-muted)]">
                  {profile.aboutApproachBody ||
                    "Analisis kebutuhan, dokumentasi teknis yang rapi, dan pengujian langsung agar sistem stabil."}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--pg-border)] bg-[var(--pg-surface-alt)] p-4">
                <p className="text-xs font-bold uppercase tracking-wider">
                  {profile.aboutValueTitle || "Nilai Untuk Tim & Klien"}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--pg-muted)]">
                  {profile.aboutValueBody ||
                    "Menjembatani kebutuhan teknis dan non-teknis dengan komunikasi yang jelas serta kolaborasi efektif."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

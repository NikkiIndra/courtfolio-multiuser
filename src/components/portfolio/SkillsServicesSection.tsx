"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Layout, Network, Wrench } from "lucide-react";
import { DEFAULT_SKILLS_GROUPS } from "@/lib/seed-data";
import type { SkillGroupItem } from "@/types/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface SkillsServicesSectionProps {
  tags?: string[];
  skillsGroups?: SkillGroupItem[];
}

const ICONS = [Network, Cpu, Layout, Wrench];

export function SkillsServicesSection({
  tags,
  skillsGroups,
}: SkillsServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const groups =
    skillsGroups && skillsGroups.length > 0
      ? skillsGroups
      : DEFAULT_SKILLS_GROUPS;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        section.querySelectorAll(".skill-card"),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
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

  const pillTags =
    tags && tags.length > 0
      ? tags
      : ["esp32", "mikrotik", "flutter", "figma", "c++", "python", "sql", "git"];

  return (
    <section
      id="keahlian"
      ref={sectionRef}
      className="border-t border-[var(--pg-border)] bg-[var(--pg-surface)] py-16 text-[var(--pg-ink)] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--pg-muted)]">
            Keahlian &amp; Layanan
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">
            Skill utama, tools yang dikuasai,
            <br />
            dan fokus layanan.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {groups.map((group, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={group.title}
                className="skill-card rounded-2xl border border-[var(--pg-border)] bg-[var(--pg-surface-alt)] p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--pg-ink)] text-[var(--pg-bg)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold">
                      {group.title}
                    </h3>
                    <p className="text-[11px] font-medium text-[var(--pg-muted)]">
                      {group.targetRole}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 border-t border-[var(--pg-border)] pt-4 text-xs sm:text-sm">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pg-ink)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <p className="text-xs font-medium text-[var(--pg-muted)]">
            Teknologi &amp; tools yang digunakan dalam proyek ...
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {pillTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--pg-border)] bg-[var(--pg-bg)] px-4 py-1.5 text-xs font-medium text-[var(--pg-ink)]"
              >
                {tag.toLowerCase()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

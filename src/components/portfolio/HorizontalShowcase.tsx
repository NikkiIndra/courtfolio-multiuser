"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, FolderGit2 } from "lucide-react";
import type { PortfolioProject } from "@/types/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface HorizontalShowcaseProps {
  projects: PortfolioProject[];
}

export function HorizontalShowcase({ projects }: HorizontalShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = section.querySelectorAll(".highlight-card");
      gsap.fromTo(
        cards,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [projects.length]);

  return (
    <section
      id="karya"
      ref={sectionRef}
      className="border-t border-[var(--pg-border)] bg-[var(--pg-bg)] py-16 text-[var(--pg-ink)] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--pg-muted)]">
            Karya &amp; Studi Kasus
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">
            Proyek terkurasi dengan konteks,
            <br />
            peran, proses &amp; dampak.
          </h2>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-2xl border border-[var(--pg-border)] bg-[var(--pg-surface)] p-8 text-center text-[var(--pg-muted)]">
            Belum ada karya yang dipublikasikan. Silakan login untuk menambah
            proyek.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className="highlight-card group flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--pg-border)] bg-[var(--pg-surface)] transition-shadow duration-200 hover:shadow-xl"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111827]">
                    <img
                      src={project.imageUrl || "/media/project-court-1.svg"}
                      alt={project.title}
                      className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded bg-black/75 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                      0{index + 1} · {project.category}
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between text-[11px] text-[var(--pg-muted)]">
                      <span className="truncate">{project.client}</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-1.5 font-display text-lg font-bold leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-[var(--pg-muted)]">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--pg-border)] px-4 py-3">
                  <span className="text-[11px] font-semibold">
                    {project.metricsHighlight || "Studi Kasus"}
                  </span>

                  <div className="flex items-center gap-1.5 print:hidden">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Lihat repositori ${project.title}`}
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-[var(--pg-border)] text-[var(--pg-muted)] transition-colors duration-150 hover:text-[var(--pg-ink)]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Buka hasil ${project.title}`}
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md bg-[var(--pg-ink)] text-[var(--pg-bg)] transition-opacity duration-150 hover:opacity-85"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

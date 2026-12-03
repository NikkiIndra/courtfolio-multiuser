"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, FolderGit2, MoveRight } from "lucide-react";
import type { PortfolioProject } from "@/types/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface HorizontalShowcaseProps {
  projects: PortfolioProject[];
  accentColor: string;
  courtBlueColor: string;
}

export function HorizontalShowcase({
  projects,
  accentColor,
  courtBlueColor,
}: HorizontalShowcaseProps) {
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track || projects.length <= 1) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const getScrollAmount = () =>
          Math.max(0, track.scrollWidth - wrapper.clientWidth + 96);

        const tween = gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: () => `+=${Math.max(getScrollAmount(), 480)}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${Math.max(
                  0.08,
                  self.progress
                )})`;
              }
            },
          },
        });

        return () => {
          tween.kill();
        };
      }
    );

    return () => mm.revert();
  }, [projects.length]);

  return (
    <section
      id="showcase"
      ref={wrapperRef}
      className="relative overflow-hidden py-20 text-white lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
      style={{ backgroundColor: courtBlueColor || "#0B3B8C" }}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/20 pb-6">
          <div>
            <span
              className="inline-block rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-[#07255B]"
              style={{ backgroundColor: accentColor }}
            >
              Horizontal Court Track
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none sm:text-6xl">
              SELECTED PROJECTS
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-white/80">
            <span>{projects.length} Published Works</span>
            <MoveRight className="h-4 w-4 text-[#FACC15]" />
          </div>
        </div>

        {/* Scroll progress bar */}
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
          <div
            ref={progressBarRef}
            className="h-full origin-left scale-x-10 rounded-full transition-transform duration-100"
            style={{ backgroundColor: accentColor }}
          />
        </div>
      </div>

      {/* Horizontal Track (Pinned scrub on lg+, snap scroll on mobile) */}
      <div className="mt-10 w-full overflow-x-auto px-4 pb-4 lg:overflow-visible lg:px-0">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 lg:w-max lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        >
          {projects.length === 0 ? (
            <div className="w-full max-w-xl rounded-3xl bg-white p-8 text-slate-900">
              <h3 className="font-display text-2xl font-bold uppercase">
                No Published Projects Yet
              </h3>
              <p className="mt-2 text-slate-600">
                Open the Admin Studio to add and publish projects for this
                portfolio.
              </p>
            </div>
          ) : (
            projects.map((project, index) => (
              <article
                key={project.id}
                className="group flex w-[86vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-white text-slate-900 shadow-2xl transition-colors duration-200 sm:w-[440px] lg:w-[480px]"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07255B]">
                    <img
                      src={project.imageUrl || "/media/project-court-1.svg"}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-lg bg-[#07255B]/90 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                        0{index + 1}
                      </span>
                      <span
                        className="rounded-lg px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#07255B]"
                        style={{ backgroundColor: accentColor }}
                      >
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
                      <span>{project.client}</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-3xl font-extrabold uppercase leading-tight text-slate-900">
                      {project.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-4">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B3B8C]">
                    {project.metricsHighlight || "Featured Case"}
                  </span>

                  <div className="flex items-center gap-2">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} source repository`}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 transition-colors duration-200 hover:border-[#0B3B8C] hover:text-[#0B3B8C]"
                      >
                        <FolderGit2 className="h-4 w-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0B3B8C] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-[#07255B]"
                      >
                        <span>Visit</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#FACC15]" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

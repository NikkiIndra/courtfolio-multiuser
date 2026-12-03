"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layers, Sparkles, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface PinnedStorySectionProps {
  fullName: string;
  accentColor: string;
}

const PILLARS = [
  {
    code: "01",
    title: "Court Geometry & Contrast",
    detail:
      "Strict 60% Court Blue dominance balanced by 30% clean white surfaces and 10% Bright Yellow directional cues so every hierarchy reads in under a second.",
    metric: "WCAG AA+ Contrast",
    icon: Layers,
  },
  {
    code: "02",
    title: "Kinetic Scroll Choreography",
    detail:
      "GSAP ScrollTrigger pinning, controlled parallax depth, and smooth horizontal showcase tracks tailored to honor prefers-reduced-motion.",
    metric: "60 FPS Composited",
    icon: Sparkles,
  },
  {
    code: "03",
    title: "Multi-User Studio Ownership",
    detail:
      "Every creator owns an isolated profile, hero video settings, and project lineup synced directly from their personal admin dashboard.",
    metric: "Isolated Per User",
    icon: Zap,
  },
];

export function PinnedStorySection({
  fullName,
  accentColor,
}: PinnedStorySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinnedLeftRef = useRef<HTMLDivElement>(null);
  const parallaxOrbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pinnedLeft = pinnedLeftRef.current;
    if (!section || !pinnedLeft) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        ScrollTrigger.create({
          trigger: section,
          start: "top top+=84",
          end: "bottom bottom-=80",
          pin: pinnedLeft,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });

        if (parallaxOrbRef.current) {
          gsap.to(parallaxOrbRef.current, {
            y: -90,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        }
      }
    );

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = section.querySelectorAll(".pillar-card");
      gsap.fromTo(
        cards,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#07255B] py-24 text-white lg:py-32"
    >
      {/* Controlled Parallax Court Ring */}
      <div
        ref={parallaxOrbRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-24 h-96 w-96 rounded-full border-2 border-white/15"
      >
        <div
          className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed"
          style={{ borderColor: accentColor }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Scroll Pinned Left Column */}
          <div ref={pinnedLeftRef} className="lg:col-span-5">
            <span
              className="inline-block rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-[#07255B]"
              style={{ backgroundColor: accentColor }}
            >
              Scroll Pinned Chapter
            </span>

            <h2 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[0.98] sm:text-6xl">
              HOW {fullName.split(" ")[0]} ARCHITECTS DIGITAL RALLIES.
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
              Built with the precision of a championship padel match: crisp
              court lines, disciplined pacing, and interactive responsiveness
              that keeps visitors engaged from first serve to final CTA.
            </p>

            <div className="mt-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-white/75">
              <span
                className="h-2 w-10 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
              <span>GSAP ScrollTrigger Pin Active</span>
            </div>
          </div>

          {/* Scrolling Right Column White Cards (30% White) */}
          <div className="space-y-6 lg:col-span-7">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.code}
                  className="pillar-card rounded-3xl border border-slate-200 bg-white p-7 text-slate-900 shadow-xl sm:p-9"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B3B8C] text-white">
                        <Icon className="h-5 w-5 text-[#FACC15]" />
                      </span>
                      <span className="font-display text-2xl font-extrabold text-[#0B3B8C]">
                        /{pillar.code}
                      </span>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B3B8C]">
                      {pillar.metric}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-extrabold uppercase text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-700">
                    {pillar.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

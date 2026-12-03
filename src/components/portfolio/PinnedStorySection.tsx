"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PinnedStorySectionProps {
  fullName: string;
  accentColor: string;
  tags?: string[];
}

const DEFAULT_STACK_TAGS = [
  "e-commerce",
  "minimalist",
  "editorial",
  "motion-driven",
  "gsap-scrolltrigger",
  "storytelling",
  "ui-design",
  "next.js",
  "tailwind-css",
  "supabase-rls",
  "multi-user",
  "accessibility",
];

export function PinnedStorySection({ tags }: PinnedStorySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pillItems = tags && tags.length > 0 ? tags : DEFAULT_STACK_TAGS;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const pills = section.querySelectorAll(".stack-pill");
      gsap.fromTo(
        pills,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.04,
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
      id="stack"
      ref={sectionRef}
      className="bg-[#F5F5F5] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="text-xs font-medium text-[#737373]">
          This portfolio was built with ...
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          {pillItems.map((tag) => (
            <span
              key={tag}
              className="stack-pill rounded-full border border-[#D4D4D4] bg-white px-4 py-1.5 text-xs font-medium text-[#222222] transition-colors duration-150 hover:border-[#1A1A1A]"
            >
              {tag.toLowerCase()}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

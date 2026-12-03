"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";
import type { PortfolioProfile } from "@/types/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface AboutContactSectionProps {
  profile: PortfolioProfile;
  creators: Array<{
    slug: string;
    fullName: string;
    headline: string;
    brandMark: string;
  }>;
}

export function AboutContactSection({
  profile,
  creators,
}: AboutContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const blocks = section.querySelectorAll(".fade-in-block");
      gsap.fromTo(
        blocks,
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

  const socials = [
    { label: "GitHub", href: profile.socialGithub, icon: Github },
    { label: "LinkedIn", href: profile.socialLinkedin, icon: Linkedin },
    { label: "Instagram", href: profile.socialInstagram, icon: Instagram },
    { label: "Website", href: profile.socialWebsite, icon: Globe },
  ].filter((item) => item.href?.trim());

  return (
    <section
      id="directory"
      ref={sectionRef}
      className="bg-[#F5F5F5] pb-24 pt-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial CTA (Awwwards Style) */}
        <div className="fade-in-block py-14 text-center">
          <p className="text-sm text-[#525252]">
            Now you&apos;ve seen{" "}
            <strong className="font-semibold text-[#1A1A1A]">
              {profile.fullName}&apos;s
            </strong>{" "}
            showcase. Ready to collaborate or build your own?
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/admin"
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#222222] px-6 py-3 text-xs font-semibold text-white transition-opacity duration-200 hover:opacity-85"
            >
              <ArrowRight className="h-3.5 w-3.5" />
              <span>Customize in Admin Studio</span>
            </Link>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D4D4D4] bg-white px-5 py-3 text-xs font-semibold text-[#1A1A1A] transition-colors duration-200 hover:border-[#1A1A1A]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email {profile.fullName.split(" ")[0]}</span>
            </a>
          </div>

          {socials.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {socials.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-white px-3.5 py-1.5 text-xs font-medium text-[#525252] transition-colors duration-150 hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          )}
        </div>

        {/* Scoreboard / Multi-User Creator Directory Table */}
        <div className="fade-in-block mt-10">
          <div className="grid grid-cols-12 border-b border-[#E5E5E5] pb-3 text-[11px] font-medium text-[#737373]">
            <div className="col-span-6 sm:col-span-7">
              Creator &amp; Bio Summary
            </div>
            <div className="col-span-2 hidden text-center sm:block">Exp</div>
            <div className="col-span-2 hidden text-center sm:block">Works</div>
            <div className="col-span-6 text-right sm:col-span-1 sm:text-center">
              Perf
            </div>
          </div>

          <div className="divide-y divide-[#E5E5E5]">
            {creators.map((creator) => {
              const isCurrent = creator.slug === profile.slug;
              return (
                <Link
                  key={creator.slug}
                  href={`/u/${creator.slug}`}
                  className="grid grid-cols-12 items-center py-4 transition-colors duration-150 hover:bg-white/70"
                >
                  <div className="col-span-8 flex items-center gap-3.5 pr-4 sm:col-span-7">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold ${
                        isCurrent
                          ? "bg-[#1A1A1A] text-white"
                          : "border border-[#D4D4D4] bg-white text-[#1A1A1A]"
                      }`}
                    >
                      {creator.brandMark}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#1A1A1A]">
                        {creator.fullName}{" "}
                        <span className="font-normal text-[#737373]">
                          @{creator.slug}
                        </span>
                      </p>
                      <p className="truncate text-xs text-[#666666]">
                        {isCurrent ? profile.bio : creator.headline}
                      </p>
                    </div>
                  </div>

                  <div className="col-span-2 hidden text-center text-xs font-semibold text-[#1A1A1A] sm:block">
                    {isCurrent ? profile.statYears : "05+"}
                  </div>
                  <div className="col-span-2 hidden text-center text-xs font-semibold text-[#1A1A1A] sm:block">
                    {isCurrent ? profile.statProjects : "20+"}
                  </div>
                  <div className="col-span-4 flex justify-end sm:col-span-1 sm:justify-center">
                    <span className="rounded-md bg-[#EAEAEA] px-3 py-1.5 text-xs font-bold text-[#1A1A1A]">
                      {isCurrent ? profile.statFocus : "98"}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

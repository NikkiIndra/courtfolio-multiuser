"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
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
  const parallaxPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const fadeTargets = section.querySelectorAll(".fade-in-block");
      gsap.fromTo(
        fadeTargets,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );

      if (parallaxPanelRef.current) {
        gsap.fromTo(
          parallaxPanelRef.current,
          { y: 24 },
          {
            y: -24,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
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
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 text-slate-900 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Bio & Social Links */}
          <div className="fade-in-block lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#0B3B8C] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-white">
              <MapPin className="h-3.5 w-3.5 text-[#FACC15]" />
              <span>{profile.location}</span>
            </span>

            <h2 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[0.98] text-slate-900 sm:text-6xl">
              MEET {profile.fullName}.
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-slate-700 sm:text-xl">
              {profile.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {socials.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors duration-200 hover:border-[#0B3B8C] hover:bg-[#0B3B8C] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </a>
                );
              })}

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-extrabold uppercase tracking-wider text-[#07255B] transition-opacity duration-200 hover:opacity-90"
                style={{ backgroundColor: profile.accentColor }}
              >
                <Mail className="h-4 w-4" />
                <span>Email {profile.fullName.split(" ")[0]}</span>
              </a>
            </div>
          </div>

          {/* Controlled Parallax Court Card */}
          <div ref={parallaxPanelRef} className="fade-in-block lg:col-span-5">
            <div className="rounded-3xl bg-[#0B3B8C] p-8 text-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/20 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#FACC15]">
                  Multi-User Platform
                </span>
                <span className="text-xs font-semibold text-white/80">
                  /u/{profile.slug}
                </span>
              </div>

              <h3 className="mt-5 font-display text-3xl font-extrabold uppercase">
                Want Your Own Court Portfolio?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Every user gets an isolated workspace in the Admin Studio to
                customize their bio, hero video, and project showcase without
                overwriting anyone else.
              </p>

              <Link
                href="/admin"
                className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#07255B] transition-opacity duration-200 hover:opacity-90"
                style={{ backgroundColor: profile.accentColor }}
              >
                <span>Customize in Admin Studio</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <div className="mt-6 border-t border-white/20 pt-5">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-white/75">
                  Explore Other Creators
                </p>
                <div className="flex flex-wrap gap-2">
                  {creators.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/u/${c.slug}`}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                        c.slug === profile.slug
                          ? "bg-[#FACC15] text-[#07255B]"
                          : "bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      {c.fullName}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

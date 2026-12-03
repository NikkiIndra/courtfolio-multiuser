"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Layout, Network, Wrench } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface SkillsServicesSectionProps {
  tags?: string[];
}

const SKILL_GROUPS = [
  {
    title: "IT Support & Network Engineering",
    icon: Network,
    targetRole: "Posisi Tujuan: IT Support / Network Engineer",
    items: [
      "Instalasi & Konfigurasi OS",
      "Troubleshooting Hardware & Software",
      "Konfigurasi MikroTik & Jaringan Lokal",
      "User Support & Dokumentasi Teknis",
    ],
  },
  {
    title: "IoT, Embedded & Robotika",
    icon: Cpu,
    targetRole: "Layanan: Prototipe IoT & Otomasi",
    items: [
      "ESP32, ESP8266 & Arduino IDE",
      "ESP-NOW & HTTP/MQTT Communication",
      "Wiring Elektronik, Sensor & Motor Driver",
      "Desain Casing 3D di Tinkercad",
    ],
  },
  {
    title: "UI/UX & Pengembangan Aplikasi",
    icon: Layout,
    targetRole: "Layanan: UI/UX & Mobile/Web App",
    items: [
      "Figma (Wireframe, Mockup & Visual Hierarchy)",
      "Flutter & Dart (Mobile/Web/Desktop)",
      "C++, Python, Basic Backend & SQL",
      "Git & GitHub Version Control",
    ],
  },
  {
    title: "Tools, Dokumentasi & Soft Skills",
    icon: Wrench,
    targetRole: "Bahasa: Indonesia & Sunda (Native), Inggris (Dasar)",
    items: [
      "VS Code, Android Studio, Arduino IDE",
      "Microsoft Word, Excel, PowerPoint, Canva",
      "Leadership (Ketua UKM Robotik)",
      "Komunikasi Teknis, Kerja Tim & Manajemen Waktu",
    ],
  },
];

export function SkillsServicesSection({ tags }: SkillsServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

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
      : [
          "esp32",
          "mikrotik",
          "flutter",
          "dart",
          "figma",
          "esp-now",
          "c++",
          "python",
          "sql",
          "tinkercad",
          "git",
          "troubleshooting",
        ];

  return (
    <section
      id="keahlian"
      ref={sectionRef}
      className="border-t border-[#E5E5E5] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#737373]">
            Keahlian &amp; Layanan
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#1A1A1A] sm:text-4xl">
            Skill utama, tools yang dikuasai,
            <br />
            dan fokus layanan.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="skill-card rounded-2xl border border-[#E5E5E5] bg-[#F8F8F8] p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1A1A] text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#1A1A1A]">
                      {group.title}
                    </h3>
                    <p className="text-[11px] font-medium text-[#666666]">
                      {group.targetRole}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 border-t border-[#E5E5E5] pt-4 text-xs text-[#333333] sm:text-sm">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A1A1A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Centered Pill Tag Cloud */}
        <div className="mt-14 text-center">
          <p className="text-xs font-medium text-[#737373]">
            Teknologi &amp; tools yang digunakan dalam proyek ...
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {pillTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#D4D4D4] bg-[#F5F5F5] px-4 py-1.5 text-xs font-medium text-[#222222]"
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

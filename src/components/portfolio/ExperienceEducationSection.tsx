"use client";

import { Briefcase, Download, GraduationCap } from "lucide-react";

const EXPERIENCES = [
  {
    role: "Asisten Laboratorium IT (Freelance)",
    org: "STIKOM Poltek Cirebon",
    period: "2022 / 2024 – Sekarang",
    points: [
      "Menyiapkan jaringan, sistem operasi, dan perangkat praktikum laboratorium.",
      "Menangani troubleshooting hardware/software dan user support untuk dosen serta mahasiswa.",
      "Menyusun dokumentasi teknis, modul praktikum, dan inventaris perangkat lab.",
    ],
  },
  {
    role: "Ketua UKM Robotik",
    org: "STIKOM Poltek Cirebon",
    period: "2024 – Sekarang",
    points: [
      "Memimpin pengembangan proyek robotika & IoT berbasis mikrokontroler ESP32.",
      "Membimbing anggota dalam pemrograman, pengujian sensor, aktuator, dan komunikasi ESP-NOW.",
      "Merancang robot resmi kampus untuk pameran teknologi dan promosi sekolah.",
    ],
  },
  {
    role: "Quality Control (Magang)",
    org: "CV Master Media",
    period: "Juli 2022 – September 2022",
    points: [
      "Memeriksa kualitas produk sebelum distribusi dan mencatat temuan cacat secara sistematis.",
      "Berkontribusi memperbaiki alur pemeriksaan untuk menekan tingkat retur produk.",
    ],
  },
];

const EDUCATION = [
  {
    school: "STIKOM Politeknik Cirebon",
    degree: "S1 Teknik Informatika — IPK 3,43 / 4,00",
    period: "2023 – Sekarang",
    highlight:
      "Dipilih institusi membangun robot pameran resmi serta aktif di berbagai lomba teknologi & inovasi sistem.",
  },
  {
    school: "SMKN 1 Lemahabang",
    degree: "Teknik Komputer dan Jaringan (TKJ)",
    period: "2020 – 2023",
    highlight:
      "Mendalami jaringan komputer, instalasi sistem operasi, konfigurasi MikroTik, dan pemeliharaan perangkat keras.",
  },
];

export function ExperienceEducationSection() {
  return (
    <section
      id="pengalaman"
      className="border-t border-[#E5E5E5] bg-[#F5F5F5] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#737373]">
              Pengalaman &amp; Pendidikan
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#1A1A1A] sm:text-4xl">
              Riwayat kerja, organisasi &amp; akademis.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1A1A1A] px-4 py-2.5 text-xs font-semibold text-white transition-opacity duration-200 hover:opacity-85 print:hidden"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Cetak / Simpan PDF CV</span>
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Pengalaman */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1A1A1A]">
              <Briefcase className="h-4 w-4 text-[#525252]" />
              <span>Pengalaman Kerja &amp; Organisasi</span>
            </div>

            {EXPERIENCES.map((exp) => (
              <article
                key={exp.role}
                className="rounded-2xl border border-[#E5E5E5] bg-white p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#1A1A1A]">
                    {exp.role}
                  </h3>
                  <span className="rounded-md bg-[#F5F5F5] px-2.5 py-1 text-[11px] font-semibold text-[#525252]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-[#666666]">
                  {exp.org}
                </p>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#444444]">
                  {exp.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A1A1A]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Pendidikan */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1A1A1A]">
              <GraduationCap className="h-4 w-4 text-[#525252]" />
              <span>Pendidikan</span>
            </div>

            {EDUCATION.map((edu) => (
              <article
                key={edu.school}
                className="rounded-2xl border border-[#E5E5E5] bg-white p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#1A1A1A]">
                    {edu.school}
                  </h3>
                  <span className="rounded-md bg-[#F5F5F5] px-2.5 py-1 text-[11px] font-semibold text-[#525252]">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold text-[#333333]">
                  {edu.degree}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#525252]">
                  {edu.highlight}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

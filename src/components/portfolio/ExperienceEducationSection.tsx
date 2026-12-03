"use client";

import { Briefcase, Download, GraduationCap } from "lucide-react";
import { DEFAULT_EDUCATION, DEFAULT_EXPERIENCES } from "@/lib/seed-data";
import type { EducationItem, ExperienceItem } from "@/types/portfolio";

interface ExperienceEducationSectionProps {
  experiences?: ExperienceItem[];
  education?: EducationItem[];
  cvUrl?: string;
}

export function ExperienceEducationSection({
  experiences,
  education,
  cvUrl,
}: ExperienceEducationSectionProps) {
  const expList =
    experiences && experiences.length > 0 ? experiences : DEFAULT_EXPERIENCES;
  const eduList =
    education && education.length > 0 ? education : DEFAULT_EDUCATION;
  const resolvedCv = cvUrl?.trim() || "/cv/nikki-indra-syaputra-iot.pdf";
  const isDirectCvFile =
    resolvedCv.startsWith("/") ||
    resolvedCv.startsWith("http") ||
    resolvedCv.startsWith("data:");

  return (
    <section
      id="pengalaman"
      className="border-t border-[var(--pg-border)] bg-[var(--pg-bg)] py-14 text-[var(--pg-ink)] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--pg-muted)]">
              Pengalaman &amp; Pendidikan
            </p>
            <h2 className="mt-2 font-display text-[1.85rem] font-bold leading-tight sm:text-4xl">
              Riwayat kerja, organisasi &amp; akademis.
            </h2>
          </div>

          {isDirectCvFile ? (
            <a
              href={resolvedCv}
              download
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--pg-ink)] px-4 py-2.5 text-xs font-semibold text-[var(--pg-bg)] transition-opacity duration-200 hover:opacity-85 print:hidden"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Unduh CV (PDF)</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--pg-ink)] px-4 py-2.5 text-xs font-semibold text-[var(--pg-bg)] transition-opacity duration-200 hover:opacity-85 print:hidden"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Cetak / Simpan PDF CV</span>
            </button>
          )}
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
              <Briefcase className="h-4 w-4 text-[var(--pg-muted)]" />
              <span>Pengalaman Kerja &amp; Organisasi</span>
            </div>

            {expList.map((exp) => (
              <article
                key={exp.role + exp.period}
                className="rounded-2xl border border-[var(--pg-border)] bg-[var(--pg-surface)] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold">{exp.role}</h3>
                  <span className="rounded-md bg-[var(--pg-surface-alt)] px-2.5 py-1 text-[11px] font-semibold text-[var(--pg-muted)]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-[var(--pg-muted)]">
                  {exp.org}
                </p>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed">
                  {exp.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pg-ink)]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
              <GraduationCap className="h-4 w-4 text-[var(--pg-muted)]" />
              <span>Pendidikan</span>
            </div>

            {eduList.map((edu) => (
              <article
                key={edu.school + edu.period}
                className="rounded-2xl border border-[var(--pg-border)] bg-[var(--pg-surface)] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold">
                    {edu.school}
                  </h3>
                  <span className="rounded-md bg-[var(--pg-surface-alt)] px-2.5 py-1 text-[11px] font-semibold text-[var(--pg-muted)]">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold">{edu.degree}</p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--pg-muted)]">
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

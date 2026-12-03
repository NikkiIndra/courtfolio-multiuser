import { Quote } from "lucide-react";
import { DEFAULT_TESTIMONIALS } from "@/lib/seed-data";
import type { TestimonialItem } from "@/types/portfolio";

interface TestimonialsSectionProps {
  testimonials?: TestimonialItem[];
}

export function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  const list =
    testimonials && testimonials.length > 0
      ? testimonials
      : DEFAULT_TESTIMONIALS;

  return (
    <section
      id="testimoni"
      className="border-t border-[var(--pg-border)] bg-[var(--pg-surface)] py-16 text-[var(--pg-ink)] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--pg-muted)]">
            Testimoni
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">
            Ulasan rekan kerja &amp; kolaborasi tim.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {list.map((item) => (
            <blockquote
              key={item.author + item.context}
              className="flex flex-col justify-between rounded-2xl border border-[var(--pg-border)] bg-[var(--pg-surface-alt)] p-6"
            >
              <div>
                <Quote className="h-5 w-5 text-[var(--pg-muted)]" />
                <p className="mt-4 text-sm leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-5 border-t border-[var(--pg-border)] pt-3">
                <p className="text-xs font-bold">{item.author}</p>
                <p className="text-[11px] text-[var(--pg-muted)]">
                  {item.context}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

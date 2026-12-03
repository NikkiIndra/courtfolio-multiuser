"use client";

import { useState } from "react";
import {
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import type { PortfolioProfile } from "@/types/portfolio";

interface AboutContactSectionProps {
  profile: PortfolioProfile;
}

export function AboutContactSection({ profile }: AboutContactSectionProps) {
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  const socials = [
    { label: "GitHub", href: profile.socialGithub, icon: Github },
    { label: "LinkedIn", href: profile.socialLinkedin, icon: Linkedin },
    { label: "Instagram", href: profile.socialInstagram, icon: Instagram },
    { label: "Website / Figma", href: profile.socialWebsite, icon: Globe },
  ].filter((item) => item.href?.trim());

  const waNumber = profile.whatsappNumber?.replace(/\D/g, "") || "6287744404493";

  function handleSendMessage(event: React.FormEvent) {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Kolaborasi / Peluang Kerja dari ${senderName || "Pengunjung"}`
    );
    const body = encodeURIComponent(
      `Halo ${profile.fullName},\n\nNama: ${senderName}\nEmail: ${senderEmail}\n\nPesan:\n${message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="kontak"
      className="border-t border-[var(--pg-border)] bg-[var(--pg-bg)] py-14 text-[var(--pg-ink)] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--pg-muted)]">
              Kontak &amp; Kolaborasi
            </p>
            <h2 className="mt-2 font-display text-[1.85rem] font-bold leading-tight sm:text-4xl">
              Diskusikan proyek, riset, atau kolaborasi teknis.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--pg-muted)] sm:text-base">
              Punya ide sistem IoT, kebutuhan jaringan, atau perancangan UI/UX
              yang ingin dibangun bersama? Hubungi langsung melalui saluran di
              bawah ini.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 rounded-xl border border-[var(--pg-border)] bg-[var(--pg-surface)] px-4 py-3 text-xs font-semibold transition-colors duration-150"
              >
                <Mail className="h-4 w-4 text-[var(--pg-muted)]" />
                <span>{profile.email}</span>
              </a>

              {profile.whatsappNumber && (
                <a
                  href={`https://wa.me/${waNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-[var(--pg-border)] bg-[var(--pg-surface)] px-4 py-3 text-xs font-semibold transition-colors duration-150"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-500" />
                  <span>WhatsApp: +{waNumber}</span>
                </a>
              )}
            </div>

            {socials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {socials.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--pg-border)] bg-[var(--pg-surface)] px-3.5 py-1.5 text-xs font-medium transition-colors duration-150"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSendMessage}
              className="space-y-4 rounded-2xl border border-[var(--pg-border)] bg-[var(--pg-surface)] p-6 shadow-xs sm:p-8"
            >
              <h3 className="font-display text-xl font-bold">
                Kirim Pesan Cepat
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--pg-muted)]">
                    Nama Anda
                  </label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Nama rekruter / klien"
                    className="w-full rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg)] px-3.5 py-2.5 text-sm text-[var(--pg-ink)] outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--pg-muted)]">
                    Email Anda
                  </label>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="email@perusahaan.com"
                    className="w-full rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg)] px-3.5 py-2.5 text-sm text-[var(--pg-ink)] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--pg-muted)]">
                  Pesan / Kebutuhan
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan posisi magang, kebutuhan proyek, atau jadwal diskusi..."
                  className="w-full rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg)] px-3.5 py-2.5 text-sm text-[var(--pg-ink)] outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--pg-ink)] px-5 py-2.5 text-xs font-semibold text-[var(--pg-bg)] transition-opacity duration-200 hover:opacity-85"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Kirim via Email</span>
                </button>

                <a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                    `Halo ${profile.fullName}, saya ${senderName || "..."} ingin berdiskusi mengenai ${message || "peluang kolaborasi"}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--pg-border)] bg-[var(--pg-surface-alt)] px-5 py-2.5 text-xs font-semibold transition-colors duration-200"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Chat WhatsApp</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

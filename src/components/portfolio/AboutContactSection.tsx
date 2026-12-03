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
    { label: "Figma Portfolio", href: profile.socialWebsite, icon: Globe },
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
      className="border-t border-[#E5E5E5] bg-[#F5F5F5] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Contact Info & Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#737373]">
              Kontak &amp; Call to Action
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#1A1A1A] sm:text-4xl">
              Mari diskusikan magang, proyek, atau kolaborasi.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#525252]">
              Terbuka untuk peluang magang / kerja di bidang IT Support, Network
              Engineer, IoT &amp; Embedded System, maupun kolaborasi desain
              UI/UX &amp; aplikasi.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 rounded-xl border border-[#E5E5E5] bg-white px-4 py-3 text-xs font-semibold text-[#1A1A1A] transition-colors duration-150 hover:border-[#1A1A1A]"
              >
                <Mail className="h-4 w-4 text-[#525252]" />
                <span>{profile.email}</span>
              </a>

              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[#E5E5E5] bg-white px-4 py-3 text-xs font-semibold text-[#1A1A1A] transition-colors duration-150 hover:border-[#1A1A1A]"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" />
                <span>WhatsApp: 0877-4440-4493</span>
              </a>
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
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4D4D4] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1A1A1A] transition-colors duration-150 hover:border-[#1A1A1A]"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSendMessage}
              className="space-y-4 rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-xs sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-[#1A1A1A]">
                Kirim Pesan Cepat
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#525252]">
                    Nama Anda
                  </label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Nama rekruter / klien"
                    className="w-full rounded-lg border border-[#D4D4D4] px-3.5 py-2.5 text-sm text-[#1A1A1A] outline-none focus:border-[#1A1A1A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#525252]">
                    Email Anda
                  </label>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="email@perusahaan.com"
                    className="w-full rounded-lg border border-[#D4D4D4] px-3.5 py-2.5 text-sm text-[#1A1A1A] outline-none focus:border-[#1A1A1A]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#525252]">
                  Pesan / Kebutuhan
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan posisi magang, kebutuhan proyek, atau jadwal diskusi..."
                  className="w-full rounded-lg border border-[#D4D4D4] px-3.5 py-2.5 text-sm text-[#1A1A1A] outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1A1A1A] px-5 py-2.5 text-xs font-semibold text-white transition-opacity duration-200 hover:opacity-85"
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
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D4D4D4] bg-[#F8F8F8] px-5 py-2.5 text-xs font-semibold text-[#1A1A1A] transition-colors duration-200 hover:border-[#1A1A1A]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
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

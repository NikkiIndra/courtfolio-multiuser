import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "Nikki sangat cekatan menangani troubleshooting jaringan dan perangkat laboratorium sebelum kelas praktikum dimulai, serta menyusun dokumentasi yang mudah dipahami.",
    author: "Rekan Tim Laboratorium IT",
    context: "STIKOM Poltek Cirebon",
  },
  {
    quote:
      "Sebagai Ketua UKM Robotik, Nikki mampu mengoordinasikan integrasi hardware ESP32 dan aplikasi mobile hingga robot siap tampil di pameran resmi institusi.",
    author: "Anggota Divisi Hardware & IoT",
    context: "UKM Robotik STIKOM",
  },
  {
    quote:
      "Teliti saat melakukan pemeriksaan kualitas produk dan aktif memberi masukan perbaikan alur pengecekan selama masa magang.",
    author: "Supervisor Quality Control",
    context: "CV Master Media",
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="testimoni"
      className="border-t border-[#E5E5E5] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#737373]">
            Testimoni
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#1A1A1A] sm:text-4xl">
            Ulasan rekan kerja &amp; kolaborasi tim.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="flex flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-[#F8F8F8] p-6"
            >
              <div>
                <Quote className="h-5 w-5 text-[#737373]" />
                <p className="mt-4 text-sm leading-relaxed text-[#222222]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-5 border-t border-[#E5E5E5] pt-3">
                <p className="text-xs font-bold text-[#1A1A1A]">
                  {item.author}
                </p>
                <p className="text-[11px] text-[#666666]">{item.context}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

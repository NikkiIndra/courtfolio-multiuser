import type {
  EducationItem,
  ExperienceItem,
  LocalAccountRecord,
  PortfolioProfile,
  PortfolioProject,
  SkillGroupItem,
  TestimonialItem,
} from "@/types/portfolio";

export const DEFAULT_SKILLS_GROUPS: SkillGroupItem[] = [
  {
    title: "IT Support & Network Engineering",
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
    targetRole: "Bahasa: Indonesia & Sunda (Native), Inggris (Dasar)",
    items: [
      "VS Code, Android Studio, Arduino IDE",
      "Microsoft Word, Excel, PowerPoint, Canva",
      "Leadership (Ketua UKM Robotik)",
      "Komunikasi Teknis, Kerja Tim & Manajemen Waktu",
    ],
  },
];

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [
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

export const DEFAULT_EDUCATION: EducationItem[] = [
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

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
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

export const DEFAULT_ACCOUNTS: LocalAccountRecord[] = [
  {
    userId: "user-nikki-001",
    email: "nikkiindrasyaputra@gmail.com",
    password: "nikki2026",
    slug: "nikki-indra",
  },
  {
    userId: "user-nikki-001",
    email: "nkgit1616@gmail.com",
    password: "nikki2026",
    slug: "nikki-indra",
  },
];

export const DEFAULT_PROFILES: PortfolioProfile[] = [
  {
    id: "prof-nikki-001",
    userId: "user-nikki-001",
    slug: "nikki-indra",
    email: "nikkiindrasyaputra@gmail.com",
    fullName: "Nikki Indra Syaputra",
    brandMark: "NI",
    headline: "IT Support & Network Engineer · IoT & Robotics · UI/UX Designer",
    heroKicker: "CIREBON, JAWA BARAT // PORTFOLIO RESMI 2026",
    heroTitle: "ENGINEERING RELIABLE SYSTEMS, IOT & HUMAN INTERFACES.",
    heroSubtitle:
      "Mahasiswa S1 Teknik Informatika STIKOM Poltek Cirebon (IPK 3,43) dengan latar belakang SMK TKJ, Asisten Laboratorium IT, dan Ketua UKM Robotik yang menjembatani infrastruktur jaringan, mikrokontroler, dan desain UI/UX.",
    bio: "Saya memiliki pengalaman langsung sebagai Asisten Laboratorium IT dan Ketua UKM Robotik di STIKOM Poltek Cirebon. Terbiasa menangani instalasi OS, troubleshooting hardware/software, konfigurasi MikroTik, pengembangan sistem IoT & robotika berbasis ESP32, serta perancangan UI/UX di Figma dan aplikasi Flutter. Saya mengutamakan kerja terstruktur, dokumentasi teknis yang rapi, dan komunikasi yang jelas untuk klien maupun tim.",
    location: "Cirebon, Jawa Barat",
    availabilityLabel: "TERSEDIA UNTUK PROYEK & KOLABORASI",
    ctaPrimaryText: "Lihat Karya",
    ctaSecondaryText: "Unduh CV",
    heroVideoUrl: "/media/court-loop.webm",
    heroPosterUrl: "/media/court-poster.svg",
    avatarUrl: "",
    themeMode: "light",
    accentColor: "#FAEE78",
    courtBlueColor: "#0F172A",
    textColor: "#1A1A1A",
    socialGithub: "https://github.com/NikkiIndra",
    socialLinkedin: "https://linkedin.com/in/nikkiindrasyaputra",
    socialInstagram: "https://instagram.com/nkiiiiiii_",
    socialWebsite:
      "https://www.figma.com/make/ERnuRzAx6N9rUpCxPDBigp/Design-Portfolio-Gallery?fullscreen=1&t=cTkcPxmgi3ozLvJL-1",
    whatsappNumber: "6287744404493",
    cvUrl: "/cv/nikki-indra-syaputra-iot.pdf",
    aboutApproachTitle: "Pendekatan Kerja",
    aboutApproachBody:
      "Analisis kebutuhan, penyusunan flowchart & dokumentasi teknis yang rapi, serta pengujian langsung agar sistem stabil digunakan pengguna.",
    aboutValueTitle: "Nilai Untuk Tim & Klien",
    aboutValueBody:
      "Mampu menjembatani kebutuhan teknis dan non-teknis, cepat beradaptasi dengan teknologi baru, dan terbiasa memimpin kolaborasi tim.",
    skillsGroups: DEFAULT_SKILLS_GROUPS,
    experiences: DEFAULT_EXPERIENCES,
    education: DEFAULT_EDUCATION,
    testimonials: DEFAULT_TESTIMONIALS,
    approvalStatus: "approved",
    isAdmin: true,
    statYears: "04+",
    statProjects: "12+",
    statFocus: "3.43",
    isFeatured: true,
    updatedAt: "2026-12-03T10:00:00.000Z",
  },
];

export const DEFAULT_PROJECTS: PortfolioProject[] = [
  {
    id: "proj-nikki-01",
    userId: "user-nikki-001",
    title: "Aplikasi Smart City (IoT & Mobile)",
    summary:
      "Masalah: Kebutuhan pelaporan warga, pelacakan armada BRT Cirebon, dan akses darurat saat offline. Peran: Pengembang Flutter & Integrasi IoT. Dampak: Menghadirkan alarm darurat berbasis lokasi, tracking rute BRT real-time, klasifikasi laporan AI + filter spam, serta pemesanan Mobil Siaga Desa offline-ready.",
    category: "IoT & Mobile App",
    year: "2026",
    client: "Proyek Inovasi Smart City",
    tags: ["Flutter", "Dart", "IoT", "AI Classification", "Real-Time Tracking"],
    imageUrl: "/media/project-court-1.svg",
    liveUrl: "https://github.com/NikkiIndra",
    repoUrl: "https://github.com/NikkiIndra",
    metricsHighlight: "Online & Offline Ready",
    displayOrder: 1,
    isPublished: true,
    updatedAt: "2026-12-03T10:00:00.000Z",
  },
  {
    id: "proj-nikki-02",
    userId: "user-nikki-001",
    title: "Robot Pameran Resmi Institusi",
    summary:
      "Masalah: Institusi membutuhkan media demonstrasi teknologi interaktif untuk pameran dan promosi sekolah. Peran: Ketua UKM Robotik & Lead Hardware/Firmware. Proses: Merancang casing 3D (Tinkercad), wiring motor DC & sensor pada ESP32 (Humanoid, Telepresence, Differential Drive, & Pemilah Buah).",
    category: "Robotics & Embedded",
    year: "2025",
    client: "STIKOM Poltek Cirebon",
    tags: ["ESP32", "C++", "Motor Driver", "Tinkercad 3D", "Sensor Integration"],
    imageUrl: "/media/project-court-2.svg",
    liveUrl: "https://github.com/NikkiIndra",
    repoUrl: "https://github.com/NikkiIndra",
    metricsHighlight: "4 Prototipe Robot Aktif",
    displayOrder: 2,
    isPublished: true,
    updatedAt: "2026-12-03T10:00:00.000Z",
  },
  {
    id: "proj-nikki-03",
    userId: "user-nikki-001",
    title: "Sistem Monitoring IoT & ESP-NOW",
    summary:
      "Masalah: Transmisi data sensor di area minim koneksi internet. Peran: Network & Embedded Architect. Proses: Membangun komunikasi antar-node ESP32 menggunakan protokol ESP-NOW tanpa internet dan gateway HTTP API yang terhubung ke aplikasi monitoring Flutter.",
    category: "Network & Telemetry",
    year: "2025",
    client: "UKM Robotik & Lab IoT",
    tags: ["ESP-NOW", "ESP8266", "HTTP API", "Arduino IDE", "Flutter"],
    imageUrl: "/media/project-court-4.svg",
    liveUrl: "https://github.com/NikkiIndra",
    repoUrl: "https://github.com/NikkiIndra",
    metricsHighlight: "Zero-Internet Node Sync",
    displayOrder: 3,
    isPublished: true,
    updatedAt: "2026-12-03T10:00:00.000Z",
  },
  {
    id: "proj-nikki-04",
    userId: "user-nikki-001",
    title: "UI/UX Aplikasi POS & MindCare",
    summary:
      "Masalah: Alur transaksi kasir dan integrasi perangkat kesehatan membutuhkan antarmuka yang konsisten dan mudah dipahami. Peran: UI/UX Designer (Figma) & Frontend Integrator. Dampak: Menyusun visual hierarchy, wireframe, mockup interaktif, dan komponen desain yang siap diimplementasikan tim.",
    category: "UI/UX & Product Design",
    year: "2025",
    client: "Tim Pengembangan Aplikasi",
    tags: ["Figma", "UI/UX Design", "Wireframing", "Design System", "Flutter"],
    imageUrl: "/media/project-court-3.svg",
    liveUrl:
      "https://www.figma.com/make/ERnuRzAx6N9rUpCxPDBigp/Design-Portfolio-Gallery?fullscreen=1&t=cTkcPxmgi3ozLvJL-1",
    repoUrl: "https://github.com/NikkiIndra",
    metricsHighlight: "Figma Interactive Prototype",
    displayOrder: 4,
    isPublished: true,
    updatedAt: "2026-12-03T10:00:00.000Z",
  },
];

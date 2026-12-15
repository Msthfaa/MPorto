import type { Localized } from "./i18n";

export interface WorkExperience {
  id: string;
  company: string;
  role: Localized<string>;
  period: Localized<string>;
  location: Localized<string>;
  isFlagship?: boolean;
  summary: Localized<string>;
  highlights: Localized<string[]>;
  techStack: string[];
  sketchNote?: Localized<string>;
}

export interface EducationItem {
  id: string;
  institution: string;
  program: Localized<string>;
  period: Localized<string>;
  location: string;
  focus: Localized<string>;
  sketchNote?: Localized<string>;
}

export interface OrganizationItem {
  id: string;
  organization: string;
  role: Localized<string>;
  period: Localized<string>;
  description: Localized<string>;
}

export const experiences: WorkExperience[] = [
  {
    id: "pt-jai",
    company: "PT JAI",
    role: {
      en: "Fullstack Developer Intern",
      id: "Fullstack Developer Intern",
    },
    period: { en: "Jul – Dec", id: "Jul – Des" },
    location: { en: "Pasuruan, East Java", id: "Pasuruan, Jawa Timur" },
    isFlagship: true,
    summary: {
      en: "Engineered an end-to-end industrial telemetry pipeline and shop-floor operations dashboard serving multi-line factory machinery across continuous 2-shift production.",
      id: "Merancang pipeline telemetri industri end-to-end dan dashboard operasional lantai produksi yang melayani mesin pabrik multi-jalur selama operasi 2 shift berkesinambungan.",
    },
    highlights: {
      en: [
        "Built mtc-logger, a self-contained .NET 6 Windows Service with SQLite WAL offline store-and-forward queues syncing production metrics and real-time material changeovers to MySQL.",
        "Developed MTC Dashboard (mtc-app), an 8-module WinForms application unifying output tracking, breakdown queues, sparepart requests, technician ratings, downtime analytics, patrol sheets, and preventive maintenance KPIs.",
        "Implemented server-side SQL pre-aggregation, anomaly spike clamping, automated Excel exports, and a configurable TV carousel mode for live shop-floor visibility.",
      ],
      id: [
        "Membangun mtc-logger, Windows Service .NET 6 mandiri dengan antrean offline store-and-forward SQLite WAL yang menyinkronkan metrik produksi dan pergantian material real-time ke MySQL.",
        "Mengembangkan MTC Dashboard (mtc-app), aplikasi WinForms 8 modul yang menyatukan pemantauan output, antrean perbaikan, permintaan suku cadang, rating teknisi, analitik downtime, patroli, dan KPI preventive maintenance.",
        "Menerapkan pra-agregasi SQL di sisi server, penyaringan lonjakan anomali, ekspor Excel otomatis, dan mode karusel TV terkonfigurasi untuk pemantauan langsung di lantai pabrik.",
      ],
    },
    techStack: [
      "C#",
      ".NET 6",
      "WinForms",
      "Windows Service",
      "SQLite WAL",
      "MySQL / MariaDB",
      "Dapper",
      "ClosedXML",
    ],
    sketchNote: {
      en: "Flagship build: 24/7 edge telemetry designed to survive factory LAN drops.",
      id: "Karya unggulan: telemetri edge 24/7 yang dirancang tahan gangguan LAN pabrik.",
    },
  },
  {
    id: "cv-mcflyon",
    company: "CV. Mcflyon Teknologi Indonesia",
    role: {
      en: "Backend Developer Intern",
      id: "Backend Developer Intern",
    },
    period: { en: "Oct 2022 – Mar 2023", id: "Okt 2022 – Mar 2023" },
    location: { en: "Surabaya, Indonesia", id: "Surabaya, Indonesia" },
    summary: {
      en: "Contributed server-side web features, RESTful endpoints, and relational database integrations during a 6-month software engineering internship.",
      id: "Mengembangkan fitur web sisi server, endpoint RESTful, dan integrasi basis data relasional selama magang rekayasa perangkat lunak 6 bulan.",
    },
    highlights: {
      en: [
        "Built and maintained backend modules using PHP/Laravel and MySQL for client web applications.",
        "Designed structured API responses, input validation, and database queries in collaboration with frontend teammates.",
        "Practiced Git branching workflows, bug triage, and clean code handoffs in a production agency setting.",
      ],
      id: [
        "Membangun dan memelihara modul backend menggunakan PHP/Laravel dan MySQL untuk aplikasi web klien.",
        "Merancang struktur respons API, validasi input, dan kueri basis data bersama rekan tim frontend.",
        "Menerapkan alur kerja Git branching, triase bug, dan serah terima kode yang bersih di lingkungan agensi produksi.",
      ],
    },
    techStack: ["PHP", "Laravel", "MySQL", "REST API", "Git"],
    sketchNote: {
      en: "First industry internship — shipped production backend code during high school.",
      id: "Magang industri pertama — merilis kode backend produksi sejak bangku SMK.",
    },
  },
];

export const education: EducationItem[] = [
  {
    id: "pens",
    institution: "Politeknik Elektronika Negeri Surabaya (PENS)",
    program: {
      en: "D3 Informatics Engineering (Teknik Informatika)",
      id: "D3 Teknik Informatika",
    },
    period: { en: "2024 – Present", id: "2024 – Sekarang" },
    location: "Surabaya, Indonesia",
    focus: {
      en: "Data structures & algorithms, database engineering, software architecture, and applied fullstack web & mobile development.",
      id: "Struktur data & algoritma, rekayasa basis data, arsitektur perangkat lunak, serta pengembangan web & seluler fullstack terapan.",
    },
    sketchNote: {
      en: "Current home base — mixing CS fundamentals with real-world builds.",
      id: "Kampus saat ini — memadukan fondasi ilmu komputer dengan proyek nyata.",
    },
  },
  {
    id: "smkn1-sby",
    institution: "SMKN 1 Surabaya",
    program: {
      en: "Software Engineering (Rekayasa Perangkat Lunak)",
      id: "Rekayasa Perangkat Lunak (RPL)",
    },
    period: { en: "2021 – 2024", id: "2021 – 2024" },
    location: "Surabaya, Indonesia",
    focus: {
      en: "Foundational object-oriented programming, web development, SQL databases, and a 6-month backend industry internship.",
      id: "Dasar pemrograman berorientasi objek, pengembangan web, basis data SQL, dan magang industri backend selama 6 bulan.",
    },
  },
];

export const organizations: OrganizationItem[] = [
  {
    id: "himit-lo",
    organization: "HIMIT PENS",
    role: {
      en: "Liaison Officer — Dynamic 2026",
      id: "Liaison Officer — Dynamic 2026",
    },
    period: { en: "2026", id: "2026" },
    description: {
      en: "Coordinated communication, participant onboarding, and schedule logistics for Informatics Engineering department orientation.",
      id: "Mengkoordinasikan komunikasi, pendampingan peserta, dan logistik jadwal untuk pengenalan jurusan Teknik Informatika.",
    },
  },
  {
    id: "himit-ppu",
    organization: "HIMIT PENS",
    role: {
      en: "PPU Divisi PDD (Publication, Decoration & Documentation)",
      id: "PPU Divisi PDD (Publikasi, Dekorasi & Dokumentasi)",
    },
    period: { en: "2025 – 2026", id: "2025 – 2026" },
    description: {
      en: "Designed visual assets, publication layouts, and event documentation for student organization initiatives.",
      id: "Merancang aset visual, tata letak publikasi, dan dokumentasi kegiatan untuk inisiatif himpunan mahasiswa.",
    },
  },
  {
    id: "web-dev-community",
    organization: "Komunitas Web Developer",
    role: {
      en: "Member",
      id: "Anggota",
    },
    period: { en: "2024", id: "2024" },
    description: {
      en: "Collaborated with peer developers on web architecture discussions, UI implementation patterns, and collaborative coding exercises.",
      id: "Berkolaborasi dengan sesama pengembang dalam diskusi arsitektur web, pola implementasi UI, dan latihan pengkodean kolaboratif.",
    },
  },
];

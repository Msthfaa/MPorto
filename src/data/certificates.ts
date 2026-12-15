import type { Localized } from "./i18n";

export type CertificateCategory =
  | "All"
  | "Competitions"
  | "Leadership & Org"
  | "Technical & AI";

export interface Certificate {
  id: string;
  title: Localized<string>;
  role: Localized<string>;
  issuer: string;
  year: string;
  dateLabel: Localized<string>;
  category: Exclude<CertificateCategory, "All">;
  image: string;
  highlight: Localized<string>;
  sketchNote?: Localized<string>;
}

export const certificateCategories: CertificateCategory[] = [
  "All",
  "Competitions",
  "Leadership & Org",
  "Technical & AI",
];

export const certificates: Certificate[] = [
  {
    id: "uinic-8",
    title: {
      en: "UINIC 8.0 Web Development Competition",
      id: "Kompetisi Web Development UINIC 8.0",
    },
    role: {
      en: "Participant (Team: Bismillah No Error)",
      id: "Peserta (Tim: Bismillah No Error)",
    },
    issuer: "HMPS Informatika, UIN Sunan Kalijaga",
    year: "2026",
    dateLabel: { en: "Nov 2026", id: "Nov 2026" },
    category: "Competitions",
    image: "/images/certs/uinic8.jpg",
    highlight: {
      en: 'Competed around the theme "Engineering Interconnected Web Solutions to Empower Digital Ecosystems."',
      id: 'Mengikuti kompetisi bertema "Engineering Interconnected Web Solutions to Empower Digital Ecosystems."',
    },
    sketchNote: {
      en: "Team web build under competition deadline.",
      id: "Proyek tim di bawah tenggat kompetisi.",
    },
  },
  {
    id: "iscomfest",
    title: {
      en: "ISCOMFEST Programming Competition",
      id: "Kompetisi Pemrograman ISCOMFEST",
    },
    role: { en: "Participant", id: "Peserta" },
    issuer: "HMSI, Universitas Mercu Buana Yogyakarta",
    year: "2026",
    dateLabel: { en: "Nov 2026", id: "Nov 2026" },
    category: "Competitions",
    image: "/images/certs/iscomfest.jpg",
    highlight: {
      en: "Algorithmic problem solving and competitive programming challenge.",
      id: "Tantangan pemecahan masalah algoritmik dan pemrograman kompetitif.",
    },
    sketchNote: {
      en: "Speed + logic test.",
      id: "Uji kecepatan + logika.",
    },
  },
  {
    id: "himit-lo",
    title: {
      en: "Liaison Officer — Dynamic HIMIT PENS",
      id: "Liaison Officer — Dynamic HIMIT PENS",
    },
    role: { en: "Liaison Officer", id: "Liaison Officer" },
    issuer: "HIMIT PENS",
    year: "2026",
    dateLabel: { en: "May 2026", id: "Mei 2026" },
    category: "Leadership & Org",
    image: "/images/certs/himit-lo.jpg",
    highlight: {
      en: "Coordinated participant communication and event execution for PENS Informatics department orientation.",
      id: "Mengkoordinasikan komunikasi peserta dan jalannya acara pengenalan jurusan Teknik Informatika PENS.",
    },
    sketchNote: {
      en: "People & ops coordination.",
      id: "Koordinasi peserta & operasional acara.",
    },
  },
  {
    id: "pens-hackathon",
    title: {
      en: "Road to PENS Hackathon 2026 AI Webinar",
      id: "Webinar AI Road to PENS Hackathon 2026",
    },
    role: { en: "Participant", id: "Peserta" },
    issuer: "PENS · Ditjen Risbang · LPDP",
    year: "2026",
    dateLabel: { en: "Oct 2026", id: "Okt 2026" },
    category: "Technical & AI",
    image: "/images/certs/pens-hackathon.jpg",
    highlight: {
      en: "Session on AI digital campus workers and applied developer productivity workflows.",
      id: "Sesi membahas asisten kampus digital berbasis AI dan alur produktivitas developer terapan.",
    },
    sketchNote: {
      en: "Practical AI workflows.",
      id: "Alur kerja AI terapan.",
    },
  },
];

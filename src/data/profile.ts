import type { Localized } from "./i18n";

export interface SocialLink {
  id: "github" | "linkedin" | "email" | "cv";
  label: Localized<string>;
  handle: string;
  href: string;
  external: boolean;
}

export interface ProfileHeroStat {
  label: Localized<string>;
  value: Localized<string>;
  note: Localized<string>;
}

export interface ProfileData {
  brandName: string;
  nickname: string;
  fullName: string;
  handle: string;
  role: Localized<string>;
  headline: Localized<string>;
  tagline: Localized<string>;
  shortBio: Localized<string>;
  aboutParagraphs: Localized<string[]>;
  location: string;
  shortLocation: string;
  educationBadge: Localized<string>;
  email: string;
  cvUrl: string;
  cvDownloadName: string;
  photoUrl: string;
  mascotUrl: string;
  availability: Localized<string>;
  languages: Localized<string[]>;
  socials: SocialLink[];
  heroStats: ProfileHeroStat[];
  sketchNotes: {
    hero: Localized<string>;
    about: Localized<string>;
    contact: Localized<string>;
  };
}

export interface NavItem {
  label: Localized<string>;
  href: string;
  sectionId: string;
}

export const navItems: NavItem[] = [
  { label: { en: "About", id: "Tentang" }, href: "/#about", sectionId: "about" },
  { label: { en: "Resume", id: "Resume" }, href: "/#resume", sectionId: "resume" },
  { label: { en: "Skills", id: "Keahlian" }, href: "/#skills", sectionId: "skills" },
  { label: { en: "Projects", id: "Proyek" }, href: "/#projects", sectionId: "projects" },
  {
    label: { en: "Credentials", id: "Sertifikat" },
    href: "/#achievements",
    sectionId: "achievements",
  },
  { label: { en: "Contact", id: "Kontak" }, href: "/#contact", sectionId: "contact" },
];

export const profile: ProfileData = {
  brandName: "Msthfaa",
  nickname: "Tyo",
  fullName: "Musthofa Agung Distyawan",
  handle: "Msthfaa",
  role: {
    en: "Fullstack Developer & UI/UX Designer",
    id: "Fullstack Developer & Desainer UI/UX",
  },
  headline: {
    en: "Fullstack Developer & UI/UX Designer",
    id: "Fullstack Developer & Desainer UI/UX",
  },
  tagline: {
    en: "Informatics Engineering @ PENS — building resilient industrial systems & tactile interfaces.",
    id: "Teknik Informatika @ PENS — merancang sistem industri tangguh & antarmuka taktil.",
  },
  shortBio: {
    en: "Musthofa Agung Distyawan (Tyo), Informatics Engineering student at PENS & Fullstack Developer intern at PT JAI (Pasuruan). I build resilient offline-first systems and tactile, expressive web interfaces.",
    id: "Musthofa Agung Distyawan (Tyo), mahasiswa Teknik Informatika PENS & Fullstack Developer intern di PT JAI (Pasuruan). Saya membangun sistem offline-first yang tangguh serta antarmuka web yang ekspresif.",
  },
  aboutParagraphs: {
    en: [
      'I\'m Musthofa Agung Distyawan — call me Tyo — a Surabaya-based Fullstack Developer and UI/UX Designer currently pursuing D3 Informatics Engineering at Politeknik Elektronika Negeri Surabaya (PENS). I love bridging reliable backend systems with expressive, tactile frontends.',
      "During my internship at PT JAI (Pasuruan), I engineered an end-to-end industrial telemetry service and an 8-module factory monitoring dashboard built to handle 2-shift operations and survive shop-floor network drops. Earlier, I shipped Laravel backend workflows at CV. Mcflyon Teknologi Indonesia while finishing Software Engineering at SMKN 1 Surabaya.",
      "Outside production systems, I enjoy prototyping location-aware web apps, visualizing algorithms, competing in web & programming contests, and sketching UI concepts in dot-grid notebooks.",
    ],
    id: [
      "Saya Musthofa Agung Distyawan — akrab dipanggil Tyo — seorang Fullstack Developer dan Desainer UI/UX asal Surabaya yang saat ini menempuh studi D3 Teknik Informatika di Politeknik Elektronika Negeri Surabaya (PENS). Saya gemar memadukan sistem backend yang andal dengan frontend yang ekspresif dan taktil.",
      "Selama magang di PT JAI (Pasuruan), saya merancang layanan telemetri industri end-to-end serta dashboard pemantauan pabrik 8 modul yang dibangun untuk menangani operasi 2 shift dan tetap bertahan saat jaringan lantai produksi terputus. Sebelumnya, saya mengembangkan alur backend Laravel di CV. Mcflyon Teknologi Indonesia saat menempuh jurusan RPL di SMKN 1 Surabaya.",
      "Di luar sistem produksi, saya senang membuat prototipe aplikasi web berbasis lokasi, memvisualisasikan algoritma, mengikuti kompetisi web & pemrograman, serta menggambar sketsa konsep UI di buku catatan dot-grid.",
    ],
  },
  location: "Surabaya, Indonesia",
  shortLocation: "Surabaya, ID",
  educationBadge: {
    en: "Informatics @ PENS",
    id: "Informatika @ PENS",
  },
  email: "musthofaagung06@gmail.com",
  cvUrl: "/cv.pdf",
  cvDownloadName: "Musthofa_Agung_CV.pdf",
  photoUrl: "/images/tyo-photo.jpg",
  mascotUrl: "/images/tyo-mascot.png",
  availability: {
    en: "Open for Internships & Fullstack / UI/UX Collaborations",
    id: "Terbuka untuk Magang & Kolaborasi Fullstack / UI/UX",
  },
  languages: {
    en: ["Indonesian (Native)", "English (Working Proficiency)"],
    id: ["Bahasa Indonesia (Asli)", "Bahasa Inggris (Profesional)"],
  },
  socials: [
    {
      id: "github",
      label: { en: "GitHub", id: "GitHub" },
      handle: "@Msthfaa",
      href: "https://github.com/Msthfaa",
      external: true,
    },
    {
      id: "linkedin",
      label: { en: "LinkedIn", id: "LinkedIn" },
      handle: "musthofaagungdistyawan",
      href: "https://www.linkedin.com/in/musthofaagungdistyawan",
      external: true,
    },
    {
      id: "email",
      label: { en: "Email", id: "Email" },
      handle: "musthofaagung06@gmail.com",
      href: "mailto:musthofaagung06@gmail.com",
      external: false,
    },
    {
      id: "cv",
      label: { en: "Resume PDF", id: "CV PDF" },
      handle: "Musthofa_Agung_CV.pdf",
      href: "/cv.pdf",
      external: true,
    },
  ],
  heroStats: [
    {
      label: { en: "Internships", id: "Magang" },
      value: { en: "2", id: "2" },
      note: { en: "PT JAI & CV. Mcflyon", id: "PT JAI & CV. Mcflyon" },
    },
    {
      label: { en: "Factory Suite", id: "Suite Pabrik" },
      value: { en: "8 Modules", id: "8 Modul" },
      note: {
        en: "2-shift TV monitoring",
        id: "Pantau TV 2-shift",
      },
    },
    {
      label: { en: "Shipped Work", id: "Karya" },
      value: { en: "6 Projects", id: "6 Proyek" },
      note: {
        en: "Telemetry, Web & UI",
        id: "Telemetri, Web & UI",
      },
    },
  ],
  sketchNotes: {
    hero: {
      en: "Edge telemetry to crisp UI — built in Surabaya.",
      id: "Telemetri edge hingga UI rapi — dari Surabaya.",
    },
    about: {
      en: "Offline-first systems & clean UI.",
      id: "Sistem offline-first & antarmuka rapi.",
    },
    contact: {
      en: "Open for backend, fullstack, or UI/UX chats.",
      id: "Siap diskusi backend, fullstack, atau UI/UX.",
    },
  },
};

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
    en: "Informatics Engineering student at PENS crafting resilient industrial backends, interactive web apps, and thoughtful digital interfaces.",
    id: "Mahasiswa Teknik Informatika di PENS yang merancang sistem backend industri yang tangguh, aplikasi web interaktif, dan antarmuka digital yang matang.",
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
      label: { en: "Industry Internships", id: "Magang Industri" },
      value: { en: "2", id: "2" },
      note: { en: "PT JAI & CV. Mcflyon", id: "PT JAI & CV. Mcflyon" },
    },
    {
      label: { en: "Factory Dashboard", id: "Dashboard Pabrik" },
      value: { en: "8 Modules", id: "8 Modul" },
      note: {
        en: "2-shift live & TV monitoring",
        id: "Pemantauan 2-shift & TV live",
      },
    },
    {
      label: { en: "Featured Builds", id: "Karya Pilihan" },
      value: { en: "6 Projects", id: "6 Proyek" },
      note: {
        en: "Telemetry, Web, Mobile & UI/UX",
        id: "Telemetri, Web, Seluler & UI/UX",
      },
    },
  ],
  sketchNotes: {
    hero: {
      en: "Edge telemetry to pixel-crisp UI — sketched & shipped in Surabaya.",
      id: "Dari telemetri edge ke UI presisi — disketsa & dirilis dari Surabaya.",
    },
    about: {
      en: "Hi, I'm Tyo! Builder of offline-first systems & clean interfaces.",
      id: "Halo, aku Tyo! Perancang sistem offline-first & antarmuka rapi.",
    },
    contact: {
      en: "Always down to talk backend architecture, UI craft, or good coffee.",
      id: "Selalu siap berdiskusi soal arsitektur backend, desain UI, atau kopi enak.",
    },
  },
};

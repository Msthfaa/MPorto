import type { Localized } from "./i18n";

export interface HobbyItem {
  id: string;
  title: Localized<string>;
  tag: Localized<string>;
  description: Localized<string>;
  iconName: "pen-tool" | "sparkles" | "cpu" | "coffee" | "zap";
}

export const hobbies: HobbyItem[] = [
  {
    id: "doodle-sketching",
    title: { en: "Doodle & Sketching", id: "Sketsa & Doodle" },
    tag: { en: "Analog First", id: "Analog Dulu" },
    description: {
      en: "Drafting UI layouts, system diagrams, and ink character doodles in dot-grid notebooks before opening an editor.",
      id: "Menggambar tata letak UI, diagram sistem, dan sketsa karakter tinta di buku dot-grid sebelum membuka editor kode.",
    },
    iconName: "pen-tool",
  },
  {
    id: "ui-micro-interactions",
    title: { en: "UI Micro-Interactions", id: "Mikro-Interaksi UI" },
    tag: { en: "Motion & Craft", id: "Gerak & Detail" },
    description: {
      en: "Experimenting with tactile button states, spring curves, and scroll choreography that give interfaces personality.",
      id: "Bereksperimen dengan respons tombol yang taktil, kurva pegas, dan koreografi gulir agar antarmuka terasa hidup.",
    },
    iconName: "sparkles",
  },
  {
    id: "system-tinkering",
    title: { en: "System Tinkering", id: "Ngoprek Sistem" },
    tag: { en: "Under the Hood", id: "Di Balik Layar" },
    description: {
      en: "Probing how background services, file watchers, and offline queues behave when networks drop or hardware resets.",
      id: "Mengulik cara layanan latar belakang, pemantau file, dan antrean offline bekerja saat jaringan terputus atau perangkat restart.",
    },
    iconName: "cpu",
  },
  {
    id: "coffee-lofi",
    title: { en: "Coffee & Lo-Fi", id: "Kopi & Lo-Fi" },
    tag: { en: "Surabaya Spots", id: "Sudut Surabaya" },
    description: {
      en: "Exploring quiet cafes and late-night warkops around Surabaya with lo-fi beats — the real spark behind LocaList.",
      id: "Menjelajahi kafe tenang dan warkop malam di Surabaya sambil ditemani musik lo-fi — inspirasi awal lahirnya LocaList.",
    },
    iconName: "coffee",
  },
  {
    id: "hackathons",
    title: { en: "Hackathons", id: "Hackathon" },
    tag: { en: "Rapid Builds", id: "Rakit Cepat" },
    description: {
      en: "Teaming up for tight-deadline builds to test wild ideas, ship working prototypes fast, and learn from other builders.",
      id: "Berkolaborasi dalam waktu singkat untuk menguji ide segar, merilis prototipe fungsional dengan cepat, dan belajar dari sesama developer.",
    },
    iconName: "zap",
  },
];

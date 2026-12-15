import type { Localized } from "./i18n";

export type SkillCategoryId =
  | "core-engineering"
  | "frontend-mobile-design"
  | "core-disciplines";

export interface SkillItem {
  id: string;
  name: Localized<string>;
  contextTag: Localized<string>;
  sketchNote: Localized<string>;
}

export interface SkillGroup {
  id: SkillCategoryId;
  title: Localized<string>;
  subtitle: Localized<string>;
  accent: "ochre" | "coral" | "forest";
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "core-engineering",
    title: {
      en: "Core Engineering Stack",
      id: "Stack Rekayasa Inti",
    },
    subtitle: {
      en: "Backend services, data pipelines, and desktop systems",
      id: "Layanan backend, pipeline data, dan sistem desktop",
    },
    accent: "ochre",
    items: [
      {
        id: "csharp-dotnet",
        name: { en: "C# & .NET 6", id: "C# & .NET 6" },
        contextTag: {
          en: "Windows Service · WinForms",
          id: "Windows Service · WinForms",
        },
        sketchNote: {
          en: "Built the mtc-logger background telemetry service and 8-module MTC Dashboard for factory operations.",
          id: "Membangun layanan telemetri latar belakang mtc-logger dan MTC Dashboard 8 modul untuk operasional pabrik.",
        },
      },
      {
        id: "php-laravel",
        name: { en: "PHP & Laravel", id: "PHP & Laravel" },
        contextTag: {
          en: "Laravel 10 · OOP PHP",
          id: "Laravel 10 · OOP PHP",
        },
        sketchNote: {
          en: "Shipped MY PERPUS with Code-128 barcodes & mail reminders, plus backend work at CV. Mcflyon.",
          id: "Merilis MY PERPUS dengan barcode Code-128 & pengingat email, serta modul backend di CV. Mcflyon.",
        },
      },
      {
        id: "mysql-sqlite",
        name: {
          en: "MySQL / MariaDB & SQLite WAL",
          id: "MySQL / MariaDB & SQLite WAL",
        },
        contextTag: {
          en: "Store-and-Forward · SQL",
          id: "Store-and-Forward · SQL",
        },
        sketchNote: {
          en: "Designed WAL-mode offline edge buffers syncing reliably to central MySQL with pre-aggregated queries.",
          id: "Merancang buffer edge offline mode WAL yang sinkron andal ke MySQL pusat dengan kueri pra-agregasi.",
        },
      },
      {
        id: "dapper-apis",
        name: { en: "Dapper & REST APIs", id: "Dapper & REST API" },
        contextTag: {
          en: "Micro-ORM · Data Access",
          id: "Micro-ORM · Akses Data",
        },
        sketchNote: {
          en: "Used Dapper for high-throughput telemetry queries and structured REST endpoints across web projects.",
          id: "Menggunakan Dapper untuk kueri telemetri berkecepatan tinggi dan endpoint REST terstruktur di berbagai proyek web.",
        },
      },
      {
        id: "dsa-oop",
        name: {
          en: "OOP & Data Structures",
          id: "OOP & Struktur Data",
        },
        contextTag: {
          en: "Sorting · Binary Search",
          id: "Pengurutan · Pencarian Biner",
        },
        sketchNote: {
          en: "Implemented interactive Insertion Sort, Quick Sort, and Binary Search visualizers in Digital Library Ultimate.",
          id: "Mengimplementasikan visualizer interaktif Insertion Sort, Quick Sort, dan Binary Search di Digital Library Ultimate.",
        },
      },
    ],
  },
  {
    id: "frontend-mobile-design",
    title: {
      en: "Frontend, Mobile & Design",
      id: "Frontend, Seluler & Desain",
    },
    subtitle: {
      en: "Interactive interfaces, cross-platform apps, and visual craft",
      id: "Antarmuka interaktif, aplikasi lintas platform, dan detail visual",
    },
    accent: "coral",
    items: [
      {
        id: "ts-js",
        name: {
          en: "TypeScript & JavaScript",
          id: "TypeScript & JavaScript",
        },
        contextTag: { en: "ES6+ · Strict Types", id: "ES6+ · Tipe Ketat" },
        sketchNote: {
          en: "Typed interactive map discovery flows in LocaList and real-time Chart.js algorithm visualizations.",
          id: "Mengetik alur eksplorasi peta interaktif di LocaList dan visualisasi algoritma Chart.js real-time.",
        },
      },
      {
        id: "vue-react-next",
        name: {
          en: "Vue 3, React & Next.js",
          id: "Vue 3, React & Next.js",
        },
        contextTag: { en: "SPA · App Router", id: "SPA · App Router" },
        sketchNote: {
          en: "Built LocaList in Vue 3 + shadcn-vue and crafted this GSAP-choreographed Next.js portfolio.",
          id: "Membangun LocaList dengan Vue 3 + shadcn-vue serta portofolio Next.js berkoreografi GSAP ini.",
        },
      },
      {
        id: "tailwind",
        name: { en: "Tailwind CSS", id: "Tailwind CSS" },
        contextTag: {
          en: "Design Tokens · Responsive",
          id: "Token Desain · Responsif",
        },
        sketchNote: {
          en: "Styled editorial sketchbook layouts, library dashboards, and component systems with clean utility tokens.",
          id: "Menata tata letak editorial buku sketsa, dashboard perpustakaan, dan sistem komponen dengan token utilitas rapi.",
        },
      },
      {
        id: "flutter-dart",
        name: { en: "Flutter & Dart", id: "Flutter & Dart" },
        contextTag: {
          en: "Cross-Platform Mobile",
          id: "Seluler Lintas Platform",
        },
        sketchNote: {
          en: "Translated mobile product flows and custom UI layouts into responsive Flutter screens for SELA.",
          id: "Menerjemahkan alur produk seluler dan tata letak UI kustom menjadi layar Flutter responsif untuk SELA.",
        },
      },
      {
        id: "figma-uiux",
        name: {
          en: "Figma & UI/UX Prototyping",
          id: "Figma & Prototipe UI/UX",
        },
        contextTag: {
          en: "Wireframes · Design Systems",
          id: "Wireframe · Sistem Desain",
        },
        sketchNote: {
          en: "Designed competition-grade user flows, micro-copy, and GenAI product concepts in Barrier App & SELA.",
          id: "Merancang alur pengguna tingkat kompetisi, micro-copy, dan konsep produk GenAI di Barrier App & SELA.",
        },
      },
    ],
  },
  {
    id: "core-disciplines",
    title: {
      en: "Core Disciplines",
      id: "Disiplin Rekayasa Inti",
    },
    subtitle: {
      en: "How systems hold up under real users and messy environments",
      id: "Bagaimana sistem tetap andal di hadapan pengguna dan lingkungan nyata",
    },
    accent: "forest",
    items: [
      {
        id: "edge-telemetry",
        name: {
          en: "Edge Telemetry & Offline-First",
          id: "Telemetri Edge & Offline-First",
        },
        contextTag: {
          en: "FileSystemWatcher · Queues",
          id: "FileSystemWatcher · Antrean",
        },
        sketchNote: {
          en: "Ingested legacy HMI logs without modifying vendor PLC software, preserving every delta across LAN drops.",
          id: "Membaca log HMI warisan tanpa mengubah perangkat lunak PLC vendor, menjaga setiap delta saat LAN terputus.",
        },
      },
      {
        id: "industrial-analytics",
        name: {
          en: "Industrial Analytics & Automation",
          id: "Analitik Industri & Otomasi",
        },
        contextTag: {
          en: "2-Shift KPIs · Reporting",
          id: "KPI 2-Shift · Pelaporan",
        },
        sketchNote: {
          en: "Handled counter resets, outlier clamping, multi-role workflows, automated Excel exports, and TV carousels.",
          id: "Menangani reset penghitung, penyaringan outlier, alur multi-peran, ekspor Excel otomatis, dan karusel TV.",
        },
      },
      {
        id: "db-modeling",
        name: {
          en: "Database Modeling & Query Tuning",
          id: "Pemodelan Basis Data & Optimasi Kueri",
        },
        contextTag: {
          en: "Pre-Aggregation · Indexing",
          id: "Pra-Agregasi · Pengindeksan",
        },
        sketchNote: {
          en: "Shrank ~86K raw shift telemetry logs down to ~1.4K summary rows via server-side SQL grouping.",
          id: "Meringkas ~86 ribu baris log telemetri mentah per shift menjadi ~1,4 ribu baris ringkasan lewat pengelompokan SQL.",
        },
      },
      {
        id: "ui-choreography",
        name: {
          en: "System Visualization & Motion",
          id: "Visualisasi Sistem & Gerak UI",
        },
        contextTag: {
          en: "GSAP · Interactive Diagrams",
          id: "GSAP · Diagram Interaktif",
        },
        sketchNote: {
          en: "Turned multi-stage backend pipelines and algorithms into clear, inspectable visual explanations.",
          id: "Mengubah pipeline backend multi-tahap dan algoritma menjadi penjelasan visual yang mudah dijelajahi.",
        },
      },
    ],
  },
];

export const workflowTools: string[] = [
  "Git & GitHub / GitLab",
  "Visual Studio & VS Code",
  "HERE Maps JS SDK",
  "Chart.js",
  "ClosedXML & QRCoder",
  "Html5QrcodeScanner",
  "GSAP & ScrollTrigger",
];

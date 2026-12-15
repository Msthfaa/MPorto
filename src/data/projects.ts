import type { Localized } from "./i18n";

export type ProjectCategory =
  | "All"
  | "Systems & Backend"
  | "Fullstack Web"
  | "UI/UX & Mobile";

export interface PipelineStep {
  id: string;
  stepNumber: string;
  title: Localized<string>;
  subtitle: Localized<string>;
  badge: Localized<string>;
  description: Localized<string>;
  tech: string[];
  accent: "ochre" | "coral" | "forest" | "ink";
}

export interface ProjectMetric {
  label: Localized<string>;
  value: Localized<string>;
}

export interface ProjectLink {
  label: Localized<string>;
  url: string;
  type: "github" | "gitlab" | "live" | "figma";
}

export interface Project {
  slug: string;
  title: Localized<string>;
  subtitle: Localized<string>;
  category: Exclude<ProjectCategory, "All">;
  period: Localized<string>;
  role: Localized<string>;
  organization?: string;
  featured: boolean;
  isConfidential?: boolean;
  visibilityNote?: Localized<string>;
  image: string;
  hasPreviewImage: boolean;
  previewVariant?: "screenshot" | "algorithm-visualizer";
  summary: Localized<string>;
  problem: Localized<string>;
  solution: Localized<string>;
  engineeringHighlights: Localized<string[]>;
  techStack: string[];
  metrics?: ProjectMetric[];
  pipelineSteps?: PipelineStep[];
  links: ProjectLink[];
  sketchNote: Localized<string>;
}

export const projectCategories: ProjectCategory[] = [
  "All",
  "Systems & Backend",
  "Fullstack Web",
  "UI/UX & Mobile",
];

export const projects: Project[] = [
  {
    slug: "pt-jai-industrial-suite",
    title: {
      en: "PT JAI Industrial Telemetry & MTC Dashboard",
      id: "Telemetri Industri & Dashboard MTC PT JAI",
    },
    subtitle: {
      en: "mtc-logger Edge Service + 8-Module Factory Operations Suite",
      id: "Layanan Edge mtc-logger + Suite Operasional Pabrik 8 Modul",
    },
    category: "Systems & Backend",
    period: { en: "Jul – Dec", id: "Jul – Des" },
    role: {
      en: "Fullstack Developer Intern",
      id: "Fullstack Developer Intern",
    },
    organization: "PT JAI (Pasuruan)",
    featured: true,
    isConfidential: true,
    visibilityNote: {
      en: "Internal factory deployment — machine IDs & visuals sanitized for public showcase.",
      id: "Implementasi internal pabrik — ID mesin & visual telah disanitasi untuk publik.",
    },
    image: "/images/jai-dashboard.png",
    hasPreviewImage: true,
    previewVariant: "screenshot",
    summary: {
      en: "Two-part industrial software suite uniting a headless .NET 6 edge telemetry collector (mtc-logger) with an 8-module production & maintenance WinForms dashboard (MTC Dashboard / mtc-app) for automated wire-harness production lines.",
      id: "Suite perangkat lunak industri dua bagian yang memadukan pengumpul telemetri edge .NET 6 tanpa antarmuka (mtc-logger) dengan dashboard produksi & pemeliharaan WinForms 8 modul (MTC Dashboard / mtc-app) untuk lini produksi wire-harness otomatis.",
    },
    problem: {
      en: "Multi-line factory machinery logged production counts and material changeovers only to heterogeneous local HMI files across 24/7 two-shift operations. Without a resilient collector and unified dashboard, shop-floor teams faced delayed downtime visibility, manual reporting overhead, and potential data loss during LAN interruptions.",
      id: "Mesin pabrik multi-jalur hanya mencatat hitungan produksi dan pergantian material ke file HMI lokal yang beragam sepanjang operasi dua shift 24/7. Tanpa pengumpul yang tangguh dan dashboard terpadu, tim lantai produksi menghadapi keterlambatan visibilitas downtime, beban pelaporan manual, serta risiko hilangnya data saat jaringan LAN terputus.",
    },
    solution: {
      en: "Engineered mtc-logger as a self-contained Windows Service that scrapes legacy HMI outputs non-invasively, buffers deltas in local SQLite WAL queues, and drains idempotently to central MySQL. Paired it with MTC Dashboard (mtc-app), routing five shop-floor roles into 8 specialized operational modules with server-side pre-aggregation and an automated TV monitoring carousel.",
      id: "Merancang mtc-logger sebagai Windows Service mandiri yang membaca output HMI warisan secara non-invasif, menampung delta di antrean SQLite WAL lokal, dan menyalurkannya secara idempoten ke MySQL pusat. Dipadukan dengan MTC Dashboard (mtc-app) yang mengarahkan lima peran lantai produksi ke 8 modul operasional khusus dengan pra-agregasi sisi server dan karusel pemantauan TV otomatis.",
    },
    engineeringHighlights: {
      en: [
        "Non-invasive HMI ingestion across multi-line factory machinery (CSV with legacy Shift-JIS timestamps, XML, INI, and JSON) using shared-read FileStreams and contention retries.",
        "Zero-data-loss Store-and-Forward pipeline via SQLite WAL (PendingProcessLogs & SendLogsQueue) with FIFO drain and circuit-breaking on MySQL connection drops.",
        "Stateful material changeover detection tracking intermediate empty-reel phases (catching identical-part swaps) and splitting simultaneous dual-terminal updates cleanly.",
        "Server-side SQL pre-aggregation reducing ~86K raw shift telemetry rows to ~1.4K summary rows, paired with PLC counter-reset normalization and outlier spike clamping.",
        "8-module WinForms dashboard (Output, Work Queue, Spareparts, Technician Rating, Downtime, Cutting Patrol, Applicator Patrol, PM Monitoring) with configurable shop-floor TV Auto-Switch carousel.",
      ],
      id: [
        "Pembacaan file HMI non-invasif di mesin pabrik multi-jalur (CSV dengan timestamp Shift-JIS, XML, INI, dan JSON) menggunakan FileStream shared-read serta percobaan ulang saat file terkunci.",
        "Pipeline Store-and-Forward tanpa kehilangan data melalui SQLite WAL dengan penyaluran FIFO dan circuit-breaker saat koneksi MySQL terputus.",
        "Deteksi pergantian material berbasis status yang melacak fase gulungan kosong (menangkap pergantian komponen identik) dan memisahkan pembaruan dua terminal simultan dengan rapi.",
        "Pra-agregasi SQL sisi server yang meringkas ~86 ribu baris telemetri shift mentah menjadi ~1,4 ribu baris ringkasan, disertai normalisasi reset penghitung PLC dan penyaringan lonjakan anomali.",
        "Dashboard WinForms 8 modul (Output, Antrean Kerja, Suku Cadang, Rating Teknisi, Downtime, Patroli Cutting, Patroli Aplikator, Pemantauan PM) dengan karusel TV Auto-Switch yang dapat dikonfigurasi.",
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
      "QRCoder",
    ],
    metrics: [
      {
        label: { en: "Dashboard Modules", id: "Modul Dashboard" },
        value: { en: "8 Tabs", id: "8 Tab" },
      },
      {
        label: { en: "Shop-Floor Roles", id: "Peran Lantai Produksi" },
        value: { en: "5 Roles", id: "5 Peran" },
      },
      {
        label: { en: "Shift Coverage", id: "Cakupan Shift" },
        value: { en: "2 × 12h", id: "2 × 12j" },
      },
      {
        label: { en: "Query Compression", id: "Kompresi Kueri" },
        value: { en: "~86K → 1.4K rows", id: "~86rb → 1,4rb baris" },
      },
    ],
    pipelineSteps: [
      {
        id: "hmi-sources",
        stepNumber: "01",
        title: {
          en: "Automated Production Lines",
          id: "Lini Produksi Otomatis",
        },
        subtitle: {
          en: "Legacy HMI Output Files",
          id: "File Output HMI Mesin",
        },
        badge: { en: "Edge IPC", id: "IPC Edge" },
        description: {
          en: "Multi-line factory machinery emits local CSV, XML, INI, and JSON production/material files without requiring proprietary PLC software changes.",
          id: "Mesin pabrik multi-jalur menghasilkan file produksi/material lokal berformat CSV, XML, INI, dan JSON tanpa perlu mengubah perangkat lunak PLC bawaan.",
        },
        tech: ["FileShare.ReadWrite", "Shift-JIS CSV", "XML / INI / JSON"],
        accent: "ink",
      },
      {
        id: "mtc-logger",
        stepNumber: "02",
        title: {
          en: "mtc-logger Edge Agent",
          id: "Agen Edge mtc-logger",
        },
        subtitle: {
          en: "Headless Telemetry Collector",
          id: "Pengumpul Telemetri Headless",
        },
        badge: { en: ".NET 6 Service", id: "Layanan .NET 6" },
        description: {
          en: "Polls production output every 10s, watches material changeovers with a 2s FileSystemWatcher debounce, sanitizes anomalies, and tracks shift windows.",
          id: "Melakukan polling output setiap 10 detik, memantau pergantian material dengan debounce FileSystemWatcher 2 detik, menyaring anomali, dan melacak jendela shift.",
        },
        tech: ["BackgroundService", "Global Mutex", "State Machine"],
        accent: "ochre",
      },
      {
        id: "sqlite-wal",
        stepNumber: "03",
        title: {
          en: "SQLite WAL Buffer",
          id: "Penyangga SQLite WAL",
        },
        subtitle: {
          en: "Offline Store-and-Forward",
          id: "Store-and-Forward Offline",
        },
        badge: { en: "Zero Data Loss", id: "Nol Data Hilang" },
        description: {
          en: "Persists pending process deltas and changeover events locally in WAL mode so factory floor LAN outages never drop telemetry.",
          id: "Menyimpan delta proses dan peristiwa pergantian secara lokal dalam mode WAL sehingga gangguan LAN pabrik tidak pernah menghilangkan data telemetri.",
        },
        tech: ["SQLite WAL", "FIFO Queue", "Idempotent Drain"],
        accent: "coral",
      },
      {
        id: "mysql-central",
        stepNumber: "04",
        title: {
          en: "Central MySQL & Analytics",
          id: "MySQL Pusat & Analitik",
        },
        subtitle: {
          en: "Pre-Aggregated Shift Store",
          id: "Penyimpanan Shift Pra-Agregasi",
        },
        badge: { en: "Dapper + SQL", id: "Dapper + SQL" },
        description: {
          en: "Receives 2-minute batch syncs (30s fast retry) and executes server-side shift-hour grouping for instant cross-area querying.",
          id: "Menerima sinkronisasi batch setiap 2 menit (coba ulang cepat 30 detik) dan menjalankan pengelompokan jam-shift di server untuk kueri lintas area instan.",
        },
        tech: ["MySQL / MariaDB", "Dapper", "Pre-Aggregation"],
        accent: "forest",
      },
      {
        id: "mtc-dashboard",
        stepNumber: "05",
        title: {
          en: "MTC Dashboard (mtc-app)",
          id: "MTC Dashboard (mtc-app)",
        },
        subtitle: {
          en: "8-Module Ops & TV Carousel",
          id: "Operasional 8 Modul & Karusel TV",
        },
        badge: { en: "WinForms UI", id: "UI WinForms" },
        description: {
          en: "Delivers real-time cutting output, breakdown queues, sparepart alerts, patrol checks, PM KPIs, Excel exports, and automated TV rotation.",
          id: "Menyajikan output pemotongan real-time, antrean kerusakan, peringatan suku cadang, pemeriksaan patroli, KPI PM, ekspor Excel, dan rotasi TV otomatis.",
        },
        tech: ["8 Ops Modules", "Offline Cache", "TV Auto-Switch"],
        accent: "ochre",
      },
    ],
    links: [],
    sketchNote: {
      en: "Flagship internship project — click through to inspect how mtc-logger feeds the 8-tab MTC Dashboard.",
      id: "Proyek magang unggulan — buka detailnya untuk melihat cara mtc-logger menyuplai MTC Dashboard 8 tab.",
    },
  },
  {
    slug: "localist",
    title: { en: "LocaList", id: "LocaList" },
    subtitle: {
      en: "Interactive Study-Spot & Cafe Discovery Web App",
      id: "Aplikasi Web Pencari Kafe & Tempat Belajar Interaktif",
    },
    category: "Fullstack Web",
    period: { en: "Mar 2025", id: "Mar 2025" },
    role: {
      en: "Backend & Fullstack Developer",
      id: "Backend & Fullstack Developer",
    },
    organization: "PENS MiniClass × E-Code (Team Rawrr)",
    featured: false,
    image: "/localist.png",
    hasPreviewImage: true,
    previewVariant: "screenshot",
    summary: {
      en: "Location-aware web app helping Surabaya students and remote workers discover study-friendly cafes, warkops, and coworking spaces with interactive map panning.",
      id: "Aplikasi web berbasis lokasi yang membantu mahasiswa dan pekerja jarak jauh di Surabaya menemukan kafe, warkop, dan ruang kerja ramah belajar lengkap dengan navigasi peta interaktif.",
    },
    problem: {
      en: "Students searching for reliable study spots across Surabaya often juggle scattered social media posts without unified filtering, ambience photos, or quick map navigation.",
      id: "Mahasiswa yang mencari tempat belajar nyaman di Surabaya sering kali harus menelusuri unggahan media sosial yang terpencar tanpa filter terpadu, foto suasana, atau navigasi peta cepat.",
    },
    solution: {
      en: "Built a fast Vue 3 + TypeScript discovery interface integrated with the HERE Maps JavaScript SDK, pairing a curated trending carousel with a searchable split-pane `/maps` explorer.",
      id: "Membangun antarmuka eksplorasi cepat dengan Vue 3 + TypeScript yang terintegrasi dengan HERE Maps JavaScript SDK, memadukan karusel tempat populer dengan halaman penjelajah `/maps`.",
    },
    engineeringHighlights: {
      en: [
        "Integrated HERE Maps JS SDK (`H.service.Platform`, `H.mapevents`) with click-to-pan marker synchronization (`setCenterMap`).",
        "Built live search filtering, a Recommendation view tab, and custom rating components (`StarsInput`) using `shadcn-vue` & `reka-ui` primitives.",
        "Delivered responsive multi-route navigation (`Index`, `Maps`, `About`, `Contact`) with Vite + TypeScript strictness.",
      ],
      id: [
        "Mengintegrasikan HERE Maps JS SDK (`H.service.Platform`, `H.mapevents`) dengan sinkronisasi penanda peta klik-untuk-geser (`setCenterMap`).",
        "Membangun penyaringan pencarian langsung, tab Rekomendasi, dan komponen rating kustom (`StarsInput`) menggunakan primitif `shadcn-vue` & `reka-ui`.",
        "Menyajikan navigasi multi-rute responsif (`Index`, `Maps`, `About`, `Contact`) dengan Vite + TypeScript ketat.",
      ],
    },
    techStack: [
      "Vue 3",
      "TypeScript",
      "Tailwind CSS",
      "shadcn-vue",
      "Vue Router",
      "HERE Maps SDK",
      "Vite",
    ],
    links: [
      {
        label: { en: "GitHub Repo", id: "Repositori GitHub" },
        url: "https://github.com/Msthfaa/LocalList",
        type: "github",
      },
    ],
    sketchNote: {
      en: "Born out of real Surabaya warkop & cafe hopping between campus sprints.",
      id: "Lahir dari kebiasaan berburu warkop & kafe di Surabaya di sela tugas kampus.",
    },
  },
  {
    slug: "my-perpus",
    title: { en: "MY PERPUS", id: "MY PERPUS" },
    subtitle: {
      en: "Role-Based Library System with Code-128 Barcodes & Camera Scanner",
      id: "Sistem Perpustakaan Berbasis Peran dengan Barcode Code-128 & Pemindai Kamera",
    },
    category: "Fullstack Web",
    period: { en: "Aug 2023", id: "Agu 2023" },
    role: { en: "Fullstack Developer", id: "Fullstack Developer" },
    organization: "SMKN 1 Surabaya",
    featured: false,
    image: "/perpus.png",
    hasPreviewImage: true,
    previewVariant: "screenshot",
    summary: {
      en: "Fullstack Laravel 10 school library circulation platform separating librarian and student workflows with automated barcode generation, webcam scanning, and email reminders.",
      id: "Platform sirkulasi perpustakaan sekolah fullstack Laravel 10 yang memisahkan alur pustakawan dan siswa dengan pembuatan barcode otomatis, pemindai webcam, dan pengingat email.",
    },
    problem: {
      en: "Manual paper-based book lending led to slow checkouts, unverified copy inventory, and missed return deadlines across physical school library shelves.",
      id: "Peminjaman buku manual berbasis kertas membuat proses peminjaman lambat, inventaris eksemplar sulit diverifikasi, dan tenggat pengembalian sering terlewat.",
    },
    solution: {
      en: "Architected a dual-role Laravel 10 system that mints unique Code-128 barcodes for every physical book copy, lets students self-borrow via webcam QR/barcode scanning, and triggers automated return reminders via Laravel Mail.",
      id: "Merancang sistem Laravel 10 dua peran yang mencetak barcode Code-128 unik untuk setiap eksemplar fisik buku, memungkinkan siswa meminjam mandiri lewat pemindai webcam, dan mengirim pengingat otomatis melalui Laravel Mail.",
    },
    engineeringHighlights: {
      en: [
        "Generated unique copy-level identifiers (`ChildBuku`) and downloadable Code-128 PNG barcodes with `picqer/php-barcode-generator`.",
        "Embedded live webcam barcode/QR scanning (`Html5QrcodeScanner`) for instant student borrowing with automatic due-date calculation.",
        "Implemented librarian return-approval workflows and scheduled/triggered return notification emails via Laravel Mail.",
      ],
      id: [
        "Menghasilkan pengenal unik per eksemplar (`ChildBuku`) dan barcode PNG Code-128 siap cetak dengan `picqer/php-barcode-generator`.",
        "Menyematkan pemindai barcode/QR webcam langsung (`Html5QrcodeScanner`) untuk peminjaman instan siswa beserta perhitungan tanggal jatuh tempo otomatis.",
        "Mengimplementasikan alur persetujuan pengembalian pustakawan dan notifikasi pengembalian otomatis melalui Laravel Mail.",
      ],
    },
    techStack: [
      "PHP 8",
      "Laravel 10",
      "MySQL",
      "Code-128 Barcode",
      "Html5QrcodeScanner",
      "Laravel Mail",
      "Vite",
    ],
    links: [
      {
        label: { en: "GitLab Repo", id: "Repositori GitLab" },
        url: "https://gitlab.com/Msthfaa/perpus",
        type: "gitlab",
      },
    ],
    sketchNote: {
      en: "Actual physical barcode labels + webcam checkout working in Laravel 10.",
      id: "Label barcode fisik nyata + peminjaman lewat webcam langsung di Laravel 10.",
    },
  },
  {
    slug: "digital-library-ultimate",
    title: {
      en: "Digital Library Ultimate",
      id: "Digital Library Ultimate",
    },
    subtitle: {
      en: "OOP PHP Library Platform & Live Sorting/Searching Visualizer",
      id: "Platform Perpustakaan PHP OOP & Visualizer Sorting/Searching Langsung",
    },
    category: "Systems & Backend",
    period: { en: "Jun 2025", id: "Jun 2025" },
    role: {
      en: "Backend & Algorithm Visualizer Developer",
      id: "Pengembang Backend & Visualizer Algoritma",
    },
    organization: "PENS Algorithms & Data Structures",
    featured: false,
    image: "/perpus.png",
    hasPreviewImage: false,
    previewVariant: "algorithm-visualizer",
    summary: {
      en: "Dual-purpose OOP PHP digital library and interactive Data Structures & Algorithms visualizer demonstrating Insertion Sort, Quick Sort, and Binary Search step by step.",
      id: "Perpustakaan digital PHP OOP sekaligus visualizer interaktif Struktur Data & Algoritma yang mendemonstrasikan Insertion Sort, Quick Sort, dan Binary Search langkah demi langkah.",
    },
    problem: {
      en: "Static textbook diagrams make it hard to connect classic sorting and searching algorithms with real database-backed collections and measurable runtime costs.",
      id: "Diagram buku teks yang statis membuat mahasiswa sulit menghubungkan algoritma pengurutan dan pencarian klasik dengan koleksi berbasis basis data nyata serta biaya eksekusinya.",
    },
    solution: {
      en: "Combined clean OOP PHP (`Book`, `LibrarySystem`, `Database` with mysqli prepared statements) and Chart.js collection analytics with animated DOM visualizers that highlight pivots, swaps, search boundaries, and exact comparison counts.",
      id: "Memadukan PHP OOP yang bersih (`Book`, `LibrarySystem`, `Database` dengan prepared statement mysqli) dan analitik Chart.js bersama visualizer DOM beranimasi yang menyorot pivot, pertukaran, batas pencarian, serta jumlah perbandingan.",
    },
    engineeringHighlights: {
      en: [
        "Built step-by-step animated visualizers for Insertion Sort, Quick Sort, and Binary Search with active/pivot/swapped/mid-point state highlights.",
        "Tracked and displayed live execution metrics: algorithm runtime (ms), visualization duration (s), comparison count, and swap count.",
        "Paired dual Card Grid & Visualization Table modes with Chart.js bar and doughnut collection analytics.",
      ],
      id: [
        "Membangun visualizer animasi langkah demi langkah untuk Insertion Sort, Quick Sort, dan Binary Search dengan sorotan status aktif, pivot, pertukaran, dan titik tengah.",
        "Melacak dan menampilkan metrik eksekusi langsung: waktu eksekusi algoritma (ms), durasi visualisasi (detik), jumlah perbandingan, dan jumlah pertukaran.",
        "Memadukan mode tampilan Card Grid & Visualization Table dengan grafik analitik batang dan donat Chart.js.",
      ],
    },
    techStack: ["OOP PHP", "MySQL", "Tailwind CSS", "Vanilla JS", "Chart.js"],
    links: [
      {
        label: { en: "GitHub Repo", id: "Repositori GitHub" },
        url: "https://github.com/Msthfaa/Digital_library",
        type: "github",
      },
    ],
    sketchNote: {
      en: "CS fundamentals brought to life — watch Quick Sort pivots & swaps in real time.",
      id: "Fundamental ilmu komputer jadi nyata — lihat pivot & swap Quick Sort secara langsung.",
    },
  },
  {
    slug: "sela",
    title: { en: "SELA", id: "SELA" },
    subtitle: {
      en: "Cross-Platform Mobile Application & Product UI",
      id: "Aplikasi Seluler Lintas Platform & UI Produk",
    },
    category: "UI/UX & Mobile",
    period: { en: "2025 – Ongoing", id: "2025 – Sekarang" },
    role: {
      en: "Mobile Developer & UI/UX Designer",
      id: "Mobile Developer & Desainer UI/UX",
    },
    featured: false,
    image: "/sela.png",
    hasPreviewImage: true,
    previewVariant: "screenshot",
    summary: {
      en: "Cross-platform mobile application crafted in Flutter and Dart from end-to-end Figma prototypes, emphasizing clean mobile ergonomics and consistent visual hierarchy.",
      id: "Aplikasi seluler lintas platform yang dibangun dengan Flutter dan Dart dari prototipe Figma menyeluruh, mengutamakan ergonomi seluler dan hierarki visual yang konsisten.",
    },
    problem: {
      en: "Translating multi-screen mobile journeys from static mockups into smooth, consistent cross-platform components without losing visual polish.",
      id: "Menerjemahkan alur multi-layar dari mockup statis menjadi komponen lintas platform yang mulus dan konsisten tanpa kehilangan detail visual.",
    },
    solution: {
      en: "Designed the component system and screen flows in Figma first, then implemented modular Flutter & Dart widgets with cohesive typography, spacing, and mobile navigation.",
      id: "Merancang sistem komponen dan alur layar di Figma terlebih dahulu, lalu mengimplementasikan widget Flutter & Dart modular dengan tipografi, jarak, dan navigasi seluler yang selaras.",
    },
    engineeringHighlights: {
      en: [
        "End-to-end product design from Figma wireframes to interactive mobile prototypes.",
        "Modular Flutter widget implementation focused on responsive layout consistency across screen sizes.",
        "Clean visual hierarchy tailored for effortless thumb-zone navigation on mobile devices.",
      ],
      id: [
        "Perancangan produk menyeluruh dari wireframe Figma hingga prototipe seluler interaktif.",
        "Implementasi widget Flutter modular yang berfokus pada konsistensi tata letak responsif di berbagai ukuran layar.",
        "Hierarki visual rapi yang dirancang untuk kenyamanan navigasi ibu jari di perangkat seluler.",
      ],
    },
    techStack: ["Flutter", "Dart", "Figma", "Mobile UI/UX"],
    links: [],
    sketchNote: {
      en: "Mobile craft — bridging Figma prototypes straight into Flutter widgets.",
      id: "Karya seluler — menjembatani prototipe Figma langsung menjadi widget Flutter.",
    },
  },
  {
    slug: "barrier-app",
    title: { en: "Barrier App", id: "Barrier App" },
    subtitle: {
      en: "Competition UI/UX & Generative AI Concept",
      id: "Konsep UI/UX Kompetisi & Generative AI",
    },
    category: "UI/UX & Mobile",
    period: { en: "Sep – Oct 2025", id: "Sep – Okt 2025" },
    role: { en: "UI/UX Designer", id: "Desainer UI/UX" },
    featured: false,
    image: "/barrier.png",
    hasPreviewImage: true,
    previewVariant: "screenshot",
    summary: {
      en: "Competition UI/UX product concept integrating Generative AI workflows into an approachable, high-clarity mobile experience designed in Figma.",
      id: "Konsep produk UI/UX kompetisi yang mengintegrasikan alur Generative AI ke dalam pengalaman seluler yang ramah dan mudah dipahami di Figma.",
    },
    problem: {
      en: "AI-assisted user flows frequently overwhelm everyday users with dense prompts and unintuitive feedback loops.",
      id: "Alur pengguna berbasis AI sering kali membingungkan pengguna awam dengan prompt yang padat dan umpan balik yang kurang intuitif.",
    },
    solution: {
      en: "Crafted an intuitive mobile interface and interactive Figma prototype that frames Generative AI assistance through structured, human-centered steps.",
      id: "Merancang antarmuka seluler yang intuitif dan prototipe Figma interaktif yang membingkai bantuan Generative AI melalui langkah-langkah terstruktur yang berpusat pada manusia.",
    },
    engineeringHighlights: {
      en: [
        "Structured problem framing, user journey mapping, and high-fidelity Figma prototyping under competition timelines.",
        "Designed AI interaction patterns that prioritize clarity, quick feedback, and minimal cognitive friction.",
        "Cohesive component library and visual storytelling built for competition pitch & user testing.",
      ],
      id: [
        "Perumusan masalah terstruktur, pemetaan perjalanan pengguna, dan prototipe Figma fidelitas tinggi di bawah tenggat kompetisi.",
        "Merancang pola interaksi AI yang mengutamakan kejelasan, umpan balik cepat, dan beban kognitif minimal.",
        "Pustaka komponen yang kohesif dan narasi visual untuk presentasi kompetisi serta pengujian pengguna.",
      ],
    },
    techStack: ["Figma", "UI/UX Design", "Interactive Prototyping", "GenAI Concept"],
    links: [],
    sketchNote: {
      en: "UI/UX competition entry exploring friendly, low-friction GenAI flows.",
      id: "Karya kompetisi UI/UX yang mengeksplorasi alur GenAI yang ramah pengguna.",
    },
  },
];

export const featuredProject: Project =
  projects.find((p) => p.featured) ?? projects[0];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

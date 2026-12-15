export type Locale = "en" | "id";

export interface Localized<T = string> {
  en: T;
  id: T;
}

/**
 * Picks the localized value for the active locale (`"en"` | `"id"`).
 */
export function t<T>(val: Localized<T>, locale: Locale): T {
  return val[locale];
}

export const pickLocale = t;

export interface UiCopy {
  common: {
    brandName: string;
    notesShort: string;
    notesOn: string;
    notesOff: string;
    notesToggleAria: string;
    languageToggleAria: string;
    switchToEn: string;
    switchToId: string;
  };
  navbar: {
    ariaLabel: string;
    mobileAriaLabel: string;
    cta: string;
    studioIndex: string;
    close: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  hero: {
    greetingBadge: string;
    subtitleParts: [string, string, string];
    scrollDown: string;
    scrollDownAria: string;
    mascotAlt: string;
  };
  about: {
    greeting: string;
    eyebrow: string;
    headingPrefix: string;
    headingAccent: string;
    directContact: string;
    openToWork: string;
    currentFocusLabel: string;
    languagesLabel: string;
    downloadCv: string;
    photoAlt: string;
  };
  resume: {
    ghostWord: string;
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    sketchNote: string;
    educationHeading: string;
    organizationsHeading: string;
    experienceEyebrow: string;
    experienceHeading: string;
    experienceNote: string;
    flagshipBadge: string;
    notePrefix: string;
    workingTraitsLabel: string;
    traits: string[];
  };
  skills: {
    eyebrow: string;
    headingPrefix: string;
    headingAccent: string;
    description: string;
    fieldNoteLabel: string;
    workflowLabel: string;
  };
  projects: {
    eyebrow: string;
    caseStudiesSuffix: string;
    headingPrefix: string;
    headingAccent: string;
    description: string;
    marginNote: string;
    flagshipBadge: string;
    sanitizedBadge: string;
    challengeLabel: string;
    solutionLabel: string;
    exploreCaseStudy: string;
    pipelineEyebrow: string;
    pipelineHeading: string;
    pipelineMarginNote: string;
    stagePrefix: string;
    moreBuildsHeading: string;
    showingLabel: string;
    ofLabel: string;
    additionalProjectsLabel: string;
    plusFlagshipNote: string;
    readCaseStudy: string;
    filterAriaLabel: string;
    categories: {
      All: string;
      "Systems & Backend": string;
      "Fullstack Web": string;
      "UI/UX & Mobile": string;
    };
  };
  projectDetail: {
    backToProjects: string;
    caseStudyPrefix: string;
    liveSketchDemo: string;
    problemBadge: string;
    problemHeading: string;
    solutionBadge: string;
    solutionHeading: string;
    pipelineEyebrow: string;
    pipelineHeading: string;
    pipelineNote: string;
    stepPrefix: string;
    highlightsHeading: string;
    techStackHeading: string;
    sourceLinksHeading: string;
    previousCaseStudy: string;
    nextCaseStudy: string;
    visualizer: {
      quickSort: string;
      insertionSort: string;
      binarySearch: string;
      play: string;
      pause: string;
      step: string;
      reset: string;
      pivotKey: string;
      activeSwap: string;
      sorted: string;
      stepLabel: string;
      targetLabel: string;
    };
  };
  achievements: {
    eyebrow: string;
    headingPrefix: string;
    headingAccent: string;
    marginNote: string;
    filterAriaLabel: string;
    inspectButton: string;
    prevButton: string;
    nextButton: string;
    closeModalAria: string;
    categories: {
      All: string;
      Competitions: string;
      "Leadership & Org": string;
      "Technical & AI": string;
    };
  };
  hobbies: {
    eyebrow: string;
    headingPrefix: string;
    headingAccent: string;
    marginNote: string;
  };
  footer: {
    headingPrefix: string;
    headingAccent: string;
    directEmailLabel: string;
    copy: string;
    copied: string;
    downloadCv: string;
    formHeading: string;
    formSubheading: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailError: string;
    messageLabel: string;
    messagePlaceholder: string;
    messageError: string;
    submitButton: string;
    draftReady: string;
    openMail: string;
    copyText: string;
    copiedShort: string;
    copyright: string;
    studioFooterNote: string;
    backToTop: string;
  };
}

export const uiCopy: Record<Locale, UiCopy> = {
  en: {
    common: {
      brandName: "Msthfaa",
      notesShort: "Notes",
      notesOn: "Notes On",
      notesOff: "Notes Off",
      notesToggleAria: "Toggle handwritten margin notes",
      languageToggleAria: "Switch language between English and Indonesian",
      switchToEn: "Switch to English",
      switchToId: "Ganti ke Bahasa Indonesia",
    },
    navbar: {
      ariaLabel: "Primary navigation",
      mobileAriaLabel: "Mobile navigation",
      cta: "Get in touch",
      studioIndex: "Studio Index",
      close: "Close",
      openMenuAria: "Open navigation menu",
      closeMenuAria: "Close navigation menu",
    },
    hero: {
      greetingBadge: "Hey, I'm Tyo",
      subtitleParts: ["Fullstack Developer", "UI/UX Designer", "Surabaya"],
      scrollDown: "Scroll down",
      scrollDownAria: "Scroll down to About section",
      mascotAlt:
        "Illustrated cartoon mascot of Musthofa Agung Distyawan wearing a dark navy hoodie",
    },
    about: {
      greeting: "_hey, I'm Tyo!",
      eyebrow: "About the Builder",
      headingPrefix: "Fullstack engineering",
      headingAccent: "meets tactile design.",
      directContact: "Direct Contact",
      openToWork: "Open to work",
      currentFocusLabel: "Current Focus",
      languagesLabel: "Languages",
      downloadCv: "Download CV",
      photoAlt:
        "Portrait of Musthofa Agung Distyawan in a dark navy hoodie",
    },
    resume: {
      ghostWord: "RESUME",
      eyebrow: "Background & Track Record",
      headingLine1: "Education &",
      headingLine2: "Experience",
      sketchNote: "from vocational code to factory telemetry",
      educationHeading: "Education",
      organizationsHeading: "Organizations & Leadership",
      experienceEyebrow: "Industry Experience",
      experienceHeading: "Shipped in Production",
      experienceNote: "2 internships · real shop-floor impact",
      flagshipBadge: "Flagship",
      notePrefix: "Note:",
      workingTraitsLabel: "Working Traits",
      traits: [
        "#OfflineFirst",
        "#SystemsThinking",
        "#EndToEndOwnership",
        "#RapidAdaptation",
      ],
    },
    skills: {
      eyebrow: "Tools & Craft",
      headingPrefix: "Studio",
      headingAccent: "Toolkit",
      description:
        "Grouped by how I ship work — from offline-capable factory services to interactive web interfaces. Select or hover any tile to inspect where it was used in production.",
      fieldNoteLabel: "field note",
      workflowLabel: "Libraries & Workflow",
    },
    projects: {
      eyebrow: "Selected Works",
      caseStudiesSuffix: "CASE STUDIES",
      headingPrefix: "Shipped",
      headingAccent: "Projects",
      description:
        "From offline-resilient industrial telemetry services running across 24/7 factory shifts to location-aware web apps, barcode library systems, and mobile UI prototypes.",
      marginNote:
        "Click any project to open its full engineering case study ↘",
      flagshipBadge: "Flagship Industrial Spotlight",
      sanitizedBadge: "Sanitized Production Showcase",
      challengeLabel: "Factory Challenge",
      solutionLabel: "Engineered Solution",
      exploreCaseStudy: "Explore Architecture Case Study",
      pipelineEyebrow: "Interactive System Pipeline",
      pipelineHeading: "Edge-to-Dashboard Data Flow",
      pipelineMarginNote:
        "Select any stage below to inspect how zero-loss sync works ↘",
      stagePrefix: "STAGE",
      moreBuildsHeading: "More Builds & Case Studies",
      showingLabel: "Showing",
      ofLabel: "of",
      additionalProjectsLabel: "additional projects",
      plusFlagshipNote: "(plus PT JAI flagship featured above)",
      readCaseStudy: "Read Case Study",
      filterAriaLabel: "Filter projects by category",
      categories: {
        All: "All",
        "Systems & Backend": "Systems & Backend",
        "Fullstack Web": "Fullstack Web",
        "UI/UX & Mobile": "UI/UX & Mobile",
      },
    },
    projectDetail: {
      backToProjects: "Back to Projects",
      caseStudyPrefix: "CASE STUDY",
      liveSketchDemo: "LIVE SKETCH DEMO",
      problemBadge: "01 · The Problem",
      problemHeading: "What Needed Solving",
      solutionBadge: "02 · The Solution",
      solutionHeading: "How It Was Engineered",
      pipelineEyebrow: "System Architecture",
      pipelineHeading: "End-to-End Telemetry Pipeline",
      pipelineNote:
        "5 stages from raw HMI files to 8-tab factory TVs ↘",
      stepPrefix: "STEP",
      highlightsHeading: "Engineering Highlights",
      techStackHeading: "Tech Stack",
      sourceLinksHeading: "Source & Links",
      previousCaseStudy: "Previous Case Study",
      nextCaseStudy: "Next Case Study",
      visualizer: {
        quickSort: "Quick Sort",
        insertionSort: "Insertion Sort",
        binarySearch: "Binary Search",
        play: "Play",
        pause: "Pause",
        step: "Step",
        reset: "Reset",
        pivotKey: "Pivot / Key",
        activeSwap: "Active / Swap",
        sorted: "Sorted",
        stepLabel: "Step",
        targetLabel: "Target",
      },
    },
    achievements: {
      eyebrow: "Credential Ledger",
      headingPrefix: "Certificates &",
      headingAccent: "Achievements",
      marginNote:
        "Curated high-signal credentials — click any row to inspect the scanned certificate.",
      filterAriaLabel: "Filter certificates by category",
      inspectButton: "Inspect Certificate",
      prevButton: "Prev",
      nextButton: "Next",
      closeModalAria: "Close certificate preview",
      categories: {
        All: "All",
        Competitions: "Competitions",
        "Leadership & Org": "Leadership & Org",
        "Technical & AI": "Technical & AI",
      },
    },
    hobbies: {
      eyebrow: "Off the Clock",
      headingPrefix: "Hobbies &",
      headingAccent: "Interests",
      marginNote:
        "Small habits & side sparks that feed back into my engineering.",
    },
    footer: {
      headingPrefix: "Let's build",
      headingAccent: "something",
      directEmailLabel: "Direct Email",
      copy: "Copy",
      copied: "Copied!",
      downloadCv: "Download CV",
      formHeading: "Send a Quick Note",
      formSubheading:
        "Validates locally and opens a pre-filled email draft to Tyo.",
      nameLabel: "Your Name",
      namePlaceholder: "Alex Pratama",
      nameError: "Please share your name (at least 2 characters).",
      emailLabel: "Your Email",
      emailPlaceholder: "alex@company.com",
      emailError: "Please enter a valid email address.",
      messageLabel: "Project or Idea",
      messagePlaceholder:
        "Tell me a bit about what we could build together...",
      messageError: "Please add a short note (at least 10 characters).",
      submitButton: "Compose Email Draft",
      draftReady:
        "Draft ready for your email app. Didn't open automatically?",
      openMail: "Open Mail",
      copyText: "Copy Text",
      copiedShort: "Copied",
      copyright: "© 2026 Msthfaa — Musthofa Agung Distyawan",
      studioFooterNote: "Annotated Studio Sketchbook · Surabaya",
      backToTop: "Back to top",
    },
  },
  id: {
    common: {
      brandName: "Msthfaa",
      notesShort: "Catatan",
      notesOn: "Catatan Aktif",
      notesOff: "Catatan Nonaktif",
      notesToggleAria: "Tampilkan atau sembunyikan catatan margin tulisan tangan",
      languageToggleAria: "Ganti bahasa antara Inggris dan Indonesia",
      switchToEn: "Ganti ke Bahasa Inggris",
      switchToId: "Ganti ke Bahasa Indonesia",
    },
    navbar: {
      ariaLabel: "Navigasi utama",
      mobileAriaLabel: "Navigasi seluler",
      cta: "Hubungi Saya",
      studioIndex: "Indeks Studio",
      close: "Tutup",
      openMenuAria: "Buka menu navigasi",
      closeMenuAria: "Tutup menu navigasi",
    },
    hero: {
      greetingBadge: "Halo, aku Tyo",
      subtitleParts: ["Fullstack Developer", "Desainer UI/UX", "Surabaya"],
      scrollDown: "Gulir ke bawah",
      scrollDownAria: "Gulir ke bagian Tentang Saya",
      mascotAlt:
        "Ilustrasi maskot kartun Musthofa Agung Distyawan mengenakan hoodie biru tua",
    },
    about: {
      greeting: "_halo, aku Tyo!",
      eyebrow: "Tentang Saya",
      headingPrefix: "Rekayasa fullstack",
      headingAccent: "bertemu desain taktil.",
      directContact: "Kontak Langsung",
      openToWork: "Siap berkolaborasi",
      currentFocusLabel: "Fokus Saat Ini",
      languagesLabel: "Bahasa",
      downloadCv: "Unduh CV",
      photoAlt:
        "Foto potret Musthofa Agung Distyawan mengenakan hoodie biru tua",
    },
    resume: {
      ghostWord: "RESUME",
      eyebrow: "Latar Belakang & Rekam Jejak",
      headingLine1: "Pendidikan &",
      headingLine2: "Pengalaman",
      sketchNote: "dari kode kejuruan hingga telemetri pabrik",
      educationHeading: "Pendidikan",
      organizationsHeading: "Organisasi & Kepemimpinan",
      experienceEyebrow: "Pengalaman Industri",
      experienceHeading: "Dirilis di Produksi",
      experienceNote: "2 pengalaman magang · dampak nyata di lapangan",
      flagshipBadge: "Unggulan",
      notePrefix: "Catatan:",
      workingTraitsLabel: "Karakter Kerja",
      traits: [
        "#OfflineFirst",
        "#BerpikirSistem",
        "#TanggungJawabPenuh",
        "#AdaptasiCepat",
      ],
    },
    skills: {
      eyebrow: "Alat & Keahlian",
      headingPrefix: "Perangkat",
      headingAccent: "Studio",
      description:
        "Dikelompokkan berdasarkan cara saya membangun sistem — dari layanan pabrik tahan offline hingga antarmuka web interaktif. Pilih atau arahkan kursor ke ubin untuk melihat penggunaannya di proyek nyata.",
      fieldNoteLabel: "catatan lapangan",
      workflowLabel: "Pustaka & Alur Kerja",
    },
    projects: {
      eyebrow: "Karya Pilihan",
      caseStudiesSuffix: "STUDI KASUS",
      headingPrefix: "Proyek",
      headingAccent: "Terwujud",
      description:
        "Mulai dari layanan telemetri industri tahan gangguan jaringan di lantai pabrik 24/7 hingga aplikasi web berbasis lokasi, sistem perpustakaan barcode, dan prototipe UI seluler.",
      marginNote:
        "Klik proyek mana saja untuk membuka studi kasus rekayasa lengkapnya ↘",
      flagshipBadge: "Sorotan Industri Unggulan",
      sanitizedBadge: "Tampilan Produksi Tersanitasi",
      challengeLabel: "Tantangan Pabrik",
      solutionLabel: "Solusi Rekayasa",
      exploreCaseStudy: "Jelajahi Studi Kasus Arsitektur",
      pipelineEyebrow: "Alur Sistem Interaktif",
      pipelineHeading: "Aliran Data Edge ke Dashboard",
      pipelineMarginNote:
        "Pilih tahap di bawah untuk melihat cara kerja sinkronisasi tanpa kehilangan data ↘",
      stagePrefix: "TAHAP",
      moreBuildsHeading: "Karya & Studi Kasus Lainnya",
      showingLabel: "Menampilkan",
      ofLabel: "dari",
      additionalProjectsLabel: "proyek lainnya",
      plusFlagshipNote: "(ditambah proyek unggulan PT JAI di atas)",
      readCaseStudy: "Baca Studi Kasus",
      filterAriaLabel: "Saring proyek berdasarkan kategori",
      categories: {
        All: "Semua",
        "Systems & Backend": "Sistem & Backend",
        "Fullstack Web": "Web Fullstack",
        "UI/UX & Mobile": "UI/UX & Seluler",
      },
    },
    projectDetail: {
      backToProjects: "Kembali ke Proyek",
      caseStudyPrefix: "STUDI KASUS",
      liveSketchDemo: "DEMO SKETSA INTERAKTIF",
      problemBadge: "01 · Masalah",
      problemHeading: "Tantangan yang Diselesaikan",
      solutionBadge: "02 · Solusi",
      solutionHeading: "Cara Sistem Dirancang",
      pipelineEyebrow: "Arsitektur Sistem",
      pipelineHeading: "Pipeline Telemetri End-to-End",
      pipelineNote:
        "5 tahap dari file HMI mentah ke TV pemantauan pabrik 8-tab ↘",
      stepPrefix: "LANGKAH",
      highlightsHeading: "Sorotan Rekayasa",
      techStackHeading: "Teknologi",
      sourceLinksHeading: "Kode & Tautan",
      previousCaseStudy: "Studi Kasus Sebelumnya",
      nextCaseStudy: "Studi Kasus Berikutnya",
      visualizer: {
        quickSort: "Quick Sort",
        insertionSort: "Insertion Sort",
        binarySearch: "Binary Search",
        play: "Putar",
        pause: "Jeda",
        step: "Langkah",
        reset: "Atur Ulang",
        pivotKey: "Pivot / Kunci",
        activeSwap: "Aktif / Tukar",
        sorted: "Terurut",
        stepLabel: "Langkah",
        targetLabel: "Target",
      },
    },
    achievements: {
      eyebrow: "Catatan Kredensial",
      headingPrefix: "Sertifikat &",
      headingAccent: "Pencapaian",
      marginNote:
        "Kredensial pilihan bernilai tinggi — klik baris mana saja untuk melihat pratinjau sertifikat.",
      filterAriaLabel: "Saring sertifikat berdasarkan kategori",
      inspectButton: "Lihat Sertifikat",
      prevButton: "Sebelumnya",
      nextButton: "Berikutnya",
      closeModalAria: "Tutup pratinjau sertifikat",
      categories: {
        All: "Semua",
        Competitions: "Kompetisi",
        "Leadership & Org": "Kepemimpinan & Org",
        "Technical & AI": "Teknis & AI",
      },
    },
    hobbies: {
      eyebrow: "Di Luar Jam Ngoding",
      headingPrefix: "Hobi &",
      headingAccent: "Minat",
      marginNote:
        "Kebiasaan kecil dan inspirasi sampingan yang memperkaya cara saya berkarya.",
    },
    footer: {
      headingPrefix: "Mari bangun",
      headingAccent: "sesuatu",
      directEmailLabel: "Email Langsung",
      copy: "Salin",
      copied: "Tersalin!",
      downloadCv: "Unduh CV",
      formHeading: "Kirim Pesan Singkat",
      formSubheading:
        "Tervalidasi langsung di browser dan membuka draf email siap kirim ke Tyo.",
      nameLabel: "Nama Anda",
      namePlaceholder: "Alex Pratama",
      nameError: "Mohon isi nama Anda (minimal 2 karakter).",
      emailLabel: "Email Anda",
      emailPlaceholder: "alex@perusahaan.com",
      emailError: "Mohon masukkan alamat email yang valid.",
      messageLabel: "Proyek atau Ide",
      messagePlaceholder:
        "Ceritakan sedikit tentang apa yang ingin kita bangun bersama...",
      messageError: "Mohon tulis pesan singkat (minimal 10 karakter).",
      submitButton: "Buat Draf Email",
      draftReady:
        "Draf siap di aplikasi email Anda. Tidak terbuka otomatis?",
      openMail: "Buka Email",
      copyText: "Salin Teks",
      copiedShort: "Tersalin",
      copyright: "© 2026 Msthfaa — Musthofa Agung Distyawan",
      studioFooterNote: "Buku Sketsa Studio · Surabaya",
      backToTop: "Kembali ke atas",
    },
  },
};

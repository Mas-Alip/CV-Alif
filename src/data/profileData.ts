export type Language = 'id' | 'en';

export type ProjectCategory = 'all' | 'web' | 'automation' | 'iot';

export interface BilingualText {
  id: string;
  en: string;
}

export interface MetricItem {
  id: string;
  value: number;
  suffix: string;
  label: BilingualText;
  detail: BilingualText;
}

export interface ExperienceItem {
  id: string;
  code: string;
  role: BilingualText;
  organization: BilingualText;
  locations: string;
  period: BilingualText;
  summary: BilingualText;
  highlights: {
    id: string[];
    en: string[];
  };
  tools: string[];
}

export interface ProjectItem {
  id: string;
  code: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  architectureHighlights: {
    id: string[];
    en: string[];
  };
  impactMetric: BilingualText;
  stack: string[];
  image: string;
  liveDemoUrl?: string;
  repoUrl?: string;
  spanWide?: boolean;
}

export interface SkillPillar {
  id: string;
  code: string;
  title: BilingualText;
  subtitle: BilingualText;
  accent: 'emerald' | 'cyan';
  skills: {
    name: BilingualText;
    level: BilingualText;
  }[];
}

export interface EducationItem {
  id: string;
  code: string;
  institution: string;
  program: BilingualText;
  focus: BilingualText;
  period: string;
  highlights: {
    id: string[];
    en: string[];
  };
}

/**
 * Pusat konfigurasi data profil Alif Adji.
 * Perbarui email, nomor WhatsApp, tautan sosial media, pengalaman, dan daftar proyek langsung di file ini.
 */
export const PROFILE_DATA = {
  monogram: 'AA.',
  fullName: 'Alif Adji',
  headline: 'Administration & Financial Reconciliation Specialist | Workflow Automation & Web/IoT Builder',
  location: 'Pemalang, Jawa Tengah, Indonesia',
  availability: {
    id: 'Siap untuk Peluang Profesional & Kolaborasi Proyek',
    en: 'Available for Professional Opportunities & Project Collaboration',
  },
  availabilityShort: {
    id: 'Tersedia untuk Kolaborasi',
    en: 'Open to Collaboration',
  },
  heroImage: '/src/assets/images/hero_executive_workspace_1796876069403.jpg',
  contact: {
    email: 'alifadji135@gmail.com',
    // Perbarui nomor WhatsApp aktif Anda di dua field di bawah ini sebelum deploy publik:
    whatsappDisplay: '+62 812-0000-0000',
    whatsappNumber: '6281200000000',
    githubUrl: 'https://github.com/Mas-Alip',
    githubHandle: 'github.com/Mas-Alip',
  },
  nav: {
    about: { id: 'Tentang', en: 'About' },
    experience: { id: 'Pengalaman', en: 'Experience' },
    projects: { id: 'Proyek Unggulan', en: 'Projects' },
    skills: { id: 'Keahlian', en: 'Skills' },
    contact: { id: 'Kontak', en: 'Contact' },
    downloadCv: { id: 'Unduh CV / Cetak PDF', en: 'Download CV / Print PDF' },
  },
  hero: {
    titlePrefix: {
      id: 'Presisi Administrasi Keuangan,',
      en: 'Precision in Financial Reconciliation,',
    },
    titleHighlight: {
      id: 'Diperkuat Otomasi Digital & IoT',
      en: 'Elevated by Automation & IoT',
    },
    summary: {
      id: 'Menggabungkan ketelitian operasional rekonsiliasi perbankan AR/AP dan analisis kredit OJK dengan kemampuan membangun alat otomatisasi kerja (Excel VBA, aplikasi web modern, hingga prototipe mikrokontroler ESP32). Berfokus pada eliminasi kesalahan manual dan percepatan pelaporan lintas cabang.',
      en: 'Combining operational precision in AR/AP bank reconciliation and OJK credit analysis with hands-on capability to build digital workflow automation—from Excel VBA parsers and modern React web apps to ESP32 IoT prototypes. Focused on eliminating manual bottlenecks and accelerating multi-branch reporting.',
    },
    primaryCta: {
      id: 'Lihat Proyek Nyata',
      en: 'Explore Featured Work',
    },
    secondaryCta: {
      id: 'Hubungi Saya',
      en: 'Get in Touch',
    },
    workspaceCaption: {
      id: 'Operasional Keuangan · Otomasi Alur Kerja · Rekayasa IoT',
      en: 'Financial Operations · Workflow Automation · IoT Engineering',
    },
  },
  metrics: [
    {
      id: 'branches',
      value: 3,
      suffix: ' Wilayah',
      label: {
        id: 'Cakupan Rekonsiliasi Cabang',
        en: 'Multi-Branch Reconciliation',
      },
      detail: {
        id: 'Pemalang, Kajen, dan Pekalongan',
        en: 'Pemalang, Kajen, and Pekalongan',
      },
    },
    {
      id: 'projects',
      value: 4,
      suffix: '+ Solusi',
      label: {
        id: 'Proyek Web, VBA & IoT',
        en: 'Web, VBA & IoT Solutions',
      },
      detail: {
        id: 'Dari parser kredit hingga ESP32',
        en: 'From credit parsers to ESP32 nodes',
      },
    },
    {
      id: 'notices',
      value: 100,
      suffix: '% Terstruktur',
      label: {
        id: 'Alur Audit & Dokumen SP 1–3',
        en: 'Audit & SP 1–3 Automation',
      },
      detail: {
        id: 'Verifikasi mutasi BCA Bisnis & BRV',
        en: 'BCA Bisnis & BRV verification flow',
      },
    },
  ] as MetricItem[],
  sections: {
    experience: {
      kicker: { id: 'Rekam Jejak Operasional', en: 'Operational Track Record' },
      title: { id: 'Pengalaman Profesional', en: 'Professional Experience' },
      subtitle: {
        id: 'Eksekusi administrasi keuangan harian yang dipadukan dengan rekayasa alat bantu untuk memangkas waktu proses manual.',
        en: 'Daily financial administration executed alongside custom tooling engineered to cut manual processing cycles.',
      },
    },
    projects: {
      kicker: { id: 'Karya Terpilih', en: 'Selected Works' },
      title: { id: 'Proyek Unggulan', en: 'Featured Projects' },
      subtitle: {
        id: 'Solusi nyata di bidang pengembangan web real-time, otomatisasi rekonsiliasi perkantoran, dan perangkat keras IoT.',
        en: 'Production solutions spanning real-time web applications, office financial automation, and IoT hardware prototypes.',
      },
      filters: {
        all: { id: 'Semua', en: 'All' },
        web: { id: 'Web & App', en: 'Web & App' },
        automation: { id: 'Otomasi Kantor', en: 'Office Automation' },
        iot: { id: 'Hardware IoT', en: 'IoT Hardware' },
      },
      liveDemoLabel: { id: 'Buka Live Demo', en: 'Open Live Demo' },
      detailsLabel: { id: 'Detail Arsitektur', en: 'Architecture Details' },
      closeLabel: { id: 'Tutup', en: 'Close' },
    },
    skills: {
      kicker: { id: 'Kompetensi Inti', en: 'Core Capabilities' },
      title: { id: 'Keahlian & Tech Stack', en: 'Skills & Tech Stack' },
      subtitle: {
        id: 'Tiga pilar keahlian yang saling melengkapi antara tata kelola keuangan, pengembangan perangkat lunak, dan integrasi sensor fisik.',
        en: 'Three complementary pillars uniting financial governance, software engineering, and physical sensor integration.',
      },
    },
    education: {
      kicker: { id: 'Fondasi Akademik', en: 'Academic Foundation' },
      title: { id: 'Pendidikan & Pengembangan Akademik', en: 'Education & Academic Development' },
    },
    contact: {
      kicker: { id: 'Kolaborasi & Rekrutmen', en: 'Collaboration & Hiring' },
      title: { id: 'Mari Terhubung', en: "Let's Connect" },
      subtitle: {
        id: 'Terbuka untuk posisi Administration & Financial Reconciliation, Workflow Automation Specialist, maupun kolaborasi pengembangan aplikasi Web dan IoT.',
        en: 'Open to Administration & Financial Reconciliation roles, Workflow Automation Specialist opportunities, and Web/IoT project collaborations.',
      },
      copyEmail: { id: 'Salin Email', en: 'Copy Email' },
      copyWhatsapp: { id: 'Salin WhatsApp', en: 'Copy WhatsApp' },
      openGithub: { id: 'Kunjungi GitHub', en: 'Visit GitHub' },
      printCv: { id: 'Cetak / Simpan PDF', en: 'Print / Save PDF' },
    },
  },
  experiences: [
    {
      id: 'exp-ar-ap',
      code: 'EXP-01',
      role: {
        id: 'Admin AR/AP & Financial Reconciliation',
        en: 'AR/AP Admin & Financial Reconciliation Specialist',
      },
      organization: {
        id: 'Operasional Pembiayaan & Posko Cabang',
        en: 'Multi-Branch Financing Operations',
      },
      locations: 'Pemalang · Kajen · Pekalongan',
      period: {
        id: 'Operasional Lintas Posko',
        en: 'Multi-Branch Operations',
      },
      summary: {
        id: 'Bertanggung jawab atas integritas pencatatan kas masuk-keluar, verifikasi mutasi bank harian, analisis kelayakan kredit debitur, dan otomatisasi dokumen penagihan di tiga wilayah operasional.',
        en: 'Accountable for cash-in/cash-out ledger integrity, daily bank mutation verification, debtor creditworthiness analysis, and automated collection documentation across three regional hubs.',
      },
      highlights: {
        id: [
          'Mengelola verifikasi mutasi rekening harian (BCA Bisnis), rekonsiliasi laporan harian (Rekonsel Harian), serta penyusunan Bank Receipt Voucher (BRV) lintas cabang posko Pemalang, Kajen, dan Pekalongan.',
          'Melakukan evaluasi kelayakan kredit nasabah melalui analisis laporan SLIK & IDEB OJK, sekaligus membangun parser otomatis file .txt IDEB ke format Excel terstruktur untuk pelaporan cepat ke tim pemasaran.',
          'Mengotomatiskan alur administratif penagihan (pembuatan Surat Peringatan SP 1–3 berbasis mail merge terintegrasi) dan rekonsiliasi kas setoran kolektor secara akurat.',
        ],
        en: [
          'Managed daily bank account mutation verification (BCA Bisnis), daily financial reconciliation (Rekonsel Harian), and Bank Receipt Voucher (BRV) compilation across Pemalang, Kajen, and Pekalongan branch hubs.',
          'Evaluated customer creditworthiness using OJK SLIK & IDEB reports while engineering an automated .txt IDEB parser into formatted Excel workbooks for rapid marketing team review.',
          'Automated collection administration workflows—generating integrated mail-merge Warning Letters (SP 1–3)—and reconciled daily collector cash remittances with zero discrepancy.',
        ],
      },
      tools: ['BCA Bisnis', 'Rekonsel & BRV', 'SLIK / IDEB OJK', 'Excel VBA Macro', 'Mail Merge SP 1–3'],
    },
  ] as ExperienceItem[],
  projects: [
    {
      id: 'prj-typing-race',
      code: 'PRJ-01',
      category: 'web',
      categoryLabel: { id: 'Web & App', en: 'Web & App' },
      title: {
        id: 'Lomba Ketik Satwa',
        en: 'Lomba Ketik Satwa',
      },
      subtitle: {
        id: 'Game Balapan Mengetik Online Multipemain Real-Time',
        en: 'Real-Time Multiplayer Typing Race Web Game',
      },
      description: {
        id: 'Aplikasi game balapan mengetik online multipemain real-time yang dibangun dengan React, TypeScript, Canvas2D, Google Authentication, dan Firebase Firestore lengkap dengan aturan keamanan ketat untuk sinkronisasi progres antar pemain.',
        en: 'A real-time multiplayer typing race game built with React, TypeScript, Canvas2D, Google Authentication, and Firebase Firestore backed by strict security rules for live player race synchronization.',
      },
      architectureHighlights: {
        id: [
          'Render lintasan balap satwa 60fps menggunakan HTML5 Canvas2D dengan sinkronisasi posisi WPM secara real-time.',
          'Autentikasi Google dan manajemen ruang balapan berbasis Firebase Firestore dengan validasi aturan keamanan.',
          'Arsitektur TypeScript modular yang siap dijalankan langsung di GitHub Pages.',
        ],
        en: [
          'Smooth 60fps animal race track rendering powered by HTML5 Canvas2D with live WPM progress synchronization.',
          'Google Authentication and race lobby state powered by Firebase Firestore with hardened security rules.',
          'Modular TypeScript architecture deployed cleanly as a live interactive web app.',
        ],
      },
      impactMetric: {
        id: 'Live di GitHub Pages · Sinkronisasi Firestore Real-Time',
        en: 'Live on GitHub Pages · Real-Time Firestore Sync',
      },
      stack: ['React', 'TypeScript', 'Canvas2D', 'Google Auth', 'Firebase Firestore'],
      image: '/src/assets/images/project_typing_race_1796876069187.jpg',
      liveDemoUrl: 'https://mas-alip.github.io/Lomba-Mengetik/',
      spanWide: true,
    },
    {
      id: 'prj-iot-occupancy',
      code: 'PRJ-02',
      category: 'iot',
      categoryLabel: { id: 'Hardware IoT', en: 'IoT Hardware' },
      title: {
        id: 'Sistem Monitoring Okupansi Ruangan Berbasis IoT',
        en: 'IoT Multi-Room Classroom Occupancy Monitor',
      },
      subtitle: {
        id: 'Pemantauan Kelas Multi-Ruangan J101–J104 & Check-In QR',
        en: 'J101–J104 Smart Room Telemetry & QR Check-In Dashboard',
      },
      description: {
        id: 'Prototipe pemantauan okupansi kelas multi-ruangan (J101–J104) menggunakan mikrokontroler ESP32, sensor PIR, sensor ultrasonik HC-SR04, layar LCD, integrasi Firebase Realtime Database, serta web dashboard dengan fitur check-in QR code.',
        en: 'Multi-room classroom occupancy prototype (J101–J104) powered by ESP32 microcontrollers, PIR motion sensors, HC-SR04 ultrasonic sensors, LCD readouts, Firebase Realtime Database sync, and a QR code check-in web dashboard.',
      },
      architectureHighlights: {
        id: [
          'Kombinasi sensor PIR dan ultrasonik HC-SR04 pada node ESP32 untuk mendeteksi keberadaan dan lalu-lintas ruangan secara presisi.',
          'Tampilan status lokal pada modul LCD sekaligus streaming status ke Firebase Realtime Database.',
          'Web dashboard terintegrasi untuk pemantauan status ruang J101–J104 dan verifikasi check-in QR code.',
        ],
        en: [
          'Dual-sensor fusion (PIR + HC-SR04 ultrasonic) on ESP32 nodes for reliable presence and entry detection.',
          'Local LCD status display paired with sub-second telemetry updates to Firebase Realtime Database.',
          'Integrated web dashboard displaying live J101–J104 room availability with QR code check-in verification.',
        ],
      },
      impactMetric: {
        id: '4 Ruangan Terhubung (J101–J104) · Sinkronisasi Realtime',
        en: '4 Connected Rooms (J101–J104) · Realtime Telemetry',
      },
      stack: ['ESP32', 'PIR & HC-SR04', 'LCD Display', 'Firebase RTDB', 'QR Check-In Web'],
      image: '/src/assets/images/project_iot_occupancy_1796876070063.jpg',
    },
    {
      id: 'prj-slik-reconciliation',
      code: 'PRJ-03',
      category: 'automation',
      categoryLabel: { id: 'Otomasi Kantor', en: 'Office Automation' },
      title: {
        id: 'Sistem Otomasi Rekonsiliasi & Parser Kredit SLIK/IDEB',
        en: 'Reconciliation Automation & SLIK/IDEB Credit Parser',
      },
      subtitle: {
        id: 'Excel VBA Macro, Cross-Sheet Lookup & Asisten AR/AP',
        en: 'Excel VBA Macro, Cross-Sheet Lookup & AR/AP Desktop Assistant',
      },
      description: {
        id: 'Solusi otomatisasi berbasis Excel VBA Macro, cross-sheet lookup, dan konsep aplikasi desktop asisten AR/AP untuk memangkas waktu pencocokan mutasi bank harian serta klasifikasi kolektibilitas debitur dari file teks mentah IDEB OJK.',
        en: 'Workflow automation built with Excel VBA Macros, cross-sheet lookup engines, and a desktop AR/AP assistant concept designed to slash daily bank mutation matching time and automate OJK IDEB collectibility classification.',
      },
      architectureHighlights: {
        id: [
          'Parser otomatis mengubah berkas mentah .txt IDEB OJK menjadi tabel Excel terformat siap evaluasi kredit.',
          'Mesin cross-sheet lookup mencocokkan mutasi BCA Bisnis dengan catatan Rekonsel & BRV lintas cabang secara konsisten.',
          'Terintegrasi dengan template Mail Merge untuk penerbitan Surat Peringatan (SP 1–3) yang bebas salah ketik.',
        ],
        en: [
          'Automated text parser converts raw OJK IDEB .txt files into structured, presentation-ready Excel credit summaries.',
          'Cross-sheet matching logic aligns BCA Bisnis bank statements with multi-branch Rekonsel & BRV records.',
          'Connected to integrated Mail Merge templates for fast, error-free Warning Letter (SP 1–3) generation.',
        ],
      },
      impactMetric: {
        id: 'Percepatan Parsing IDEB .txt & Rekonsiliasi Mutasi Harian',
        en: 'Rapid IDEB .txt Parsing & Daily Statement Matching',
      },
      stack: ['Excel VBA Macro', 'Cross-Sheet Lookup', 'IDEB .txt Parser', 'Mail Merge', 'AR/AP Workflow'],
      image: '/src/assets/images/project_slik_reconciliation_1796876069744.jpg',
    },
    {
      id: 'prj-smart-lighting',
      code: 'PRJ-04',
      category: 'iot',
      categoryLabel: { id: 'Hardware IoT', en: 'IoT Hardware' },
      title: {
        id: 'Otomasi Pencahayaan Kamar Pintar',
        en: 'Smart Room Lighting Automation',
      },
      subtitle: {
        id: 'Kendali Lampu Otomatis ESP32 Berbasis Gerak & Suara',
        en: 'ESP32 Motion & Acoustic-Triggered Energy-Saving Lighting',
      },
      description: {
        id: 'Sistem kendali pencahayaan ruangan otomatis berbasis mikrokontroler ESP32 dengan kombinasi sensor gerak dan sensor suara/tepukan yang dirancang untuk efisiensi konsumsi energi listrik harian.',
        en: 'Automated indoor lighting control system built on an ESP32 microcontroller combining motion detection and clap/sound sensors engineered for practical daily energy efficiency.',
      },
      architectureHighlights: {
        id: [
          'Logika debouncing sinyal sensor suara/tepukan pada ESP32 untuk mencegah pemicuan palsu dari kebisingan sekitar.',
          'Mode otomatis berbasis sensor gerak dengan timer pemadaman cerdas saat ruangan kosong.',
          'Rangkaian relay terisolasi yang ringkas dan aman untuk penggunaan perangkat listrik rumah tangga harian.',
        ],
        en: [
          'Signal debouncing algorithm on ESP32 for clap/sound triggers to prevent false activations from ambient noise.',
          'Occupancy-aware motion automation with configurable idle shutoff timer to eliminate wasted power.',
          'Compact, isolated relay switching architecture tailored for reliable everyday residential deployment.',
        ],
      },
      impactMetric: {
        id: 'Efisiensi Energi Harian · Respons Kendali Dual-Sensor',
        en: 'Daily Energy Efficiency · Dual-Sensor Triggering',
      },
      stack: ['ESP32', 'Motion Sensor', 'Sound / Clap Sensor', 'Relay Control', 'C++ / Arduino'],
      image: '/src/assets/images/project_smart_lighting_1796876069598.jpg',
    },
  ] as ProjectItem[],
  skillPillars: [
    {
      id: 'pillar-finance',
      code: '01',
      title: {
        id: 'Administrasi & Keuangan',
        en: 'Administration & Finance',
      },
      subtitle: {
        id: 'Tata kelola kas, rekonsiliasi bank, dan analisis risiko kredit',
        en: 'Cash governance, bank reconciliation, and credit risk evaluation',
      },
      accent: 'emerald',
      skills: [
        {
          name: { id: 'Rekonsiliasi Bank (BCA Bisnis)', en: 'Bank Reconciliation (BCA Bisnis)' },
          level: { id: 'Mutasi Harian & Rekonsel', en: 'Daily Statements & Rekonsel' },
        },
        {
          name: { id: 'AR/AP Management', en: 'AR/AP Management' },
          level: { id: 'Piutang, Hutang & Kas Kolektor', en: 'Receivables, Payables & Cash' },
        },
        {
          name: { id: 'Bank Receipt Voucher (BRV)', en: 'Bank Receipt Voucher (BRV)' },
          level: { id: 'Konsolidasi Lintas Posko', en: 'Multi-Branch Consolidation' },
        },
        {
          name: { id: 'Analisis Kredit SLIK & IDEB OJK', en: 'SLIK & IDEB OJK Credit Analysis' },
          level: { id: 'Evaluasi Kolektibilitas', en: 'Collectibility Assessment' },
        },
        {
          name: { id: 'Audit Data Angsuran', en: 'Installment Data Auditing' },
          level: { id: 'Validasi & Administrasi SP 1–3', en: 'Validation & SP 1–3 Issuance' },
        },
      ],
    },
    {
      id: 'pillar-web',
      code: '02',
      title: {
        id: 'Web Development & Otomasi',
        en: 'Web Development & Automation',
      },
      subtitle: {
        id: 'Pengembangan aplikasi web modern dan efisiensi operasional kantor',
        en: 'Modern web engineering and office workflow automation',
      },
      accent: 'cyan',
      skills: [
        {
          name: { id: 'React 19 & TypeScript', en: 'React 19 & TypeScript' },
          level: { id: 'UI Interaktif & Canvas2D', en: 'Interactive UI & Canvas2D' },
        },
        {
          name: { id: 'Tailwind CSS', en: 'Tailwind CSS' },
          level: { id: 'Sistem Desain Responsif', en: 'Responsive Design Systems' },
        },
        {
          name: { id: 'Firebase (Auth & Firestore)', en: 'Firebase (Auth & Firestore)' },
          level: { id: 'Sinkronisasi & Security Rules', en: 'Realtime Sync & Security Rules' },
        },
        {
          name: { id: 'Excel VBA Macro', en: 'Excel VBA Macro' },
          level: { id: 'Parser .txt IDEB & Lookup', en: 'IDEB .txt Parser & Lookup' },
        },
        {
          name: { id: 'Mail Merge & GitHub Actions CI/CD', en: 'Mail Merge & GitHub Actions CI/CD' },
          level: { id: 'Otomasi Dokumen & Deploy', en: 'Document & Deploy Automation' },
        },
      ],
    },
    {
      id: 'pillar-iot',
      code: '03',
      title: {
        id: 'Mikrokontroler & IoT',
        en: 'Microcontrollers & IoT',
      },
      subtitle: {
        id: 'Integrasi sensor fisik dengan dashboard web secara real-time',
        en: 'Connecting physical sensors to real-time web dashboards',
      },
      accent: 'emerald',
      skills: [
        {
          name: { id: 'Mikrokontroler ESP32', en: 'ESP32 Microcontroller' },
          level: { id: 'Konektivitas Wi-Fi & Firmware', en: 'Wi-Fi Telemetry & Firmware' },
        },
        {
          name: { id: 'Integrasi Sensor Fisik', en: 'Physical Sensor Integration' },
          level: { id: 'PIR, HC-SR04 & Sensor Suara', en: 'PIR, HC-SR04 & Sound Sensor' },
        },
        {
          name: { id: 'Realtime Database Sync', en: 'Realtime Database Sync' },
          level: { id: 'Pemantauan Status Multi-Ruang', en: 'Multi-Room State Streaming' },
        },
        {
          name: { id: 'Prototyping Hardware', en: 'Hardware Prototyping' },
          level: { id: 'LCD, Relay & Check-In QR', en: 'LCD, Relays & QR Check-In' },
        },
      ],
    },
  ] as SkillPillar[],
  education: [
    {
      id: 'edu-ut-ups',
      code: 'EDU-01',
      institution: 'UPS Tegal – Universitas Terbuka Semarang',
      program: {
        id: 'Pengembangan Akademik: Sistem Informasi / Sains Data & Infrastruktur IT',
        en: 'Academic Development: Information Systems / Data Science & IT Infrastructure',
      },
      focus: {
        id: 'Fokus pada struktur basis data, analisis data terapan, arsitektur jaringan, dan pengembangan sistem informasi berbasis kebutuhan bisnis nyata.',
        en: 'Focused on database architecture, applied data analysis, network infrastructure, and building information systems aligned with real operational needs.',
      },
      period: 'Sistem Informasi & Sains Data',
      highlights: {
        id: [
          'Mengintegrasikan fondasi akademik Sistem Informasi dan Sains Data dengan implementasi praktis pada rekonsiliasi keuangan.',
          'Menerapkan konsep infrastruktur IT dan basis data real-time melalui proyek IoT monitoring kelas (J101–J104) serta aplikasi web berbasis cloud.',
        ],
        en: [
          'Bridging Information Systems and Data Science foundations with practical financial reconciliation tooling.',
          'Applying IT infrastructure and real-time database concepts through multi-room IoT monitoring (J101–J104) and cloud web applications.',
        ],
      },
    },
  ] as EducationItem[],
};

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
  organization: string;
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
  spanWide?: boolean;
}

export interface TechnicalSkillItem {
  id: string;
  name: BilingualText;
  levelLabel: BilingualText;
  detail: BilingualText;
  percent: number;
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
  period: BilingualText;
  program: BilingualText;
  scoreHighlight: BilingualText;
  details: BilingualText;
}

export interface OrganizationItem {
  id: string;
  code: string;
  organization: string;
  role: BilingualText;
  period: string;
  description: BilingualText;
}

export interface CertificationItem {
  id: string;
  title: BilingualText;
  issuer: string;
  year: string;
  featured?: boolean;
  badgeLabel?: BilingualText;
}

/**
 * Pusat konfigurasi data profil resmi ALIF ADJI SHAPUTRA.
 * Seluruh identitas, kontak, pengalaman kerja, pendidikan, organisasi, sertifikasi, keahlian, dan proyek dikelola di file ini.
 */
export const PROFILE_DATA = {
  monogram: 'AA.',
  fullName: 'ALIF ADJI SHAPUTRA',
  displayName: 'Alif Adji Shaputra',
  headline: 'Administration & Financial Reconciliation Specialist | Workflow Automation & Web/IoT Builder',
  location: 'Pegongsoran, Pemalang, Jawa Tengah',
  availability: {
    id: 'Siap untuk Peluang Profesional & Kolaborasi Proyek',
    en: 'Available for Professional Opportunities & Project Collaboration',
  },
  availabilityShort: {
    id: 'Tersedia untuk Kolaborasi',
    en: 'Available for Collaboration',
  },
  heroImage: '/src/assets/images/hero_executive_workspace_1796876069403.jpg',
  contact: {
    email: 'alifadji135@gmail.com',
    whatsappDisplay: '+62881037280094',
    whatsappNumber: '62881037280094',
    githubUrl: 'https://github.com/Mas-Alip',
    githubHandle: 'github.com/Mas-Alip',
  },
  nav: {
    about: { id: 'Tentang', en: 'About' },
    experience: { id: 'Pengalaman', en: 'Experience' },
    projects: { id: 'Proyek', en: 'Projects' },
    credentials: { id: 'Organisasi', en: 'Credentials' },
    skills: { id: 'Keahlian', en: 'Skills' },
    contact: { id: 'Kontak', en: 'Contact' },
    downloadCv: { id: 'Unduh CV / Cetak PDF', en: 'Download CV / Print PDF' },
  },
  hero: {
    titlePrefix: {
      id: 'Presisi Administrasi Keuangan,',
      en: 'Precision in Financial Administration,',
    },
    titleHighlight: {
      id: 'Diperkuat Otomasi Digital & IoT',
      en: 'Powered by Automation & IoT',
    },
    summary: {
      id: 'Individu multitalenta dengan pengalaman terpadu di bidang Administrasi Keuangan (AR/AP), Perbankan/Pembiayaan, Operasional & Umum, serta Teknologi Informasi (Web, Otomasi Alur Kerja, dan IoT). Terbiasa bekerja secara tim maupun mandiri dengan ketelitian tinggi, disiplin, dan berorientasi pada efisiensi sistem.',
      en: 'Versatile professional with integrated experience across Financial Administration (AR/AP), Banking & Financing, General Operations, and Information Technology (Web Development, Workflow Automation, and IoT). Accustomed to both collaborative teamwork and autonomous execution with high accuracy, discipline, and system efficiency.',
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
      id: 'experience-roles',
      value: 4,
      suffix: ' Peran Lintas Industri',
      label: {
        id: 'Rekam Jejak Profesional',
        en: 'Cross-Industry Track Record',
      },
      detail: {
        id: 'Pembiayaan AR/AP, Perbankan, Umum & IT',
        en: 'AR/AP Finance, Banking, GA & IT',
      },
    },
    {
      id: 'gpa',
      value: 376,
      suffix: '',
      label: {
        id: 'IPK Informatika (144 SKS)',
        en: 'Informatics GPA (144 Credits)',
      },
      detail: {
        id: 'Universitas Pancasakti Tegal · Sem 8',
        en: 'Pancasakti University Tegal · Sem 8',
      },
    },
    {
      id: 'certifications',
      value: 7,
      suffix: ' Sertifikasi & Pelatihan',
      label: {
        id: 'Kompetensi Tersertifikasi',
        en: 'Verified Credentials',
      },
      detail: {
        id: 'Termasuk BNSP Operator Komputer Muda',
        en: 'Including BNSP Junior Computer Operator',
      },
    },
  ] as MetricItem[],
  sections: {
    experience: {
      kicker: { id: 'Kronologis Terbaru ke Terlama', en: 'Reverse-Chronological Career' },
      title: { id: 'Pengalaman Kerja', en: 'Work Experience' },
      subtitle: {
        id: 'Perjalanan karier terpadu dari manufaktur IT dan perbankan hingga manajemen keuangan AR/AP dan rekonsiliasi transaksi harian.',
        en: 'Integrated career progression spanning IT manufacturing, banking operations, micro-financing, and daily AR/AP reconciliation.',
      },
      showAllLabel: { id: 'Tampilkan Semua', en: 'Expand All' },
      focusModeLabel: { id: 'Mode Fokus', en: 'Focus View' },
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
    education: {
      kicker: { id: 'Latar Belakang Akademik', en: 'Academic Background' },
      title: { id: 'Riwayat Pendidikan', en: 'Education History' },
    },
    credentials: {
      kicker: { id: 'Kepemimpinan & Lisensi', en: 'Leadership & Licensing' },
      title: { id: 'Pengalaman Organisasi & Sertifikasi', en: 'Organizations & Certifications' },
      subtitle: {
        id: 'Rekam jejak kepemimpinan organisasi yang dilengkapi dengan sertifikasi kompetensi nasional (BNSP) serta pelatihan teknis berkelanjutan.',
        en: 'Organizational leadership experience complemented by national competency certification (BNSP) and continuous technical training.',
      },
      orgCardTitle: { id: 'Pengalaman Organisasi', en: 'Organizational Experience' },
      certCardTitle: { id: 'Sertifikasi & Kompetensi', en: 'Certifications & Training' },
    },
    skills: {
      kicker: { id: 'Kompetensi Inti', en: 'Core Capabilities' },
      title: { id: 'Keahlian Teknis & Soft Skills', en: 'Technical & Soft Skills' },
      subtitle: {
        id: 'Kombinasi kemahiran administrasi keuangan, penguasaan perangkat lunak perkantoran & TI, serta etos kerja yang teruji.',
        en: 'Combined mastery of financial administration, office & IT tooling, and disciplined professional work ethic.',
      },
      technicalTitle: { id: 'Kemampuan Teknis', en: 'Technical Proficiency' },
      softSkillsTitle: { id: 'Kepribadian & Etos Kerja', en: 'Work Ethic & Soft Skills' },
      pillarsTitle: { id: 'Pilar Spesialisasi Lintas Bidang', en: 'Cross-Domain Specialization Pillars' },
    },
    contact: {
      kicker: { id: 'Kolaborasi & Rekrutmen', en: 'Collaboration & Hiring' },
      title: { id: 'Mari Terhubung', en: "Let's Connect" },
      subtitle: {
        id: 'Terbuka untuk posisi Administration & Financial Reconciliation (AR/AP), Perbankan/Operasional, serta proyek Workflow Automation, Web, dan IoT.',
        en: 'Open to Administration & Financial Reconciliation (AR/AP), Banking Operations, and Workflow Automation, Web, or IoT project collaborations.',
      },
      copyEmail: { id: 'Salin Email', en: 'Copy Email' },
      copyWhatsapp: { id: 'Salin Nomor', en: 'Copy Number' },
      chatWhatsapp: { id: 'Chat WhatsApp', en: 'Chat on WhatsApp' },
      openGithub: { id: 'Kunjungi GitHub', en: 'Visit GitHub' },
      printCv: { id: 'Unduh CV / Cetak PDF', en: 'Download CV / Print PDF' },
    },
  },
  experiences: [
    {
      id: 'exp-ccm-finance',
      code: '01',
      role: {
        id: 'Admin AR & AP',
        en: 'AR & AP Administrator',
      },
      organization: 'PT CCM FINANCE',
      locations: 'Pemalang · Kajen · Pekalongan',
      period: {
        id: 'Februari 2026 – Sekarang',
        en: 'February 2026 – Present',
      },
      summary: {
        id: 'Mengelola ketepatan input angsuran collection transfer, rekonsiliasi harian lintas transaksi, dokumentasi penarikan unit, serta keseimbangan laporan penjualan dan Account Payable tanpa selisih.',
        en: 'Managing collection bank transfer entries, daily cross-transaction reconciliation, unit repossession reporting, and zero-discrepancy daily balancing across sales and accounts payable.',
      },
      highlights: {
        id: [
          'Melakukan penginputan data angsuran collection via transfer ke rekening kantor secara akurat.',
          'Menyusun laporan rekonsiliasi harian lintas transaksi.',
          'Membuat laporan penarikan barang / kendaraan (jika ada) secara tertib.',
          'Memastikan laporan penjualan dan account payable (AP) seimbang tanpa selisih setiap hari (termasuk optimalisasi otomasi Excel & SLIK/IDEB).',
        ],
        en: [
          'Accurately recorded collection installment payments received via bank transfers to company accounts.',
          'Compiled daily cross-transaction financial reconciliation reports.',
          'Prepared orderly repossession reports for goods or vehicles whenever applicable.',
          'Ensured daily sales and accounts payable (AP) reports balanced with zero discrepancy, supported by Excel automation and SLIK/IDEB workflows.',
        ],
      },
      tools: ['BCA Bisnis', 'Rekonsiliasi Harian', 'AR & AP', 'Excel VBA & SLIK/IDEB', 'BRV'],
    },
    {
      id: 'exp-nur-insani',
      code: '02',
      role: {
        id: 'Account Officer',
        en: 'Account Officer',
      },
      organization: 'KSPPS NUR INSANI',
      locations: 'Pemalang, Jawa Tengah',
      period: {
        id: 'November 2024 – Juli 2025',
        en: 'November 2024 – July 2025',
      },
      summary: {
        id: 'Bertanggung jawab melakukan akuisisi pelaku usaha mikro, menganalisis kelayakan pembiayaan, serta menjaga kemitraan jangka panjang dengan nasabah.',
        en: 'Responsible for micro-enterprise prospecting, financing feasibility analysis, and maintaining long-term customer relationships.',
      },
      highlights: {
        id: [
          'Melakukan prospek dan pemetaan potensi kepada pelaku usaha mikro.',
          'Melaksanakan proses analisis dan pemberian pinjaman pembiayaan usaha mikro.',
          'Menjalin dan menjaga hubungan baik jangka panjang dengan konsumen/nasabah.',
        ],
        en: [
          'Conducted field prospecting and market potential mapping for micro-business owners.',
          'Executed creditworthiness analysis and micro-financing loan disbursement.',
          'Built and maintained long-term trust and relationships with clients.',
        ],
      },
      tools: ['Analisis Pembiayaan Mikro', 'Survei Lapangan', 'Manajemen Nasabah'],
    },
    {
      id: 'exp-bpr-central-artha',
      code: '03',
      role: {
        id: 'Staff Umum / General Affair',
        en: 'General Affair Staff',
      },
      organization: 'PT. BPR CENTRAL ARTHA',
      locations: 'Pemalang, Jawa Tengah',
      period: {
        id: 'Mei – Oktober 2024',
        en: 'May – October 2024',
      },
      summary: {
        id: 'Mendukung kelancaran operasional harian perbankan melalui pengelolaan aset perusahaan, pemeliharaan fasilitas, dan tata kelola lingkungan kerja.',
        en: 'Supported daily banking operations through company asset inventory control, facility upkeep, and workplace operations management.',
      },
      highlights: {
        id: [
          'Menciptakan dan menjaga lingkungan kerja yang nyaman, aman, dan produktif.',
          'Mengelola serta menginventarisasi aset perusahaan secara efisien.',
          'Mendukung kelancaran operasional harian perusahaan secara menyeluruh.',
        ],
        en: [
          'Maintained a safe, comfortable, and productive workplace environment.',
          'Managed and inventoried company assets efficiently with structured tracking.',
          'Supported seamless day-to-day corporate and branch operations.',
        ],
      },
      tools: ['Inventarisasi Aset', 'Operasional Perbankan', 'General Affair'],
    },
    {
      id: 'exp-tera-data',
      code: '04',
      role: {
        id: 'Operator Produksi & Asisten HRD (PKL)',
        en: 'Production Operator & HRD Assistant (Intern)',
      },
      organization: 'PT. TERA DATA INDONUSA',
      locations: 'Indonesia',
      period: {
        id: 'September 2021 – Januari 2022',
        en: 'September 2021 – January 2022',
      },
      summary: {
        id: 'Menjalankan perakitan perangkat laptop Chromebook dan Quality Control sekaligus membantu administrasi kehadiran, penggajian, dan event karyawan bersama tim HRD.',
        en: 'Executed industrial Chromebook assembly and Quality Control while supporting HR attendance tracking, payroll calculations, and monthly employee events.',
      },
      highlights: {
        id: [
          'Melakukan perakitan unit laptop Chromebook sesuai standar industri.',
          'Menjalankan Quality Control (QC) hasil produksi berkoordinasi dengan tim Asisten HRD.',
          'Merekap data kehadiran serta membantu perhitungan gaji karyawan sebagai Asisten HR.',
          'Berperan sebagai sekretaris tim dalam merancang dan menyelenggarakan event bulanan karyawan.',
        ],
        en: [
          'Assembled Chromebook laptop units in compliance with industrial manufacturing standards.',
          'Executed production Quality Control (QC) in coordination with the HRD Assistant team.',
          'Compiled employee attendance records and assisted with payroll calculations as HR Assistant.',
          'Served as team secretary to plan and execute monthly employee engagement events.',
        ],
      },
      tools: ['Perakitan Hardware', 'Quality Control', 'Rekap Presensi & Payroll', 'Sekretariat Event'],
    },
  ] as ExperienceItem[],
  education: [
    {
      id: 'edu-ups',
      code: 'EDU-01',
      institution: 'UNIVERSITAS PANCASAKTI TEGAL',
      period: {
        id: '2022 – Sekarang',
        en: '2022 – Present',
      },
      program: {
        id: 'Program Studi: Informatika (Kelas Karyawan)',
        en: 'Bachelor of Informatics (Evening / Working Class)',
      },
      scoreHighlight: {
        id: 'Semester 8 · 144 SKS · IPK 3.76',
        en: 'Semester 8 · 144 Credits · GPA 3.76',
      },
      details: {
        id: 'Menempuh studi Informatika sambil berkarier penuh waktu dengan fokus pada rekayasa perangkat lunak, basis data, jaringan komputer, dan implementasi sistem IoT.',
        en: 'Pursuing Informatics while working full-time, focusing on software engineering, database systems, computer networks, and IoT implementations.',
      },
    },
    {
      id: 'edu-smkn1',
      code: 'EDU-02',
      institution: 'SMK N 1 PEMALANG',
      period: {
        id: '2019 – 2022',
        en: '2019 – 2022',
      },
      program: {
        id: 'Jurusan: Teknik Komputer dan Jaringan',
        en: 'Major: Computer and Network Engineering',
      },
      scoreHighlight: {
        id: 'Nilai Akhir: 85',
        en: 'Final Score: 85',
      },
      details: {
        id: 'Prestasi & Peran: Juara Harapan I Lomba IT Networking & Koordinator Divisi Jaringan.',
        en: 'Achievements & Role: 4th Place Winner in IT Networking Competition & Network Division Coordinator.',
      },
    },
  ] as EducationItem[],
  organizations: [
    {
      id: 'org-koppi',
      code: 'ORG-01',
      organization: 'KOPPI (Komunitas Photography Pancasakti)',
      role: {
        id: 'Koordinator Divisi Hunting',
        en: 'Hunting Division Coordinator',
      },
      period: '2023 – 2024',
      description: {
        id: 'Mengoordinasikan kegiatan hunting foto di berbagai lokasi dan menyelenggarakan acara pameran fotografi.',
        en: 'Coordinated multi-location photography hunting trips and organized campus photography exhibition events.',
      },
    },
    {
      id: 'org-osis',
      code: 'ORG-02',
      organization: 'OSIS SMK N 1 Pemalang',
      role: {
        id: 'Koordinator Bidang Keagamaan',
        en: 'Religious Affairs Coordinator',
      },
      period: '2021 – 2022',
      description: {
        id: 'Merancang kegiatan peringatan Hari Raya Keagamaan dan mengorganisasi event siswa tingkat sekolah.',
        en: 'Planned religious holiday commemorations and organized school-wide student events.',
      },
    },
  ] as OrganizationItem[],
  certifications: [
    {
      id: 'cert-bnsp',
      title: {
        id: 'Sertifikat Kompetensi BNSP — Operator Komputer Muda',
        en: 'BNSP National Competency Certificate — Junior Computer Operator',
      },
      issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
      year: 'Verified',
      featured: true,
      badgeLabel: {
        id: 'Sertifikasi Nasional BNSP',
        en: 'BNSP Verified',
      },
    },
    {
      id: 'cert-ai',
      title: {
        id: 'Workshop Berinovasi dengan AI',
        en: 'Innovating with AI Workshop',
      },
      issuer: 'YPII x Kemenpora',
      year: '2025',
    },
    {
      id: 'cert-design',
      title: {
        id: 'Pelatihan Desain Grafis',
        en: 'Graphic Design Training',
      },
      issuer: 'BLK Pemalang',
      year: '2025',
    },
    {
      id: 'cert-multimedia',
      title: {
        id: 'Pelatihan Multimedia',
        en: 'Multimedia Training',
      },
      issuer: 'BLKK Darul Ulum, Belik, Kab. Pemalang',
      year: '2023',
    },
    {
      id: 'cert-python',
      title: {
        id: 'Pemrograman Python',
        en: 'Python Programming',
      },
      issuer: 'Dicoding Indonesia',
      year: '2023',
    },
    {
      id: 'cert-pm',
      title: {
        id: 'Manajemen Proyek',
        en: 'Project Management',
      },
      issuer: 'Dicoding Indonesia',
      year: '2023',
    },
    {
      id: 'cert-prakerin',
      title: {
        id: 'Prakerin Berbasis Projek',
        en: 'Project-Based Industrial Internship',
      },
      issuer: 'PT Tera Data Indonusa',
      year: '2021',
    },
  ] as CertificationItem[],
  technicalSkills: [
    {
      id: 'skill-excel',
      name: { id: 'Microsoft Excel', en: 'Microsoft Excel' },
      levelLabel: { id: 'Ahli', en: 'Expert' },
      detail: {
        id: 'Rekonsiliasi, VBA Macro, Data Audit',
        en: 'Reconciliation, VBA Macro, Data Audit',
      },
      percent: 96,
    },
    {
      id: 'skill-word',
      name: { id: 'Microsoft Word', en: 'Microsoft Word' },
      levelLabel: { id: 'Ahli', en: 'Expert' },
      detail: {
        id: 'Mail Merge, Administrasi Korporat',
        en: 'Mail Merge, Corporate Administration',
      },
      percent: 94,
    },
    {
      id: 'skill-os',
      name: {
        id: 'Sistem Operasi Windows & Linux',
        en: 'Windows & Linux Operating Systems',
      },
      levelLabel: { id: 'Ahli', en: 'Expert' },
      detail: {
        id: 'Jaringan & Troubleshooting',
        en: 'Networking & Troubleshooting',
      },
      percent: 90,
    },
    {
      id: 'skill-canva',
      name: { id: 'Canva & Desain Grafis', en: 'Canva & Graphic Design' },
      levelLabel: { id: 'Ahli', en: 'Expert' },
      detail: {
        id: 'Materi Presentasi & Komunikasi Visual',
        en: 'Visual Communication & Collateral',
      },
      percent: 88,
    },
    {
      id: 'skill-dev',
      name: { id: 'Programming & Web/IoT', en: 'Programming & Web/IoT' },
      levelLabel: { id: 'Menengah', en: 'Intermediate' },
      detail: {
        id: 'Python, React, TypeScript, Firebase, ESP32',
        en: 'Python, React, TypeScript, Firebase, ESP32',
      },
      percent: 76,
    },
  ] as TechnicalSkillItem[],
  softSkills: [
    { id: 'Bertanggung Jawab', en: 'Responsible & Accountable' },
    { id: 'Ulet, Jujur & Disiplin', en: 'Persistent, Honest & Disciplined' },
    { id: 'Kerjasama Tim & Individual', en: 'Team Collaboration & Independent Execution' },
  ] as BilingualText[],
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
        id: 'Tata kelola kas, rekonsiliasi bank, dan analisis kredit',
        en: 'Cash governance, bank reconciliation, and credit analysis',
      },
      accent: 'emerald',
      skills: [
        {
          name: { id: 'Rekonsiliasi Bank (BCA Bisnis)', en: 'Bank Reconciliation (BCA Bisnis)' },
          level: { id: 'Mutasi Harian & Rekonsel', en: 'Daily Statements & Rekonsel' },
        },
        {
          name: { id: 'AR/AP Management & BRV', en: 'AR/AP Management & BRV' },
          level: { id: 'Balancing Penjualan & Hutang', en: 'Daily Sales & Payables Balancing' },
        },
        {
          name: { id: 'Analisis Kredit SLIK & IDEB', en: 'SLIK & IDEB Credit Analysis' },
          level: { id: 'Pembiayaan Mikro & Kolektibilitas', en: 'Micro-Finance & Collectibility' },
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
        id: 'Aplikasi web modern dan efisiensi operasional kantor',
        en: 'Modern web apps and office workflow automation',
      },
      accent: 'cyan',
      skills: [
        {
          name: { id: 'React, TypeScript & Tailwind CSS', en: 'React, TypeScript & Tailwind CSS' },
          level: { id: 'UI Responsif & Canvas2D', en: 'Responsive UI & Canvas2D' },
        },
        {
          name: { id: 'Excel VBA Macro & Mail Merge', en: 'Excel VBA Macro & Mail Merge' },
          level: { id: 'Parser .txt IDEB & SP 1–3', en: 'IDEB .txt Parser & SP 1–3' },
        },
        {
          name: { id: 'Firebase & GitHub Actions CI/CD', en: 'Firebase & GitHub Actions CI/CD' },
          level: { id: 'Auth, Firestore & Deploy', en: 'Auth, Firestore & Deploy' },
        },
      ],
    },
    {
      id: 'pillar-iot',
      code: '03',
      title: {
        id: 'Mikrokontroler & Infrastruktur IT',
        en: 'Microcontrollers & IT Infra',
      },
      subtitle: {
        id: 'Integrasi sensor fisik, jaringan, dan troubleshooting hardware',
        en: 'Physical sensor integration, networking, and hardware diagnostics',
      },
      accent: 'emerald',
      skills: [
        {
          name: { id: 'ESP32 & Sensor Fisik', en: 'ESP32 & Physical Sensors' },
          level: { id: 'PIR, HC-SR04, Suara & LCD', en: 'PIR, HC-SR04, Sound & LCD' },
        },
        {
          name: { id: 'Windows, Linux & Jaringan (TKJ)', en: 'Windows, Linux & Networking' },
          level: { id: 'Troubleshooting & QC Hardware', en: 'Troubleshooting & Hardware QC' },
        },
        {
          name: { id: 'Realtime Database Telemetry', en: 'Realtime Database Telemetry' },
          level: { id: 'Monitoring Multi-Ruang & QR', en: 'Multi-Room Monitor & QR Check-In' },
        },
      ],
    },
  ] as SkillPillar[],
};

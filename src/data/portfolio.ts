export type Language = 'en' | 'id';
export type ProjectDiscipline = 'all' | 'geospatial' | 'visual' | 'product' | 'video' | 'speaking';

export interface ProjectVideoItem {
  id: string;
  title: string;
  category: string;
  year: string;
  format: 'landscape' | 'short';
  role: string;
}

export interface EducationItem {
  id: number;
  institution: string;
  degree: string;
  faculty: string;
  period: string;
  level: string;
  highlights: string;
}

export interface ExperienceItem {
  id: number;
  organization: string;
  role: string;
  unit: string;
  category: string;
  period: string;
  summary: string;
}

export interface CapabilityGroup {
  title: string;
  summary: string;
  tools: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  location: string;
  coords: string;
  category: string;
  disciplines: Exclude<ProjectDiscipline, 'all'>[];
  cover: string;
  gallery: { src: string; caption: string }[];
  shortDesc: string;
  context: string;
  dataAndTools: string[];
  myRole: string;
  outputAndImpact: string;
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  figmaUrl?: string;
  repoUrl?: string;
  badge?: string;
  videos?: ProjectVideoItem[];
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialNo: string;
  image: string;
  summary: string;
  type: 'certificate' | 'honor';
  highlight?: string;
}

export type MomentCategory = 'all' | 'field' | 'production' | 'stage';

export interface FieldPhoto {
  id: string;
  src: string;
  caption: string;
  location: string;
  elevation: string;
  category: Exclude<MomentCategory, 'all'>;
  date: string;
  story: string;
  relatedProjectId?: string;
  rotate: number;
  offsetY: number;
}

export interface FieldSite {
  id: string;
  shortLabel: string;
  name: string;
  region: string;
  coords: [number, number];
  coordLabel: string;
  elevation: string;
  projectTitle: string;
  role: string;
  summary: string;
  relatedProjectId: string;
  secondaryProjectId?: string;
  secondaryProjectLabel?: string;
}

export interface UILabels {
  nav: {
    home: string;
    about: string;
    portfolio: string;
    contact: string;
  };
  hero: {
    tagline: string;
    leftTop: string;
    leftSub: string;
    rightTop: string;
    rightSub: string;
    scrollCta: string;
  };
  wayfinder: {
    eyebrow: string;
    hint: string;
    geospatialTitle: string;
    geospatialSub: string;
    visualTitle: string;
    visualSub: string;
    videoTitle: string;
    videoSub: string;
    speakingTitle: string;
    speakingSub: string;
    worksCount: (n: number) => string;
  };
  about: {
    heading: string;
    greeting: string;
    headline: string;
    bio1: string;
    bio2: string;
    downloadCv: string;
    viewProjects: string;
    lensHintIdle: string;
    lensHintLocked: string;
  };
  timeline: {
    education: string;
    experience: string;
    rolesCount: (n: number) => string;
    showAllRoles: (n: number) => string;
    showLessRoles: string;
    capabilities: string;
    capabilitiesSub: string;
  };
  archive: {
    folioTag: string;
    projectsLabel: string;
    projectsSub: string;
    certsLabel: string;
    certsSub: string;
    honorsLabel: string;
    honorsSub: string;
  };
  transition: {
    marquee: string;
  };
  portfolio: {
    heading: string;
    sub: string;
    tabProjects: string;
    tabCertificates: string;
    tabHonors: string;
    filterAll: string;
    filterGeospatial: string;
    filterVisual: string;
    filterProduct: string;
    filterVideo: string;
    filterSpeaking: string;
    caseStudyBtn: string;
    liveDemoBtn: string;
    figmaBtn: string;
    inspectBtn: string;
  };
  modal: {
    contextHeading: string;
    roleHeading: string;
    impactHeading: string;
    toolsHeading: string;
    openLive: string;
    openFigma: string;
    viewRepo: string;
    copyLink: string;
    linkCopied: string;
    playVideo: string;
    watchOnYoutube: string;
    videoCatalogHeading: string;
    videoAll: string;
    videoLandscape: string;
    videoShorts: string;
  };
  collage: {
    heading: string;
    sub: string;
    hint: string;
    mobileHint: string;
    filterAll: string;
    filterField: string;
    filterProduction: string;
    filterStage: string;
    scatterBtn: string;
    tidyBtn: string;
    resetDeskBtn: string;
    viewRelatedProject: string;
  };
  contact: {
    heading: string;
    sub: string;
    downloadCv: string;
    allJava: string;
    topo: string;
    satellite: string;
    unlockMap: string;
    lockMap: string;
    openCaseStudy: string;
    formTitle: string;
    formSub: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendBtn: string;
    sentNotice: (email: string) => string;
    directEmailLabel: string;
    copy: string;
    copied: string;
    footerRight: string;
    footerDegree: string;
  };
}

export const PROFILE = {
  name: 'Yosanda Rifky Saputra',
  shortName: 'YOSANDA RIFKY',
  location: 'Yogyakarta, Indonesia',
  baseCoords: "7°46'02\"S, 110°22'48\"E",
  email: 'yosandarifkys@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yosandarifkysaputra7/',
  github: 'https://github.com/YosandaSaputra',
  instagram: 'https://www.instagram.com/josaars/',
  cvUrl: '/CV_Yosanda_Rifky_Saputra.pdf',
};

const LABELS: Record<Language, UILabels> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      portfolio: 'Portfolio',
      contact: 'Contact',
    },
    hero: {
      tagline: 'SPATIAL · VISUAL · VIDEO · STAGE',
      leftTop: 'PERSONAL PORTFOLIO',
      leftSub: 'YOGYAKARTA, INDONESIA',
      rightTop: 'OPEN FOR COLLABORATION',
      rightSub: '2026 EDITION',
      scrollCta: 'Scroll to explore',
    },
    wayfinder: {
      eyebrow: 'Explore by Discipline',
      hint: 'Jump straight to works',
      geospatialTitle: 'Geospatial & Forestry',
      geospatialSub: 'QGIS, GEE, 3D Relief & Field Surveys',
      visualTitle: 'Visual & UI Design',
      visualSub: 'Figma Systems, Watch UI & Web Products',
      videoTitle: 'Video & Production',
      videoSub: 'Shoot & Edit — Kalurahan Sendangtirto',
      speakingTitle: 'Public Speaking',
      speakingSub: 'MC, Forum Host & Stage Communication',
      worksCount: (n) => `${n} ${n === 1 ? 'work' : 'works'}`,
    },
    about: {
      heading: 'About Me',
      greeting: "Hi, I'm",
      headline:
        'Turning field data, maps, visual craft, and live stories into clear work that connects.',
      bio1: "I'm a Forestry undergraduate at Universitas Gadjah Mada (2023–2027) bridging spatial analysis (QGIS, Google Earth Engine), visual & UI design (Figma), end-to-end video production, and public speaking.",
      bio2: "From mapping vegetation in the field and designing crisp interfaces to filming & editing village documentaries for Kalurahan Sendangtirto or hosting campus forums as MC, I bring analytical rigor and clear communication together.",
      downloadCv: 'Download CV',
      viewProjects: 'View Projects',
      lensHintIdle: 'Hover or tap portrait for monochrome studio lens',
      lensHintLocked: 'Studio lens locked — click portrait to release',
    },
    timeline: {
      education: 'Education',
      experience: 'Field, Lab & Leadership',
      rolesCount: (n) => `${n} roles (scroll list)`,
      showAllRoles: (n) => `Show all ${n} roles`,
      showLessRoles: 'Show less',
      capabilities: 'Core Capabilities & Toolstack',
      capabilitiesSub:
        'Multidisciplinary toolkit spanning GIS, Figma visual design, video production, public speaking, and field science.',
    },
    archive: {
      folioTag: 'FOLIO',
      projectsLabel: 'Projects',
      projectsSub: 'GIS, Design, Video & Public Speaking',
      certsLabel: 'Certificates',
      certsSub: 'Forestry OHS & National AI Training',
      honorsLabel: 'Honors',
      honorsSub: 'MAGMA Top 50 & ANTAM 7th Place',
    },
    transition: {
      marquee: 'SELECTED WORKS — FIELD, DESIGN & VIDEO ARCHIVE',
    },
    portfolio: {
      heading: 'Selected Works & Credentials',
      sub: 'Filter across geospatial fieldwork, UI & graphic design, video production, public speaking, and verified honors.',
      tabProjects: 'Projects',
      tabCertificates: 'Certificates',
      tabHonors: 'Honors',
      filterAll: 'All Works',
      filterGeospatial: 'Geospatial & Forestry',
      filterVisual: 'Visual & Graphic Design',
      filterProduct: 'Web & UI Product',
      filterVideo: 'Video & Motion',
      filterSpeaking: 'Speaking & Stage',
      caseStudyBtn: 'Case Study',
      liveDemoBtn: 'Live Demo',
      figmaBtn: 'Figma',
      inspectBtn: 'Inspect',
    },
    modal: {
      contextHeading: 'Context & Problem',
      roleHeading: 'My Role',
      impactHeading: 'Visual Output & Impact',
      toolsHeading: 'Data & Toolstack',
      openLive: 'Open Live Application',
      openFigma: 'Inspect in Figma',
      viewRepo: 'View GitHub Repo',
      copyLink: 'Copy Link',
      linkCopied: 'Link Copied',
      playVideo: 'Click to Play',
      watchOnYoutube: 'YouTube',
      videoCatalogHeading: 'Published Productions',
      videoAll: 'All',
      videoLandscape: '16:9 Films',
      videoShorts: '9:16 Shorts',
    },
    collage: {
      heading: 'Behind the Field & Stage',
      sub: 'Candid moments across mountain surveys, Sendangtirto video shoots, auditorium MC stages, and campus teamwork.',
      hint: 'Drag plates to rearrange · Click to read story',
      mobileHint: 'Tap any plate for story & swipe to browse',
      filterAll: 'All Moments',
      filterField: 'Field & Expedition',
      filterProduction: 'Video & Camera',
      filterStage: 'Stage & Team',
      scatterBtn: 'Pinboard',
      tidyBtn: 'Tidy Grid',
      resetDeskBtn: 'Reset Desk',
      viewRelatedProject: 'Open Related Case Study',
    },
    contact: {
      heading: 'Field Footprint & Contact',
      sub: 'Explore field sites across Java, or reach out for GIS, forestry, UI/graphic design, video production, MC/hosting, and digital product collaborations.',
      downloadCv: 'Download English CV',
      allJava: 'All Java',
      topo: 'Topo',
      satellite: 'Satellite',
      unlockMap: 'Drag Map',
      lockMap: 'Lock Map',
      openCaseStudy: 'Open Case Study',
      formTitle: 'Send a Message',
      formSub:
        'Open to GIS, forestry/ESG, Figma visual design, video production & editing, event MC, and freelance or internship roles.',
      nameLabel: 'Name',
      namePlaceholder: 'Your name or organization',
      emailLabel: 'Email',
      emailPlaceholder: 'name@organization.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about the role, project, or spatial problem...',
      sendBtn: 'Compose Email',
      sentNotice: (email) => `Opening your email client addressed to ${email}.`,
      directEmailLabel: 'Direct Email',
      copy: 'Copy',
      copied: 'Copied',
      footerRight: 'Yogyakarta, Indonesia',
      footerDegree: 'Forestry, Universitas Gadjah Mada',
    },
  },
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      portfolio: 'Portofolio',
      contact: 'Kontak',
    },
    hero: {
      tagline: 'SPASIAL · VISUAL · VIDEO · PANGGUNG',
      leftTop: 'PORTOFOLIO PRIBADI',
      leftSub: 'YOGYAKARTA, INDONESIA',
      rightTop: 'TERBUKA UNTUK KOLABORASI',
      rightSub: 'EDISI 2026',
      scrollCta: 'Gulir ke bawah',
    },
    wayfinder: {
      eyebrow: 'Jelajahi per Bidang',
      hint: 'Langsung ke karya pilihan',
      geospatialTitle: 'Geospasial & Kehutanan',
      geospatialSub: 'QGIS, GEE, Peta 3D & Survei Lapangan',
      visualTitle: 'Desain Visual & UI',
      visualSub: 'Sistem Figma, Watch Face & Produk Web',
      videoTitle: 'Video & Produksi',
      videoSub: 'Take & Edit — Kalurahan Sendangtirto',
      speakingTitle: 'Public Speaking',
      speakingSub: 'MC, Host Forum & Komunikasi Panggung',
      worksCount: (n) => `${n} karya`,
    },
    about: {
      heading: 'Tentang Saya',
      greeting: 'Halo, saya',
      headline:
        'Mengubah data lapangan, peta, visual, dan cerita langsung menjadi karya yang jelas dan bermakna.',
      bio1: 'Saya mahasiswa S1 Kehutanan Universitas Gadjah Mada (2023–2027) yang aktif menggabungkan analisis spasial (QGIS, Google Earth Engine), desain visual & UI (Figma), produksi & editing video, serta public speaking.',
      bio2: 'Mulai dari pemetaan lapangan dan perancangan antarmuka, hingga mengambil gambar & menyunting video resmi Kalurahan Sendangtirto maupun memandu forum diskusi sebagai MC, saya menyatukan kerja analitis dengan komunikasi yang rapi.',
      downloadCv: 'Unduh CV',
      viewProjects: 'Lihat Proyek',
      lensHintIdle: 'Arahkan kursor atau ketuk foto untuk lensa monokrom studio',
      lensHintLocked: 'Lensa studio terkunci — klik foto untuk melepas',
    },
    timeline: {
      education: 'Pendidikan',
      experience: 'Pengalaman Lapangan, Lab & Organisasi',
      rolesCount: (n) => `${n} peran (gulir daftar)`,
      showAllRoles: (n) => `Lihat semua ${n} peran`,
      showLessRoles: 'Tampilkan ringkas',
      capabilities: 'Keahlian Utama & Perangkat',
      capabilitiesSub:
        'Keahlian multidisiplin mencakup GIS, desain visual Figma, produksi video, public speaking, dan ilmu kehutanan lapangan.',
    },
    archive: {
      folioTag: 'ARSIP',
      projectsLabel: 'Proyek',
      projectsSub: 'GIS, Desain, Video & Public Speaking',
      certsLabel: 'Sertifikat',
      certsSub: 'K3 Kehutanan & Pelatihan Nasional AI',
      honorsLabel: 'Penghargaan',
      honorsSub: 'Top 50 MAGMA & Juara 7 ANTAM',
    },
    transition: {
      marquee: 'KARYA PILIHAN — ARSIP LAPANGAN, DESAIN & VIDEO',
    },
    portfolio: {
      heading: 'Karya Pilihan & Kredensial',
      sub: 'Saring berdasarkan pemetaan geospasial, desain visual & UI, produksi video, public speaking, serta penghargaan terverifikasi.',
      tabProjects: 'Proyek',
      tabCertificates: 'Sertifikat',
      tabHonors: 'Penghargaan',
      filterAll: 'Semua Karya',
      filterGeospatial: 'Geospasial & Kehutanan',
      filterVisual: 'Desain Visual & Grafis',
      filterProduct: 'Web & Produk UI',
      filterVideo: 'Video & Motion',
      filterSpeaking: 'Speaking & Panggung',
      caseStudyBtn: 'Studi Kasus',
      liveDemoBtn: 'Demo Langsung',
      figmaBtn: 'Figma',
      inspectBtn: 'Perbesar',
    },
    modal: {
      contextHeading: 'Konteks & Permasalahan',
      roleHeading: 'Peran Saya',
      impactHeading: 'Hasil Visual & Dampak',
      toolsHeading: 'Data & Perangkat',
      openLive: 'Buka Aplikasi Langsung',
      openFigma: 'Buka di Figma',
      viewRepo: 'Lihat Repo GitHub',
      copyLink: 'Salin Tautan',
      linkCopied: 'Tautan Disalin',
      playVideo: 'Klik untuk Putar',
      watchOnYoutube: 'YouTube',
      videoCatalogHeading: 'Daftar Video Tayang',
      videoAll: 'Semua',
      videoLandscape: 'Video 16:9',
      videoShorts: 'Shorts 9:16',
    },
    collage: {
      heading: 'Di Balik Lapangan & Panggung',
      sub: 'Momen langsung dari survei gunung, produksi video Sendangtirto, panggung MC auditorium, hingga kerja tim di lapangan.',
      hint: 'Geser kartu untuk menata · Klik untuk cerita',
      mobileHint: 'Ketuk foto untuk cerita & geser kiri/kanan',
      filterAll: 'Semua Momen',
      filterField: 'Lapangan & Gunung',
      filterProduction: 'Produksi & Kamera',
      filterStage: 'Panggung & Tim',
      scatterBtn: 'Papan Pin',
      tidyBtn: 'Rapikan',
      resetDeskBtn: 'Atur Ulang',
      viewRelatedProject: 'Buka Studi Kasus Terkait',
    },
    contact: {
      heading: 'Jejak Lapangan & Kontak',
      sub: 'Jelajahi lokasi lapangan di Pulau Jawa, atau hubungi langsung untuk kolaborasi GIS, kehutanan, desain visual/UI, produksi video, MC acara, dan produk digital.',
      downloadCv: 'Unduh CV (PDF)',
      allJava: 'Seluruh Jawa',
      topo: 'Topografi',
      satellite: 'Satelit',
      unlockMap: 'Geser Peta',
      lockMap: 'Kunci Peta',
      openCaseStudy: 'Buka Studi Kasus',
      formTitle: 'Kirim Pesan',
      formSub:
        'Terbuka untuk magang, freelance, maupun kolaborasi di bidang GIS, kehutanan/ESG, desain Figma, produksi & editing video, serta MC acara.',
      nameLabel: 'Nama',
      namePlaceholder: 'Nama atau instansi Anda',
      emailLabel: 'Email',
      emailPlaceholder: 'nama@instansi.com',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Ceritakan kebutuhan peran, proyek, atau riset spasial...',
      sendBtn: 'Tulis Email',
      sentNotice: (email) => `Membuka aplikasi email Anda menuju ${email}.`,
      directEmailLabel: 'Email Langsung',
      copy: 'Salin',
      copied: 'Tersalin',
      footerRight: 'Yogyakarta, Indonesia',
      footerDegree: 'Kehutanan, Universitas Gadjah Mada',
    },
  },
};

const EDUCATION_DATA: Record<Language, EducationItem[]> = {
  en: [
    {
      id: 1,
      institution: 'Universitas Gadjah Mada',
      degree: 'B.Sc. in Forestry',
      faculty: 'Faculty of Forestry (FKT UGM)',
      period: '2023 – Present',
      level: 'Undergraduate',
      highlights:
        'Focused on spatial analysis, forest resources measurement, soil & water conservation, and visual data communication.',
    },
    {
      id: 2,
      institution: 'SMA Negeri 5 Yogyakarta (Puspanegara)',
      degree: 'Mathematics & Natural Sciences (MIPA)',
      faculty: 'Kotagede, Yogyakarta',
      period: '2020 – 2023',
      level: 'High School',
      highlights:
        'Active in Student Council (OSIS) and Scout Leadership (Head of Scouting Organization / Ketua Pramuka).',
    },
  ],
  id: [
    {
      id: 1,
      institution: 'Universitas Gadjah Mada',
      degree: 'S1 Kehutanan',
      faculty: 'Fakultas Kehutanan (FKT UGM)',
      period: '2023 – Sekarang',
      level: 'Sarjana',
      highlights:
        'Berfokus pada analisis spasial, pengukuran sumber daya hutan, konservasi tanah dan air, serta komunikasi data visual.',
    },
    {
      id: 2,
      institution: 'SMA Negeri 5 Yogyakarta (Puspanegara)',
      degree: 'Jurusan MIPA',
      faculty: 'Kotagede, Yogyakarta',
      period: '2020 – 2023',
      level: 'SMA',
      highlights:
        'Aktif dalam OSIS dan kepemimpinan ekstrakurikuler sebagai Ketua Pramuka.',
    },
  ],
};

const EXPERIENCE_DATA: Record<Language, ExperienceItem[]> = {
  en: [
    {
      id: 1,
      organization: 'Faculty of Forestry, Universitas Gadjah Mada',
      role: 'Field Practicum Assistant — Forest Resources Measurement (PUSDH)',
      unit: 'FKT UGM, Stand Measurement Module',
      category: 'Field Practicum',
      period: 'Dec 2026 – Present',
      summary:
        'Assisted the mandatory PUSDH field practicum as PIC for the Forest Stand Measurement module (DBH, tree height, timber volume, stand structure, health, and biomass/carbon assessment).',
    },
    {
      id: 2,
      organization: 'Watershed Management Laboratory (Lab DAS), Dept. of KSDH UGM',
      role: 'Practicum Assistant — Soil & Water Conservation (KTA)',
      unit: 'FKT UGM, Lab Pengelolaan DAS',
      category: 'Laboratory',
      period: 'Sep – Nov 2026',
      summary:
        'Guided undergraduate students through Soil & Water Conservation (KTA) practicums, erosion & AGNPS modeling, field hydrology exercises, and oral assessments.',
    },
    {
      id: 3,
      organization: 'KKN-PPM UGM Sekala Wongsorejo',
      role: 'Team Member & Logistics Coordinator',
      unit: 'Unit 2026-JI022, Desa Bimorejo, Banyuwangi',
      category: 'Community Service',
      period: 'Jun – Aug 2026',
      summary:
        'Completed a 50-day rural empowerment program handling team logistics alongside work programs in river water pH testing and Sentinel-2A NDVI mapping (1:11,000) handed over to village officials.',
    },
    {
      id: 4,
      organization: 'Kalurahan Sendangtirto Official',
      role: 'Videographer & Video Editor (Recurring Production Partner)',
      unit: 'Kapanewon Berbah, Sleman, DIY',
      category: 'Video Production',
      period: '2025 – 2026',
      summary:
        'Handled end-to-end camera capture, event coverage, talkshow hosting/filming, editing, color grading, and 9:16 teaser production across 8 published YouTube videos including Sadranan Agung 2025–2026, TMMD, and Monev PAAREDI.',
    },
    {
      id: 5,
      organization: 'Balai Besar TN Bromo Tengger Semeru (TNBTS)',
      role: 'Independent Forestry Intern',
      unit: 'Resort Ranupane, East Java',
      category: 'Internship',
      period: 'Jan – Feb 2026',
      summary:
        'Completed an independent internship based at Resort Ranupane, including a work program mapping invasive alien species along the Ranu Kumbolo trail, biodiversity checks, and visitor infographics.',
    },
    {
      id: 6,
      organization: 'Kastrat LEM Fakultas Kehutanan UGM',
      role: 'Master of Ceremony (MC) — Diskusi Singkat',
      unit: 'Auditorium Fakultas Kehutanan UGM',
      category: 'Public Speaking',
      period: 'Nov 2025',
      summary:
        'Co-hosted the forestry & climate forum "Mining, Climate Crisis, and Environmental Justice: Protecting Indonesia’s Biodiversity Sustainable Future" in front of academics, speakers, and students.',
    },
    {
      id: 7,
      organization: 'LEM Fakultas Kehutanan UGM',
      role: 'Head of Mental Health Department',
      unit: 'Student Executive Board, FKT UGM',
      category: 'Leadership',
      period: 'Oct 2024 – Dec 2025',
      summary:
        'Led departmental operations, awareness campaigns, and student wellbeing programs after serving as department staff (Apr–Sep 2024).',
    },
    {
      id: 8,
      organization: 'ENFORNATION — LEM Fakultas Kehutanan UGM',
      role: 'Liaison Officer (LO)',
      unit: 'Environment & Forestry National Competition',
      category: 'Committee',
      period: 'Sep 2025 – Oct 2026',
      summary:
        'Served as Liaison Officer coordinating delegate mobility, communication, safety, and venue readiness for national high school participants.',
    },
    {
      id: 9,
      organization: 'Dinamika Rimba Raya (Forestry Orientation)',
      role: 'Coordinator of Mentors',
      unit: 'Faculty of Forestry UGM',
      category: 'Leadership',
      period: 'Sep 2024 – Feb 2025',
      summary:
        'Coordinated mentor staff, prepared mentoring materials and roleplay sessions, and guided incoming Faculty of Forestry freshmen throughout orientation.',
    },
    {
      id: 10,
      organization: 'BEM KM Universitas Gadjah Mada',
      role: 'Personnel Staff — Data Analysis & Digital Dept. (ANDAL)',
      unit: 'BEM KM UGM, Personalia ANDAL',
      category: 'Organization',
      period: '2024',
      summary:
        'Handled internal personnel functions within the Data Analysis & Digital Department (ANDAL), supporting staff monitoring, coordination, and team performance.',
    },
  ],
  id: [
    {
      id: 1,
      organization: 'Fakultas Kehutanan, Universitas Gadjah Mada',
      role: 'Asisten Praktik — Pengukuran Sumber Daya Hutan (PUSDH)',
      unit: 'FKT UGM, PIC Modul Tegakan',
      category: 'Praktik Lapangan',
      period: 'Des 2026 – Sekarang',
      summary:
        'Mendampingi praktik lapangan wajib PUSDH sebagai PIC modul Tegakan Hutan meliputi DBH, tinggi pohon, volume, struktur & kesehatan tegakan, serta estimasi biomassa dan karbon.',
    },
    {
      id: 2,
      organization: 'Laboratorium Pengelolaan DAS, Departemen KSDH FKT UGM',
      role: 'Asisten Praktikum Konservasi Tanah dan Air (KTA)',
      unit: 'FKT UGM, Lab Pengelolaan DAS',
      category: 'Laboratorium',
      period: 'Sep – Nov 2026',
      summary:
        'Mendampingi praktikum Konservasi Tanah dan Air (KTA) mahasiswa S1 meliputi pemodelan erosi/AGNPS, praktikum hidrologi, hingga penilaian ujian lisan praktikan.',
    },
    {
      id: 3,
      organization: 'KKN-PPM UGM Sekala Wongsorejo',
      role: 'Anggota Tim & Koordinator Logistik',
      unit: 'Unit 2026-JI022, Desa Bimorejo, Banyuwangi',
      category: 'Pengabdian',
      period: 'Jun – Agu 2026',
      summary:
        'Menjalankan program pengabdian 50 hari dengan tanggung jawab logistik tim sekaligus program kerja uji pH air sungai dan penyusunan peta NDVI Sentinel-2A (1:11.000) yang diserahkan ke perangkat desa.',
    },
    {
      id: 4,
      organization: 'Kalurahan Sendangtirto Official',
      role: 'Videografer & Editor Video (Mitra Produksi Berkelanjutan)',
      unit: 'Kapanewon Berbah, Sleman, DIY',
      category: 'Produksi Video',
      period: '2025 – 2026',
      summary:
        'Menangani produksi video dari awal hingga akhir — pengambilan gambar lapangan, wawancara talkshow, editing, color grading, dan teaser 9:16 untuk 8 video tayang di YouTube resmi Kalurahan Sendangtirto (Sadranan Agung 2025–2026, TMMD, Monev PAAREDI).',
    },
    {
      id: 5,
      organization: 'Balai Besar TN Bromo Tengger Semeru (TNBTS)',
      role: 'Magang Mandiri Kehutanan',
      unit: 'Resort Ranupane, Jawa Timur',
      category: 'Magang',
      period: 'Jan – Feb 2026',
      summary:
        'Melaksanakan magang mandiri yang berbasis di Resort Ranupane, termasuk menjalankan program kerja pemetaan sebaran spesies invasif di jalur Ranu Kumbolo, pengamatan biodiversitas, serta pembuatan infografis edukasi pengunjung.',
    },
    {
      id: 6,
      organization: 'Kastrat LEM Fakultas Kehutanan UGM',
      role: 'Master of Ceremony (MC) — Diskusi Singkat',
      unit: 'Auditorium Fakultas Kehutanan UGM',
      category: 'Public Speaking',
      period: 'Nov 2025',
      summary:
        'Memandu forum kajian "Mining, Climate Crisis, and Environmental Justice: Protecting Indonesia’s Biodiversity Sustainable Future" di Auditorium FKT UGM bersama pembicara, akademisi, dan mahasiswa.',
    },
    {
      id: 7,
      organization: 'LEM Fakultas Kehutanan UGM',
      role: 'Ketua Bidang Kesehatan Mental',
      unit: 'Lembaga Eksekutif Mahasiswa, FKT UGM',
      category: 'Kepemimpinan',
      period: 'Okt 2024 – Des 2025',
      summary:
        'Memimpin operasional bidang, kampanye kesadaran, dan program kesejahteraan psikologis mahasiswa setelah sebelumnya menjabat sebagai staf (Apr–Sep 2024).',
    },
    {
      id: 8,
      organization: 'ENFORNATION — LEM Fakultas Kehutanan UGM',
      role: 'Liaison Officer (LO)',
      unit: 'Environment & Forestry National Competition',
      category: 'Kepanitiaan',
      period: 'Sep 2025 – Okt 2026',
      summary:
        'Bertugas sebagai LO dalam mendampingi mobilitas, komunikasi, keamanan, serta kesiapan teknis delegasi peserta kompetisi nasional tingkat SMA/SMK/MA.',
    },
    {
      id: 9,
      organization: 'Dinamika Rimba Raya (Kaderisasi Kehutanan)',
      role: 'Koordinator Pemandu',
      unit: 'Fakultas Kehutanan UGM',
      category: 'Kepemimpinan',
      period: 'Sep 2024 – Feb 2025',
      summary:
        'Mengoordinasikan staf pemandu, menyiapkan skenario dan pelaksanaan sesi roleplay, serta mengawal pendampingan mahasiswa baru Fakultas Kehutanan UGM.',
    },
    {
      id: 10,
      organization: 'BEM KM Universitas Gadjah Mada',
      role: 'Staf Personalia — Departemen Analisis Data & Digital (ANDAL)',
      unit: 'BEM KM UGM, Personalia ANDAL',
      category: 'Organisasi',
      period: '2024',
      summary:
        'Menjalankan fungsi personalia internal Departemen Analisis Data dan Digital (ANDAL), meliputi pemantauan progres staf, koordinasi internal, dan penjagaan kinerja tim.',
    },
  ],
};

const CAPABILITIES_DATA: Record<Language, CapabilityGroup[]> = {
  en: [
    {
      title: 'Geospatial & Remote Sensing',
      summary:
        'Spatial workflows from satellite acquisition and DEM processing to live Web GIS layers and publication cartography.',
      tools: ['QGIS', 'Google Earth Engine', 'ArcGIS', 'Sentinel-2 NDVI', 'DEM & Hillshade', 'WMS / GeoJSON'],
    },
    {
      title: 'Visual, UI & Graphic Design',
      summary:
        'Editorial posters, infographic systems, custom wearable UI, and clean digital layouts built in Figma and Blender.',
      tools: ['Figma', 'Graphic & Poster Design', 'Infographics', 'Wearable / Web UI', 'Blender 3D Relief', 'Canva'],
    },
    {
      title: 'Video Production, Editing & Motion',
      summary:
        'End-to-end field videography, cultural & government event documentation, talkshow cuts, color grading, and 9:16 teasers.',
      tools: ['Videography & Camera', 'CapCut', 'After Effects', 'Event & Talkshow Edit', 'YouTube & 9:16 Shorts', 'Color Grading'],
    },
    {
      title: 'Public Speaking & Facilitation',
      summary:
        'Confident live stage hosting, campus forum MC, on-camera interviewing, competition pitching, and large-group freshmen mentoring.',
      tools: ['Event MC & Hosting', 'Talkshow Interviewing', 'Forum Facilitation', 'Pitch & Presentation', 'Freshmen Mentoring'],
    },
    {
      title: 'Forestry & Field Science',
      summary:
        'Ground-truthed ecological surveys under rugged terrain, connecting biophysical sampling directly with spatial models.',
      tools: ['Forest Stand Inventory', 'DBH & Volume', 'Biomass & Carbon', 'Soil & Water Conservation', 'Forestry OHS / K3'],
    },
  ],
  id: [
    {
      title: 'Geospasial & Penginderaan Jauh',
      summary:
        'Alur kerja spasial dari akuisisi citra satelit dan pengolahan DEM hingga Web GIS interaktif dan kartografi siap terbit.',
      tools: ['QGIS', 'Google Earth Engine', 'ArcGIS', 'Sentinel-2 NDVI', 'DEM & Hillshade', 'WMS / GeoJSON'],
    },
    {
      title: 'Desain Visual, UI & Grafis',
      summary:
        'Poster editorial, sistem infografis, desain UI jam pintar & web, serta tata letak visual tajam di Figma dan Blender.',
      tools: ['Figma', 'Desain Poster & Grafis', 'Infografis', 'UI Web & Wearable', 'Blender 3D Relief', 'Canva'],
    },
    {
      title: 'Produksi Video, Editing & Motion',
      summary:
        'Pengambilan gambar lapangan, liputan acara budaya & pemerintahan, penyuntingan talkshow, color grading, hingga teaser 9:16.',
      tools: ['Videografi & Kamera', 'CapCut', 'After Effects', 'Edit Acara & Talkshow', 'YouTube & Shorts 9:16', 'Color Grading'],
    },
    {
      title: 'Public Speaking & Fasilitasi',
      summary:
        'Pemanduan acara (MC) forum akademik, wawancara talkshow di depan kamera, presentasi kompetisi, hingga pendampingan mahasiswa baru.',
      tools: ['MC & Pemandu Acara', 'Wawancara Talkshow', 'Fasilitasi Forum', 'Presentasi & Pitching', 'Pendampingan Kaderisasi'],
    },
    {
      title: 'Kehutanan & Survei Lapangan',
      summary:
        'Pengukuran ekologi langsung di medan menantang yang menghubungkan data biofisik lapangan dengan pemodelan spasial.',
      tools: ['Inventarisasi Tegakan', 'DBH & Volume', 'Biomassa & Karbon', 'Konservasi Tanah & Air', 'K3 / OHS Kehutanan'],
    },
  ],
};

const PROJECTS_DATA: Record<Language, ProjectItem[]> = {
  en: [
    {
      id: 'srawung-bumi',
      title: 'SRAWUNG BUMI',
      subtitle: 'Live Geohazard Preparedness & Safe-Sector Routing Platform',
      year: '2026',
      location: 'Sleman & Indonesia-wide',
      coords: "7°32'28\"S, 110°26'46\"E",
      category: 'Geospatial Web App',
      disciplines: ['geospatial', 'product'],
      badge: 'Top 50 — MAGMA API Hack 2026',
      cover: '/images/projects/srawung-viewer.jpg',
      gallery: [
        {
          src: '/images/projects/srawung-viewer.jpg',
          caption: 'Public Geohazard Map Viewer with live PVMBG hazard layers and risk classification.',
        },
        {
          src: '/images/projects/srawung-eo.jpg',
          caption: 'Event Organizer spatial planner — buffer points, routes, GeoJSON import, and 6 WMS PVMBG overlays.',
        },
        {
          src: '/images/projects/srawung-briefing.jpg',
          caption: 'QR-accessible Public Safety Briefing filtering OSM hospitals & open shelters away from hazard vectors.',
        },
        {
          src: '/images/projects/srawung-admin.jpg',
          caption: 'Admin monitoring dashboard tracking active geological alerts and stakeholder sessions.',
        },
        {
          src: '/images/projects/srawung-poster.jpg',
          caption: 'Team SRAWUNG BUMI (UGM) official competition architecture & impact poster.',
        },
      ],
      shortDesc:
        'Real-time geological disaster readiness app integrating official MAGMA Indonesia PVMBG APIs, 6 WMS hazard layers, and directional safe-sector evacuation briefs.',
      context:
        'Public gatherings—concerts, trail runs, and community festivals—frequently operate near active volcanoes and fault zones across Indonesia without practical, venue-specific geological readiness briefs.',
      dataAndTools: [
        'MAGMA Indonesia PVMBG Live API',
        '6 Official PVMBG WMS Layers (KRB, ZKGT)',
        'OpenStreetMap (Hospitals & Shelters)',
        'Next.js & TypeScript',
        'PostgreSQL / GeoJSON',
      ],
      myRole:
        'Co-built with Ilham Ahmad Adani (Team SRAWUNG BUMI UGM). Led spatial hazard logic, WMS layer choreography (KRB Gunungapi, ZKGT, earthquake zones), UI/UX framing, and public briefing storytelling.',
      outputAndImpact:
        'Selected among the Top 50 Applications nationally out of submissions to the MAGMA Indonesia API Hack 2026 (PVMBG, Ministry of Energy & Mineral Resources). Pulls live data from 69 Indonesian volcanoes and generates instant QR safety briefings.',
      metrics: [
        { label: 'Recognition', value: 'Top 50 National' },
        { label: 'Live Volcanoes', value: '69 Monitored' },
        { label: 'PVMBG WMS', value: '6 Hazard Layers' },
      ],
      liveUrl: 'https://srawung-bumi-sigma.vercel.app/',
      repoUrl: 'https://github.com/YosandaSaputra/srawung-bumi',
    },
    {
      id: 'sendangtirto-video',
      title: 'Kalurahan Sendangtirto — Video Productions',
      subtitle: 'End-to-End Videography, Cultural Docs, Talkshows & 9:16 Shorts',
      year: '2025 – 2026',
      location: 'Sendangtirto, Berbah, Sleman',
      coords: "7°49'04\"S, 110°25'54\"E",
      category: 'Video Production & Editing',
      disciplines: ['video'],
      badge: '8 Published YouTube Films',
      cover: '/images/projects/sendangtirto-video-cover.webp',
      gallery: [
        {
          src: '/images/projects/sendangtirto-video-cover.webp',
          caption: 'Sadranan Agung Wotgaleh — cultural heritage coverage captured and graded for Kalurahan Sendangtirto Official.',
        },
        {
          src: '/images/projects/sendangtirto-talkshow.webp',
          caption: 'On-camera interview & talkshow production with the Chair of KDMP Sendangtirto.',
        },
        {
          src: '/images/projects/sendangtirto-paaredi.webp',
          caption: 'Provincial-level Monev PAAREDI Pokja 1 TP PKK event coverage and editing.',
        },
      ],
      videos: [
        {
          id: 'OS-UCBNnKSw',
          title: 'Sadranan Agung Wotgaleh Sendangtirto 2026',
          category: 'Cultural Doc',
          year: '2026',
          format: 'landscape',
          role: 'Shoot & Edit',
        },
        {
          id: 'RihIj01hFXU',
          title: 'Sadranan Agung Wotgaleh Kalurahan Sendangtirto 2025',
          category: 'Cultural Doc',
          year: '2025',
          format: 'landscape',
          role: 'Shoot & Edit',
        },
        {
          id: 'aRZQrXeQeug',
          title: 'Upacara Penutupan Kegiatan TMMD Kalurahan Sendangtirto 2026',
          category: 'Government Event',
          year: '2026',
          format: 'landscape',
          role: 'Shoot & Edit',
        },
        {
          id: 'xids-aNtFM0',
          title: 'Monev PAAREDI Pokja 1 TP PKK Tingkat Provinsi',
          category: 'Government Event',
          year: '2025',
          format: 'landscape',
          role: 'Shoot & Edit',
        },
        {
          id: 'v1sG2fpD2gs',
          title: 'Bincang bersama Ketua KDMP Sendangtirto (Bapak H. Ardi, S.Ag, M.Mpar, MM)',
          category: 'Talkshow',
          year: '2025',
          format: 'landscape',
          role: 'Host, Shoot & Edit',
        },
        {
          id: 'fRGtAk0Uxo0',
          title: 'Obrolan bersama Ketua BUMKal Sendangtirto',
          category: 'Talkshow',
          year: '2025',
          format: 'landscape',
          role: 'Shoot & Edit',
        },
        {
          id: 'z3hxV9KbyoM',
          title: 'Teaser Sadranan Kalurahan Sendangtirto 2025',
          category: 'Short / Teaser',
          year: '2025',
          format: 'short',
          role: 'Shoot & Edit',
        },
        {
          id: '1huVad96vi0',
          title: 'Trailer Monev PAAREDI Kalurahan Sendangtirto 2025',
          category: 'Short / Trailer',
          year: '2025',
          format: 'short',
          role: 'Shoot & Edit',
        },
      ],
      shortDesc:
        'Recurring videography and video editing partner for Kalurahan Sendangtirto Official — spanning 8 published YouTube films across cultural traditions, village talkshows, TMMD ceremonies, and 9:16 teasers.',
      context:
        'Kalurahan Sendangtirto needed consistent, clear visual storytelling across annual cultural heritage events (Sadranan Agung Wotgaleh 2025 & 2026), provincial evaluations (Monev PAAREDI), civic milestones (TMMD), and leader interviews on their official YouTube channel.',
      dataAndTools: [
        'Field Videography & Camera',
        'CapCut & After Effects',
        'Color Grading & Audio Cleanup',
        '16:9 YouTube & 9:16 Shorts',
        'Talkshow Interviewing',
      ],
      myRole:
        'Handled end-to-end production across all 8 published releases: on-site camera operation, b-roll direction, on-camera interviewing (KDMP talkshow), pacing, color grading, lower-thirds/titles, and vertical teaser cuts.',
      outputAndImpact:
        'Delivered 8 official public releases across two consecutive years (2025–2026), earning recurring trust from the village government alongside my Sendangtirto editorial topographic map.',
      metrics: [
        { label: 'Published', value: '8 YT Videos' },
        { label: 'Formats', value: '6 Films · 2 Shorts' },
        { label: 'Scope', value: 'Shoot & Edit' },
      ],
    },
    {
      id: 'runcoach-app',
      title: 'RunCoach App UI',
      subtitle: 'Running Training Companion & Telemetry Interface in Figma',
      year: '2026',
      location: 'Personal Product',
      coords: 'Mobile & Web UI',
      category: 'Product & UI Design',
      disciplines: ['product', 'visual'],
      badge: 'Live Demo + Figma',
      cover: '/images/projects/runcoach-v4.jpg',
      gallery: [
        {
          src: '/images/projects/runcoach-v4.jpg',
          caption: 'Final 5-screen system (Home, Trends & Analytics, Garmin Schedule, Activity Detail, and Athlete Profile).',
        },
        {
          src: '/images/projects/runcoach-iterasi.jpg',
          caption: 'Design evolution from 3 early visual concepts (v1) through outdoor-contrast refinement (v2–v3).',
        },
      ],
      shortDesc:
        'End-to-end UI design for a personal running coach app built in Figma, from initial visual exploration to a 5-screen telemetry interface designed around Garmin and Intervals.icu metrics.',
      context:
        'Runners often jump between separate apps to check readiness, heart-rate zones, weekly schedules, and race predictions. RunCoach consolidates those training metrics into one clear mobile-first view.',
      dataAndTools: [
        'Figma UI System & Auto-Layout',
        'Data Visualization & Telemetry Cards',
        'Garmin / Intervals.icu Metrics',
        'Mobile-First Interface Architecture',
      ],
      myRole:
        'Designed the complete interface across 4 iterations in Figma, structured the information hierarchy for quick pre-run scanning, and built a working private prototype.',
      outputAndImpact:
        'Produced a cohesive 5-screen running companion UI system, with every screen and iteration documented cleanly in Figma for direct view-only inspection.',
      metrics: [
        { label: 'Core Screens', value: '5 Final Views' },
        { label: 'Iterations', value: 'v1 to v4' },
        { label: 'Deliverable', value: 'Live Demo & Figma' },
      ],
      liveUrl: 'https://runcoach-interactive-demo.vercel.app',
      figmaUrl: 'https://www.figma.com/design/36TkLh1T25VeejsDiXNSf0/RunCoach-%E2%80%94-Glass-Design-Concepts?node-id=0-1',
    },
    {
      id: 'watchface-studio',
      title: 'Custom Watch Face Studio',
      subtitle: 'Cross-Device Wearable UI, Custom Vector Assets & AOD Systems',
      year: '2026',
      location: 'Personal Design Studio',
      coords: 'Garmin, Amazfit & Xiaomi',
      category: 'Wearable UI & Vector',
      disciplines: ['visual', 'product'],
      badge: '6 Wearable UI Series',
      cover: '/images/projects/watchface-promo.jpg',
      gallery: [
        {
          src: '/images/projects/watchface-promo.jpg',
          caption: 'Portfolio overview of custom circular AMOLED watch faces engineered for glanceability and AOD efficiency.',
        },
        {
          src: '/images/projects/wf-raiden.jpg',
          caption: 'Raiden Shogun (Garmin FR 165, 390x390 AMOLED) with 16 switchable fitness metrics and burn-in safe AOD.',
        },
        {
          src: '/images/projects/wf-arlecchino.jpg',
          caption: 'Arlecchino Chronograph (Garmin FR 165) analog-hybrid dial with 3 sub-dials and 4 visual states.',
        },
        {
          src: '/images/projects/wf-arlecchino-comp.jpg',
          caption: 'Editable Figma vector component library for Arlecchino watch hands, icons, and sub-dials.',
        },
        {
          src: '/images/projects/wf-nailoong.jpg',
          caption: 'Nailoong 6 Modes (Garmin FR 165) custom client commission with switchable poses and color bubbles.',
        },
        {
          src: '/images/projects/wf-chopper.jpg',
          caption: 'Chopper One Piece (Garmin Instinct 2S, 163x156 1-bit MIP) in dark and light monochrome themes.',
        },
        {
          src: '/images/projects/wf-cartoon.jpg',
          caption: 'Cartoon Trio (Amazfit Active 2 Round, 466x466 Zepp OS) covering Peek Yellow, Halloween Night, and Comic Strip.',
        },
        {
          src: '/images/projects/wf-pikachu.jpg',
          caption: 'Pocket Pikachu (Xiaomi Smart Band 11, 212x520) pixel-art wearable UI with AOD dark mode.',
        },
      ],
      shortDesc:
        'Six custom wearable UI series designed in Figma across Garmin FR 165, Garmin Instinct 2S, Amazfit Active 2, and Xiaomi Smart Band 11 — complete with vector components and AOD modes.',
      context:
        'Each smartwatch platform has strict screen constraints — from 390x390 AMOLED circles to 163x156 1-bit monochrome MIP and narrow 212x520 pill displays — requiring tailored typography and pixel-precise vector layouts.',
      dataAndTools: [
        'Figma Vector & Component Libraries',
        'Wearable Micro-Typography',
        'AMOLED AOD & 1-Bit MIP Design',
        'Garmin Connect IQ & Zepp OS Specs',
      ],
      myRole:
        'Sole designer — crafted custom vector illustrations, watch hands, digit sets, multi-theme palettes, AOD states, and developer coordinate handoffs in Figma.',
      outputAndImpact:
        'Built a unified 6-series wearable UI catalog across 4 hardware formats, organized into one inspectable Figma file ready for client commissions and device builds.',
      metrics: [
        { label: 'Collection', value: '6 UI Series' },
        { label: 'Devices', value: '4 Watch Formats' },
        { label: 'Assets', value: '100% Editable Figma' },
      ],
      figmaUrl: 'https://www.figma.com/design/8Z5JNqLppcH1qMzGkJdjY4/Face-Watch?node-id=0-1',
    },
    {
      id: 'telusur-semeru-brand',
      title: 'Telusur Semeru — Brand & Campaign',
      subtitle: 'Visual Identity, Conservation Infographics & A4 Report Cover',
      year: '2026',
      location: 'BB TN Bromo Tengger Semeru',
      coords: 'Figma Brand & Print',
      category: 'Brand & Campaign Design',
      disciplines: ['visual', 'geospatial'],
      badge: 'TNBTS Visual System',
      cover: '/images/projects/tnbts-feed-comingsoon.jpg',
      gallery: [
        {
          src: '/images/projects/tnbts-feed-comingsoon.jpg',
          caption: '3-slide launch feed banner blending Semeru-Bromo landscape photography with custom vector ethnic motifs.',
        },
        {
          src: '/images/projects/tnbts-cover-a4.jpg',
          caption: 'A4 final internship report cover combining topographic line texture, field map callouts, and institutional typography.',
        },
        {
          src: '/images/projects/tnbts-infografis-set.jpg',
          caption: 'Four conservation education posters: invasive species, landslide hazards, non-timber forest products, and trail evaluation.',
        },
        {
          src: '/images/projects/tnbts-filosofi-logo.jpg',
          caption: 'Logo philosophy and visual identity guidelines for the Telusur Semeru UGM Forestry internship team.',
        },
      ],
      shortDesc:
        'Complete visual identity and publication system designed in Figma for the UGM Forestry internship team at Bromo Tengger Semeru National Park.',
      context:
        'Field conservation work often stays locked inside dense academic reports. Our team needed one cohesive visual language for public social media updates, visitor infographics, and our formal report cover.',
      dataAndTools: [
        'Figma Brand & Layout Systems',
        'Custom Vector Logo & Motifs',
        'Editorial Print Cover (A4)',
        'Conservation Infographics (9:16)',
      ],
      myRole:
        'Designed the Telusur Semeru logo, custom vector patterns, Instagram feed/story templates, A4 final report cover, and conservation infographic series.',
      outputAndImpact:
        'Delivered a consistent visual identity across social media announcements, 4 educational field infographics, and the official faculty internship report.',
      metrics: [
        { label: 'Infographics', value: '4 Field Posters' },
        { label: 'Deliverables', value: 'Logo, Feed & Print' },
        { label: 'Tool', value: 'Built in Figma' },
      ],
    },
    {
      id: 'mc-kajian-kehutanan',
      title: 'Master of Ceremony — Diskusi Singkat',
      subtitle: 'Stage Hosting & Forum Communication at Faculty of Forestry UGM',
      year: '2025',
      location: 'Auditorium FKT UGM, Yogyakarta',
      coords: "7°46'02\"S, 110°22'43\"E",
      category: 'Public Speaking & MC',
      disciplines: ['speaking'],
      badge: 'Stage Host · 18 Nov 2025',
      cover: '/images/projects/mc-diskusi-stage.webp',
      gallery: [
        {
          src: '/images/projects/mc-diskusi-stage.webp',
          caption: 'Opening and guiding "Diskusi Singkat: Mining, Climate Crisis, and Environmental Justice" at Auditorium Fakultas Kehutanan UGM (18 Nov 2025).',
        },
        {
          src: '/images/projects/mc-diskusi-hosting.webp',
          caption: 'Co-hosting live stage transitions, speaker introductions, and audience cues with cue cards.',
        },
        {
          src: '/images/projects/mc-diskusi-auditorium.webp',
          caption: 'Auditorium hall and keynote backdrop organized by Kastrat LEM Fakultas Kehutanan UGM & CDC Forestry.',
        },
        {
          src: '/images/projects/mc-diskusi-venue.webp',
          caption: 'Pre-event registration and participant arrival at Auditorium Fakultas Kehutanan UGM.',
        },
        {
          src: '/images/projects/sendangtirto-talkshow.webp',
          caption: 'On-camera talkshow hosting & interviewing the Chair of KDMP Sendangtirto for Kalurahan Sendangtirto Official.',
        },
      ],
      shortDesc:
        'Co-hosted the forestry & environmental policy forum "Mining, Climate Crisis, and Environmental Justice" at Auditorium FKT UGM alongside on-camera talkshow hosting for Kalurahan Sendangtirto.',
      context:
        'Organized by Kastrat LEM Fakultas Kehutanan UGM, Diskusi Singkat brought together academics, invited speakers, and forestry students to unpack mining impacts, climate crisis, and biodiversity protection — requiring structured pacing and engaging stage presence.',
      dataAndTools: [
        'Event MC & Stage Flow',
        'Co-Host Coordination',
        'Audience Engagement',
        'On-Camera Interviewing',
        'Script & Cue Management',
      ],
      myRole:
        'Served as Master of Ceremony (MC) — opening the plenary, maintaining formal-yet-approachable energy, introducing speakers and moderation blocks, handling timekeeping, and closing sessions smoothly.',
      outputAndImpact:
        'Kept the entire auditorium program running on schedule while building cross-format speaking versatility spanning live academic stages, freshmen mentoring, and recorded village talkshows.',
      metrics: [
        { label: 'Event', value: 'Diskusi Singkat' },
        { label: 'Venue', value: 'Auditorium FKT UGM' },
        { label: 'Role', value: 'MC & Talkshow Host' },
      ],
    },
    {
      id: 'editorial-social-media',
      title: 'Outdoor & Running Editorial Design',
      subtitle: 'Story-Driven Instagram Carousels, Mountain Logs & Running Recaps',
      year: '2026',
      location: 'Mount Prau, Kebumen & Yogyakarta',
      coords: 'Figma Social Editorial',
      category: 'Social Media & Graphic',
      disciplines: ['visual'],
      badge: 'Carousel & Story Systems',
      cover: '/images/projects/social-prau.jpg',
      gallery: [
        {
          src: '/images/projects/social-prau.jpg',
          caption: 'Mount Prau (2,565 m ASL) seamless multi-slide Instagram carousel with chapter timestamps and photo collage framing.',
        },
        {
          src: '/images/projects/social-kebumen.jpg',
          caption: 'Roots for Tomorrow (Kebumen) tree-planting documentation spread combining documentary photos with clean editorial type.',
        },
        {
          src: '/images/projects/social-story-outdoor.jpg',
          caption: 'Vertical 9:16 hiking story templates for Mount Prau, Mount Ungaran, and Mount Andong with elevation and route notes.',
        },
        {
          src: '/images/projects/social-runwithyos.jpg',
          caption: 'RunWithYos weekly running recap carousel combining personal training logs, pace tables, and kinetic typography.',
        },
      ],
      shortDesc:
        'A curated series of seamless Instagram carousels and 9:16 story layouts crafted in Figma for mountain expeditions, tree-planting archives, and weekly running logs.',
      context:
        'Turning raw outdoor photography and workout logs into structured visual stories that read smoothly on mobile without relying on generic social media templates.',
      dataAndTools: [
        'Figma Seamless Carousel Grids',
        'Editorial Typography & Photo Framing',
        '9:16 Story Templates',
        'Activity Log Data Layout',
      ],
      myRole:
        'Art direction, photo curation, typography hierarchy, and multi-slide layout production for both outdoor archives and running series.',
      outputAndImpact:
        'Created a recognizable editorial style across 4:5 multi-slide carousels and 9:16 vertical stories covering hiking, reforestation, and distance running.',
      metrics: [
        { label: 'Formats', value: '4:5 Feed & 9:16 Story' },
        { label: 'Series', value: 'Outdoor & Running' },
        { label: 'Workflow', value: '100% Figma' },
      ],
    },
    {
      id: 'tnbts-ias',
      title: 'Ranu Kumbolo IAS Mapping',
      subtitle: 'Invasive Alien Species Distribution & Visitor Education System',
      year: '2026',
      location: 'BB TN Bromo Tengger Semeru',
      coords: "8°03'04\"S, 112°55'02\"E",
      category: 'Conservation GIS',
      disciplines: ['geospatial', 'visual'],
      badge: 'Field Survey (2,400 m ASL)',
      cover: '/images/projects/tnbts-ias-map.jpg',
      gallery: [
        {
          src: '/images/projects/tnbts-ias-map.jpg',
          caption: '1:20,000 WGS 84 UTM Zone 49S invasive species distribution map from Trailhead to Ranu Kumbolo Shelter.',
        },
        {
          src: '/images/projects/tnbts-ias-infographic.jpg',
          caption: 'Public conservation infographic documenting Verbena brasiliensis, Chromolaena odorata, and Acacia decurrens.',
        },
      ],
      shortDesc:
        'GPS groundcheck and cartographic analysis of three invasive plant species along the Ranu Kumbolo hiking corridor, paired with restoration recommendations.',
      context:
        'High hiker traffic along the Ranu Kumbolo corridor acts as an anthropogenic dispersal vector for aggressive invasive species that suppress native montane regeneration and heighten wildfire risk.',
      dataAndTools: [
        'QGIS (WGS 84 / UTM Zone 49S)',
        'Field GPS Groundcheck (Jan 17–18, 2026)',
        'RBI Base Map & Satellite Imagery',
        'Figma & Cartographic Editorial Layout',
      ],
      myRole:
        'Completed independent internship at Resort Ranupane, executed GPS plotting across Pos 1–Pos 4 to Ranu Kumbolo Shelter as a key work program, produced the 1:20,000 distribution map, and designed the educational visitor infographic.',
      outputAndImpact:
        'Confirmed a strong linear clustering pattern tied to trail disturbance and open-canopy zones, producing four actionable park-management recommendations: routine trail monitoring, selective mechanical control, hiker education, and native vegetation rehabilitation.',
      metrics: [
        { label: 'Map Scale', value: '1 : 20,000' },
        { label: 'Species Tracked', value: '3 Key IAS' },
        { label: 'Elevation', value: '~2,400 m ASL' },
      ],
    },
    {
      id: 'bimorejo-ndvi',
      title: 'Bimorejo Coastal NDVI Atlas',
      subtitle: 'Sentinel-2A Vegetation Density & Rural Land-Use Planning Map',
      year: '2026',
      location: 'Desa Bimorejo, Banyuwangi',
      coords: "7°58'17\"S, 114°24'53\"E",
      category: 'Remote Sensing',
      disciplines: ['geospatial'],
      badge: 'KKN-PPM UGM Village Handover',
      cover: '/images/projects/bimorejo-ndvi-map.jpg',
      gallery: [
        {
          src: '/images/projects/bimorejo-ndvi-map.jpg',
          caption: 'Official 1:11,000 Sentinel-2 Level-2A NDVI vegetation density and land-use map handed over to Desa Bimorejo.',
        },
      ],
      shortDesc:
        'High-resolution Sentinel-2A NDVI classification separating dense ecological buffers from open coastal zones to guide village spatial planning.',
      context:
        'Coastal village planners in Bimorejo (Wongsorejo, Banyuwangi) needed an accessible spatial baseline to distinguish dense vegetation recharge zones from sparse/open areas suitable for planned infrastructure.',
      dataAndTools: [
        'Sentinel-2 Level-2A (Copernicus Browser 2026)',
        'QGIS (UTM Zone 49S)',
        'BIG / RBI Administrative Boundaries',
        'OpenStreetMap Road & Hydro Network',
        'Field River pH Testing',
      ],
      myRole:
        'Spatial analyst and logistics facilitator for KKN-PPM UGM Unit 2026-JI022 (Sekala Wongsorejo). Processed Sentinel-2 NDVI bands, integrated village road/river geometry, conducted river pH checks, and designed the print-ready map sheet.',
      outputAndImpact:
        'Formally handed over to the Bimorejo Village Government as a decision reference for protecting dense canopy buffers against erosion and directing planned residential/infrastructure growth toward low-density zones.',
      metrics: [
        { label: 'Map Scale', value: '1 : 11,000' },
        { label: 'Sensor', value: 'Sentinel-2A' },
        { label: 'Program', value: '50 Days Field' },
      ],
    },
    {
      id: 'diy-3d-topo',
      title: 'DIY & Sleman 3D Terrain Atlas',
      subtitle: 'DEM-Derived Slope Analysis & Blender Cycles 3D Cartography',
      year: '2026',
      location: 'Yogyakarta & Sleman Regency',
      coords: "7°43'10\"S, 110°24'15\"E",
      category: '3D Cartography',
      disciplines: ['geospatial', 'visual'],
      badge: 'QGIS × Blender Cycles',
      cover: '/images/projects/diy-3d-topdown.jpg',
      gallery: [
        {
          src: '/images/projects/diy-3d-topdown.jpg',
          caption: 'Top-down Blender Cycles studio relief render of Special Region of Yogyakarta (DIY) elevation & slope.',
        },
        {
          src: '/images/projects/diy-3d-full.jpg',
          caption: 'Full 3D vertical topographic editorial infographic communicating Yogyakarta’s Merapi-to-coast elevation gradient.',
        },
        {
          src: '/images/projects/sleman-3d-slope.jpg',
          caption: 'Sleman Regency 3D slope classification poster highlighting volcanic flank steepness and urban foothill transitions.',
        },
      ],
      shortDesc:
        'Transforming raw 16-bit DEM rasters and multi-directional hillshades into tactile 3D relief posters for accessible geographic communication.',
      context:
        'Conventional flat choropleth slope maps often fail to convey the dramatic topographic gradient from Mount Merapi down to the southern coast of Yogyakarta to non-technical audiences.',
      dataAndTools: [
        'QGIS (DEM Reprojection & Slope Derivatives)',
        '16-bit Heightmap & Slope Texture Export',
        'Blender Cycles (GPU Cloud Render)',
        'Editorial Poster Typography',
      ],
      myRole:
        'Solo creator — engineered the QGIS-to-Blender heightmap pipeline, calibrated directional lighting and exaggerated relief shading, and composed the final geographic infographic posters.',
      outputAndImpact:
        'Produced a repeatable open-data 3D cartography workflow turning technical raster elevation datasets into high-impact visual explainers suitable for environmental outreach and regional planning.',
      metrics: [
        { label: 'Heightmap', value: '16-bit DEM' },
        { label: 'Renderer', value: 'Blender Cycles' },
        { label: 'Coverage', value: 'DIY & Sleman' },
      ],
    },
    {
      id: 'sendangtirto-poster',
      title: 'Sendangtirto Dark-Gold Editorial Map',
      subtitle: 'Minimalist Vector Street Art & Print Poster Typography',
      year: '2026',
      location: 'Sendangtirto, Berbah, Sleman',
      coords: "7°49'04\"S, 110°25'54\"E",
      category: 'Graphic & Map Art',
      disciplines: ['visual', 'geospatial'],
      badge: 'Editorial Print Poster',
      cover: '/images/projects/poster-sendangtirto.jpg',
      gallery: [
        {
          src: '/images/projects/poster-sendangtirto.jpg',
          caption: '9:16 dark-gold vector street poster of Sendangtirto (5.28 km², 1:20,000) blending OpenStreetMap geometry with luxury editorial typography.',
        },
      ],
      shortDesc:
        'A print-ready dark-gold graphic poster transforming OpenStreetMap village road networks and boundaries into minimalist wall art.',
      context:
        'Demonstrating how raw administrative and street-network vector data can be styled beyond technical maps into refined editorial graphic design.',
      dataAndTools: [
        'OpenStreetMap Vector Styling',
        'QGIS & SVG Export',
        'Figma / Editorial Typography',
        'Print Layout (9:16 Dark-Gold)',
      ],
      myRole:
        'Solo designer — curated vector hierarchy, glow-accented boundary framing, custom scale bar, and serif poster typography.',
      outputAndImpact:
        'Showcases precision visual craft combining technical cartographic accuracy (5.28 km², UTM 49S, 1:20,000) with high-end graphic aesthetics.',
      metrics: [
        { label: 'Area', value: '5.28 km²' },
        { label: 'Scale', value: '1 : 20,000' },
        { label: 'Format', value: '9:16 Print Art' },
      ],
    },
  ],
  id: [
    {
      id: 'srawung-bumi',
      title: 'SRAWUNG BUMI',
      subtitle: 'Platform Kesiapsiagaan Bencana Geologi & Rute Sektor Aman',
      year: '2026',
      location: 'Sleman & Seluruh Indonesia',
      coords: "7°32'28\"S, 110°26'46\"E",
      category: 'Aplikasi Web Geospasial',
      disciplines: ['geospatial', 'product'],
      badge: 'Top 50 — MAGMA API Hack 2026',
      cover: '/images/projects/srawung-viewer.jpg',
      gallery: [
        {
          src: '/images/projects/srawung-viewer.jpg',
          caption: 'Tampilan Peta Publik dengan layer bahaya PVMBG langsung dan klasifikasi risiko lokasi.',
        },
        {
          src: '/images/projects/srawung-eo.jpg',
          caption: 'Perencana spasial penyelenggara acara — titik buffer, rute, impor GeoJSON, dan 6 layer WMS PVMBG.',
        },
        {
          src: '/images/projects/srawung-briefing.jpg',
          caption: 'Briefing keselamatan publik berbasis QR yang menyaring rumah sakit dan ruang terbuka OSM menjauh dari arah bahaya.',
        },
        {
          src: '/images/projects/srawung-admin.jpg',
          caption: 'Dashboard pemantauan admin untuk aktivitas peringatan geologi dan sesi pengguna.',
        },
        {
          src: '/images/projects/srawung-poster.jpg',
          caption: 'Poster resmi arsitektur dan dampak Tim SRAWUNG BUMI (UGM).',
        },
      ],
      shortDesc:
        'Aplikasi mitigasi bencana geologi real-time yang mengintegrasikan API resmi MAGMA Indonesia PVMBG, 6 layer WMS bahaya, dan briefing evakuasi sektor aman.',
      context:
        'Banyak kegiatan publik di Indonesia seperti konser, lari trail, dan festival komunitas berlangsung di sekitar gunung api aktif dan zona sesar tanpa panduan kesiapsiagaan geologi khusus lokasi.',
      dataAndTools: [
        'MAGMA Indonesia PVMBG Live API',
        '6 Layer WMS Resmi PVMBG (KRB, ZKGT)',
        'OpenStreetMap (RS & Ruang Terbuka)',
        'Next.js & TypeScript',
        'PostgreSQL / GeoJSON',
      ],
      myRole:
        'Dibangun bersama Ilham Ahmad Adani (Tim SRAWUNG BUMI UGM). Memimpin logika bahaya spasial, integrasi layer WMS (KRB Gunungapi, ZKGT, gempa), arah UI/UX, serta narasi briefing publik.',
      outputAndImpact:
        'Terpilih dalam Top 50 Aplikasi Nasional MAGMA Indonesia API Hack 2026 (PVMBG, Kementerian ESDM). Menarik data langsung 69 gunung api Indonesia dan menghasilkan briefing keselamatan instan lewat QR.',
      metrics: [
        { label: 'Pencapaian', value: 'Top 50 Nasional' },
        { label: 'Gunung Api', value: '69 Dipantau Live' },
        { label: 'WMS PVMBG', value: '6 Layer Bahaya' },
      ],
      liveUrl: 'https://srawung-bumi-sigma.vercel.app/',
      repoUrl: 'https://github.com/YosandaSaputra/srawung-bumi',
    },
    {
      id: 'sendangtirto-video',
      title: 'Kalurahan Sendangtirto — Produksi Video',
      subtitle: 'Videografi Lapangan, Dokumenter Budaya, Talkshow & Shorts 9:16',
      year: '2025 – 2026',
      location: 'Sendangtirto, Berbah, Sleman',
      coords: "7°49'04\"S, 110°25'54\"E",
      category: 'Produksi & Editing Video',
      disciplines: ['video'],
      badge: '8 Video Tayang YouTube',
      cover: '/images/projects/sendangtirto-video-cover.webp',
      gallery: [
        {
          src: '/images/projects/sendangtirto-video-cover.webp',
          caption: 'Sadranan Agung Wotgaleh — dokumentasi tradisi budaya yang diambil dan disunting untuk kanal Kalurahan Sendangtirto Official.',
        },
        {
          src: '/images/projects/sendangtirto-talkshow.webp',
          caption: 'Produksi dan wawancara langsung bersama Ketua KDMP Sendangtirto.',
        },
        {
          src: '/images/projects/sendangtirto-paaredi.webp',
          caption: 'Liputan dan editing kegiatan Monev PAAREDI Pokja 1 TP PKK tingkat provinsi.',
        },
      ],
      videos: [
        {
          id: 'OS-UCBNnKSw',
          title: 'Sadranan Agung Wotgaleh Sendangtirto 2026',
          category: 'Dokumenter Budaya',
          year: '2026',
          format: 'landscape',
          role: 'Take & Edit',
        },
        {
          id: 'RihIj01hFXU',
          title: 'Sadranan Agung Wotgaleh Kalurahan Sendangtirto 2025',
          category: 'Dokumenter Budaya',
          year: '2025',
          format: 'landscape',
          role: 'Take & Edit',
        },
        {
          id: 'aRZQrXeQeug',
          title: 'Upacara Penutupan Kegiatan TMMD Kalurahan Sendangtirto 2026',
          category: 'Acara Pemerintahan',
          year: '2026',
          format: 'landscape',
          role: 'Take & Edit',
        },
        {
          id: 'xids-aNtFM0',
          title: 'Monev PAAREDI Pokja 1 TP PKK Tingkat Provinsi',
          category: 'Acara Pemerintahan',
          year: '2025',
          format: 'landscape',
          role: 'Take & Edit',
        },
        {
          id: 'v1sG2fpD2gs',
          title: 'Bincang bersama Ketua KDMP Sendangtirto (Bapak H. Ardi, S.Ag, M.Mpar, MM)',
          category: 'Talkshow',
          year: '2025',
          format: 'landscape',
          role: 'Host, Take & Edit',
        },
        {
          id: 'fRGtAk0Uxo0',
          title: 'Obrolan bersama Ketua BUMKal Sendangtirto',
          category: 'Talkshow',
          year: '2025',
          format: 'landscape',
          role: 'Take & Edit',
        },
        {
          id: 'z3hxV9KbyoM',
          title: 'Teaser Sadranan Kalurahan Sendangtirto 2025',
          category: 'Shorts / Teaser',
          year: '2025',
          format: 'short',
          role: 'Take & Edit',
        },
        {
          id: '1huVad96vi0',
          title: 'Trailer Monev PAAREDI Kalurahan Sendangtirto 2025',
          category: 'Shorts / Trailer',
          year: '2025',
          format: 'short',
          role: 'Take & Edit',
        },
      ],
      shortDesc:
        'Dipercaya berulang kali sebagai videografer dan editor Kalurahan Sendangtirto Official — menghasilkan 8 video YouTube tayang mulai dari tradisi Sadranan, talkshow tokoh desa, upacara TMMD, hingga teaser Shorts 9:16.',
      context:
        'Pemerintah Kalurahan Sendangtirto membutuhkan dokumentasi visual yang rapi dan komunikatif untuk publikasi kanal YouTube resmi, mencakup acara budaya tahunan (Sadranan Agung Wotgaleh 2025 & 2026), evaluasi tingkat provinsi (Monev PAAREDI), penutupan TMMD, dan bincang pengurus lembaga desa.',
      dataAndTools: [
        'Pengambilan Gambar Lapangan',
        'CapCut & After Effects',
        'Color Grading & Audio',
        'YouTube 16:9 & Shorts 9:16',
        'Wawancara Talkshow',
      ],
      myRole:
        'Menangani seluruh alur produksi di 8 video tayang: pengambilan video di lokasi, arahan b-roll, memandu wawancara talkshow KDMP, penyuntingan ritme cerita, color grading, grafis judul, serta pemotongan teaser vertikal.',
      outputAndImpact:
        '8 video resmi terbit selama 2 tahun berturut-turut (2025–2026) di kanal Kalurahan Sendangtirto Official, melengkapi karya poster peta topografi Sendangtirto untuk wilayah yang sama.',
      metrics: [
        { label: 'Tayang', value: '8 Video YT' },
        { label: 'Format', value: '6 Film · 2 Shorts' },
        { label: 'Cakupan', value: 'Take & Edit' },
      ],
    },
    {
      id: 'runcoach-app',
      title: 'UI Aplikasi RunCoach',
      subtitle: 'Antarmuka Pelatih Lari & Telemetri Latihan di Figma',
      year: '2026',
      location: 'Produk Pribadi',
      coords: 'UI Mobile & Web',
      category: 'Desain Produk & UI',
      disciplines: ['product', 'visual'],
      badge: 'Live Demo + Figma',
      cover: '/images/projects/runcoach-v4.jpg',
      gallery: [
        {
          src: '/images/projects/runcoach-v4.jpg',
          caption: 'Desain final 5 layar utama (Beranda, Tren & Analitik, Jadwal Garmin, Detail Aktivitas, dan Profil Atlet).',
        },
        {
          src: '/images/projects/runcoach-iterasi.jpg',
          caption: 'Proses iterasi dari 3 konsep awal (v1) hingga penyempurnaan kontras outdoor dan grafik telemetri (v2–v3).',
        },
      ],
      shortDesc:
        'Perancangan antarmuka aplikasi pendamping latihan lari di Figma, mulai dari eksplorasi konsep awal hingga 5 layar final berbasis data Garmin dan Intervals.icu.',
      context:
        'Pelari sering harus membuka beberapa aplikasi berbeda untuk mengecek kesiapan harian, zona detak jantung, jadwal latihan mingguan, dan prediksi waktu lomba. RunCoach menyatukannya dalam satu tampilan ringkas.',
      dataAndTools: [
        'Sistem UI & Auto-Layout Figma',
        'Visualisasi Data & Kartu Telemetri',
        'Metrik Garmin / Intervals.icu',
        'Arsitektur UI Mobile-First',
      ],
      myRole:
        'Merancang seluruh antarmuka dalam 4 tahap iterasi di Figma, menyusun hierarki data agar cepat dibaca sebelum lari, serta mengembangkan prototipe pribadinya.',
      outputAndImpact:
        'Menghasilkan sistem UI aplikasi pendamping lari 5 layar yang konsisten, lengkap dengan file Figma terstruktur yang bisa ditinjau langsung.',
      metrics: [
        { label: 'Layar Utama', value: '5 Layar Final' },
        { label: 'Proses', value: 'Iterasi v1–v4' },
        { label: 'Keluaran', value: 'Demo & Figma' },
      ],
      liveUrl: 'https://runcoach-interactive-demo.vercel.app',
      figmaUrl: 'https://www.figma.com/design/36TkLh1T25VeejsDiXNSf0/RunCoach-%E2%80%94-Glass-Design-Concepts?node-id=0-1',
    },
    {
      id: 'watchface-studio',
      title: 'Studio Custom Watch Face',
      subtitle: 'Desain UI Jam Pintar Lintas Perangkat, Aset Vektor & Mode AOD',
      year: '2026',
      location: 'Studio Desain Pribadi',
      coords: 'Garmin, Amazfit & Xiaomi',
      category: 'UI Wearable & Vektor',
      disciplines: ['visual', 'product'],
      badge: '6 Seri UI Wearable',
      cover: '/images/projects/watchface-promo.jpg',
      gallery: [
        {
          src: '/images/projects/watchface-promo.jpg',
          caption: 'Ringkasan koleksi tampilan jam pintar AMOLED yang dirancang tajam, informatif, dan hemat daya AOD.',
        },
        {
          src: '/images/projects/wf-raiden.jpg',
          caption: 'Raiden Shogun (Garmin FR 165, 390x390 AMOLED) dengan 16 metrik kebugaran dan mode AOD aman burn-in.',
        },
        {
          src: '/images/projects/wf-arlecchino.jpg',
          caption: 'Arlecchino Chronograph (Garmin FR 165) bergaya analog-hybrid dengan 3 sub-dial dan 4 tampilan tema.',
        },
        {
          src: '/images/projects/wf-arlecchino-comp.jpg',
          caption: 'Kumpulan komponen vektor di Figma untuk jarum jam, simbol, dan sub-dial Arlecchino.',
        },
        {
          src: '/images/projects/wf-nailoong.jpg',
          caption: 'Nailoong 6 Mode (Garmin FR 165) pesanan kustom dengan 6 pilihan pose karakter dan indikator warna.',
        },
        {
          src: '/images/projects/wf-chopper.jpg',
          caption: 'Chopper One Piece (Garmin Instinct 2S, 163x156 1-bit MIP) dalam tema gelap dan terang.',
        },
        {
          src: '/images/projects/wf-cartoon.jpg',
          caption: 'Cartoon Trio (Amazfit Active 2 Round, 466x466 Zepp OS) mencakup Peek Yellow, Halloween Night, dan Comic Strip.',
        },
        {
          src: '/images/projects/wf-pikachu.jpg',
          caption: 'Pocket Pikachu (Xiaomi Smart Band 11, 212x520) bergaya pixel art lengkap dengan tampilan AOD gelap.',
        },
      ],
      shortDesc:
        'Enam seri antarmuka jam pintar yang dirancang di Figma untuk Garmin FR 165, Garmin Instinct 2S, Amazfit Active 2, dan Xiaomi Smart Band 11 — lengkap dengan komponen vektor dan mode AOD.',
      context:
        'Tiap perangkat jam memiliki batas layar yang berbeda, mulai dari AMOLED bulat 390x390, layar monokrom 1-bit 163x156, hingga layar memanjang 212x520, sehingga menuntut tata letak presisi dan tipografi yang mudah dibaca sekilas.',
      dataAndTools: [
        'Ilustrasi Vektor & Komponen Figma',
        'Tipografi UI Layar Kecil',
        'Desain AOD AMOLED & MIP 1-Bit',
        'Spesifikasi Garmin Connect IQ & Zepp OS',
      ],
      myRole:
        'Desainer tunggal — membuat ilustrasi vektor, jarum jam, set angka, palet warna multi-tema, mode AOD, serta peta koordinat untuk proses build perangkat.',
      outputAndImpact:
        'Menghasilkan katalog 6 seri UI wearable lintas 4 ukuran layar yang seluruhnya tersusun rapi dalam satu file Figma yang bisa diperiksa langsung.',
      metrics: [
        { label: 'Koleksi', value: '6 Seri UI' },
        { label: 'Perangkat', value: '4 Format Layar' },
        { label: 'Aset', value: '100% Vektor Figma' },
      ],
      figmaUrl: 'https://www.figma.com/design/8Z5JNqLppcH1qMzGkJdjY4/Face-Watch?node-id=0-1',
    },
    {
      id: 'telusur-semeru-brand',
      title: 'Telusur Semeru — Identitas & Kampanye',
      subtitle: 'Identitas Visual, Infografis Konservasi & Cover Laporan A4',
      year: '2026',
      location: 'BB TN Bromo Tengger Semeru',
      coords: 'Brand & Cetak di Figma',
      category: 'Identitas & Kampanye',
      disciplines: ['visual', 'geospatial'],
      badge: 'Sistem Visual TNBTS',
      cover: '/images/projects/tnbts-feed-comingsoon.jpg',
      gallery: [
        {
          src: '/images/projects/tnbts-feed-comingsoon.jpg',
          caption: 'Banner feed 3 slide peluncuran Telusur Semeru yang memadukan foto lanskap Semeru-Bromo dengan motif vektor kustom.',
        },
        {
          src: '/images/projects/tnbts-cover-a4.jpg',
          caption: 'Desain cover Laporan Akhir Magang A4 dengan tekstur garis kontur topografi, cuplikan peta lapangan, dan tata letak resmi.',
        },
        {
          src: '/images/projects/tnbts-infografis-set.jpg',
          caption: 'Empat poster infografis konservasi: spesies invasif, titik rawan longsor, hasil hutan bukan kayu, dan evaluasi jalur pendakian.',
        },
        {
          src: '/images/projects/tnbts-filosofi-logo.jpg',
          caption: 'Penjabaran logo dan identitas visual tim magang Fakultas Kehutanan UGM di Taman Nasional Bromo Tengger Semeru.',
        },
      ],
      shortDesc:
        'Sistem identitas visual, publikasi media sosial, dan cover laporan cetak yang dirancang di Figma untuk tim magang Fakultas Kehutanan UGM di TNBTS.',
      context:
        'Hasil kajian lapangan kehutanan sering kali hanya berhenti di dokumen teknis. Tim membutuhkan satu bahasa visual yang konsisten untuk edukasi publik, infografis lapangan, dan laporan resmi.',
      dataAndTools: [
        'Sistem Brand & Layout Figma',
        'Logo & Motif Vektor Kustom',
        'Desain Cover Cetak (A4)',
        'Infografis Konservasi (9:16)',
      ],
      myRole:
        'Merancang logo Telusur Semeru, pola vektor kustom, template feed dan story Instagram, cover laporan akhir A4, serta seri infografis edukasi konservasi.',
      outputAndImpact:
        'Menghasilkan identitas visual terpadu dari publikasi pengenalan tim, 4 infografis kajian lapangan, hingga tampilan resmi laporan magang fakultas.',
      metrics: [
        { label: 'Infografis', value: '4 Poster Kajian' },
        { label: 'Keluaran', value: 'Logo, Feed & Cetak' },
        { label: 'Perangkat', value: 'Dirancang di Figma' },
      ],
    },
    {
      id: 'mc-kajian-kehutanan',
      title: 'Master of Ceremony — Diskusi Singkat',
      subtitle: 'Pemanduan Acara & Komunikasi Panggung di Fakultas Kehutanan UGM',
      year: '2025',
      location: 'Auditorium FKT UGM, Yogyakarta',
      coords: "7°46'02\"S, 110°22'43\"E",
      category: 'Public Speaking & MC',
      disciplines: ['speaking'],
      badge: 'MC Acara · 18 Nov 2025',
      cover: '/images/projects/mc-diskusi-stage.webp',
      gallery: [
        {
          src: '/images/projects/mc-diskusi-stage.webp',
          caption: 'Membuka dan memandu forum "Diskusi Singkat: Mining, Climate Crisis, and Environmental Justice" di Auditorium Fakultas Kehutanan UGM (18 Nov 2025).',
        },
        {
          src: '/images/projects/mc-diskusi-hosting.webp',
          caption: 'Kolaborasi bersama rekan MC menjaga alur transisi acara, pengenalan pembicara, dan interaksi peserta.',
        },
        {
          src: '/images/projects/mc-diskusi-auditorium.webp',
          caption: 'Suasana ruang auditorium dan panggung kajian yang diselenggarakan Kastrat LEM Fakultas Kehutanan UGM bersama CDC Forestry.',
        },
        {
          src: '/images/projects/mc-diskusi-venue.webp',
          caption: 'Meja registrasi peserta dan area pintu masuk Auditorium Fakultas Kehutanan UGM.',
        },
        {
          src: '/images/projects/sendangtirto-talkshow.webp',
          caption: 'Pengalaman memandu wawancara di depan kamera bersama Ketua KDMP Sendangtirto untuk kanal Kalurahan Sendangtirto Official.',
        },
      ],
      shortDesc:
        'Memandu forum kajian kehutanan "Mining, Climate Crisis, and Environmental Justice" di Auditorium FKT UGM, melengkapi pengalaman memandu talkshow wawancara di depan kamera.',
      context:
        'Diselenggarakan oleh Kastrat LEM Fakultas Kehutanan UGM, Diskusi Singkat menghadirkan akademisi, narasumber, dan mahasiswa untuk membahas isu pertambangan, krisis iklim, dan keadilan lingkungan sehingga membutuhkan alur panggung yang tertib dan komunikatif.',
      dataAndTools: [
        'MC & Alur Panggung',
        'Koordinasi Co-Host',
        'Interaksi Audiens',
        'Wawancara Depan Kamera',
        'Manajemen Cue & Waktu',
      ],
      myRole:
        'Bertugas sebagai Master of Ceremony (MC) — membuka rangkaian acara, menjaga suasana formal yang tetap hangat, mengantar sesi pembicara dan diskusi, mengatur ketepatan waktu, hingga menutup forum dengan rapi.',
      outputAndImpact:
        'Menjaga keseluruhan agenda auditorium berjalan tepat waktu sekaligus memperkuat jam terbang komunikasi publik di panggung forum akademik, kaderisasi mahasiswa baru, hingga wawancara talkshow video.',
      metrics: [
        { label: 'Acara', value: 'Diskusi Singkat' },
        { label: 'Lokasi', value: 'Auditorium FKT UGM' },
        { label: 'Peran', value: 'MC & Host Talkshow' },
      ],
    },
    {
      id: 'editorial-social-media',
      title: 'Desain Editorial Alam & Lari',
      subtitle: 'Carousel Instagram Bersambung, Catatan Pendakian & Rekap Lari',
      year: '2026',
      location: 'Gunung Prau, Kebumen & Yogyakarta',
      coords: 'Editorial Media Sosial',
      category: 'Media Sosial & Grafis',
      disciplines: ['visual'],
      badge: 'Sistem Carousel & Story',
      cover: '/images/projects/social-prau.jpg',
      gallery: [
        {
          src: '/images/projects/social-prau.jpg',
          caption: 'Carousel bersambung Gunung Prau (2.565 mdpl) dengan pembagian waktu pendakian dan bingkai kolase foto.',
        },
        {
          src: '/images/projects/social-kebumen.jpg',
          caption: 'Dokumentasi kegiatan penanaman bersama di Kebumen (Roots for Tomorrow) dengan komposisi foto dan tipografi editorial.',
        },
        {
          src: '/images/projects/social-story-outdoor.jpg',
          caption: 'Seri template story 9:16 pendakian Gunung Prau, Ungaran, dan Andong dilengkapi catatan ketinggian dan jalur.',
        },
        {
          src: '/images/projects/social-runwithyos.jpg',
          caption: 'Seri konten lari RunWithYos yang memadukan foto latihan, tabel pace mingguan, dan tipografi dinamis.',
        },
      ],
      shortDesc:
        'Kumpulan carousel Instagram bersambung dan tata letak story 9:16 yang dibuat di Figma untuk dokumentasi pendakian, kegiatan penanaman, dan rekap latihan lari.',
      context:
        'Mengubah dokumentasi foto lapangan dan catatan olahraga mentah menjadi cerita visual yang enak dibaca di layar ponsel tanpa bergantung pada template jadi.',
      dataAndTools: [
        'Grid Carousel Bersambung Figma',
        'Tipografi Editorial & Framing Foto',
        'Template Story 9:16',
        'Tata Letak Data Aktivitas Lari',
      ],
      myRole:
        'Mengatur arah visual, kurasi foto, hierarki tipografi, dan penyusunan tata letak multi-slide untuk arsip alam maupun seri konten lari.',
      outputAndImpact:
        'Membangun gaya visual yang konsisten pada format feed 4:5 dan story 9:16 untuk cerita pendakian, penanaman pohon, dan latihan lari jarak jauh.',
      metrics: [
        { label: 'Format', value: 'Feed 4:5 & Story 9:16' },
        { label: 'Tema', value: 'Alam & Lari' },
        { label: 'Alur Kerja', value: '100% Figma' },
      ],
    },
    {
      id: 'tnbts-ias',
      title: 'Pemetaan IAS Ranu Kumbolo',
      subtitle: 'Distribusi Spesies Asing Invasif & Infografis Edukasi Pengunjung',
      year: '2026',
      location: 'BB TN Bromo Tengger Semeru',
      coords: "8°03'04\"S, 112°55'02\"E",
      category: 'GIS Konservasi',
      disciplines: ['geospatial', 'visual'],
      badge: 'Survei Lapangan (2.400 mdpl)',
      cover: '/images/projects/tnbts-ias-map.jpg',
      gallery: [
        {
          src: '/images/projects/tnbts-ias-map.jpg',
          caption: 'Peta sebaran spesies invasif skala 1:20.000 (WGS 84 UTM Zona 49S) dari Gerbang Pendakian hingga Shelter Ranu Kumbolo.',
        },
        {
          src: '/images/projects/tnbts-ias-infographic.jpg',
          caption: 'Infografis konservasi publik untuk Verbena brasiliensis, Chromolaena odorata, dan Acacia decurrens.',
        },
      ],
      shortDesc:
        'Groundcheck GPS dan pemetaan kartografis tiga spesies tumbuhan invasif di koridor pendakian Ranu Kumbolo disertai rekomendasi restorasi ekosistem.',
      context:
        'Intensitas kunjungan pendaki di jalur Ranu Kumbolo menjadi media penyebaran spesies asing invasif yang menekan regenerasi vegetasi asli pegunungan dan meningkatkan risiko kebakaran.',
      dataAndTools: [
        'QGIS (WGS 84 / UTM Zona 49S)',
        'Groundcheck GPS Lapangan (17–18 Jan 2026)',
        'Peta RBI & Interpretasi Citra Satelit',
        'Figma & Tata Letak Infografis Kartografi',
      ],
      myRole:
        'Melaksanakan magang mandiri di Resort Ranupane, menjalankan program kerja plotting GPS dari Pos 1–Pos 4 hingga Shelter Ranu Kumbolo, menyusun peta sebaran 1:20.000, serta merancang infografis edukasi pengunjung.',
      outputAndImpact:
        'Mengonfirmasi pola klaster linear yang erat dengan gangguan tepi jalur, menghasilkan empat rekomendasi pengelolaan taman nasional: monitoring rutin, pengendalian mekanis selektif, edukasi pendaki, dan rehabilitasi vegetasi asli.',
      metrics: [
        { label: 'Skala Peta', value: '1 : 20.000' },
        { label: 'Spesies Utama', value: '3 IAS Dipetakan' },
        { label: 'Elevasi', value: '±2.400 mdpl' },
      ],
    },
    {
      id: 'bimorejo-ndvi',
      title: 'Atlas NDVI Pesisir Bimorejo',
      subtitle: 'Klasifikasi Kerapatan Vegetasi Sentinel-2A & Perencanaan Tata Ruang Desa',
      year: '2026',
      location: 'Desa Bimorejo, Banyuwangi',
      coords: "7°58'17\"S, 114°24'53\"E",
      category: 'Penginderaan Jauh',
      disciplines: ['geospatial'],
      badge: 'Serah Terima KKN-PPM UGM',
      cover: '/images/projects/bimorejo-ndvi-map.jpg',
      gallery: [
        {
          src: '/images/projects/bimorejo-ndvi-map.jpg',
          caption: 'Peta resmi Tata Guna Lahan dan Kerapatan Vegetasi (NDVI) skala 1:11.000 dari Sentinel-2A yang diserahkan ke Desa Bimorejo.',
        },
      ],
      shortDesc:
        'Klasifikasi NDVI Sentinel-2A resolusi tinggi yang memetakan penyangga vegetasi rapat dan lahan terbuka pesisir sebagai acuan tata ruang desa.',
      context:
        'Pemerintah Desa Bimorejo (Wongsorejo, Banyuwangi) memerlukan data dasar spasial yang mudah dibaca untuk menjaga zona resapan air bervegetasi rapat dan mengarahkan pembangunan infrastruktur di lahan terbuka.',
      dataAndTools: [
        'Sentinel-2 Level-2A (Copernicus Browser 2026)',
        'QGIS (UTM Zona 49S)',
        'Batas Administrasi BIG / RBI',
        'Jaringan Jalan & Sungai OpenStreetMap',
        'Pengujian pH Air Sungai Lapangan',
      ],
      myRole:
        'Analis spasial dan fasilitator logistik KKN-PPM UGM Unit 2026-JI022 (Sekala Wongsorejo). Mengolah kanal NDVI Sentinel-2, memadukan jaringan jalan/sungai desa, menguji pH sungai, dan merancang peta cetak.',
      outputAndImpact:
        'Diserahkan secara resmi kepada perangkat Desa Bimorejo sebagai dasar perlindungan area penyangga ekosistem dari erosi serta perencanaan permukiman dan infrastruktur yang terarah.',
      metrics: [
        { label: 'Skala Peta', value: '1 : 11.000' },
        { label: 'Sensor Citra', value: 'Sentinel-2A' },
        { label: 'Durasi', value: '50 Hari Lapangan' },
      ],
    },
    {
      id: 'diy-3d-topo',
      title: 'Atlas Medan 3D DIY & Sleman',
      subtitle: 'Analisis Kelerengan DEM & Kartografi Relief 3D Blender Cycles',
      year: '2026',
      location: 'Yogyakarta & Kabupaten Sleman',
      coords: "7°43'10\"S, 110°24'15\"E",
      category: 'Kartografi 3D',
      disciplines: ['geospatial', 'visual'],
      badge: 'QGIS × Blender Cycles',
      cover: '/images/projects/diy-3d-topdown.jpg',
      gallery: [
        {
          src: '/images/projects/diy-3d-topdown.jpg',
          caption: 'Render studio top-down Blender Cycles untuk relief elevasi dan kelerengan Daerah Istimewa Yogyakarta.',
        },
        {
          src: '/images/projects/diy-3d-full.jpg',
          caption: 'Infografis editorial topografi 3D vertikal yang menggambarkan gradien elevasi DIY dari lereng Merapi hingga pesisir selatan.',
        },
        {
          src: '/images/projects/sleman-3d-slope.jpg',
          caption: 'Poster klasifikasi kelerengan 3D Kabupaten Sleman yang menyoroti kemiringan lereng gunung api dan transisi kaki bukit.',
        },
      ],
      shortDesc:
        'Mengubah data raster DEM 16-bit dan hillshade multi-arah menjadi poster relief 3D yang nyata untuk komunikasi geografis publik.',
      context:
        'Peta kelerengan 2D konvensional sering kurang mampu menggambarkan kontras topografi ekstrem dari puncak Merapi hingga pesisir selatan DIY kepada audiens non-teknis.',
      dataAndTools: [
        'QGIS (Reproyeksi DEM & Turunan Slope)',
        'Ekspor Heightmap 16-bit & Tekstur Lereng',
        'Blender Cycles (GPU Cloud Render)',
        'Tipografi Poster Editorial',
      ],
      myRole:
        'Kreator tunggal — merancang alur QGIS ke Blender, mengkalibrasi pencahayaan arah dan relief 3D, serta menyusun tata letak poster infografis akhir.',
      outputAndImpact:
        'Menghasilkan alur kerja kartografi 3D berbasis data terbuka yang mengubah raster elevasi teknis menjadi media visual efektif untuk edukasi lingkungan dan perencanaan wilayah.',
      metrics: [
        { label: 'Heightmap', value: 'DEM 16-bit' },
        { label: 'Renderer', value: 'Blender Cycles' },
        { label: 'Cakupan', value: 'DIY & Sleman' },
      ],
    },
    {
      id: 'sendangtirto-poster',
      title: 'Poster Peta Editorial Sendangtirto',
      subtitle: 'Seni Vektor Jalan Dark-Gold & Tipografi Poster Cetak',
      year: '2026',
      location: 'Sendangtirto, Berbah, Sleman',
      coords: "7°49'04\"S, 110°25'54\"E",
      category: 'Desain Grafis & Peta',
      disciplines: ['visual', 'geospatial'],
      badge: 'Poster Editorial Cetak',
      cover: '/images/projects/poster-sendangtirto.jpg',
      gallery: [
        {
          src: '/images/projects/poster-sendangtirto.jpg',
          caption: 'Poster vektor jalan dark-gold rasio 9:16 wilayah Sendangtirto (5,28 km², 1:20.000) memadukan data OpenStreetMap dengan tipografi editorial.',
        },
      ],
      shortDesc:
        'Poster grafis dark-gold siap cetak yang mengubah jaringan jalan dan batas desa OpenStreetMap menjadi karya seni dinding minimalis.',
      context:
        'Menunjukkan bagaimana data vektor wilayah dan jaringan jalan dapat diolah melampaui peta teknis biasa menjadi karya desain grafis editorial bernilai estetika.',
      dataAndTools: [
        'Styling Vektor OpenStreetMap',
        'QGIS & Ekspor SVG',
        'Figma / Tipografi Editorial',
        'Tata Letak Cetak (9:16 Dark-Gold)',
      ],
      myRole:
        'Desainer tunggal — menyusun hierarki garis vektor, aksen batas bercahaya emas, skala grafis, serta tata letak tipografi poster.',
      outputAndImpact:
        'Memperlihatkan ketelitian visual yang memadukan akurasi kartografi (5,28 km², UTM 49S, 1:20.000) dengan arah desain grafis modern.',
      metrics: [
        { label: 'Luas Area', value: '5,28 km²' },
        { label: 'Skala', value: '1 : 20.000' },
        { label: 'Format', value: 'Poster 9:16' },
      ],
    },
  ],
};

const CREDENTIALS_DATA: Record<Language, CredentialItem[]> = {
  en: [
    {
      id: 'magma-top50',
      title: 'Top 50 Applications — MAGMA Indonesia API Hack 2026',
      issuer: 'PVMBG, Geological Agency, Ministry of Energy & Mineral Resources',
      date: 'December 2026',
      credentialNo: '10.Stf/GL.06/BGV/2026',
      image: '/images/certificates/cert-magma-top50.jpg',
      summary:
        'National recognition for Team SRAWUNG BUMI (UGM) building an integrated geological disaster preparedness platform powered by official MAGMA Indonesia APIs.',
      type: 'honor',
      highlight: 'National Top 50',
    },
    {
      id: 'antam-7th',
      title: '7th Place Nationally — Young Mining Innovator',
      issuer: 'PT ANTAM (Persero) Tbk — ANTAM Hackathon 2026',
      date: 'September 3, 2026',
      credentialNo: '025/YMI-FNL/ANTAM/IX/2026',
      image: '/images/certificates/cert-antam-7th.jpg',
      summary:
        'Awarded 7th Place in the national sustainable mining innovation hackathon in Malang, designing an interactive 3D geospatial exploration & transparency workflow with Team Mission: Billion Gold (UGM).',
      type: 'honor',
      highlight: '7th Place National',
    },
    {
      id: 'edukasa-ai',
      title: 'National Training: Proficiency in Working with AI',
      issuer: 'Edukasa.id, PT Sumber Belajar Bersama',
      date: 'October 5–8, 2026',
      credentialNo: '13.003/ED-NSTI/X/2026/XGJ56696',
      image: '/images/certificates/cert-ai-edukasa.jpg',
      summary:
        'Completed 40 training hours (JP) covering AI-assisted document workflows, data analytics, and visual presentation design with a perfect final evaluation score.',
      type: 'certificate',
      highlight: 'Score 100 (Very Good)',
    },
    {
      id: 'ohs-forestry',
      title: 'OHS / K3 Implementation in Forestry',
      issuer: 'CDC Forestry, Faculty of Forestry UGM',
      date: 'May 10, 2025',
      credentialNo: 'P005.94/CDC/FKT/UGM/V/2025',
      image: '/images/certificates/cert-ohs-ugm.jpg',
      summary:
        'Certified training in Occupational Health and Safety standards, risk mitigation, and operational safety protocols for forestry field environments.',
      type: 'certificate',
      highlight: 'Forestry Safety',
    },
  ],
  id: [
    {
      id: 'magma-top50',
      title: 'Top 50 Aplikasi — MAGMA Indonesia API Hack 2026',
      issuer: 'PVMBG, Badan Geologi, Kementerian ESDM RI',
      date: 'Desember 2026',
      credentialNo: '10.Stf/GL.06/BGV/2026',
      image: '/images/certificates/cert-magma-top50.jpg',
      summary:
        'Penghargaan nasional bagi Tim SRAWUNG BUMI (UGM) atas pengembangan platform kesiapsiagaan bencana geologi terintegrasi API resmi MAGMA Indonesia.',
      type: 'honor',
      highlight: 'Top 50 Nasional',
    },
    {
      id: 'antam-7th',
      title: 'Juara ke-7 Nasional — Young Mining Innovator',
      issuer: 'PT ANTAM (Persero) Tbk — ANTAM Hackathon 2026',
      date: '3 September 2026',
      credentialNo: '025/YMI-FNL/ANTAM/IX/2026',
      image: '/images/certificates/cert-antam-7th.jpg',
      summary:
        'Meraih Juara ke-7 nasional pada kompetisi inovasi pertambangan berkelanjutan di Malang dengan merancang alur visualisasi spasial 3D eksplorasi bersama Tim Mission: Billion Gold (UGM).',
      type: 'honor',
      highlight: 'Juara 7 Nasional',
    },
    {
      id: 'edukasa-ai',
      title: 'Pelatihan Nasional: Terampil Bekerja dengan AI',
      issuer: 'Edukasa.id, PT Sumber Belajar Bersama',
      date: '5–8 Oktober 2026',
      credentialNo: '13.003/ED-NSTI/X/2026/XGJ56696',
      image: '/images/certificates/cert-ai-edukasa.jpg',
      summary:
        'Menuntaskan pelatihan 40 JP mencakup pengelolaan dokumen, analisis data, dan penyusunan presentasi berbantuan AI dengan nilai akhir sempurna.',
      type: 'certificate',
      highlight: 'Nilai 100 (Sangat Baik)',
    },
    {
      id: 'ohs-forestry',
      title: 'Implementasi Keselamatan & Kesehatan Kerja (K3) Kehutanan',
      issuer: 'CDC Forestry, Fakultas Kehutanan UGM',
      date: '10 Mei 2025',
      credentialNo: 'P005.94/CDC/FKT/UGM/V/2025',
      image: '/images/certificates/cert-ohs-ugm.jpg',
      summary:
        'Pelatihan bersertifikat standar K3, mitigasi risiko kerja, dan protokol keselamatan operasional di lingkungan lapangan kehutanan.',
      type: 'certificate',
      highlight: 'K3 Kehutanan',
    },
  ],
};

const FIELD_PHOTOS_DATA: Record<Language, FieldPhoto[]> = {
  en: [
    {
      id: 'ranu-kumbolo',
      src: '/images/fieldwork/03_tnbts_ranu_kumbolo.jpg',
      caption: 'Ranu Kumbolo Conservation Survey',
      location: 'BB TNBTS, East Java',
      elevation: '2,400 m ASL',
      category: 'field',
      date: 'Jan 2026',
      story:
        'Morning field check at Ranu Kumbolo during my independent internship at Resort Ranupane, logging GPS coordinates of invasive alien species along the trail.',
      relatedProjectId: 'tnbts-ias',
      rotate: -3,
      offsetY: 4,
    },
    {
      id: 'mc-diskusi-singkat',
      src: '/images/projects/mc-diskusi-stage.webp',
      caption: 'MC — Diskusi Singkat Forum',
      location: 'Auditorium FKT UGM',
      elevation: 'Stage Host',
      category: 'stage',
      date: '18 Nov 2025',
      story:
        'Co-hosting the forestry & environmental justice forum "Mining, Climate Crisis, and Environmental Justice" organized by Kastrat LEM FKT UGM.',
      relatedProjectId: 'mc-kajian-kehutanan',
      rotate: 2,
      offsetY: -6,
    },
    {
      id: 'sendangtirto-sadranan',
      src: '/images/projects/sendangtirto-video-cover.webp',
      caption: 'Sadranan Agung Field Coverage',
      location: 'Kalurahan Sendangtirto, Sleman',
      elevation: 'Shoot & Edit',
      category: 'production',
      date: '2025 – 2026',
      story:
        'Capturing the annual Sadranan Agung Wotgaleh procession and gunungan tradition on location before editing and color grading for Kalurahan Sendangtirto Official.',
      relatedProjectId: 'sendangtirto-video',
      rotate: -2.2,
      offsetY: 5,
    },
    {
      id: 'fkt-team',
      src: '/images/fieldwork/01_fkt_ugm_team.jpg',
      caption: 'Forestry Cohort & Lab Crew',
      location: 'Faculty of Forestry UGM',
      elevation: '142 m ASL',
      category: 'stage',
      date: '2025',
      story:
        'Alongside fellow Forestry UGM colleagues between practicum preparation, student leadership meetings, and lab assignments in Yogyakarta.',
      relatedProjectId: 'srawung-bumi',
      rotate: 2.4,
      offsetY: -4,
    },
    {
      id: 'sendangtirto-talkshow',
      src: '/images/projects/sendangtirto-talkshow.webp',
      caption: 'KDMP Village Talkshow Host',
      location: 'Kalurahan Sendangtirto, Sleman',
      elevation: 'Host & Edit',
      category: 'production',
      date: '2025',
      story:
        'Stepping in front of the camera to interview the Chair of KDMP Sendangtirto while also directing the recording and final YouTube cut.',
      relatedProjectId: 'sendangtirto-video',
      rotate: -1.8,
      offsetY: 6,
    },
    {
      id: 'rainbow-canopy',
      src: '/images/fieldwork/05_kehutanan_rainbow.jpg',
      caption: 'Montane Canopy Observation',
      location: 'TNBTS Highlands',
      elevation: '2,150 m ASL',
      category: 'field',
      date: 'Jan 2026',
      story:
        'A brief rainbow breaking over the montane forest canopy right after afternoon rain while returning from biodiversity checks in the Semeru highlands.',
      relatedProjectId: 'tnbts-ias',
      rotate: 2.6,
      offsetY: -5,
    },
    {
      id: 'kkn-ridge',
      src: '/images/fieldwork/04_kkn_mountain_ridge.jpg',
      caption: 'KKN-PPM Terrain Reconnaissance',
      location: 'Banyuwangi Ridge',
      elevation: '890 m ASL',
      category: 'field',
      date: 'Jul 2026',
      story:
        'Field reconnaissance around Wongsorejo and Banyuwangi uplands during the 50-day KKN-PPM UGM empowerment program.',
      relatedProjectId: 'bimorejo-ndvi',
      rotate: -2.5,
      offsetY: 4,
    },
    {
      id: 'kkn-school',
      src: '/images/fieldwork/02_kkn_bimorejo_school.jpg',
      caption: 'Community & Youth Outreach',
      location: 'Desa Bimorejo, Wongsorejo',
      elevation: '18 m ASL',
      category: 'stage',
      date: 'Jul 2026',
      story:
        'Facilitating interactive school sessions and environmental education with students in coastal Desa Bimorejo alongside our KKN-PPM unit.',
      relatedProjectId: 'bimorejo-ndvi',
      rotate: 1.8,
      offsetY: -4,
    },
    {
      id: 'tnbts-vest',
      src: '/images/fieldwork/06_tnbts_field_vest.jpg',
      caption: 'Field Station Botanical Check',
      location: 'TNBTS Field Post',
      elevation: '2,080 m ASL',
      category: 'field',
      date: 'Feb 2026',
      story:
        'Documenting highland flora and verifying transect observations near Resort Ranupane field post before compiling visitor conservation infographics.',
      relatedProjectId: 'tnbts-ias',
      rotate: -1.6,
      offsetY: 3,
    },
  ],
  id: [
    {
      id: 'ranu-kumbolo',
      src: '/images/fieldwork/03_tnbts_ranu_kumbolo.jpg',
      caption: 'Survei Konservasi Ranu Kumbolo',
      location: 'BB TNBTS, Jawa Timur',
      elevation: '2.400 mdpl',
      category: 'field',
      date: 'Jan 2026',
      story:
        'Pengecekan lapangan pagi di tepi Ranu Kumbolo saat magang mandiri di Resort Ranupane untuk merekam koordinat GPS spesies asing invasif sepanjang jalur.',
      relatedProjectId: 'tnbts-ias',
      rotate: -3,
      offsetY: 4,
    },
    {
      id: 'mc-diskusi-singkat',
      src: '/images/projects/mc-diskusi-stage.webp',
      caption: 'MC — Forum Diskusi Singkat',
      location: 'Auditorium FKT UGM',
      elevation: 'MC Panggung',
      category: 'stage',
      date: '18 Nov 2025',
      story:
        'Memandu forum kajian "Mining, Climate Crisis, and Environmental Justice" bersama rekan MC di Auditorium Fakultas Kehutanan UGM (Kastrat LEM FKT UGM).',
      relatedProjectId: 'mc-kajian-kehutanan',
      rotate: 2,
      offsetY: -6,
    },
    {
      id: 'sendangtirto-sadranan',
      src: '/images/projects/sendangtirto-video-cover.webp',
      caption: 'Liputan Sadranan Agung Wotgaleh',
      location: 'Kalurahan Sendangtirto, Sleman',
      elevation: 'Take & Edit',
      category: 'production',
      date: '2025 – 2026',
      story:
        'Mengambil gambar kirab budaya dan gunungan Sadranan Agung Wotgaleh langsung di lokasi, lalu menyunting dan melakukan color grading untuk kanal YouTube resmi kalurahan.',
      relatedProjectId: 'sendangtirto-video',
      rotate: -2.2,
      offsetY: 5,
    },
    {
      id: 'fkt-team',
      src: '/images/fieldwork/01_fkt_ugm_team.jpg',
      caption: 'Tim Fakultas Kehutanan UGM',
      location: 'Fakultas Kehutanan UGM',
      elevation: '142 mdpl',
      category: 'stage',
      date: '2025',
      story:
        'Kebersamaan bersama rekan-rekan Fakultas Kehutanan UGM di sela persiapan praktikum, kegiatan organisasi mahasiswa, dan proyek kolaborasi.',
      relatedProjectId: 'srawung-bumi',
      rotate: 2.4,
      offsetY: -4,
    },
    {
      id: 'sendangtirto-talkshow',
      src: '/images/projects/sendangtirto-talkshow.webp',
      caption: 'Host Talkshow KDMP Sendangtirto',
      location: 'Kalurahan Sendangtirto, Sleman',
      elevation: 'Host & Edit',
      category: 'production',
      date: '2025',
      story:
        'Tampil di depan kamera mewawancarai Ketua KDMP Sendangtirto sekaligus menangani perekaman hingga hasil akhir video YouTube.',
      relatedProjectId: 'sendangtirto-video',
      rotate: -1.8,
      offsetY: 6,
    },
    {
      id: 'rainbow-canopy',
      src: '/images/fieldwork/05_kehutanan_rainbow.jpg',
      caption: 'Pengamatan Tajuk Pegunungan',
      location: 'Dataran Tinggi TNBTS',
      elevation: '2.150 mdpl',
      category: 'field',
      date: 'Jan 2026',
      story:
        'Momen pelangi muncul di atas tajuk hutan pegunungan seusai hujan sore saat kembali dari pengamatan biodiversitas di kawasan dataran tinggi Semeru.',
      relatedProjectId: 'tnbts-ias',
      rotate: 2.6,
      offsetY: -5,
    },
    {
      id: 'kkn-ridge',
      src: '/images/fieldwork/04_kkn_mountain_ridge.jpg',
      caption: 'Pengamatan Medan KKN-PPM',
      location: 'Punggungan Banyuwangi',
      elevation: '890 mdpl',
      category: 'field',
      date: 'Jul 2026',
      story:
        'Eksplorasi kondisi medan dan lanskap di sekitar Wongsorejo, Banyuwangi, dalam rangkaian 50 hari pengabdian KKN-PPM UGM.',
      relatedProjectId: 'bimorejo-ndvi',
      rotate: -2.5,
      offsetY: 4,
    },
    {
      id: 'kkn-school',
      src: '/images/fieldwork/02_kkn_bimorejo_school.jpg',
      caption: 'Edukasi & Pengabdian Masyarakat',
      location: 'Desa Bimorejo, Wongsorejo',
      elevation: '18 mdpl',
      category: 'stage',
      date: 'Jul 2026',
      story:
        'Memfasilitasi sesi belajar interaktif dan edukasi lingkungan bersama siswa sekolah di wilayah pesisir Desa Bimorejo bersama unit KKN-PPM.',
      relatedProjectId: 'bimorejo-ndvi',
      rotate: 1.8,
      offsetY: -4,
    },
    {
      id: 'tnbts-vest',
      src: '/images/fieldwork/06_tnbts_field_vest.jpg',
      caption: 'Dokumentasi Botani Pos Lapangan',
      location: 'Pos Lapangan TNBTS',
      elevation: '2.080 mdpl',
      category: 'field',
      date: 'Feb 2026',
      story:
        'Mendokumentasikan flora dataran tinggi dan mencocokkan catatan transek di sekitar Pos Resort Ranupane sebelum merancang infografis edukasi pengunjung.',
      relatedProjectId: 'tnbts-ias',
      rotate: -1.6,
      offsetY: 3,
    },
  ],
};

const FIELD_SITES_DATA: Record<Language, FieldSite[]> = {
  en: [
    {
      id: 'ugm',
      shortLabel: 'UGM, DIY',
      name: 'Faculty of Forestry, UGM',
      region: 'Yogyakarta & Sleman',
      coords: [-7.7673, 110.3785],
      coordLabel: "7°46'02\"S, 110°22'43\"E",
      elevation: '142 m ASL',
      projectTitle: 'Lab Pengelolaan DAS, PUSDH, SRAWUNG BUMI, Diskusi Singkat MC',
      role: 'Practicum Assistant, Spatial Builder & Event MC',
      summary:
        'Academic home base for forest stand inventory instruction, watershed practicums, Merapi/Sleman 3D DEM cartography, SRAWUNG BUMI geohazard platform, and hosting campus forestry forums as MC.',
      relatedProjectId: 'srawung-bumi',
      secondaryProjectId: 'mc-kajian-kehutanan',
      secondaryProjectLabel: 'MC Case Study',
    },
    {
      id: 'sendangtirto',
      shortLabel: 'Sendangtirto',
      name: 'Kalurahan Sendangtirto, Berbah',
      region: 'Sleman, DI Yogyakarta',
      coords: [-7.8178, 110.4316],
      coordLabel: "7°49'04\"S, 110°25'54\"E",
      elevation: '108 m ASL',
      projectTitle: '8 Official YouTube Video Productions & Editorial Topographic Poster',
      role: 'Videographer, Editor & Cartographic Designer',
      summary:
        'Recurring video production partner for Kalurahan Sendangtirto Official (Sadranan Agung 2025–2026, TMMD, Monev PAAREDI, village talkshows) plus a custom dark-gold vector street poster of the same village.',
      relatedProjectId: 'sendangtirto-video',
      secondaryProjectId: 'sendangtirto-poster',
      secondaryProjectLabel: 'Map Poster',
    },
    {
      id: 'tnbts',
      shortLabel: 'Ranu Kumbolo',
      name: 'Resort Ranupane & Ranu Kumbolo, BB TNBTS',
      region: 'Lumajang / Malang, East Java',
      coords: [-8.051, 112.9173],
      coordLabel: "8°03'04\"S, 112°55'02\"E",
      elevation: '2,400 m ASL',
      projectTitle: 'Invasive Alien Species (IAS) Spatial Mapping',
      role: 'Independent Forestry Intern',
      summary:
        'Independent internship at Resort Ranupane featuring a field work program mapping Verbena brasiliensis, Chromolaena odorata, and Acacia decurrens along the Ranu Kumbolo trail.',
      relatedProjectId: 'tnbts-ias',
    },
    {
      id: 'bimorejo',
      shortLabel: 'Bimorejo',
      name: 'Desa Bimorejo, Wongsorejo',
      region: 'Banyuwangi, East Java Coast',
      coords: [-7.9715, 114.4148],
      coordLabel: "7°58'17\"S, 114°24'53\"E",
      elevation: '18 m ASL',
      projectTitle: 'Coastal Vegetation Density (NDVI) & River pH',
      role: 'KKN-PPM Spatial Mapper & Facilitator',
      summary:
        '50-day rural empowerment program producing a 1:11,000 Sentinel-2A NDVI map and river water pH baseline formally handed over to village officials.',
      relatedProjectId: 'bimorejo-ndvi',
    },
  ],
  id: [
    {
      id: 'ugm',
      shortLabel: 'UGM, DIY',
      name: 'Fakultas Kehutanan, UGM',
      region: 'Yogyakarta & Sleman',
      coords: [-7.7673, 110.3785],
      coordLabel: "7°46'02\"S, 110°22'43\"E",
      elevation: '142 mdpl',
      projectTitle: 'Lab Pengelolaan DAS, PUSDH, SRAWUNG BUMI, MC Diskusi Singkat',
      role: 'Asisten Praktikum, Pengembang Spasial & MC Acara',
      summary:
        'Basis akademik untuk praktikum pengukuran tegakan hutan, pengelolaan DAS, kartografi DEM 3D Merapi/Sleman, platform kebencanaan SRAWUNG BUMI, serta pemanduan forum kajian kehutanan sebagai MC.',
      relatedProjectId: 'srawung-bumi',
      secondaryProjectId: 'mc-kajian-kehutanan',
      secondaryProjectLabel: 'Studi Kasus MC',
    },
    {
      id: 'sendangtirto',
      shortLabel: 'Sendangtirto',
      name: 'Kalurahan Sendangtirto, Berbah',
      region: 'Sleman, DI Yogyakarta',
      coords: [-7.8178, 110.4316],
      coordLabel: "7°49'04\"S, 110°25'54\"E",
      elevation: '108 mdpl',
      projectTitle: '8 Video YouTube Resmi & Poster Peta Topografi Editorial',
      role: 'Videografer, Editor & Desainer Peta',
      summary:
        'Mitra produksi video berkelanjutan Kalurahan Sendangtirto Official (Sadranan Agung 2025–2026, TMMD, Monev PAAREDI, talkshow pengurus desa) sekaligus perancang poster peta vektor dark-gold untuk wilayah yang sama.',
      relatedProjectId: 'sendangtirto-video',
      secondaryProjectId: 'sendangtirto-poster',
      secondaryProjectLabel: 'Poster Peta',
    },
    {
      id: 'tnbts',
      shortLabel: 'Ranu Kumbolo',
      name: 'Resort Ranupane & Ranu Kumbolo, BB TNBTS',
      region: 'Lumajang / Malang, Jawa Timur',
      coords: [-8.051, 112.9173],
      coordLabel: "8°03'04\"S, 112°55'02\"E",
      elevation: '2.400 mdpl',
      projectTitle: 'Pemetaan Spasial Spesies Asing Invasif (IAS)',
      role: 'Magang Mandiri Kehutanan',
      summary:
        'Magang mandiri berbasis di Resort Ranupane dengan salah satu program kerja berupa pemetaan GPS Verbena brasiliensis, Chromolaena odorata, dan Acacia decurrens di jalur Ranu Kumbolo.',
      relatedProjectId: 'tnbts-ias',
    },
    {
      id: 'bimorejo',
      shortLabel: 'Bimorejo',
      name: 'Desa Bimorejo, Wongsorejo',
      region: 'Banyuwangi, Pesisir Jawa Timur',
      coords: [-7.9715, 114.4148],
      coordLabel: "7°58'17\"S, 114°24'53\"E",
      elevation: '18 mdpl',
      projectTitle: 'Kerapatan Vegetasi (NDVI) & Uji pH Sungai',
      role: 'Pemetaan Spasial & Fasilitator KKN-PPM',
      summary:
        'Program pemberdayaan 50 hari yang menghasilkan peta NDVI Sentinel-2A skala 1:11.000 dan data pH air sungai yang diserahkan resmi kepada perangkat desa.',
      relatedProjectId: 'bimorejo-ndvi',
    },
  ],
};

export function getPortfolioContent(lang: Language) {
  return {
    ui: LABELS[lang],
    education: EDUCATION_DATA[lang],
    experiences: EXPERIENCE_DATA[lang],
    capabilities: CAPABILITIES_DATA[lang],
    projects: PROJECTS_DATA[lang],
    credentials: CREDENTIALS_DATA[lang],
    fieldPhotos: FIELD_PHOTOS_DATA[lang],
    fieldSites: FIELD_SITES_DATA[lang],
  };
}

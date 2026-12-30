# DESIGN.md — Yosanda Rifky Saputra Portfolio

## 1. Visual World & Concept: *Canopy to Atlas*
- **Mode:** Experience (showcase-led personal portfolio, English copy).
- **Positioning:** Forest Management (UGM) × Geospatial Analysis & Remote Sensing × Visual Communication & Product Builder.
- **Core Idea:** Memadukan ritme *scroll-driven* sinematik (layered parallax, spotlight reveal, transisi dramatis gelap → terang) dengan dunia visual kehutanan lapangan dan lembar peta topografi. Pengunjung masuk dari suasana **Deep Forest Canopy (gelap)** lalu bertransisi ke **Topographic Atlas Sheet (terang hangat berkontur)** saat membuka arsip karya.

## 2. Tech Stack Final
- **Core:** Vite + React + TypeScript
- **Styling:** Tailwind CSS
- **Motion:** Framer Motion (`useScroll`, `useTransform`, `layoutId`, spring transitions)
- **Interactive Map:** Leaflet (atau MapLibre ringan) untuk peta lokasi kerja lapangan Indonesia (UGM Yogyakarta, TNBTS Jawa Timur, Bimorejo Banyuwangi)
- **Hosting:** Cloudflare Pages atau Vercel (gratis via GitHub)

## 3. Color System (Dark Canopy → Light Atlas)
### Dark Canopy Phase (Hero, About, Timeline, Archive Cases)
- Ground utama: `#0B1410` (Deep Forest Obsidian)
- Surface / Card: `#121F19` dengan border tipis `rgba(214, 208, 196, 0.14)`
- Primary Text: `#F4F1EA` (Warm Paper White)
- Secondary Text: `#A8B5AD` (Muted Sage)
- Primary Accent: `#2D6A4F` / `#3F8F6B` (Forest Canopy Green)
- Survey Accent: `#D97736` (Terracotta / Survey Marker)

### Light Atlas Phase (Portfolio Tabs, Fieldwork Stack, Field Map & Contact)
- Ground utama: `#F5F3EC` (Archival Map Paper) + latar garis kontur topografi SVG halus (`#E2DDD1`)
- Surface / Card: `#FFFFFF` / `#FAF8F3` dengan border `#DCD6C8`
- Primary Text: `#13221B` (Deep Forest Ink)
- Secondary Text: `#4A5D53` (Slate Moss)
- Primary Accent: `#1E4D3B` (Topographic Green)
- Highlight Accent: `#B55D2D` (Elevation Terracotta)

## 4. Typography
- **Display / Hero & Marquee:** *Montserrat* (Bold / Black) — tegas, bersih, proporsional ala editor web modern.
- **Headings, Body & Technical Labels:** *Inter* (dengan `tabular-nums` untuk koordinat, tahun, dan nomor kredensial — tanpa font monospace/coding).

## 5. Section Architecture & Signature Interactions
1. **Floating Compass Pill Navbar:** Fixed di atas, active indicator bergeser halus (`layoutId`), ditemani ikon jarum kompas / penunjuk elevasi dinamis sesuai posisi scroll (`Home · About · Portfolio · Contact`).
2. **Hero — Layered Parallax Canopy/Mountain:** Foto alam/hutan/gunung berlapis (background + foreground siluet terpisah) dengan teks display besar **`YOSANDA RIFKY`** + **`FORESTRY × GEOSPATIAL`** yang muncul di sela kedalaman layer saat scroll, disertai koordinat UGM & penanda scroll.
3. **About Me — Dual-Photo Spatial Lens Reveal:**
   - Kiri: Nama, headline nilai jual singkat, tombol **Download CV** (PDF).
   - Tengah: Potret Dual-Layer — foto formal/profil sebagai dasar; saat hover/pointer diarahkan (atau tap di mobile), muncul lensa bulat (*Spatial Lens*) dengan reticle koordinat & kontur halus yang menyingkap **foto lapanganmu** di baliknya.
   - Kanan: Ringkasan positioning (Field Forestry × Spatial Tech × Visual Storytelling) + tombol **Explore Works**.
4. **Education, Experience & Core Capabilities:**
   - Split 2 kolom: Education (UGM Forest Management) & Experience Timeline (PUSDH Lab Assistant, Lab DAS Assistant, BB TNBTS Intern, BEM KM UGM, LEM FKT UGM).
   - Strip **Core Capabilities** berbasis kategori alat & disiplin (tanpa progress bar persentase).
5. **3 Interactive Field Archive Cases:**
   - 3 map arsip survei bergaya taktil gelap (`01 · Projects`, `02 · Certificates`, `03 · Honors & Field`) yang kartu preview di dalamnya mekar (*fan-out*) saat hover; klik langsung scroll ke section Portfolio pada tab terkait.
6. **Dark-to-Light Topographic Transition:**
   - Typographic scroll transition (`SELECTED WORKS` / `FIELD ARCHIVE`) yang menyapu layar dari `#0B1410` menjadi kanvas kertas peta `#F5F3EC` berkontur halus.
7. **Portfolio Showcase + Case Study Modal + Fieldwork Photo Stack:**
   - Tab switcher animasi (`Projects` · `Certificates` · `Honors`).
   - Kartu proyek unggulan (SRAWUNG BUMI, GeoRGB MBG Pipeline, IAS Mapping Ranu Kumbolo TNBTS, Coastal Vulnerability & NDVI Bimorejo, plus opsional karya GIS visual).
   - Klik **View Case Study** membuka modal/drawer terstruktur: *Context/Problem → Data & Tools → My Role → Visual Output & Impact* + link live demo/repo.
   - Di bawah tab: **Field & Lab Photo Collage** dengan animasi masuk saat scroll (dokumentasi TNBTS, Bimorejo, PUSDH, Lab DAS, Hackathon).
8. **Interactive Indonesia Field Map & Contact Desk:**
   - Peta interaktif ringan menampilkan 3–4 pin lokasi kerja nyata (**UGM / Yogyakarta**, **TNBTS / Jawa Timur**, **Bimorejo / Banyuwangi**) dengan popup ringkas proyek di lokasi tersebut.
   - Contact Desk: Form kirim pesan (Web3Forms/Formspree gratis), tombol *Copy Email* (`yosandarifkysaputra@mail.ugm.ac.id`), link LinkedIn, GitHub, dan Download CV.

## 6. Strict Anti-Goals (Modifikasi Orisinal)
- Tidak memakai palet biru elektrik IT, maskot hantu/robot, atau referensi superhero (Spider-Man).
- Tidak memakai klise *"Welcome to my portfolio"* di hero.
- Tidak memakai progress bar persentase skill.
- Tidak memakai kolom komentar/guestbook publik tanpa moderasi.
- Tidak menampilkan nomor HP pribadi atau alamat rumah lengkap.

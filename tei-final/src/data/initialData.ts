import { 
  DepartmentInfo, 
  Teacher, 
  Facility, 
  StudentProject, 
  ActivityGallery, 
  Achievement, 
  Alumni, 
  PartnerCompany, 
  Announcement,
  BusinessUnit,
  SpotlightGalleryPhoto,
  HeadSpeechInfo,
  OrgStructureMember
} from '../types';

export const defaultHeadSpeech: HeadSpeechInfo = {
  badge: "Sambutan Kepala Jurusan",
  title: "Membangun Generasi Teknisi Otomasi Cerdas & Berkarakter",
  greetingParagraph1: "Assalamu'alaikum Warahmatullahi Wabarakatuh. Selamat datang di portal resmi Program Keahlian Teknik Elektronika Industri (TEI) SMK Negeri 1 Jabon, Sidoarjo.",
  greetingParagraph2: "Di era transformasi industri manufaktur dan digitalisasi 4.0, kebutuhan akan tenaga teknisi yang menguasai sistem kendali otomatisasi seperti PLC, pneumatik, robotika, dan IoT semakin meningkat pesat. Di SMKN 1 Jabon, kami berkomitmen memberikan fasilitas bengkel praktikum terlengkap serta kurikulum berbasis Teaching Factory dan sertifikasi kompetensi BNSP agar seluruh peserta didik siap bersaing di kancah nasional maupun global.",
  focusArea: "PLC & Otomasi Industri",
  certification: "Asesor BNSP LSP-P1",
  education: "S2 PTK UNESA / S1 ITS",
  headName: "Abdul Aziz Yuzuf, S.T",
  headRole: "Kepala Program Keahlian TEI SMKN 1 Jabon",
  headNip: "19720415 199802 1 003"
};

export const defaultOrgStructure: OrgStructureMember[] = [
  {
    id: "org-1",
    level: "PIMPINAN SEKOLAH",
    role: "Kepala SMKN 1 Jabon",
    name: "Drs. H. M. Makhmud, M.Pd.",
    note: "Penanggung Jawab Utama Lembaga",
    order: 1,
    photo: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "org-2",
    level: "KETUA PROGRAM KEAHLIAN",
    role: "Kepala Program Keahlian TEI",
    name: "Abdul Aziz Yuzuf, S.T",
    note: "Koordinator Akademik & Kurikulum Kejuruan",
    order: 2,
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "org-3",
    level: "MANAJEMEN LABORATORIUM",
    role: "Kepala Bengkel & Laboratorium",
    name: "Ahmad Fauzi, S.Pd., S.T., Gr.",
    note: "Pengelola Sarana, K3 & Praktikum",
    order: 3,
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "org-4",
    level: "HUBUNGAN INDUSTRI & PKL",
    role: "Koordinator Praktik Kerja Industri (Prakerin/PKL)",
    name: "Sri Rahayu, S.T., M.T.",
    note: "Kemitraan DUDIKA & Sinkronisasi Kurikulum",
    order: 4,
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "org-5",
    level: "DUKUNGAN TEKNIS",
    role: "Toolman & Teknisi Laboratorium",
    name: "Wahyu Tri Wicaksono, A.Md.T.",
    note: "Maintenance Mesin, Alat Ukur & Komponen",
    order: 5,
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80"
  }
];

export const defaultSpotlightGallery: SpotlightGalleryPhoto[] = [
  {
    id: 'spotlight-1',
    title: 'Penerimaan Hadiah Juara 1 Robotika di Depan Patung Ganesha Kemendikdasmen',
    badge: 'JUARA 1 NASIONAL',
    badgeColor: 'bg-amber-400 text-slate-950',
    prizeText: 'Hadiah Pembinaan Rp 5.000.000,- & Medali Emas',
    location: 'Gedung Kemendikdasmen / Kemendikbudristek RI, Jakarta',
    bannerText: 'PENDIDIKAN BERMUTU UNTUK SEMUA — KEMENDIKDASMEN',
    description: 'Tim Robotik SMKN 1 Jabon (Tim Javostic) mengalungkan medali emas dan menerima penghargaan simbolis Rp 5.000.000,- atas keberhasilan menjuarai kompetisi Autonomous Mobile Robotics tingkat Nasional.',
    photoUrl: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&auto=format&fit=crop&q=80',
    teamMembers: ["Moch. Argaputra Almu'min", "Sofyan Salim Al-Hudri"],
    mentors: ['Drs. Bambang Hariyanto, S.T., M.Pd. (Kepala Jurusan TEI)', 'Abdul Aziz, S.T. (Instruktur & Pembina Robotika)']
  },
  {
    id: 'spotlight-2',
    title: 'Pelepasan & Pembekalan Kontingen LKS Nasional Jawa Timur Bersama Gubernur Jatim',
    badge: 'KONTINGEN LKS NASIONAL JATIM',
    badgeColor: 'bg-emerald-500 text-white',
    prizeText: 'Representasi Resmi Vokasi SMK Jawa Timur',
    location: 'Gedung Pertemuan / BPSDM Jawa Timur, Surabaya',
    bannerText: 'PELEPASAN DAN PEMBEKALAN PESERTA LOMBA KOMPETENSI SISWA (LKS) TINGKAT NASIONAL',
    description: 'Foto bersama kontingen LKS Nasional Jawa Timur berjaket hijau-putih "TIM JATIM" bersama Gubernur Jawa Timur Ibu Dra. Hj. Khofifah Indar Parawansa, M.Si. serta jajaran Kepala Dinas Pendidikan Provinsi Jawa Timur sebelum bertolak ke ajang kompetisi nasional.',
    photoUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80',
    teamMembers: ['Delegasi Siswa Mobile Robotics SMKN 1 Jabon', 'Siswa-Siswi Juara LKS Wilayah Kerja se-Jawa Timur'],
    mentors: ['Dra. Hj. Khofifah Indar Parawansa, M.Si. (Gubernur Jatim)', 'Kepala Dinas Pendidikan Provinsi Jawa Timur']
  },
  {
    id: 'spotlight-3',
    title: 'Pengujian & Kalibrasi Sensor Mobile Robot di Arena Nasional',
    badge: 'ARENA TANDING & KALIBRASI',
    badgeColor: 'bg-cyan-500 text-slate-950',
    prizeText: 'Uji Algoritma Navigasi & Kecepatan Respons Sensor',
    location: 'Arena Pertandingan LKS Nasional, Jakarta',
    bannerText: 'AUTONOMOUS MOBILE ROBOTICS SKILL COMPETITION',
    description: 'Sesi pengujian sensor optik line-tracking, ultrasonic distance sensor, dan fine-tuning kecepatan putaran motor servo pada lintasan rintangan arena nasional.',
    photoUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80',
    teamMembers: ["Moch. Argaputra Almu'min", "Sofyan Salim Al-Hudri"],
    mentors: ['Drs. Bambang Hariyanto, S.T., M.Pd. (Kepala Jurusan TEI)', 'Abdul Aziz, S.T. (Instruktur & Pembina Robotika)']
  },
  {
    id: 'spotlight-4',
    title: 'Perakitan & Wiring Modul Mikrokontroler Robotik TEI',
    badge: 'SISTEM ELEKTRONIKA & PLC',
    badgeColor: 'bg-blue-500 text-white',
    prizeText: 'Desain Sirkuit & Integrasi Komponen Presisi',
    location: 'Laboratorium Otomasi & Robotika TEI SMKN 1 Jabon',
    bannerText: 'LABORATORIUM ELEKTRONIKA INDUSTRI & ROBOTIKA',
    description: 'Dokumentasi perakitan sistem rangkaian PCB kendali robot, penataan jalur kabel power supply, serta pemrograman driver mikrokontroler di lab TEI SMKN 1 Jabon.',
    photoUrl: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800&auto=format&fit=crop&q=80',
    teamMembers: ["Muhammad Rizky Firmansyah", "Davin Alvianto", "Tim Riset TEI"],
    mentors: ["Drs. Bambang Hariyanto, S.T., M.Pd.", "Abdul Aziz, S.T."]
  },
  {
    id: 'spotlight-5',
    title: 'Dokumentasi Medali Emas & Piagam Prestasi Kemendikdasmen',
    badge: 'MEDALI EMAS & TROFI',
    badgeColor: 'bg-amber-300 text-slate-950',
    prizeText: 'Piala Bergilir & Medali Kehormatan Emas',
    location: 'Podium Kejuaraan Nasional, Jakarta',
    bannerText: 'PRESTASI GEMILANG VOKASI INDONESIA',
    description: 'Piala kejuaraan dan medali emas bergengsi yang diraih oleh siswa jurusan TEI SMKN 1 Jabon sebagai bukti mutu pendidikan vokasi teknologi industri unggul.',
    photoUrl: 'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=800&auto=format&fit=crop&q=80',
    teamMembers: ["Moch. Argaputra Almu'min", "Sofyan Salim Al-Hudri"],
    mentors: ['Drs. Bambang Hariyanto, S.T., M.Pd.', 'Abdul Aziz, S.T.']
  },
  {
    id: 'spotlight-6',
    title: 'Showcase Inovasi & Demonstrasi Robotika Otomasi Industri',
    badge: 'SHOWCASE VOKASI JATIM',
    badgeColor: 'bg-indigo-400 text-slate-950',
    prizeText: 'Gelar Inovasi Teknologi Tepat Guna',
    location: 'Expo Vokasi & Teknologi Terapan Jawa Timur',
    bannerText: 'GELAR KARYA INOVASI DAN PAMERAN TEKNOLOGI',
    description: 'Stan pameran inovasi TEI SMKN 1 Jabon menampilkan demonstrasi mobile robotics dan sistem kontrol cerdas kepada industri dan masyarakat luas.',
    photoUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80',
    teamMembers: ["Tim Riset & Inovasi Siswa TEI SMKN 1 Jabon"],
    mentors: ['Drs. Bambang Hariyanto, S.T., M.Pd.', 'Abdul Aziz, S.T.']
  }
];

export const initialDepartmentInfo: DepartmentInfo = {
  name: "Teknik Elektronika Industri",
  shortName: "TEI",
  schoolName: "SMK Negeri 1 Jabon",
  accreditation: "A (Unggul)",
  headOfDepartment: "Drs. Bambang Hariyanto, S.T., M.Pd.",
  establishedYear: "2008",
  tagline: "Produktif, Adaptif, Komunikatif & Unggul di Era Industri 4.0",
  description: "Merupakan salah satu kompetensi keahlian unggulan di SMK Negeri 1 Jabon pada rumpun Teknologi & Rekayasa. Kompetensi keahlian Teknik Elektronika Industri terus mengalami kemajuan dan peningkatan dalam prestasi dan minat peserta didik. Pada tahun ajaran baru 2021/2022, SMK Negeri 1 Jabon menerima siswa baru untuk kompetensi keahlian Teknik Elektronika Industri (TEI) sebanyak 2 rombel.",
  vision: "Mewujudkan Program Keahlian Teknik Elektronika Industri yang produktif, adaptif dan komunikatif",
  missions: [
    "Membekali peserta didik dengan kemampuan pengelolaan informasi berlandaskan nilai-nilai luhur Pancasila.",
    "Membantu siswa agar memiliki kecakapan hidup (life skills).",
    "Mendidik tenaga muda yang mandiri dan unggul dalam prestasi bidang elektronika industri.",
    "Menjadikan peserta didik menjadi tenaga produktif yang mempunyai jati diri dan adaptif terhadap pengembangan zaman."
  ],
  goals: [
    "Membekali peserta didik dengan keterampilan, pengetahuan, dan sikap agar kompeten di bidang Teknik Elektronika Industri.",
    "Mendidik peserta didik dengan keahlian dan keterampilan dalam Kompetensi Keahlian Teknik Elektronika Industri agar dapat bekerja baik secara mandiri atau mengisi lowongan pekerjaan yang ada di Dunia Usaha dan Dunia Industri (DUDI) sebagai tenaga kerja tingkat menengah.",
    "Mendidik peserta didik agar mampu memilih karir, berkompetisi, dan mengembangkan sikap profesional dalam Kompetensi Keahlian Teknik Elektronika Industri."
  ],
  legalBasis: "Undang-Undang Sistem Pendidikan Nasional (UU SPN) Pasal 3 mengenai Tujuan Pendidikan Nasional dan Penjelasan Pasal 15 yang mempersiapkan peserta didik terutama untuk bekerja dalam bidang tertentu.",
  studentApplications: [
    "Merancang dan membuat lampu garasi terprogram",
    "Kontrol tower air yang tepat guna (Water Level Control)",
    "Alarm pengaman rumah terpadu",
    "Berbagai macam aplikasi pemakaian sensor-sensor elektronika & industri"
  ],
  graduateCapabilities: [
    "Sebagai tenaga ahli di bidang Teknik Elektronika Industri baik skala lokal maupun Nasional",
    "Instalasi peralatan Elektronika Industri baik skala besar, menengah, dan kecil",
    "Memperbaiki dan merawat instrumen elektronika serta sistem kendali otomatisasi industri"
  ],
  rombelInfo: "2 Rombel (Rombongan Belajar) Rumpun Teknologi & Rekayasa",
  stats: {
    studentsCount: 288,
    teachersCount: 12,
    labsCount: 5,
    industryPartnersCount: 32,
    absorptionRate: 91
  },
  heroImageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=80",
  heroTagline: "Pusat Praktikum Mandiri",
  heroTitle: "Lab PLC Siemens & Festo Didactic",
  heroSubtitle: "Ruang Praktik Berstandar Industri 4.0",
  contact: {
    address: "Panggreh, Kec. Jabon",
    city: "Kabupaten Sidoarjo",
    province: "Jawa Timur",
    postalCode: "61276",
    email: "tei@smkn1jabon.sch.id",
    phone: "(0343) 854992",
    whatsapp: "0812-3456-7890",
    instagram: "@tei.smkn1jabon",
    youtube: "TEI SMKN 1 JABON OFFICIAL",
    tiktok: "@teismkn1jabon",
    workshopHours: "Senin - Jumat: 06.45 - 15.00 WIB"
  },
  spotlightPhotos: {
    roboticsChampionshipUrl: "",
    contingentJatimUrl: "",
    gallery: defaultSpotlightGallery
  }
};

export const initialTeachers: Teacher[] = [
  {
    id: "g-1",
    name: "Drs. Bambang Hariyanto, S.T., M.Pd.",
    nip: "19720415 199802 1 003",
    title: "Kepala Program Keahlian TEI",
    role: "Guru Ahli Madya / Asesor Kompetensi BNSP",
    specialization: "Sistem Kendali Industri & PLC",
    education: "S2 Magister Pendidikan Teknologi & Kejuruan (UNESA), S1 Teknik Elektro (ITS)",
    certifications: ["Asesor Kompetensi BNSP (Teknisi Otomasi)", "Siemens S7-1200 Certified Specialist", "Festo Didactic Pneumatics Master"],
    subjects: ["Sistem Kendali Industri", "PLC & SCADA", "Projek Kreatif dan Kewirausahaan (PKK)"],
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80",
    quote: "Keahlian elektronika dan otomasi adalah jantung dari era otomasi industri. Jadilah teknisi yang teliti, disiplin, dan pantang menyerah."
  },
  {
    id: "g-2",
    name: "Ahmad Fauzi, S.Pd., S.T., Gr.",
    nip: "19830822 200903 1 005",
    title: "Kepala Bengkel & Laboratorium TEI",
    role: "Guru Ahli Pertama / Pembina LKS Electronics",
    specialization: "Mikrokontroler, Embedded System & IoT",
    education: "S1 Pendidikan Teknik Elektro (UM Malang)",
    certifications: ["BNSP Elektronika Industri", "Certified IoT Developer", "Arduino Certified Educator"],
    subjects: ["Mikroprosesor dan Mikrokontroler", "Sistem Internet of Things (IoT)", "Penerapan Rangkaian Elektronika"],
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80",
    quote: "Teknologi IoT dan mikrokontroler membuka ruang tanpa batas untuk berkreasi memecahkan masalah nyata masyarakat."
  },
  {
    id: "g-3",
    name: "Sri Rahayu, S.T., M.T.",
    nip: "19871110 201101 2 012",
    title: "Koordinator Kurikulum & Industri",
    role: "Guru Ahli Muda / Pembina Robotika",
    specialization: "Pneumatik, Hidrolik & Robotika Industri",
    education: "S2 Teknik Elektro Sistem Kendali (PENS Surabaya)",
    certifications: ["Omron Industrial Automation Specialist", "Sertifikat K3 Umum BNSP"],
    subjects: ["Sistem Pneumatik dan Hidrolik", "Robotika Industri", "Pemeliharaan Peralatan Elektronika"],
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80",
    quote: "Keselamatan kerja dan ketelitian sirkuit adalah fondasi utama seorang engineer elektronika profesional."
  },
  {
    id: "g-4",
    name: "Mochammad Rizky Pratama, S.Pd.",
    nip: "19940318 202012 1 008",
    title: "Wali Kelas & Guru Produktif",
    role: "Guru Produktif / Instruktur CAD Altium",
    specialization: "Desain PCB, Soldering & Fabrikasi",
    education: "S1 Pendidikan Teknik Elektro (UNESA)",
    certifications: ["Certified PCB Layout Designer Altium", "IPC-A-610 Soldering Specialist"],
    subjects: ["Dasar-Dasar Teknik Elektronika", "Teknik Pemrograman & Desain PCB", "Elektronika Daya"],
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80",
    quote: "Kerapian jalur PCB dan kualitas solderan mencerminkan dedikasi dan profesionalitas seorang teknisi."
  },
  {
    id: "g-5",
    name: "Wahyu Tri Wicaksono, A.Md.T.",
    title: "Toolman & Teknisi Laboratorium",
    role: "Staf Teknis Bengkel Otomasi & Lab PLC",
    specialization: "Kalibrasi Instrumen, Maintenance & Tooling",
    education: "D3 Teknik Elektronika (Politeknik Negeri Malang)",
    certifications: ["Sertifikasi BNSP Teknisi Instrumentasi", "Pengelola K3 Laboratorium"],
    subjects: ["Manajemen Bengkel & Praktikum", "Perawatan Alat Ukur"],
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=80",
    quote: "Bengkel yang tertata rapi dengan SOP yang baik melahirkan produk inovasi yang bermutu tinggi."
  }
];

export const initialFacilities: Facility[] = [
  {
    id: "fac-1",
    name: "Laboratorium PLC & Otomasi Industri",
    category: "plc",
    capacity: "36 Siswa",
    roomNumber: "Gedung B - Ruang B.102",
    description: "Laboratorium berstandar industri dengan 18 meja kerja ganda yang dilengkapi unit Trainer PLC Omron CP1E, Siemens S7-1200, HMI touch panel, serta modul inverter motor 3 phasa dan motor stepper.",
    equipment: [
      "18 Unit Trainer PLC Omron CP1E-N40DR & Siemens S7-1200",
      "10 Unit Touchscreen Human-Machine Interface (HMI) Weintek",
      "18 Unit Modul Variable Frequency Drive (VFD) Inverter",
      "Miniature Automated Conveyor Sorting Station",
      "Digital Power Meter & Industrial Sensors Kit (Induktif, Kapasitif, Optik)"
    ],
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80",
    specifications: ["Standar Kelistrikan Industri 380V/220V", "Dilengkapi ELCB & Grounding Terpadu", "AC 2 PK x 2 Unit"]
  },
  {
    id: "fac-2",
    name: "Bengkel Fabrikasi PCB & Soldering Station",
    category: "elektronika",
    capacity: "40 Siswa",
    roomNumber: "Gedung B - Ruang B.104",
    description: "Bengkel tempat siswa merancang skematik sirkuit, proses etsa/CNC router PCB, perakitan komponen Through-Hole dan SMD (Surface Mount Device), serta pengujian instrumen elektronika analog & digital.",
    equipment: [
      "24 Stasiun Solder Suhu Terkontrol Hakko FX-888D & ESD Mat",
      "12 Unit Osiloskop Digital 4-Channel 100MHz (Rigol & Siglent)",
      "1 Unit Mesin CNC PCB Router & Drilling Automatis",
      "Hot Air Rework Station untuk Komponen SMD",
      "24 Unit Dual-Output DC Regulated Power Supply 0-30V 5A"
    ],
    imageUrl: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&auto=format&fit=crop&q=80",
    specifications: ["Sistem Exhaust Fume Extractor Pembuang Asap Solder", "Lantai Anti-Statis (ESD Safe)", "Lemari Komponen Elektronika Terkatalogisasi"]
  },
  {
    id: "fac-3",
    name: "Laboratorium Sistem Pneumatik & Hidrolik",
    category: "pneumatik",
    capacity: "32 Siswa",
    roomNumber: "Gedung B - Ruang B.106",
    description: "Fasilitas praktikum simulasi sistem kendali fluida dan aktuator mekanik pneumatik-hidrolik berstandar Festo Didactic. Siswa memprogram kendali silinder pneumatik baik secara manual, elektrik (Elektropneumatik), maupun terintegrasi PLC.",
    equipment: [
      "8 Unit Dual-Sided Festo Electro-Pneumatic Trainer Station",
      "Kompresor Udara Silent Khusus Laboratorium dengan Air Dryer & FRL Unit",
      "Modul Katup Solenoid 5/2, 3/2, 5/3, Flow Control, dan Sensor Reed Switch",
      "Trainer Dasar Hidrolik Bertekanan Rendah",
      "Perangkat Lunak FluidSIM Festo Licensed untuk Simulasi Interaktif"
    ],
    imageUrl: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&auto=format&fit=crop&q=80",
    specifications: ["Tekanan Kerja Aman 4-6 Bar", "Pipa Distribusi Udara Bertekanan Aluminium Festo", "Regulator Terpusat"]
  },
  {
    id: "fac-4",
    name: "Laboratorium IoT & Robotika Cerdas",
    category: "robotika",
    capacity: "36 Siswa",
    roomNumber: "Gedung B - Ruang B.201",
    description: "Ruang riset dan perakitan sistem cerdas terdistribusi, Internet of Things, robotika otonom, dan aplikasi kecerdasan buatan terapan pada mikrokontroler (ESP32, Raspberry Pi, STM32).",
    equipment: [
      "3 Unit 3D Printer Creality untuk Rapid Prototyping Chassis Robot",
      "Arena Uji Robot Line Follower & Maze Runner Berstandar LKS",
      "36 Kit Modul Sensor IoT (LoRa, WiFi, Zigbee, MQ Gas, Ultrasonik, Load Cell)",
      "Set Robot Lengan 4-Axis (Robotic Arm) dengan Gripper Pneumatik",
      "Logic Analyzer & Multimeter Digital Presisi Tinggi"
    ],
    imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80",
    specifications: ["Jaringan Dedicated WiFi 6 Berkecepatan Tinggi", "Server Lokal MQTT Broker", "Meja Perakitan Modular"]
  },
  {
    id: "fac-5",
    name: "Laboratorium Komputer & Desain CAD Elektronika",
    category: "cad",
    capacity: "40 Siswa",
    roomNumber: "Gedung B - Ruang B.203",
    description: "Laboratorium komputer spesifikasi tinggi untuk mendesain skema rangkaian elektronika, layout multi-layer PCB, pemrograman PLC (CX-Programmer, TIA Portal Siemens), dan simulasi sistem kendali.",
    equipment: [
      "40 Unit PC Intel Core i7 16GB RAM + Dedicated GPU",
      "Perangkat Lunak Resmi: Altium Designer, Eagle CAD, TIA Portal, CX-One, Proteus",
      "Smart Interactive Flat Panel Display 75 Inch untuk Pembelajaran Interaktif",
      "Scanner 3D & Printer Warna High-Resolution",
      "UPS Terpusat untuk Perlindungan Data Praktikum"
    ],
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80",
    specifications: ["Gigabit LAN Terhubung Intranet Sekolah", "Ruang Ber-AC dengan Kontrol Kelembaban", "CCTV Monitoring 24 Jam"]
  }
];

export const initialProjects: StudentProject[] = [
  {
    id: "proj-1",
    title: "Sistem Pemilah Botol Otomatis Berbasis PLC & Sensor Warna Industri",
    category: "plc",
    year: "2025",
    students: ["Bagas Dwi Santoso", "Dimas Aditya Pratama", "Rendi Wahyudi"],
    supervisor: "Drs. Bambang Hariyanto, S.T., M.Pd.",
    description: "Miniatur lini konveyor manufaktur yang mampu mendeteksi material (logam/non-logam), tinggi botol, dan warna produk menggunakan PLC Siemens S7-1200 dengan aktuator elektropneumatik pemilah otomatis.",
    features: [
      "Deteksi kecepatan konveyor secara real-time",
      "Pemisahan 3 kategori produk berdasarkan warna & bahan",
      "Tampilan dashboard HMI Touchscreen & monitoring jumlah produksi",
      "Dilengkapi tombol Emergency Stop dan lampu Tower Indikator K3"
    ],
    components: ["Siemens PLC S7-1200", "Inductive & Optical Proximity Sensors", "Festo Pneumatic Cylinders", "DC Geared Motor & PWM Speed Controller", "HMI Weintek 7-inch"],
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80",
    award: "Juara 1 Gelar Karya Teknologi Tepat Guna Tingkat Kabupaten Sidoarjo 2025"
  },
  {
    id: "proj-2",
    title: "Smart Greenhouse IoT: Kendali Nutrisi & Suhu Budidaya Melon Jabon",
    category: "iot",
    year: "2024",
    students: ["Alya Nabila Putri", "Fajar Surya Maulana", "Kevin Ardiansyah"],
    supervisor: "Ahmad Fauzi, S.Pd., S.T., Gr.",
    description: "Sistem otomasi pertanian terpadu untuk perkebunan melon di wilayah Jabon yang memonitor pH air, kelembaban tanah, suhu lingkungan, dan mengontrol pompa nutrisi serta mist maker otomatis berbasis aplikasi Android & Telegram bot.",
    features: [
      "Monitoring pH, TDS, dan Soil Moisture secara real-time melalui smartphone",
      "Otomatisasi pengkabutan (misting) saat suhu melebihi 33°C",
      "Penyiraman berbasis sensor dengan efisiensi air hingga 40%",
      "Peringatan dini (Early Warning Notification) via Telegram"
    ],
    components: ["ESP32 Microcontroller", "Industrial Soil Moisture Sensor", "Analog pH & TDS Sensor Meter", "Solid State Relay Module", "Solar Panel 100Wp + Battery Backup"],
    imageUrl: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&auto=format&fit=crop&q=80",
    award: "Finalis Inovasi Siswa SMK Provinsi Jawa Timur"
  },
  {
    id: "proj-3",
    title: "Mobile Autonomous AGV (Automated Guided Vehicle) Pengantar Barang Bengkel",
    category: "robotika",
    year: "2024",
    students: ["Rian Kurniawan", "Eko Prasetyo", "M. Ilham Habibi"],
    supervisor: "Sri Rahayu, S.T., M.T.",
    description: "Robot transporter otomatis pengangkut modul dan komponen antar-meja praktikum di bengkel TEI yang bernavigasi menggunakan sensor garis inframerah presisi tinggi dengan lidar anti-tabrakan.",
    features: [
      "Kapasitas angkut beban hingga 15 kg",
      "Sistem pengereman otomatis saat mendeteksi rintangan manusia pada jarak 50 cm",
      "Kendali manual via Bluetooth joystick smartphone",
      "Baterai LiFePO4 dengan daya tahan operasi 6 jam terus menerus"
    ],
    components: ["STM32F401 Microcontroller", "Planetary Gear DC Motors + High Torque Encoder", "16-Array Photodiode Sensors", "Ultrasonic & TF-Mini LiDAR", "LiFePO4 12V 12Ah Battery"],
    imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80",
    award: "Juara 2 Lomba Robotika SMK Jawa Timur"
  },
  {
    id: "proj-4",
    title: "Trainer Kit Pembangkit Gelombang & Pengukur ESR Meter Portabel",
    category: "hardware",
    year: "2025",
    students: ["Zidan Maulana", "Teguh Santoso"],
    supervisor: "Mochammad Rizky Pratama, S.Pd.",
    description: "Alat praktikum portabel hasil perancangan sirkuit dan etching PCB mandiri oleh siswa untuk mengukur kualitas kapasitor elco in-circuit tanpa perlu mencopot dari mainboard elektronika.",
    features: [
      "Pengukuran ESR kapasitor hingga 0.01 Ohm",
      "Output gelombang Sinus, Kotak, dan Segitiga 1Hz - 100kHz",
      "Layar OLED 0.96 inch dengan konsumsi daya ultra rendah",
      "Casing hasil 3D Print berdesain ergonomis"
    ],
    components: ["ATmega328P Chip", "Precision Op-Amp OPA2134", "AD9833 DDS Function Generator", "0.96-inch I2C OLED Display", "Custom Dual-Layer PCB"],
    imageUrl: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&auto=format&fit=crop&q=80"
  }
];

export const initialActivities: ActivityGallery[] = [
  {
    id: "act-robotik-nasional",
    title: "Penyerahan Trophy & Hadiah Juara 1 Nasional LKS Autonomous Mobile Robotics di Kemendikdasmen RI",
    type: "kegiatan",
    date: "2026",
    location: "Kompleks Kemendikdasmen / Kemendikbudristek RI, Jakarta",
    description: "Momen bersejarah Tim Robotik SMKN 1 Jabon meraih Juara 1 LKS Tingkat Nasional bidang Autonomous Mobile Robotics, menerima sertifikat juara, medali emas, dan hadiah pembinaan sebesar Rp 5.000.000,-.",
    imageUrl: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "act-robotik-jatim",
    title: "Pelepasan Kontingen LKS SMK Nasional Bersama Gubernur Jatim Ibu Khofifah Indar Parawansa",
    type: "kegiatan",
    date: "2026",
    location: "Surabaya, Jawa Timur",
    description: "Foto bersama seluruh delegasi kontingen LKS Nasional Jawa Timur, termasuk siswa dan pembimbing Mobile Robotics SMKN 1 Jabon berjaket kebanggaan hijau-putih bersama Gubernur Jawa Timur.",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "act-1",
    title: "Praktik Kerja Lapangan (PKL) di Divisi Otomasi Manufaktur PT Maspion Unit I Sidoarjo",
    type: "pkl",
    date: "Agustus - Desember 2024",
    location: "PT Maspion Group, Gedangan - Sidoarjo",
    description: "Sebanyak 12 siswa TEI SMKN 1 Jabon melaksanakan PKL selama 6 bulan di bagian Maintenance & Preventive Automation, bertugas memelihara mesin stamping ber-PLC dan sensor pneumatik.",
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80",
    partnerCompany: "PT Maspion Group"
  },
  {
    id: "act-2",
    title: "Kunjungan Industri ke Pabrik Elektronika PT Panasonic Manufacturing Indonesia",
    type: "kunjungan_industri",
    date: "Oktober 2024",
    location: "Kawasan Industri PIER Pasuruan",
    description: "Eksplorasi teknologi lini perakitan Surface Mount Technology (SMT) dan sistem Clean Room industri elektronika untuk seluruh siswa kelas XI Jurusan TEI.",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80",
    partnerCompany: "PT Panasonic Industrial"
  },
  {
    id: "act-3",
    title: "Uji Sertifikasi Kompetensi (USK) Skema KKNI Level II Bersama Asesor BNSP LSP-P1",
    type: "kegiatan",
    date: "Januari 2025",
    location: "Tempat Uji Kompetensi (TUK) Mandiri TEI SMKN 1 Jabon",
    description: "Pelaksanaan uji kompetensi perakitan sirkuit elektronika industri, pemrograman PLC, dan troubleshooting rangkaian pneumatik untuk seluruh siswa tingkat XII dengan kelulusan 100%.",
    imageUrl: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "act-4",
    title: "Praktikum Pemrograman SCADA & HMI Industri di Bengkel TEI",
    type: "bengkel",
    date: "Februari 2025",
    location: "Lab PLC Gedung B SMKN 1 Jabon",
    description: "Kegiatan pembelajaran praktikum siswa kelas XI dalam merancang antarmuka operator SCADA untuk simulasi pabrik pengolahan air bersih otomatis.",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "act-5",
    title: "Kunjungan Industri & Kuliah Tamu Bersama PT Schneider Electric Indonesia",
    type: "kunjungan_industri",
    date: "November 2024",
    location: "Aula SMKN 1 Jabon",
    description: "Kuliah umum tentang tren EcoStruxure Automation, industri 4.0, dan peluang karir teknisi otomasi di sektor kelistrikan dan energi terbarukan.",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80",
    partnerCompany: "PT Schneider Electric"
  },
  {
    id: "act-6",
    title: "PKL Siswa di Divisi Instrumentasi & Kalibrasi PT Meiji Indonesian Pharmaceutical Industries",
    type: "pkl",
    date: "Juli - Desember 2024",
    location: "Bangil, Pasuruan",
    description: "Siswa TEI bertugas melakukan kalibrasi sensor suhu PT100, transmitter tekanan, dan pemeliharaan panel kontrol PLC di lingkungan steril farmasi.",
    imageUrl: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&auto=format&fit=crop&q=80",
    partnerCompany: "PT Meiji Indonesia"
  }
];

export const initialAchievements: Achievement[] = [
  {
    id: "ach-robotik-nasional-1",
    title: "Penerimaan Hadiah Juara 1 Robotika di Depan Patung Ganesha Kemendikdasmen",
    event: "Lomba Kompetensi Siswa (LKS) Tingkat Nasional - Kemendikdasmen RI",
    level: "Nasional",
    year: "2026",
    winner: "Moch. Argaputra Almu'min, Sofyan Salim Al-Hudri (Tim Javostic)",
    field: "Autonomous Mobile Robotics, Navigation Algorithm & Industrial Sensor Integration",
    supervisor: "Drs. Bambang Hariyanto, S.T., M.Pd. (Kepala Jurusan TEI), Abdul Aziz, S.T. (Instruktur & Pembina Robotika), Drs. H. Abdul Rofiq, M.M. (Kepala SMKN 1 Jabon)",
    mentors: [
      "Drs. Bambang Hariyanto, S.T., M.Pd. (Kepala Jurusan TEI)",
      "Abdul Aziz, S.T. (Instruktur & Pembina Robotika)",
      "Drs. H. Abdul Rofiq, M.M. (Kepala SMKN 1 Jabon)"
    ],
    certificateInfo: "Kemendikdasmen RI / Kemendikbudristek · Hadiah Rp 5.000.000,- & Medali Emas",
    imageUrl: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "ach-robotik-jatim-1",
    title: "Pelepasan & Pembekalan Kontingen LKS Nasional Jawa Timur Bersama Gubernur Jatim",
    event: "Pelepasan Kontingen LKS Nasional Prov. Jawa Timur bersama Ibu Khofifah Indar Parawansa",
    level: "Provinsi",
    year: "2026",
    winner: "Kontingen Vokasi TEI & Mobile Robotics SMKN 1 Jabon",
    field: "Representasi Kontingen Resmi Provinsi Jawa Timur Ajang LKS Nasional",
    supervisor: "Dra. Hj. Khofifah Indar Parawansa, M.Si. (Gubernur Jatim), Kepala Dinas Pendidikan Provinsi Jawa Timur, Tim Pembina & Pendamping LKS SMK Jatim",
    mentors: [
      "Dra. Hj. Khofifah Indar Parawansa, M.Si. (Gubernur Jatim)",
      "Kepala Dinas Pendidikan Provinsi Jawa Timur",
      "Tim Pembina & Pendamping LKS SMK Jatim"
    ],
    certificateInfo: "Dinas Pendidikan Provinsi Jawa Timur & Gubernur Jawa Timur",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "ach-1",
    title: "Juara 1 Lomba Kompetensi Siswa (LKS) Bidang Electronics",
    event: "LKS SMK Tingkat Wilayah Kerja 2 Provinsi Jawa Timur",
    level: "Wilayah Kerja",
    year: "2024",
    winner: "Muhammad Rizky Firmansyah (Kelas XII TEI 1)",
    field: "Electronics Design, Assembly & Fault Finding",
    supervisor: "Drs. Bambang Hariyanto, S.T., M.Pd. & Abdul Aziz, S.T.",
    mentors: ["Drs. Bambang Hariyanto, S.T., M.Pd.", "Abdul Aziz, S.T."],
    certificateInfo: "Peringkat 1 dari 28 SMK se-Jawa Timur Wilker 2 dan lolos ke Tingkat Provinsi",
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "ach-2",
    title: "Juara 2 LKS Bidang Industrial Control / Otomasi Industri",
    event: "LKS SMK Tingkat Kabupaten Sidoarjo",
    level: "Kabupaten",
    year: "2024",
    winner: "Davin Alvianto (Kelas XII TEI 2)",
    field: "Wiring Panel, PLC Programming, Electro-Pneumatics",
    supervisor: "Drs. Bambang Hariyanto, S.T., M.Pd.",
    certificateInfo: "Dinas Pendidikan Kabupaten Sidoarjo",
    imageUrl: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "ach-3",
    title: "Juara 1 Lomba Inovasi Teknologi Tepat Guna",
    event: "Sidoarjo Inovasi Fest & Gelar Karya Vokasi",
    level: "Kabupaten",
    year: "2024",
    winner: "Tim Riset TEI (Bagas, Dimas, Rendi)",
    field: "Smart Conveyor Sorter PLC & Optical Sensor",
    supervisor: "Abdul Aziz, S.T.",
    certificateInfo: "Bappeda Kabupaten Sidoarjo",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80"
  }
];

export const initialAlumni: Alumni[] = [
  {
    id: "alm-1",
    name: "Danang Prasetya, S.Tr.T.",
    graduationYear: "2018",
    currentRole: "Automation Engineer Specialist",
    companyOrCampus: "PT Schneider Electric Manufacturing Batam",
    type: "bekerja",
    testimonial: "Bekal praktikum PLC, wiring panel, dan kedisiplinan K3 yang diajarkan di Bengkel TEI SMKN 1 Jabon adalah fondasi paling krusial bagi karir saya memegang proyek otomasi multinasional.",
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&auto=format&fit=crop&q=80",
    linkedin: "https://linkedin.com"
  },
  {
    id: "alm-2",
    name: "Siti Nurhaliza, S.T.",
    graduationYear: "2020",
    currentRole: "Mahasiswa S2 / Penerima Beasiswa LPDP",
    companyOrCampus: "Institut Teknologi Sepuluh Nopember (ITS) Surabaya",
    type: "kuliah",
    testimonial: "Lulusan SMK sangat mampu bersaing di jenjang perguruan tinggi negeri teknik! Pengalaman hands-on lab elektronika di SMKN 1 Jabon membuat saya sangat percaya diri saat praktikum elektro di kampus.",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80",
    linkedin: "https://linkedin.com"
  },
  {
    id: "alm-3",
    name: "Hendrik Wijaya",
    graduationYear: "2019",
    currentRole: "Founder & Chief Technician",
    companyOrCampus: "CV. Sidoarjo Otomasi Presisi (Teknoprener)",
    type: "wirausaha",
    testimonial: "Berkat bimbingan guru-guru TEI, saya berani merintis jasa perakitan panel kontrol PLC, perbaikan modul inverter industri, dan pembuatan trainer sekolah yang kini melayani puluhan pabrik di Jawa Timur.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "alm-4",
    name: "Arif Kurnia Pratama",
    graduationYear: "2022",
    currentRole: "Maintenance & PLC Technician",
    companyOrCampus: "PT Maspion Unit I Sidoarjo",
    type: "bekerja",
    testimonial: "Saya langsung direkrut sebelum wisuda setelah selesai masa PKL 6 bulan di PT Maspion. Kurikulum TEI Jabon sangat cocok dengan apa yang dibutuhkan pabrik modern.",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "alm-5",
    name: "Bayu Anggara Putra",
    graduationYear: "2023",
    currentRole: "Mahasiswa D4 Teknik Mekatronika",
    companyOrCampus: "Politeknik Elektronika Negeri Surabaya (PENS)",
    type: "kuliah",
    testimonial: "Dukungan guru-guru dalam pembinaan lomba LKS membuka jalan saya meraih jalur prestasi SNBP di kampus politeknik terbaik Indonesia.",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=80"
  }
];

export const initialPartners: PartnerCompany[] = [
  {
    id: "prt-1",
    name: "PT Maspion Group Sidoarjo",
    sector: "Manufaktur Produk Elektronik & Logam",
    location: "Gedangan & Aloha, Sidoarjo",
    cooperationType: ["Praktik Kerja Lapangan (PKL)", "Rekrutmen Kerja Lulusan", "Penyelarasan Kurikulum Industri"],
    logoUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&auto=format&fit=crop&q=80"
  },
  {
    id: "prt-2",
    name: "PT Panasonic Manufacturing Indonesia",
    sector: "Elektronika Rumah Tangga & Audio Visual",
    location: "PIER Pasuruan & Cibubur",
    cooperationType: ["Kunjungan Industri", "Guru Tamu", "Sertifikasi Kompetensi Industri"],
    logoUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=400&auto=format&fit=crop&q=80"
  },
  {
    id: "prt-3",
    name: "PT Schneider Electric Indonesia",
    sector: "Manajemen Energi & Otomasi Industri",
    location: "Cikarang & Surabaya Office",
    cooperationType: ["Hibah Modul Pelatihan", "Sertifikasi Otomasi EcoStruxure", "Workshop Guru"],
    logoUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&auto=format&fit=crop&q=80"
  },
  {
    id: "prt-4",
    name: "PT Meiji Indonesian Pharmaceutical",
    sector: "Industri Farmasi & Otomasi Steril",
    location: "Bangil, Pasuruan",
    cooperationType: ["PKL Divisi Instrumentasi", "Rekrutmen Teknisi Maintenance"],
    logoUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=400&auto=format&fit=crop&q=80"
  },
  {
    id: "prt-5",
    name: "PT Santos Jaya Abadi (Kapal Api)",
    sector: "Food & Beverage Processing Automation",
    location: "Taman, Sidoarjo",
    cooperationType: ["PKL Teknisi Panel & PLC", "Kunjungan Industri"],
    logoUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&auto=format&fit=crop&q=80"
  },
  {
    id: "prt-6",
    name: "CV. Delta Otomasi Sidoarjo",
    sector: "System Integrator & Panel Maker PLC",
    location: "Jabon - Porong, Sidoarjo",
    cooperationType: ["Teaching Factory (TeFa)", "Kelas Industri", "Magang Kerja Siswa"],
    logoUrl: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=400&auto=format&fit=crop&q=80"
  }
];

export const initialAnnouncements: Announcement[] = [
  {
    id: "ann-1",
    title: "Pelaksanaan Uji Sertifikasi Kompetensi (USK) BNSP Skema Teknisi Otomasi 2025/2026",
    category: "Uji Kompetensi",
    date: "14 Februari 2025",
    author: "Tim TUK TEI SMKN 1 Jabon",
    content: "Diberitahukan kepada seluruh siswa kelas XII TEI 1 dan TEI 2 bahwa Uji Sertifikasi Kompetensi oleh Lembaga Sertifikasi Profesi (LSP) P-1 SMKN 1 Jabon akan dilaksanakan pada tanggal 24-28 Februari 2025 di Lab PLC dan Bengkel Elektronika. Peserta wajib mengenakan wearpack rapi dan APD lengkap.",
    pinned: true,
    imageUrl: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "ann-2",
    title: "Selamat! Siswa TEI Meraih Juara 1 LKS Electronics Wilayah Kerja 2 Jawa Timur",
    category: "LKS & Prestasi",
    date: "02 Februari 2025",
    author: "Humas Kejuruan TEI",
    content: "Alhamdulillah, ananda Muhammad Rizky Firmansyah dari kelas XII TEI 1 berhasil menorehkan prestasi membanggakan sebagai Juara 1 Lomba Kompetensi Siswa (LKS) SMK bidang Electronics. Terima kasih atas doa dan bimbingan bapak/ibu guru pembimbing. Mohon doa restu untuk melaju ke tingkat Provinsi Jawa Timur!",
    pinned: true,
    imageUrl: "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "ann-3",
    title: "Pembekalan & Pelepasan Siswa Praktik Kerja Lapangan (PKL) Periode Genap",
    category: "PKL / Industri",
    date: "20 Januari 2025",
    author: "Koordinator Hubin TEI",
    content: "Sebanyak 72 siswa kelas XI TEI mengikuti pembekalan intensif terkait etos kerja industri, budaya K3 5S/5R, serta SOP keselamatan bengkel sebelum diterjunkan ke 18 mitra industri terkemuka di wilayah Sidoarjo, Pasuruan, dan Surabaya.",
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "ann-4",
    title: "Workshop Internet of Things (IoT) & Artificial Intelligence Terapan Bersama Dosen PENS",
    category: "Akademik",
    date: "10 Januari 2025",
    author: "Kurikulum TEI",
    content: "Program penguatan kompetensi guru dan siswa TEI dalam mengembangkan smart sensor berbasis ESP32 dan dashboard cloud MQTT untuk aplikasi smart agriculture dan monitoring mesin industri.",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80"
  }
];

export const initialBusinessUnits: BusinessUnit[] = [
  {
    id: "w-1",
    title: "Jam Waktu Sholat Digital & Running Text",
    category: "produk",
    tagline: "Presisi Waktu Sholat Abadi & Media Informasi Dakwah Digital Masjid",
    description: "Produksi dan perakitan Jam Waktu Sholat Digital otomatis berbasis mikrokontroler dan panel LED P10 dot matrix berdaya tahan tinggi. Dilengkapi algoritma hisab waktu sholat akurat sepanjang masa untuk wilayah Sidoarjo, Jawa Timur dan seluruh Indonesia, alarm tanda masuk waktu & jeda Iqomah otomatis, serta running text untuk laporan kas dan pesan dakwah.",
    fullDetails: "Unit Produksi TEI SMKN 1 Jabon memproduksi Jam Digital Masjid dengan standar komponen industri. Sistem dapat disinkronkan langsung via smartphone (WiFi / Bluetooth) untuk mengganti teks pengumuman, mengatur timer iqomah, koreksi jadwal sholat, hingga mode hemat daya saat sholat berlangsung.",
    priceRange: "Mulai Rp 1.250.000 (Sesuai Ukuran & Kebutuhan)",
    availability: "Pre-Order / Custom",
    imageUrl: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&auto=format&fit=crop&q=80",
    features: [
      "Jadwal 5 waktu sholat + Imsyak, Terbit (Syuruq) & Dhuha otomatis tanpa perlu setting harian",
      "Hitung mundur (countdown) waktu jeda Iqomah dengan bunyi buzzer peringatan",
      "Running text fleksibel untuk menampilkan kas keuangan masjid, jadwal penceramah, dan himbauan ibadah",
      "Pengaturan mudah menggunakan aplikasi Android via koneksi WiFi / Bluetooth",
      "Casing frame aluminium tahan karat & debu dengan proteksi kaca akrilik pelindung"
    ],
    specs: [
      "Modul Display: P10 SMD Single Color Green / Semi-Outdoor High Brightness",
      "Controller: Mikrokontroler ESP32 / STM32 dengan Real Time Clock (RTC) DS3231 Akurasi Tinggi",
      "Power Supply: Switching SMPS 5V 10A-40A Tahan Fluktuasi Tegangan",
      "Ukuran Frame: Custom (Contoh: 100x20 cm, 130x30 cm, 200x40 cm)"
    ],
    targetAudience: "Masjid, Musholla, Lembaga Pendidikan, Kantor Instansi, Rumah Sakit & Aula Pertemuan",
    orderContact: "(0343) 854992 / 0812-3456-7890",
    whatsappMessage: "Halo Admin TEI SMKN 1 Jabon, saya tertarik memesan atau konsultasi Jam Waktu Sholat Digital untuk Masjid/Musholla."
  },
  {
    id: "w-2",
    title: "Daur Ulang & Servis Lampu LED (Eco-Lighting)",
    category: "daur_ulang",
    tagline: "Solusi Cerdas Hemat Biaya & Ramah Lingkungan (Mengurangi E-Waste)",
    description: "Layanan servis, rekondisi, dan daur ulang lampu LED hemat energi (bohlam LED bulb, downlight, panel LED, dan lampu TL). Mengganti chip LED mati dengan chip baru berpendingin aluminium, perbaikan driver regulator arus konstan, serta pengujian intensitas cahaya dan konsumsi daya listrik.",
    fullDetails: "Program daur ulang lampu ini merupakan wujud technopreneur peduli lingkungan dari TEI SMKN 1 Jabon. Limbah lampu bekas direkondisi menjadi lampu berkualitas prima dengan biaya sangat hemat dan bergaransi tukar pakai.",
    priceRange: "Rp 5.000 - Rp 25.000 / Lampu (Garansi 3 Bulan)",
    availability: "Sedia Selalu",
    imageUrl: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop&q=80",
    features: [
      "Hemat biaya hingga 60-70% dibandingkan membeli unit lampu baru",
      "Penggantian mata chip LED SMD 2835 / 5730 berdaya terang tinggi dan efisien",
      "Rekondisi driver trafo & kapasitor berkualitas untuk mencegah lampu berkedip (flicker-free)",
      "Mengurangi timbulan sampah elektronik (E-Waste) di lingkungan masyarakat",
      "Dilengkapi jaminan garansi servis dan tukar baru jika ada kendala teknis"
    ],
    specs: [
      "Kapasitas Servis: LED Bulb 5 Watt hingga 50 Watt, Downlight, Tube Light T8 LED",
      "Peralatan Uji: Soldering Station Panas Presisi, Lux Meter Digital, Watt Meter Tester",
      "Teknisi: Tim Siswa TEI Terampil di bawah Supervisi Instruktur Elektronika"
    ],
    targetAudience: "Warga Sekitar Jabon, Pertokoan, Ruko, Gedung Sekolah, Pesantren & Pabrik Industri",
    orderContact: "(0343) 854992 / 0812-3456-7890",
    whatsappMessage: "Halo Admin TEI SMKN 1 Jabon, saya ingin menanyakan atau menggunakan jasa Daur Ulang & Servis Lampu LED."
  },
  {
    id: "w-3",
    title: "Perbaikan & Instalasi Lampu Sekolah / Gedung",
    category: "jasa",
    tagline: "Penerangan Gedung, Lapangan & Lampu Huruf Timbul SMKN 1 Jabon",
    description: "Layanan perbaikan, pemeliharaan berkala, dan instalasi sistem penerangan gedung, lampu plang huruf timbul sekolah, lampu sorot lapangan, neon box, penataan jalur panel distribusi kelistrikan, serta instalasi saklar otomatis (sensor cahaya / timer terprogram).",
    fullDetails: "Tim Wirausaha TEI telah berpengalaman menangani instalasi dan perbaikan plang huruf timbul ikonik SMKN 1 JABON, peremajaan instalasi penerangan di ruang kelas, lab komputer, dan aula sekolah dengan standar K3 keselamatan kerja terjamin.",
    priceRange: "Konsultasi & Biaya Terjangkau Sesuai Ruang Lingkup",
    availability: "Siap Panggilan",
    imageUrl: "https://images.unsplash.com/photo-1508873696983-2df5293cb32f?w=800&auto=format&fit=crop&q=80",
    features: [
      "Perbaikan & instalasi plang nama sekolah / instansi (huruf timbul akrilik dengan lampu LED neon)",
      "Penataan & peremajaan instalasi kelistrikan penerangan ruangan kelas, kantor, dan laboratorium",
      "Pemasangan lampu sorot LED hemat energi berdaya tinggi untuk area lapangan dan luar ruangan",
      "Instalasi saklar otomasi malam-siang (sensor cahaya LDR & timer digital terprogram)",
      "Pemeriksaan keseimbangan beban kelistrikan dan standar proteksi MCB"
    ],
    specs: [
      "Material: Kabel NYM/NYY Standar SNI, LED Neon Flex IP67 Waterproof, Timer Switch Digital",
      "Portofolio: Instalasi Penerangan & Lampu Plang Huruf Timbul SMKN 1 JABON",
      "Standar Keselamatan: K3 Kelistrikan & Peralatan Tangga Kerja Standar Keamanan"
    ],
    targetAudience: "Sekolah, Lembaga Pendidikan, Instansi Pemerintah, Fasilitas Umum & Gedung Pertemuan",
    orderContact: "(0343) 854992 / 0812-3456-7890",
    whatsappMessage: "Halo Admin TEI SMKN 1 Jabon, saya ingin konsultasi pekerjaan Perbaikan / Instalasi Lampu Gedung & Huruf Timbul."
  },
  {
    id: "w-4",
    title: "Perbaikan, Cuci & Perawatan AC (Air Conditioner)",
    category: "jasa",
    tagline: "AC Bersih, Dingin Maksimal, Hemat Listrik & Udara Lebih Segar",
    description: "Layanan profesional pencucian (cleaning) AC Split indoor & outdoor, penambahan / pengisian ulang gas refrigerant freon (R32, R410A, R22), perbaikan kelistrikan dan PCB modul kontrol AC, penanganan kebocoran air/freon, serta jasa bongkar pasang unit AC.",
    fullDetails: "Didukung peralatan standar industri seperti High Pressure Jet Washer, manifold gauge digital, vacuum pump, dan alat ukur amperemeter. Dikerjakan oleh siswa TEI berkeahlian kendali sistem pendingin di bawah bimbingan guru kejuruan.",
    priceRange: "Mulai Rp 60.000 / Unit (Cuci AC Standar)",
    availability: "Siap Panggilan",
    imageUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=80",
    features: [
      "Pencucian menyeluruh: evaporator indoor, blower fan, filter udara, talang air, & kondensor outdoor",
      "Menggunakan plastik cover pelindung rapi agar tidak mengotori dinding dan perabot ruangan",
      "Pengecekan komprehensif: tekanan freon (PSI), arus listrik (Ampere), dan efisiensi suhu hembusan",
      "Perbaikan modul elektronik PCB AC (sensor suhu thermistor, relay, motor fan, dan remote)",
      "Layanan cepat, jujur, bergaransi, dan menjaga kerapian tempat kerja"
    ],
    specs: [
      "Kapasitas: AC Split 0.5 PK s/d 2.5 PK (Tipe Inverter & Standar)",
      "Peralatan: Jet Washer 100 Bar, Manifold Gauge Digital, Vacuum Pump, Leak Detector",
      "Freon: Refrigerant Original Berkualitas Ramah Ozon (R-32 / R-410A / R-22)"
    ],
    targetAudience: "Ruang Kelas & Lab Sekolah, Ruang Guru, Rumah Warga, Kantor Instansi, Toko, dan Ruko",
    orderContact: "(0343) 854992 / 0812-3456-7890",
    whatsappMessage: "Halo Admin TEI SMKN 1 Jabon, saya ingin memesan jadwal Cuci / Servis / Perbaikan AC."
  }
];

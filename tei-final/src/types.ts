export interface Teacher {
  id: string;
  name: string;
  nip?: string;
  title: string;
  role: string;
  specialization: string;
  education: string;
  certifications: string[];
  subjects: string[];
  imageUrl: string;
  quote?: string;
}

export interface Facility {
  id: string;
  name: string;
  category: 'plc' | 'elektronika' | 'robotika' | 'pneumatik' | 'cad' | 'semua';
  capacity: string;
  description: string;
  equipment: string[];
  imageUrl: string;
  roomNumber: string;
  specifications?: string[];
}

export interface StudentProject {
  id: string;
  title: string;
  category: 'iot' | 'plc' | 'robotika' | 'hardware' | 'lainnya';
  year: string;
  students: string[];
  supervisor: string;
  description: string;
  features: string[];
  components: string[];
  imageUrl: string;
  award?: string;
}

export interface ActivityGallery {
  id: string;
  title: string;
  type: 'pkl' | 'kunjungan_industri' | 'bengkel' | 'kegiatan';
  date: string;
  location: string;
  description: string;
  imageUrl: string;
  partnerCompany?: string;
}

export interface Achievement {
  id: string;
  title: string;
  event: string;
  level: 'Kabupaten' | 'Wilayah Kerja' | 'Provinsi' | 'Nasional' | 'Internasional';
  year: string;
  winner: string;
  field: string;
  supervisor?: string;
  mentors?: string[];
  certificateInfo?: string;
  imageUrl?: string;
}

export interface Alumni {
  id: string;
  name: string;
  graduationYear: string;
  currentRole: string;
  companyOrCampus: string;
  type: 'bekerja' | 'kuliah' | 'wirausaha';
  testimonial: string;
  imageUrl: string;
  linkedin?: string;
}

export interface PartnerCompany {
  id: string;
  name: string;
  sector: string;
  location: string;
  cooperationType: string[];
  logoUrl: string;
}

export interface Announcement {
  id: string;
  title: string;
  category: 'Akademik' | 'LKS & Prestasi' | 'PKL / Industri' | 'Uji Kompetensi' | 'Umum';
  date: string;
  author: string;
  content: string;
  pinned?: boolean;
  imageUrl?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: 'Pertanyaan Jurusan' | 'Kerjasama Industri' | 'Info PKL' | 'Legalitas Ijazah' | 'Lainnya';
  message: string;
  createdAt: string;
  status: 'belum_dibaca' | 'sudah_dibalas';
}

export interface DepartmentInfo {
  name: string;
  shortName: string;
  schoolName: string;
  accreditation: string;
  headOfDepartment: string;
  headImageUrl?: string;
  establishedYear: string;
  tagline: string;
  description: string;
  vision: string;
  missions: string[];
  goals: string[];
  legalBasis?: string;
  studentApplications?: string[];
  graduateCapabilities?: string[];
  rombelInfo?: string;
  stats: {
    studentsCount: number;
    teachersCount: number;
    labsCount: number;
    industryPartnersCount: number;
    absorptionRate: number; // percentage
  };
  heroImageUrl?: string;
  heroTagline?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  contact: {
    address: string;
    city: string;
    province: string;
    postalCode: string;
    email: string;
    phone: string;
    whatsapp: string;
    instagram: string;
    youtube: string;
    tiktok: string;
    workshopHours: string;
  };
  spotlightPhotos?: {
    roboticsChampionshipUrl?: string;
    contingentJatimUrl?: string;
    roboticsMentors?: string[];
    contingentMentors?: string[];
    roboticsMembers?: string[];
    contingentMembers?: string[];
    gallery?: SpotlightGalleryPhoto[];
  };
}

export interface SpotlightGalleryPhoto {
  id: string;
  title: string;
  badge: string;
  badgeColor?: string;
  prizeText?: string;
  location?: string;
  description: string;
  photoUrl: string;
  teamMembers?: string[];
  mentors?: string[];
  bannerText?: string;
}

export interface BusinessUnit {
  id: string;
  title: string;
  category: 'produk' | 'jasa' | 'daur_ulang';
  tagline: string;
  description: string;
  fullDetails?: string;
  priceRange: string;
  availability: 'Tersedia' | 'Siap Panggilan' | 'Pre-Order / Custom' | 'Sedia Selalu';
  imageUrl: string;
  features: string[];
  specs?: string[];
  targetAudience: string;
  orderContact?: string;
  contactPerson?: string;
  whatsappMessage?: string;
}

export interface HeadSpeechInfo {
  badge: string;
  title: string;
  greetingParagraph1: string;
  greetingParagraph2: string;
  focusArea: string;
  certification: string;
  education: string;
  headName?: string;
  headRole?: string;
  headNip?: string;
}

export interface OrgStructureMember {
  id: string;
  level: string;
  role: string;
  name: string;
  note: string;
  color?: string;
  order?: number;
  photo?: string;
}


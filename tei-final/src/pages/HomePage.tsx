import React, { useState, useRef } from 'react';
import { useData } from '../context/DataContext';
import { RoboticsSpotlight } from '../components/RoboticsSpotlight';
import { TeacherPhoto } from '../components/TeacherPhoto';
import { ImageUploader } from '../components/ImageUploader';
import { 
  Cpu, 
  Layers, 
  Wrench, 
  Award, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Flame, 
  Bot, 
  Radio, 
  Sliders, 
  Calendar, 
  Building2, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  ShieldAlert,
  Target,
  Compass,
  Briefcase,
  Lightbulb,
  Droplets,
  ShieldCheck,
  Scale,
  ShoppingBag,
  Clock,
  Wind,
  Camera,
  Edit3,
  X,
  Save,
  Lock,
  AlertCircle,
  Check,
  Upload,
  Plus,
  Trash2
} from 'lucide-react';
import { Announcement } from '../types';

interface HomePageProps {
  setActiveTab: (tab: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ setActiveTab }) => {
  const { 
    departmentInfo, 
    teachers, 
    facilities, 
    projects, 
    announcements, 
    addAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    achievements, 
    partners, 
    businessUnits,
    updateHeroPhoto,
    isAdminLoggedIn,
    loginAdmin,
    headSpeech,
    updateHeadSpeech
  } = useData();

  // Speech modal & state for homepage
  const [isSpeechModalOpen, setIsSpeechModalOpen] = useState(false);
  const [speechForm, setSpeechForm] = useState({
    badge: headSpeech?.badge || 'Sambutan & Sekilas Jurusan',
    title: headSpeech?.title || 'Membangun Generasi Teknisi Otomasi yang Berdaya Saing & Berintegritas',
    greetingParagraph1: headSpeech?.greetingParagraph1 || '',
    greetingParagraph2: headSpeech?.greetingParagraph2 || ''
  });

  const handleOpenSpeechModal = () => {
    setSpeechForm({
      badge: headSpeech.badge || 'Sambutan & Sekilas Jurusan',
      title: headSpeech.title || 'Membangun Generasi Teknisi Otomasi yang Berdaya Saing & Berintegritas',
      greetingParagraph1: headSpeech.greetingParagraph1 || '',
      greetingParagraph2: headSpeech.greetingParagraph2 || ''
    });
    setIsSpeechModalOpen(true);
  };

  const handleSaveSpeech = (e: React.FormEvent) => {
    e.preventDefault();
    updateHeadSpeech({
      badge: speechForm.badge,
      title: speechForm.title,
      greetingParagraph1: speechForm.greetingParagraph1,
      greetingParagraph2: speechForm.greetingParagraph2
    });
    setIsSpeechModalOpen(false);
    showToast('Teks sambutan dan kata-kata berhasil diperbarui.');
  };

  // Announcement modal & state
  const [annModalOpen, setAnnModalOpen] = useState(false);
  const [editingAnn, setEditingAnn] = useState<Announcement | null>(null);
  const [selectedAnn, setSelectedAnn] = useState<Announcement | null>(null);
  const [annForm, setAnnForm] = useState({
    title: '',
    category: 'Pengumuman',
    date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
    author: 'Admin TEI SMKN 1 Jabon',
    content: '',
    pinned: false
  });

  // Hero photo edit modal state
  const [isHeroModalOpen, setIsHeroModalOpen] = useState(false);
  const [tempHeroImage, setTempHeroImage] = useState('');
  const [tempHeroTagline, setTempHeroTagline] = useState('');
  const [tempHeroTitle, setTempHeroTitle] = useState('');
  const [tempHeroSubtitle, setTempHeroSubtitle] = useState('');
  const [isUploadingDirect, setIsUploadingDirect] = useState(false);
  const quickHeroInputRef = useRef<HTMLInputElement>(null);

  // Quick admin login state if user is not logged in yet
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Direct 1-Click File Upload from Hero Section
  const handleDirectHeroUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isAdminLoggedIn) return;
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Mohon pilih file gambar (JPG, PNG, WebP).');
      return;
    }

    setIsUploadingDirect(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 960;
        const MAX_HEIGHT = 720;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width = Math.round((width * MAX_HEIGHT) / height);
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', 0.75);
          updateHeroPhoto(compressed);
          showToast('✅ Foto Pusat Praktikum Mandiri berhasil diunggah & langsung aktif!');
        } else {
          const raw = event.target?.result as string;
          updateHeroPhoto(raw);
          showToast('✅ Foto berhasil diunggah!');
        }
        setIsUploadingDirect(false);
      };
      img.onerror = () => {
        setIsUploadingDirect(false);
        alert('Gagal membaca gambar.');
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleOpenHeroModal = () => {
    if (!isAdminLoggedIn) return;
    setTempHeroImage(departmentInfo.heroImageUrl || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=80');
    setTempHeroTagline(departmentInfo.heroTagline || 'Pusat Praktikum Mandiri');
    setTempHeroTitle(departmentInfo.heroTitle || 'Lab PLC Siemens & Festo Didactic');
    setTempHeroSubtitle(departmentInfo.heroSubtitle || 'Ruang Praktik Berstandar Industri 4.0');
    setIsHeroModalOpen(true);
  };

  const handleSaveHeroPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdminLoggedIn) return;
    const finalImg = tempHeroImage.trim() || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=80';
    const finalTagline = tempHeroTagline.trim() || 'Pusat Praktikum Mandiri';
    const finalTitle = tempHeroTitle.trim() || 'Lab PLC Siemens & Festo Didactic';
    const finalSubtitle = tempHeroSubtitle.trim() || 'Ruang Praktik Berstandar Industri 4.0';

    updateHeroPhoto(finalImg, finalTitle, finalTagline, finalSubtitle);
    showToast('Foto dan informasi Pusat Praktikum Mandiri berhasil diperbarui!');
    setIsHeroModalOpen(false);
  };

  const handleAdminAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await loginAdmin('admin', authPassword);
    if (ok) {
      setAuthModalOpen(false);
      setAuthPassword('');
      setAuthError('');
      showToast('Login admin berhasil!');
      // Open the hero photo modal right away
      setTempHeroImage(departmentInfo.heroImageUrl || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=80');
      setTempHeroTagline(departmentInfo.heroTagline || 'Pusat Praktikum Mandiri');
      setTempHeroTitle(departmentInfo.heroTitle || 'Lab PLC Siemens & Festo Didactic');
      setTempHeroSubtitle(departmentInfo.heroSubtitle || 'Ruang Praktik Berstandar Industri 4.0');
      setIsHeroModalOpen(true);
    } else {
      setAuthError('Password salah. Silakan coba lagi');
    }
  };

  const HERO_PHOTO_PRESETS = [
    {
      title: 'Lab PLC Siemens & Festo Didactic',
      tagline: 'Pusat Praktikum Mandiri',
      subtitle: 'Ruang Praktik Berstandar Industri 4.0',
      url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=80',
      label: 'Lab PLC Siemens'
    },
    {
      title: 'Bengkel Fabrikasi PCB & Solder',
      tagline: 'Stasiun Perakitan Hardware',
      subtitle: 'Peralatan Suhu Terkontrol & Anti-Statis ESD',
      url: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=1000&auto=format&fit=crop&q=80',
      label: 'Bengkel Solder PCB'
    },
    {
      title: 'Sistem Pneumatik & Hidrolik Festo',
      tagline: 'Laboratorium Fluida & Aktuator',
      subtitle: 'Simulasi Terintegrasi FluidSIM & Kompresor Silent',
      url: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1000&auto=format&fit=crop&q=80',
      label: 'Lab Pneumatik Festo'
    },
    {
      title: 'Lab IoT & Robotika Cerdas',
      tagline: 'Pusat Riset Inovasi Robotika',
      subtitle: 'Arena Uji Mobile Robot & Mikrokontroler ESP32',
      url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1000&auto=format&fit=crop&q=80',
      label: 'IoT & Robotika'
    },
    {
      title: 'Lab Komputer CAD & Desain Sirkuit',
      tagline: 'Workstation Desain Skematik',
      subtitle: 'Software CAD Altium Designer & TIA Portal',
      url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1000&auto=format&fit=crop&q=80',
      label: 'Lab CAD PC'
    },
    {
      title: 'Mesin Industri & Mekatronika',
      tagline: 'Pusat Perakitan Otomasi Industri',
      subtitle: 'Integrasi Sensor, Motor Driver & PLC Terkoneksi',
      url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&auto=format&fit=crop&q=80',
      label: 'Mekatronika Industri'
    }
  ];

  const headTeacher = teachers.find(t => 
    t.id === 'g-1' || 
    t.title.toLowerCase().includes('kepala program') || 
    t.title.toLowerCase().includes('kepala jurusan')
  ) || teachers[0];

  const featuredFacilities = facilities.slice(0, 3);
  const featuredProjects = projects.slice(0, 3);
  const pinnedAnnouncements = announcements.slice(0, 3);

  return (
    <div className="space-y-16 pb-12">
      
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        {/* Background Gradients & Circuit Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e3a8a_1px,transparent_1px)] [background-size:24px_24px] opacity-25"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              {/* Top pill badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Konsentrasi Keahlian Unggulan SMK Negeri 1 Jabon</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Teknik Elektronika Industri <br />
                <span className="text-amber-400">Siap Cetak Teknisi Otomasi Masa Depan</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Membekali generasi muda dengan keahlian praktis berstandar industri dalam bidang 
                <strong className="text-white"> Pemrograman PLC & SCADA, Elektropneumatik, Internet of Things (IoT), Perakitan PCB, dan Robotika Cerdas</strong>.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  id="hero-explore-facilities-btn"
                  onClick={() => setActiveTab('fasilitas')}
                  className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-900/40 flex items-center gap-2 transition"
                >
                  <Wrench className="w-4 h-4 text-amber-300" />
                  <span>Jelajahi Bengkel & Lab</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  id="hero-view-portfolio-btn"
                  onClick={() => setActiveTab('galeri')}
                  className="px-5 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-sm flex items-center gap-2 transition"
                >
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  <span>Karya & Inovasi Siswa</span>
                </button>

                <button
                  id="hero-contact-btn"
                  onClick={() => setActiveTab('kontak')}
                  className="px-5 py-3 rounded-xl bg-transparent hover:bg-white/10 text-slate-300 hover:text-white font-medium text-sm transition"
                >
                  <span>Hubungi Jurusan</span>
                </button>
              </div>

              {/* Key Bullet Checklist */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-800/80 text-xs text-slate-300">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Kurikulum Merdeka & TeFa</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Sertifikasi BNSP LSP-P1</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>30+ Mitra DUDI Manufaktur</span>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Cards */}
            <div className="lg:col-span-5 relative">
              {/* Hidden File Input for Direct 1-Click Upload */}
              <input 
                type="file" 
                ref={quickHeroInputRef} 
                onChange={handleDirectHeroUpload} 
                accept="image/*" 
                className="hidden" 
              />

              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900 group">
                <img 
                  src={departmentInfo.heroImageUrl || "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=80"} 
                  alt={departmentInfo.heroTitle || "Laboratorium PLC dan Otomasi SMKN 1 Jabon"} 
                  className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                
                {/* Uploading loading overlay */}
                {isUploadingDirect && (
                  <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center text-white z-20">
                    <div className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                    <span className="text-xs font-bold text-blue-400">Menyimpan Foto Baru...</span>
                  </div>
                )}

                {/* Quick Action Buttons on top right (HANYA MUNCUL JIKA ADMIN LOGIN) */}
                {isAdminLoggedIn && (
                  <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
                    <button
                      onClick={() => quickHeroInputRef.current?.click()}
                      title="Unggah Foto Langsung dari HP / Laptop"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/85 hover:bg-emerald-600 text-white text-xs font-semibold backdrop-blur-md border border-slate-700 hover:border-emerald-400 shadow-lg transition"
                    >
                      <Upload className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Upload Foto Baru</span>
                    </button>
                    <button
                      onClick={handleOpenHeroModal}
                      title="Atur Teks, Pilihan Preset, atau Link URL"
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-900/85 hover:bg-blue-600 text-white text-xs font-semibold backdrop-blur-md border border-slate-700 hover:border-blue-400 shadow-lg transition"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                      <span className="hidden sm:inline">Atur Info</span>
                    </button>
                  </div>
                )}

                {/* Floating Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700/80 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                        {departmentInfo.heroTagline || "Pusat Praktikum Mandiri"}
                      </span>
                      <h4 className="text-sm font-bold text-white">{departmentInfo.heroTitle || "Lab PLC Siemens & Festo Didactic"}</h4>
                      <p className="text-xs text-slate-300 mt-0.5">{departmentInfo.heroSubtitle || "Ruang Praktik Berstandar Industri 4.0"}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {isAdminLoggedIn && (
                        <button
                          onClick={handleOpenHeroModal}
                          title="Edit Info / Foto"
                          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white shrink-0 border border-slate-700 transition"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                      )}
                      <button 
                        onClick={() => setActiveTab('fasilitas')}
                        className="p-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white shrink-0 shadow transition"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Small Achievement Floating Card */}
              <div className="hidden sm:flex absolute -bottom-6 -left-6 p-3.5 rounded-xl bg-white text-slate-900 shadow-xl border border-slate-200 items-center gap-3 max-w-xs">
                <div className="w-10 h-10 rounded-lg bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-blue-900">Prestasi Terkini</div>
                  <div className="text-xs font-semibold text-slate-800 line-clamp-1">Juara 1 LKS Electronics Wilker 2</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
          <div className="text-center p-3 border-r border-slate-100 last:border-0">
            <div className="text-2xl sm:text-3xl font-extrabold text-blue-900">{departmentInfo.stats.studentsCount}+</div>
            <div className="text-xs text-slate-500 font-medium mt-1">Siswa Aktif Terbina</div>
          </div>
          <div className="text-center p-3 border-r border-slate-100 last:border-0">
            <div className="text-2xl sm:text-3xl font-extrabold text-blue-900">{departmentInfo.stats.labsCount} Lab & Bengkel</div>
            <div className="text-xs text-slate-500 font-medium mt-1">Standar Industri Modern</div>
          </div>
          <div className="text-center p-3 border-r border-slate-100 last:border-0">
            <div className="text-2xl sm:text-3xl font-extrabold text-blue-900">{departmentInfo.stats.industryPartnersCount}+ DUDI</div>
            <div className="text-xs text-slate-500 font-medium mt-1">Mitra Industri Aktif</div>
          </div>
          <div className="text-center p-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">{departmentInfo.stats.absorptionRate}%</div>
            <div className="text-xs text-slate-500 font-medium mt-1">Keterserapan Alumni (BMW)</div>
          </div>
        </div>
      </section>

      {/* 3. SAMBUTAN KEPALA PROGRAM KEAHLIAN & DESKRIPSI SINGKAT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 rounded-2xl p-8 lg:p-10 border border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Foto Kaprog */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-44 h-56 sm:w-52 sm:h-64 rounded-2xl overflow-hidden shadow-lg border-4 border-white mb-4 bg-slate-800">
                <TeacherPhoto
                  teacher={headTeacher}
                  imageUrl={departmentInfo.headImageUrl || headTeacher?.imageUrl}
                  name={departmentInfo.headOfDepartment || headTeacher?.name}
                  title="Kepala Program Keahlian TEI"
                  isHeadOfDepartment={true}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-base font-bold text-slate-900">{departmentInfo.headOfDepartment}</h3>
              <p className="text-xs font-semibold text-blue-900">Kepala Program Keahlian TEI</p>
              <span className="text-[11px] text-slate-500 mt-0.5">SMK Negeri 1 Jabon</span>
            </div>

            {/* Sambutan & Deskripsi Jurusan */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-100 text-blue-900 text-xs font-bold">
                  <span>{headSpeech?.badge || "Sambutan & Sekilas Jurusan"}</span>
                </div>

                {isAdminLoggedIn && (
                  <button
                    type="button"
                    onClick={handleOpenSpeechModal}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold rounded-xl border border-blue-200 transition shadow-sm"
                    title="Edit kata-kata sambutan kepala jurusan"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-blue-700" />
                    <span>Edit Kata Sambutan</span>
                  </button>
                )}
              </div>

              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                {headSpeech?.title || "Membangun Generasi Teknisi Otomasi yang Berdaya Saing & Berintegritas"}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                "{headSpeech?.greetingParagraph1 || "Selamat datang di Website Resmi Jurusan Teknik Elektronika Industri SMK Negeri 1 Jabon. Jurusan TEI memfokuskan pendidikan pada penguasaan teknologi otomasi manufaktur terkini. Kami membekali peserta didik dengan hard skills seperti pemrograman PLC, SCADA, sistem pneumatik, IoT cerdas, dan desain layout PCB, serta soft skills kedisiplinan dan budaya kerja 5S/5R industri."}"
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {headSpeech?.greetingParagraph2 || "Dengan dukungan fasilitas bengkel yang lengkap, sertifikasi BNSP berlisensi resmi, serta jejaring lebih dari 30 mitra industri manufaktur di Jawa Timur, lulusan TEI SMKN 1 Jabon terbukti siap bekerja, melanjutkan kuliah di perguruan tinggi negeri teknik, maupun berwirausaha mandiri (BMW)."}
              </p>

              <div className="pt-2 flex items-center gap-4">
                <button
                  onClick={() => setActiveTab('profil')}
                  className="text-xs font-bold text-blue-900 hover:text-blue-700 flex items-center gap-1 group"
                >
                  <span>Baca Selengkapnya Visi, Misi & Profil Jurusan</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3.5 VISI, MISI & PROFIL KEMAMPUAN LULUSAN TEI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Visi & Misi Highlight Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Visi Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-blue-950 via-slate-900 to-blue-950 text-white p-7 sm:p-8 rounded-3xl shadow-lg border border-slate-800 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Target className="w-4 h-4" />
                <span>Visi Jurusan</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                VISI TEI SMKN 1 JABON
              </h3>
              <div className="mt-4 p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
                <p className="text-base sm:text-lg font-bold text-white leading-relaxed">
                  "{departmentInfo.vision || 'Mewujudkan Program Keahlian Teknik Elektronika Industri yang produktif, adaptif dan komunikatif'}"
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-white/15 grid grid-cols-3 gap-2 text-center text-xs font-bold">
              <div className="py-1.5 rounded-lg bg-blue-900/80 border border-blue-700 text-amber-300">Produktif</div>
              <div className="py-1.5 rounded-lg bg-blue-900/80 border border-blue-700 text-amber-300">Adaptif</div>
              <div className="py-1.5 rounded-lg bg-blue-900/80 border border-blue-700 text-amber-300">Komunikatif</div>
            </div>
          </div>

          {/* Misi Card */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">MISI JURUSAN TEI</h3>
              </div>
              <span className="text-[11px] font-bold text-blue-900 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                4 Butir Strategis
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Membekali peserta didik dengan kemampuan pengelolaan informasi berlandaskan nilai-nilai luhur Pancasila.',
                'Membantu siswa agar memiliki kecakapan hidup (life skills).',
                'Mendidik tenaga muda yang mandiri dan unggul dalam prestasi bidang elektronika industri.',
                'Menjadikan peserta didik menjadi tenaga produktif yang mempunyai jati diri dan adaptif terhadap pengembangan zaman.'
              ].map((misi, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-blue-900 text-amber-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    {misi}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100">
              <span className="flex items-center gap-1.5 font-medium text-slate-600">
                <Scale className="w-3.5 h-3.5 text-blue-800" />
                Landasan: UU SPN Pasal 3 & Penjelasan Pasal 15
              </span>
              <button
                onClick={() => setActiveTab('profil')}
                className="font-bold text-blue-900 hover:text-blue-700"
              >
                Lihat Profil Lengkap →
              </button>
            </div>
          </div>

        </div>

        {/* Kemampuan Tamatan & Aplikasi Siswa Banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Kemampuan Tamatan */}
          <div className="bg-slate-900 text-white rounded-3xl p-7 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-blue-600 text-white">
                <Briefcase className="w-4 h-4" />
              </span>
              <h4 className="text-base font-bold text-white">Kemampuan Tamatan (Kompetensi Lulusan)</h4>
            </div>
            <p className="text-xs text-slate-300">
              Kualifikasi standar kompetensi lulusan Teknik Elektronika Industri SMKN 1 Jabon:
            </p>
            <div className="space-y-2.5">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-200">
                  <strong>Tenaga Ahli:</strong> Sebagai tenaga ahli di bidang Teknik Elektronika Industri baik skala lokal maupun Nasional.
                </span>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-200">
                  <strong>Instalasi Multi-Skala:</strong> Instalasi peralatan Elektronika Industri baik skala besar, menengah, dan kecil.
                </span>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-200">
                  <strong>Perbaikan & Perawatan:</strong> Memperbaiki dan merawat instrumen elektronika serta kontrol mesin industri.
                </span>
              </div>
            </div>
          </div>

          {/* Aplikasi yang Mampu Dibuat Siswa */}
          <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-amber-100 text-amber-800">
                  <Cpu className="w-4 h-4" />
                </span>
                <h4 className="text-base font-bold text-slate-900">Aplikasi Rekayasa Buatan Siswa</h4>
              </div>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                Tepat Guna
              </span>
            </div>
            <p className="text-xs text-slate-600">
              Peserta didik kompetensi keahlian TEI terampil merancang dan membuat:
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center mb-1.5">
                  <Lightbulb className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-slate-900">Lampu Garasi Terprogram</div>
                <p className="text-[10px] text-slate-500 mt-0.5">Otomasi timer & saklar cerdas</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center mb-1.5">
                  <Droplets className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-slate-900">Kontrol Tower Air Tepat Guna</div>
                <p className="text-[10px] text-slate-500 mt-0.5">Level water sensor & auto pump</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center mb-1.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-slate-900">Alarm Pengaman Rumah</div>
                <p className="text-[10px] text-slate-500 mt-0.5">Sensor PIR & sirine terpadu</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center mb-1.5">
                  <Sliders className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-slate-900">Aplikasi Berbagai Sensor</div>
                <p className="text-[10px] text-slate-500 mt-0.5">Suhu, proximity, optik, dll.</p>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* 4. ENAM PILAR KOMPETENSI KEJURUAN TEI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold text-blue-800 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Kompetensi Utama
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Apa yang Dipelajari di Elektronika Industri?
          </h2>
          <p className="text-sm text-slate-600">
            Kurikulum kejuruan berbasis kebutuhan nyata industri manufaktur modern (Industrial Automation & IoT)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition group">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">PLC & Otomasi Industri</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Pemrograman Ladder Diagram, Function Block, dan SFC pada PLC Siemens S7-1200 dan Omron CP1E, integrasi HMI Touchscreen serta inverter motor 3 phasa.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition group">
            <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-700 border border-cyan-200 flex items-center justify-center mb-4 group-hover:bg-cyan-600 group-hover:text-white transition">
              <Sliders className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Elektropneumatik & Hidrolik</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Pengendalian silinder aktuator fluida dengan katup solenoid berstandar Festo Didactic, rangkaian relay logic, dan sensor industri posisi/kecepatan.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition group">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center mb-4 group-hover:bg-amber-600 group-hover:text-white transition">
              <Radio className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Internet of Things (IoT)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Pengembangan smart sensor terdistribusi berbasis ESP32, MQTT Protocol, integrasi cloud dashboard, dan sistem peringatan otomatis via smartphone.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition group">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Desain PCB & Soldering SMD</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Perancangan skema sirkuit CAD (Altium/Eagle), fabrikasi jalur PCB CNC, serta teknik penyolderan komponen Through-Hole dan SMD standar IPC-A-610.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition group">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Robotika & Embedded Systems</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Perakitan Autonomous Mobile Robot, Line Follower presisi tinggi, Robotic Arm pemindah barang, dan pemrograman mikrokontroler STM32 & Arduino.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition group">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 flex items-center justify-center mb-4 group-hover:bg-rose-600 group-hover:text-white transition">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Sertifikasi BNSP & K3</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Uji kompetensi profesi LSP P-1 skema Teknisi Otomasi dan sertifikat keahlian industri, didukung penerapan budaya Keselamatan & Kesehatan Kerja (K3).
            </p>
          </div>

        </div>
      </section>

      {/* 4.5 WIRAUSAHA TEI (TEACHING FACTORY & UNIT PRODUKSI) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-7 sm:p-10 border border-slate-800 shadow-xl space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-400/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Unit Produksi & Technopreneurship</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Wirausaha & Layanan Unggulan TEI
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                Produk inovatif & jasa servis teknis profesional buatan peserta didik TEI SMKN 1 Jabon yang siap melayani sekolah, instansi, tempat ibadah, dan masyarakat umum.
              </p>
            </div>

            <button
              onClick={() => setActiveTab('usaha')}
              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-2 shadow transition shrink-0"
            >
              <span>Katalog Lengkap & Pemesanan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4 Featured Business Units */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {businessUnits.slice(0, 4).map((unit) => (
              <div 
                key={unit.id}
                onClick={() => setActiveTab('usaha')}
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/50 rounded-2xl p-4 transition duration-300 flex flex-col justify-between cursor-pointer group"
              >
                <div className="space-y-3">
                  <div className="relative h-36 rounded-xl overflow-hidden bg-slate-800">
                    <img
                      src={unit.imageUrl}
                      alt={unit.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90"
                    />
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[10px] font-black uppercase">
                      {unit.availability}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-white text-sm group-hover:text-amber-300 transition line-clamp-1">
                      {unit.title}
                    </h3>
                    <p className="text-[11px] text-amber-400 font-semibold mt-0.5">
                      {unit.priceRange}
                    </p>
                  </div>

                  <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                    {unit.description}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 group-hover:text-white transition">
                  <span className="font-semibold">Info & Order</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition text-amber-400" />
                </div>
              </div>
            ))}
          </div>

          {/* Trust Banner Bar */}
          <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs border-t border-white/10">
            <div className="py-2 px-3 rounded-xl bg-white/5 border border-white/10 text-slate-300">
              ⚡ <strong>Peralatan Standar Industri</strong> & Pengujian K3
            </div>
            <div className="py-2 px-3 rounded-xl bg-white/5 border border-white/10 text-slate-300">
              🛠️ <strong>Supervisi Instruktur & Guru Ahli</strong> Bersertifikat
            </div>
            <div className="py-2 px-3 rounded-xl bg-white/5 border border-white/10 text-slate-300">
              🛡️ <strong>Garansi Servis & Purna Jual</strong> Terjamin
            </div>
          </div>

        </div>
      </section>

      {/* 5. CUPLIKAN FASILITAS & SARANA LAB */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold text-blue-800 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Sarana Praktikum
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
              Fasilitas Bengkel & Laboratorium
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Ruang praktik modern dengan peralatan mutakhir untuk menunjang pembelajaran aktif siswa
            </p>
          </div>
          <button
            onClick={() => setActiveTab('fasilitas')}
            className="text-xs font-bold text-blue-900 hover:text-blue-700 flex items-center gap-1.5 shrink-0"
          >
            <span>Lihat Semua Fasilitas ({facilities.length} Lab)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredFacilities.map((fac) => (
            <div key={fac.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex flex-col group">
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img 
                  src={fac.imageUrl || "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&auto=format&fit=crop&q=80"} 
                  alt={fac.name} 
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&auto=format&fit=crop&q=80";
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-slate-900/80 text-amber-400 font-bold text-[11px] backdrop-blur-sm">
                  {fac.roomNumber}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-900 transition">
                    {fac.name}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 mt-1">
                    {fac.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <div className="text-[11px] font-semibold text-slate-700 mb-1.5">Alat Utama:</div>
                  <ul className="text-[11px] text-slate-500 space-y-1">
                    {fac.equipment.slice(0, 2).map((eq, i) => (
                      <li key={i} className="flex items-center gap-1.5 truncate">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span>
                        <span className="truncate">{eq}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => setActiveTab('fasilitas')}
                    className="mt-3 w-full py-1.5 rounded-lg bg-slate-50 hover:bg-blue-50 text-blue-900 text-xs font-semibold border border-slate-200 hover:border-blue-300 transition flex items-center justify-center gap-1"
                  >
                    <span>Lihat & Kelola Bengkel</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5.5 SPOTLIGHT PRESTASI TIM ROBOTIKA JUARA NASIONAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RoboticsSpotlight />
      </section>

      {/* 6. CUPLIKAN KARYA INOVASI SISWA */}
      <section className="bg-slate-900 text-white py-16 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30">
                Portofolio & Riset Terapan
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                Karya & Produk Buatan Siswa TEI
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Inovasi teknologi tepat guna hasil perancangan sirkuit dan pemrograman mandiri oleh peserta didik
              </p>
            </div>
            <button
              onClick={() => setActiveTab('galeri')}
              className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 shrink-0"
            >
              <span>Buka Galeri & Portofolio Lengkap</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((proj) => (
              <div key={proj.id} className="bg-slate-800/80 rounded-2xl overflow-hidden border border-slate-700 flex flex-col">
                <div className="relative h-44 overflow-hidden">
                  <img 
                    src={proj.imageUrl} 
                    alt={proj.title} 
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                  {proj.award && (
                    <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1 rounded bg-amber-500 text-slate-950 font-bold text-[10px] truncate shadow">
                      ★ {proj.award}
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                      Kategori: {proj.category.toUpperCase()} ({proj.year})
                    </span>
                    <h3 className="text-sm font-bold text-white mt-1 line-clamp-2">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-slate-300 line-clamp-2 mt-1.5">
                      {proj.description}
                    </p>
                  </div>

                  <div className="text-[11px] text-slate-400 border-t border-slate-700/80 pt-2">
                    <span className="font-semibold text-slate-300">Tim Siswa:</span> {proj.students.join(', ')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BERITA & PENGUMUMAN TERKINI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold text-blue-800 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Informasi Jurusan
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
              Pengumuman & Agenda Terkini
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Update kegiatan praktikum, jadwal sertifikasi kompetensi, dan agenda kejuaraan
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (!isAdminLoggedIn) {
                  setAuthModalOpen(true);
                  return;
                }
                setEditingAnn(null);
                setAnnForm({
                  title: '',
                  category: 'Pengumuman',
                  date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
                  author: 'Admin TEI SMKN 1 Jabon',
                  content: '',
                  pinned: false
                });
                setAnnModalOpen(true);
              }}
              className="px-3.5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Tambah Pengumuman</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {announcements.slice(0, 6).map((ann) => (
            <div 
              key={ann.id} 
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4 cursor-pointer group"
              onClick={() => setSelectedAnn(ann)}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-800 font-bold text-[11px]">
                    {ann.category}
                  </span>
                  <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                    <Calendar className="w-3 h-3" />
                    {ann.date}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-900 transition leading-snug">
                  {ann.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {ann.content}
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="text-[11px] text-slate-500 flex items-center justify-between">
                  <span>Oleh: {ann.author}</span>
                  {ann.pinned && (
                    <span className="text-amber-600 font-bold">📌 Pinned</span>
                  )}
                </div>

                {isAdminLoggedIn && (
                  <div className="flex items-center gap-1.5 pt-1 border-t border-slate-100/80">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingAnn(ann);
                        setAnnForm({
                          title: ann.title,
                          category: ann.category,
                          date: ann.date,
                          author: ann.author,
                          content: ann.content,
                          pinned: !!ann.pinned
                        });
                        setAnnModalOpen(true);
                      }}
                      className="flex-1 py-1.5 px-2.5 rounded-lg bg-slate-100 hover:bg-amber-50 text-amber-900 border border-slate-200 text-xs font-bold flex items-center justify-center gap-1 transition"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm(`Hapus pengumuman "${ann.title}"?`)) {
                          deleteAnnouncement(ann.id);
                          showToast(`Pengumuman "${ann.title}" telah dihapus.`);
                        }
                      }}
                      className="py-1.5 px-2.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition flex items-center justify-center"
                      title="Hapus Pengumuman"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. MITRA INDUSTRI & KERJASAMA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-800 text-blue-200 text-xs font-semibold">
            <Building2 className="w-3.5 h-3.5 text-amber-400" />
            <span>Kemitraan Industri & DUDIKA</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold max-w-2xl mx-auto">
            Didukung Oleh Puluhan Perusahaan Manufaktur & Otomasi Terkemuka
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Kerjasama nyata dalam program Praktik Kerja Lapangan (PKL) 6 bulan, sinkronisasi kurikulum, guru tamu praktisi industri, dan rekrutmen lulusan langsung di sekolah.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4">
            {partners.map((partner) => (
              <div key={partner.id} className="p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 flex flex-col items-center justify-center text-center">
                <span className="text-xs font-bold text-amber-300">{partner.name}</span>
                <span className="text-[10px] text-slate-300 mt-0.5">{partner.sector.slice(0, 20)}...</span>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setActiveTab('prestasi')}
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition"
            >
              Lihat Rekam Jejak Alumni & Prestasi
            </button>
            <button
              onClick={() => setActiveTab('kontak')}
              className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition"
            >
              Ajukan Kerjasama Industri
            </button>
          </div>
        </div>
      </section>

      {/* MODAL: UBAH FOTO / INFO HERO CARD BERANDA (HANYA UNTUK ADMIN) */}
      {isAdminLoggedIn && isHeroModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-xl text-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-lg bg-blue-600/30 text-blue-400 border border-blue-500/30">
                  <Camera className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-bold text-sm text-white">Ganti Foto & Keterangan Beranda</h3>
                  <p className="text-xs text-slate-400">Pusat Praktikum Mandiri / Hero Lab Card</p>
                </div>
              </div>
              <button
                onClick={() => setIsHeroModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveHeroPhoto} className="p-5 space-y-4 overflow-y-auto">
              {/* Image Uploader with file upload and presets */}
              <div className="space-y-2">
                <ImageUploader
                  value={tempHeroImage}
                  onChange={(newVal) => setTempHeroImage(newVal)}
                  label="Upload / Masukkan URL Foto"
                  placeholder="https://images.unsplash.com/..."
                  helpText="Bisa unggah file foto dari HP/Laptop atau tempel link URL foto."
                />

                {tempHeroImage && (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-blue-950/60 border border-blue-700/60">
                    <span className="text-xs text-blue-200">Foto sudah terpilih!</span>
                    <button
                      type="button"
                      onClick={() => {
                        updateHeroPhoto(tempHeroImage, tempHeroTitle, tempHeroTagline, tempHeroSubtitle);
                        showToast('✅ Foto Pusat Praktikum Mandiri berhasil diperbarui!');
                        setIsHeroModalOpen(false);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow transition"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Terapkan Foto Ini Sekarang</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Presets */}
              <div className="space-y-2 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
                <span className="text-xs font-bold text-amber-400 block">Pilihan Foto Rekomendasi Industri:</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {HERO_PHOTO_PRESETS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setTempHeroImage(preset.url);
                        setTempHeroTitle(preset.title);
                        setTempHeroTagline(preset.tagline);
                        setTempHeroSubtitle(preset.subtitle);
                      }}
                      className={`p-2 rounded-lg border text-left text-xs transition flex flex-col justify-between ${
                        tempHeroImage === preset.url
                          ? 'border-blue-500 bg-blue-950/50 text-blue-200'
                          : 'border-slate-800 bg-slate-900/80 hover:border-slate-700 text-slate-300'
                      }`}
                    >
                      <span className="font-semibold truncate block">{preset.label}</span>
                      <span className="text-[10px] text-slate-400 truncate mt-1">Pilih template</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Text metadata */}
              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Tagline Label Atas</label>
                  <input
                    type="text"
                    value={tempHeroTagline}
                    onChange={(e) => setTempHeroTagline(e.target.value)}
                    placeholder="Pusat Praktikum Mandiri"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Judul Lab / Bengkel</label>
                  <input
                    type="text"
                    value={tempHeroTitle}
                    onChange={(e) => setTempHeroTitle(e.target.value)}
                    placeholder="Lab PLC Siemens & Festo Didactic"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Keterangan Subjudul</label>
                  <input
                    type="text"
                    value={tempHeroSubtitle}
                    onChange={(e) => setTempHeroSubtitle(e.target.value)}
                    placeholder="Ruang Praktik Berstandar Industri 4.0"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsHeroModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-700 hover:bg-slate-800 text-xs font-semibold text-slate-300 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg flex items-center gap-1.5 transition"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QUICK ADMIN AUTH MODAL */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-sm text-white shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  <Lock className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-bold text-sm">Verifikasi Admin</h3>
                  <p className="text-[11px] text-slate-400">Masuk untuk mengedit foto & info</p>
                </div>
              </div>
              <button
                onClick={() => setAuthModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAdminAuth} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Password Admin</label>
                <input
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="Masukkan password admin"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs focus:outline-none focus:border-blue-500"
                  autoFocus
                />
              </div>

              {authError && (
                <div className="p-2 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(false)}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-xs font-semibold text-slate-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow"
                >
                  Masuk & Edit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL LIHAT PENGUMUMAN DETAIL */}
      {selectedAnn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden border border-slate-200">
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-md bg-blue-100 text-blue-900 font-bold text-xs">
                  {selectedAnn.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedAnn(null)}
                  className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h2 className="text-xl font-bold text-slate-900 leading-snug">
                {selectedAnn.title}
              </h2>

              <div className="flex items-center gap-3 text-xs text-slate-500 pb-3 border-b border-slate-100">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {selectedAnn.date}
                </span>
                <span>•</span>
                <span>Penulis: {selectedAnn.author}</span>
                {selectedAnn.pinned && (
                  <>
                    <span>•</span>
                    <span className="text-amber-600 font-semibold">📌 Disematkan</span>
                  </>
                )}
              </div>

              <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line max-h-72 overflow-y-auto pr-1">
                {selectedAnn.content}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                {isAdminLoggedIn && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const target = selectedAnn;
                        setSelectedAnn(null);
                        setEditingAnn(target);
                        setAnnForm({
                          title: target.title,
                          category: target.category,
                          date: target.date,
                          author: target.author,
                          content: target.content,
                          pinned: !!target.pinned
                        });
                        setAnnModalOpen(true);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200 flex items-center gap-1 transition"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const target = selectedAnn;
                        if (window.confirm(`Hapus pengumuman "${target.title}"?`)) {
                          setSelectedAnn(null);
                          deleteAnnouncement(target.id);
                          showToast(`Pengumuman "${target.title}" telah dihapus.`);
                        }
                      }}
                      className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 flex items-center gap-1 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedAnn(null)}
                  className="ml-auto px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CREATE / EDIT PENGUMUMAN */}
      {annModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden border border-slate-200">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-400" />
                <span>{editingAnn ? 'Edit Pengumuman / Agenda' : 'Tambah Pengumuman / Agenda Baru'}</span>
              </h3>
              <button
                type="button"
                onClick={() => setAnnModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!annForm.title.trim() || !annForm.content.trim()) {
                  alert('Judul dan isi pengumuman wajib diisi.');
                  return;
                }
                if (editingAnn) {
                  updateAnnouncement(editingAnn.id, annForm);
                  showToast(`Pengumuman "${annForm.title}" berhasil diperbarui!`);
                } else {
                  addAnnouncement(annForm);
                  showToast(`Pengumuman "${annForm.title}" berhasil ditambahkan!`);
                }
                setAnnModalOpen(false);
              }}
              className="p-6 space-y-4 max-h-[80vh] overflow-y-auto"
            >
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Judul Pengumuman / Agenda <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={annForm.title}
                  onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })}
                  placeholder="Contoh: Jadwal Uji Kompetensi Kejuruan (UKK) 2026"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-blue-600 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kategori <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={annForm.category}
                    onChange={(e) => setAnnForm({ ...annForm, category: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-blue-600 bg-white"
                  >
                    <option value="Pengumuman">Pengumuman</option>
                    <option value="Agenda">Agenda</option>
                    <option value="Prestasi">Prestasi</option>
                    <option value="Kegiatan">Kegiatan</option>
                    <option value="Info Kurikulum">Info Kurikulum</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Tanggal <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={annForm.date}
                    onChange={(e) => setAnnForm({ ...annForm, date: e.target.value })}
                    placeholder="Contoh: 12 Mar 2026"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Penulis / Sumber
                </label>
                <input
                  type="text"
                  value={annForm.author}
                  onChange={(e) => setAnnForm({ ...annForm, author: e.target.value })}
                  placeholder="Admin TEI SMKN 1 Jabon"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Isi Lengkap Pengumuman <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  value={annForm.content}
                  onChange={(e) => setAnnForm({ ...annForm, content: e.target.value })}
                  placeholder="Tuliskan rincian agenda, waktu, tempat, peserta, atau instruksi lengkap..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-blue-600 resize-y font-normal"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="ann-pinned-check"
                  checked={annForm.pinned}
                  onChange={(e) => setAnnForm({ ...annForm, pinned: e.target.checked })}
                  className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4"
                />
                <label htmlFor="ann-pinned-check" className="text-xs text-slate-700 font-semibold cursor-pointer">
                  Sematkan di bagian atas (Pinned Announcement)
                </label>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAnnModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold shadow-md transition flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{editingAnn ? 'Simpan Perubahan' : 'Terbitkan Pengumuman'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT KATA-KATA SAMBUTAN */}
      {isSpeechModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-2xl rounded-3xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 bg-gradient-to-r from-blue-900 to-slate-900 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold">Edit Kata-Kata Sambutan & Sekilas Jurusan</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSpeechModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-white/10 transition text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSpeech} className="p-6 overflow-y-auto space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Badge Label</label>
                <input
                  type="text"
                  value={speechForm.badge}
                  onChange={e => setSpeechForm({ ...speechForm, badge: e.target.value })}
                  placeholder="Contoh: Sambutan & Sekilas Jurusan"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Judul / Headline Sambutan</label>
                <input
                  type="text"
                  value={speechForm.title}
                  onChange={e => setSpeechForm({ ...speechForm, title: e.target.value })}
                  placeholder="Judul besar sambutan..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Paragraf Pembuka Kata-Kata</label>
                <textarea
                  rows={4}
                  value={speechForm.greetingParagraph1}
                  onChange={e => setSpeechForm({ ...speechForm, greetingParagraph1: e.target.value })}
                  placeholder="Tulis kalimat sambutan dan pengenalan jurusan..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-normal leading-relaxed"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Paragraf Penutup / Informasi Fasilitas & Kemitraan</label>
                <textarea
                  rows={4}
                  value={speechForm.greetingParagraph2}
                  onChange={e => setSpeechForm({ ...speechForm, greetingParagraph2: e.target.value })}
                  placeholder="Tulis pesan keunggulan fasilitas, sertifikasi, atau jejaring industri..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-normal leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsSpeechModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl shadow-md transition flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white border border-emerald-500/40 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 animate-slideUp">
          <span className="p-1 rounded-full bg-emerald-500 text-white">
            <Check className="w-3.5 h-3.5" />
          </span>
          <span className="text-xs font-medium">{toastMessage}</span>
        </div>
      )}

    </div>
  );
};

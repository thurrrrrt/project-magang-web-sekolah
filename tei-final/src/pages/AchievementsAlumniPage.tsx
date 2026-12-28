import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Achievement, Alumni, PartnerCompany } from '../types';
import { RoboticsSpotlight } from '../components/RoboticsSpotlight';
import { ImageUploader } from '../components/ImageUploader';
import { ConfirmModal } from '../components/ConfirmModal';
import { 
  Trophy, 
  Award, 
  GraduationCap, 
  Briefcase, 
  Building2, 
  CheckCircle2, 
  Star, 
  Send, 
  Search, 
  ShieldCheck, 
  UserCheck, 
  MapPin, 
  Edit3, 
  Plus, 
  Maximize2, 
  X, 
  Camera, 
  RefreshCw, 
  Check, 
  Trash2, 
  Save, 
  Lock 
} from 'lucide-react';

const DEFAULT_ACH_IMG = 'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=800&auto=format&fit=crop&q=80';
const DEFAULT_ALM_IMG = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80';

interface AchievementsAlumniPageProps {
  onEditAchAdmin?: (achId?: string) => void;
}

export const AchievementsAlumniPage: React.FC<AchievementsAlumniPageProps> = ({ onEditAchAdmin }) => {
  const { 
    achievements, 
    addAchievement, 
    updateAchievement, 
    deleteAchievement, 
    updateAchievementPhoto, 
    resetAchievementsToDefault, 
    alumni, 
    addAlumni, 
    updateAlumni, 
    deleteAlumni, 
    partners, 
    addPartner, 
    updatePartner, 
    deletePartner, 
    departmentInfo, 
    isAdminLoggedIn, 
    loginAdmin 
  } = useData();

  const [subTab, setSubTab] = useState<'prestasi' | 'alumni' | 'mitra'>('prestasi');
  const [selectedPhoto, setSelectedPhoto] = useState<{ url: string; title: string; winner: string } | null>(null);

  // Quick photo upload state for any achievement
  const [quickPhotoAch, setQuickPhotoAch] = useState<{ id: string; title: string; currentUrl: string } | null>(null);
  const [tempPhotoUrl, setTempPhotoUrl] = useState('');

  // Toast Notification
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // Delete Confirmation State
  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  // Quick Admin Auth Modal State
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  const requireAdmin = (action: () => void) => {
    if (isAdminLoggedIn) {
      action();
    } else {
      setPendingAction(() => action);
      setAuthModalOpen(true);
    }
  };

  const handleQuickLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await loginAdmin('admin', authPassword);
    if (ok) {
      setAuthModalOpen(false);
      setAuthPassword('');
      setAuthError('');
      showToast('Login admin berhasil!');
      if (pendingAction) {
        pendingAction();
        setPendingAction(null);
      }
    } else {
      setAuthError('Password salah. Silakan coba lagi');
    }
  };

  // ================= PRESTASI (ACHIEVEMENT) CRUD =================
  const [achModalOpen, setAchModalOpen] = useState(false);
  const [editingAch, setEditingAch] = useState<Achievement | null>(null);
  const [achForm, setAchForm] = useState({
    title: '',
    winner: '',
    event: '',
    level: 'Provinsi' as Achievement['level'],
    year: '2024',
    field: 'Elektronika Industri / Robotika',
    supervisor: 'Tim Guru Produktif TEI',
    certificateInfo: 'Sertifikat & Medali Resmi Disdik Jatim',
    imageUrl: ''
  });

  const handleOpenCreateAch = () => {
    requireAdmin(() => {
      setEditingAch(null);
      setAchForm({
        title: '',
        winner: '',
        event: 'LKS SMK Tingkat Wilker / Provinsi Jawa Timur',
        level: 'Provinsi',
        year: new Date().getFullYear().toString(),
        field: 'Industrial Electronics / Robotika',
        supervisor: 'Tim Guru Produktif TEI SMKN 1 Jabon',
        certificateInfo: 'Dinas Pendidikan Provinsi Jawa Timur',
        imageUrl: ''
      });
      setAchModalOpen(true);
    });
  };

  const handleOpenEditAch = (ach: Achievement) => {
    requireAdmin(() => {
      setEditingAch(ach);
      setAchForm({
        title: ach.title,
        winner: ach.winner,
        event: ach.event,
        level: ach.level,
        year: ach.year,
        field: ach.field,
        supervisor: ach.supervisor || '',
        certificateInfo: ach.certificateInfo || '',
        imageUrl: ach.imageUrl || ''
      });
      setAchModalOpen(true);
    });
  };

  const handleSaveAch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!achForm.title.trim() || !achForm.winner.trim()) {
      alert('Judul prestasi dan nama peraih wajib diisi.');
      return;
    }

    const payload = {
      title: achForm.title.trim(),
      winner: achForm.winner.trim(),
      event: achForm.event.trim() || 'Lomba Kompetensi Siswa (LKS)',
      level: achForm.level,
      year: achForm.year.trim() || '2024',
      field: achForm.field.trim() || 'Elektronika Industri',
      supervisor: achForm.supervisor.trim() || undefined,
      certificateInfo: achForm.certificateInfo.trim() || undefined,
      imageUrl: achForm.imageUrl.trim() || DEFAULT_ACH_IMG
    };

    if (editingAch) {
      updateAchievement(editingAch.id, payload);
      showToast(`Prestasi "${payload.title}" berhasil diperbarui!`);
    } else {
      addAchievement(payload);
      showToast(`Prestasi "${payload.title}" berhasil ditambahkan!`);
    }

    setAchModalOpen(false);
  };

  const handleDeleteAch = (ach: Achievement) => {
    requireAdmin(() => {
      setDeleteConfirm({
        isOpen: true,
        title: 'Konfirmasi Hapus Prestasi',
        message: `Apakah Anda yakin ingin menghapus data prestasi "${ach.title}" atas nama ${ach.winner}?\n\nTindakan ini akan menghapus data prestasi dari daftar capaian jurusan.`,
        onConfirm: () => {
          deleteAchievement(ach.id);
          showToast(`Prestasi "${ach.title}" telah dihapus.`);
          setDeleteConfirm(prev => ({ ...prev, isOpen: false }));
        }
      });
    });
  };

  // ================= ALUMNI CRUD =================
  const [almModalOpen, setAlmModalOpen] = useState(false);
  const [editingAlm, setEditingAlm] = useState<Alumni | null>(null);
  const [almForm, setAlmForm] = useState({
    name: '',
    graduationYear: '2023',
    currentRole: '',
    companyOrCampus: '',
    type: 'bekerja' as Alumni['type'],
    testimonial: '',
    imageUrl: ''
  });

  const handleOpenCreateAlm = () => {
    requireAdmin(() => {
      setEditingAlm(null);
      setAlmForm({
        name: '',
        graduationYear: '2023',
        currentRole: 'Automation Engineer',
        companyOrCampus: 'PT Mitra Industri',
        type: 'bekerja',
        testimonial: 'Pembelajaran PLC dan mikrokontroler di TEI SMKN 1 Jabon sangat aplikatif dan siap kerja.',
        imageUrl: ''
      });
      setAlmModalOpen(true);
    });
  };

  const handleOpenEditAlm = (alm: Alumni) => {
    requireAdmin(() => {
      setEditingAlm(alm);
      setAlmForm({
        name: alm.name,
        graduationYear: alm.graduationYear,
        currentRole: alm.currentRole,
        companyOrCampus: alm.companyOrCampus,
        type: alm.type,
        testimonial: alm.testimonial,
        imageUrl: alm.imageUrl
      });
      setAlmModalOpen(true);
    });
  };

  const handleSaveAlm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!almForm.name.trim() || !almForm.testimonial.trim()) {
      alert('Nama alumni dan testimoni wajib diisi.');
      return;
    }

    const payload = {
      name: almForm.name.trim(),
      graduationYear: almForm.graduationYear.trim() || '2023',
      currentRole: almForm.currentRole.trim() || 'Alumni TEI',
      companyOrCampus: almForm.companyOrCampus.trim() || 'Alumni Profesional',
      type: almForm.type,
      testimonial: almForm.testimonial.trim(),
      imageUrl: almForm.imageUrl.trim() || DEFAULT_ALM_IMG
    };

    if (editingAlm) {
      updateAlumni(editingAlm.id, payload);
      showToast(`Data alumni "${payload.name}" berhasil diperbarui!`);
    } else {
      addAlumni(payload);
      showToast(`Alumni "${payload.name}" berhasil ditambahkan!`);
    }

    setAlmModalOpen(false);
  };

  const handleDeleteAlm = (alm: Alumni) => {
    requireAdmin(() => {
      setDeleteConfirm({
        isOpen: true,
        title: 'Konfirmasi Hapus Data Alumni',
        message: `Apakah Anda yakin ingin menghapus data alumni "${alm.name}" (${alm.currentRole} di ${alm.companyOrCampus})?\n\nTindakan ini akan menghapus profil alumni dari direktori jejak langkah.`,
        onConfirm: () => {
          deleteAlumni(alm.id);
          showToast(`Data alumni "${alm.name}" telah dihapus.`);
          setDeleteConfirm(prev => ({ ...prev, isOpen: false }));
        }
      });
    });
  };

  // ================= MITRA CRUD =================
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<PartnerCompany | null>(null);
  const [partnerForm, setPartnerForm] = useState({
    name: '',
    sector: '',
    location: '',
    cooperationText: 'PKL Siswa, Rekrutmen Kerja, Sinkronisasi Kurikulum',
    logoUrl: ''
  });

  const handleOpenCreatePartner = () => {
    requireAdmin(() => {
      setEditingPartner(null);
      setPartnerForm({
        name: '',
        sector: 'Manufaktur & Otomasi Industri',
        location: 'Sidoarjo / Pasuruan / Surabaya',
        cooperationText: 'PKL 6 Bulan, Rekrutmen Lulusan, Guru Tamu',
        logoUrl: ''
      });
      setPartnerModalOpen(true);
    });
  };

  const handleOpenEditPartner = (p: PartnerCompany) => {
    requireAdmin(() => {
      setEditingPartner(p);
      setPartnerForm({
        name: p.name,
        sector: p.sector,
        location: p.location,
        cooperationText: p.cooperationType.join(', '),
        logoUrl: p.logoUrl || ''
      });
      setPartnerModalOpen(true);
    });
  };

  const handleSavePartner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerForm.name.trim()) {
      alert('Nama perusahaan mitra wajib diisi.');
      return;
    }

    const cooperationType = partnerForm.cooperationText
      .split(/[,;\n]/)
      .map(s => s.trim())
      .filter(Boolean);

    const payload = {
      name: partnerForm.name.trim(),
      sector: partnerForm.sector.trim() || 'Industri Elektronika',
      location: partnerForm.location.trim() || 'Jawa Timur',
      cooperationType: cooperationType.length > 0 ? cooperationType : ['PKL', 'Uji Kompetensi'],
      logoUrl: partnerForm.logoUrl.trim() || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&auto=format&fit=crop&q=80'
    };

    if (editingPartner) {
      updatePartner(editingPartner.id, payload);
      showToast(`Mitra industri "${payload.name}" berhasil diperbarui!`);
    } else {
      addPartner(payload);
      showToast(`Mitra industri "${payload.name}" berhasil ditambahkan!`);
    }

    setPartnerModalOpen(false);
  };

  const handleDeletePartner = (p: PartnerCompany) => {
    requireAdmin(() => {
      setDeleteConfirm({
        isOpen: true,
        title: 'Konfirmasi Hapus Mitra Industri',
        message: `Apakah Anda yakin ingin menghapus mitra industri "${p.name}"?\n\nTindakan ini akan menghapus kemitraan dari daftar DUDIKA.`,
        onConfirm: () => {
          deletePartner(p.id);
          showToast(`Mitra "${p.name}" telah dihapus.`);
          setDeleteConfirm(prev => ({ ...prev, isOpen: false }));
        }
      });
    });
  };

  // Tracer study form state
  const [tracerName, setTracerName] = useState('');
  const [tracerYear, setTracerYear] = useState('');
  const [tracerRole, setTracerRole] = useState('');
  const [tracerCompany, setTracerCompany] = useState('');
  const [tracerType, setTracerType] = useState<'bekerja' | 'kuliah' | 'wirausaha'>('bekerja');
  const [tracerTestimonial, setTracerTestimonial] = useState('');
  const [tracerSuccess, setTracerSuccess] = useState(false);

  const handleTracerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tracerName || !tracerYear || !tracerRole || !tracerCompany || !tracerTestimonial) return;

    addAlumni({
      name: tracerName,
      graduationYear: tracerYear,
      currentRole: tracerRole,
      companyOrCampus: tracerCompany,
      type: tracerType,
      testimonial: tracerTestimonial,
      imageUrl: DEFAULT_ALM_IMG
    });

    setTracerSuccess(true);
    setTracerName('');
    setTracerYear('');
    setTracerRole('');
    setTracerCompany('');
    setTracerTestimonial('');
    setTimeout(() => setTracerSuccess(false), 4000);
    showToast('Terima kasih! Data tracer study alumni berhasil tersimpan.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-fadeIn">
          <div className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center font-bold text-xs">
            <Check className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-semibold">{toastMsg}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-800/80 text-blue-200 text-xs font-semibold">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Rekam Jejak Keunggulan & Keterserapan Lulusan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Prestasi, Alumni & Mitra Industri
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Daftar raihan juara Lomba Kompetensi Siswa (LKS), kisah sukses alumni yang berkiprah di perusahaan top, serta sinergi kemitraan strategis DUDIKA.
          </p>
          {isAdminLoggedIn && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-semibold">
              <Star className="w-3.5 h-3.5 text-amber-400" />
              <span>Mode Pengurus Aktif: Akses CRUD Prestasi, Alumni, & Mitra Industri tersedia langsung.</span>
            </div>
          )}
        </div>

        { isAdminLoggedIn && (
        <div className="shrink-0 flex flex-col sm:flex-row gap-2">
          {subTab === 'prestasi' && (
            <button
              onClick={handleOpenCreateAch}
              className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Prestasi Baru</span>
            </button>
          )}
          {subTab === 'alumni' && (
            <button
              onClick={handleOpenCreateAlm}
              className="px-5 py-3 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Profil Alumni</span>
            </button>
          )}
          {subTab === 'mitra' && (
            <button
              onClick={handleOpenCreatePartner}
              className="px-5 py-3 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Mitra DUDIKA</span>
            </button>
          )}
        </div>
        )}
      </div>

      {/* Sub Navigation Switcher */}
      <div className="flex items-center justify-center">
        <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-1">
          <button
            id="tab-prestasi-btn"
            onClick={() => setSubTab('prestasi')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
              subTab === 'prestasi'
                ? 'bg-blue-900 text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-300" />
            <span>Prestasi & Juara LKS ({achievements.length})</span>
          </button>

          <button
            id="tab-alumni-btn"
            onClick={() => setSubTab('alumni')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
              subTab === 'alumni'
                ? 'bg-blue-900 text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-cyan-300" />
            <span>Testimoni & Rekam Jejak Alumni ({alumni.length})</span>
          </button>

          <button
            id="tab-mitra-btn"
            onClick={() => setSubTab('mitra')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
              subTab === 'mitra'
                ? 'bg-blue-900 text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Building2 className="w-4 h-4 text-emerald-300" />
            <span>Mitra Industri DUDIKA ({partners.length})</span>
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 1. PRESTASI & JUARA LKS                                   */}
      {/* ========================================================= */}
      {subTab === 'prestasi' && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Spotlight Juara 1 Robotik Nasional & Kontingen LKS */}
          <RoboticsSpotlight />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4 pt-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <span>Daftar Prestasi LKS & Inovasi TEI</span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800">
                  {achievements.length} Prestasi
                </span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Pencapaian siswa TEI SMKN 1 Jabon di tingkat Kabupaten, Wilker, Jawa Timur, dan Nasional
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={handleOpenCreateAch}
                className="px-3.5 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Tambah Prestasi</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Muat ulang dan sinkronkan seluruh daftar prestasi standar TEI SMKN 1 Jabon?')) {
                    resetAchievementsToDefault();
                    showToast('Data prestasi berhasil disinkronkan ke standar.');
                  }
                }}
                className="px-3 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition shadow-xs"
                title="Sinkronkan ulang jika ada prestasi yang belum muncul"
              >
                <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
                <span>Sinkronkan Default</span>
              </button>
            </div>
          </div>

          {/* Grid Prestasi */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((ach) => {
              const displayImage = ach.imageUrl || DEFAULT_ACH_IMG;

              return (
                <div
                  key={ach.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between group"
                >
                  <div className="relative h-56 overflow-hidden bg-slate-900">
                    <img
                      src={displayImage}
                      alt={ach.title}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = DEFAULT_ACH_IMG;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                      <span className="px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-xs shadow">
                        {ach.year}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-blue-900/90 text-white font-bold text-xs backdrop-blur-xs border border-white/20">
                        {ach.level}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                      {isAdminLoggedIn && (
                        <button
                          type="button"
                          onClick={() => {
                            setQuickPhotoAch({ id: ach.id, title: ach.title, currentUrl: ach.imageUrl || '' });
                            setTempPhotoUrl(ach.imageUrl || '');
                          }}
                          className="px-2.5 py-1.5 rounded-xl bg-slate-950/80 hover:bg-amber-400 hover:text-slate-950 text-white backdrop-blur-xs transition shadow flex items-center gap-1 text-[11px] font-bold border border-white/20"
                          title="Upload atau ganti foto prestasi ini (Admin)"
                        >
                          <Camera className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Foto</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedPhoto({ url: displayImage, title: ach.title, winner: ach.winner })}
                        className="p-1.5 rounded-xl bg-slate-900/80 hover:bg-blue-600 text-white backdrop-blur-xs transition shadow flex items-center justify-center border border-white/20"
                        title="Perbesar Foto Penuh"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 text-white z-10">
                      <p className="text-xs font-semibold text-amber-300 line-clamp-1">
                        {ach.event}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        {ach.title}
                      </h3>

                      <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                        <div>
                          <strong className="text-slate-800">Peraih Prestasi:</strong> {ach.winner}
                        </div>
                        {ach.supervisor && (
                          <div>
                            <strong className="text-slate-800">Guru Pembina:</strong> {ach.supervisor}
                          </div>
                        )}
                        <div>
                          <strong className="text-slate-800">Bidang Lomba:</strong> {ach.field}
                        </div>
                        {ach.certificateInfo && (
                          <div className="text-[11px] text-slate-500 pt-1.5 border-t border-slate-200/60 mt-1">
                            <strong className="text-slate-700">Keterangan:</strong> {ach.certificateInfo}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Admin Action Buttons */}
                    {isAdminLoggedIn && (
                      <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => handleOpenEditAch(ach)}
                          className="flex-1 py-2 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold flex items-center justify-center gap-1.5 transition"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit Prestasi</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteAch(ach)}
                          className="py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold flex items-center justify-center transition"
                          title="Hapus Prestasi"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. TESTIMONI & REKAM JEJAK ALUMNI                         */}
      {/* ========================================================= */}
      {subTab === 'alumni' && (
        <div className="space-y-10 animate-fadeIn">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-600" />
                <span>Kisah Sukses & Testimoni Alumni</span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800">
                  {alumni.length} Profil
                </span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Jejak langkah lulusan TEI SMKN 1 Jabon di dunia industri manufaktur, perguruan tinggi vokasi, dan technopreneur
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenCreateAlm}
              className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm self-start sm:self-auto"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Tambah Alumni</span>
            </button>
          </div>

          {/* Grid Alumni Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {alumni.map((alm) => (
              <div
                key={alm.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={alm.imageUrl || DEFAULT_ALM_IMG}
                      alt={alm.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = DEFAULT_ALM_IMG;
                      }}
                      className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-slate-900">{alm.name}</h3>
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                          '{alm.graduationYear.slice(-2)}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-blue-900">{alm.currentRole}</p>
                      <p className="text-[11px] text-slate-500">{alm.companyOrCampus}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 italic leading-relaxed pt-2 border-t border-slate-100">
                    "{alm.testimonial}"
                  </p>
                </div>

                <div className="pt-2 flex flex-col space-y-2 border-t border-slate-100">
                  <div className="text-[11px] font-semibold text-slate-400 flex items-center justify-between">
                    <span>Alumni TEI SMKN 1 Jabon</span>
                    <span className="capitalize px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 text-[10px] font-bold">
                      {alm.type}
                    </span>
                  </div>

                  {isAdminLoggedIn && (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleOpenEditAlm(alm)}
                        className="flex-1 py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-blue-50 text-blue-900 border border-slate-200 text-xs font-bold flex items-center justify-center gap-1 transition"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Alumni</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteAlm(alm)}
                        className="py-1.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold flex items-center justify-center transition"
                        title="Hapus Data Alumni"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* TRACER STUDY FORM FOR ALUMNI */}
          <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-800 text-blue-200 text-xs font-semibold mb-2">
                <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Tracer Study & Pendataan Alumni</span>
              </div>
              <h3 className="text-xl font-bold text-white">Alumni TEI SMKN 1 Jabon? Bagikan Cerita Anda!</h3>
              <p className="text-xs text-slate-400 mt-1">
                Data Anda sangat berharga untuk akreditasi jurusan, motivasi adik kelas, dan jejaring alumni profesional.
              </p>
            </div>

            {tracerSuccess && (
              <div className="p-4 rounded-xl bg-emerald-900/80 border border-emerald-600 text-emerald-200 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Terima kasih! Data dan testimoni Anda telah berhasil disimpan dan ditambahkan ke halaman alumni.</span>
              </div>
            )}

            <form onSubmit={handleTracerSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Nama Lengkap & Gelar</label>
                <input
                  type="text"
                  required
                  value={tracerName}
                  onChange={(e) => setTracerName(e.target.value)}
                  placeholder="Contoh: Danang Prasetya, S.Tr.T."
                  className="w-full px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Tahun Kelulusan</label>
                <input
                  type="text"
                  required
                  value={tracerYear}
                  onChange={(e) => setTracerYear(e.target.value)}
                  placeholder="Contoh: 2021"
                  className="w-full px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Status Saat Ini</label>
                <select
                  value={tracerType}
                  onChange={(e) => setTracerType(e.target.value as any)}
                  className="w-full px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                >
                  <option value="bekerja">Bekerja di Perusahaan / Industri</option>
                  <option value="kuliah">Melanjutkan Kuliah (D4/S1/S2)</option>
                  <option value="wirausaha">Wirausaha / Teknoprener Mandiri</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Jabatan / Profesi</label>
                <input
                  type="text"
                  required
                  value={tracerRole}
                  onChange={(e) => setTracerRole(e.target.value)}
                  placeholder="Contoh: PLC Automation Engineer"
                  className="w-full px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Nama Perusahaan / Kampus</label>
                <input
                  type="text"
                  required
                  value={tracerCompany}
                  onChange={(e) => setTracerCompany(e.target.value)}
                  placeholder="Contoh: PT Schneider Electric / PENS"
                  className="w-full px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label className="block text-xs font-semibold text-slate-300 mb-1">Pesan & Testimoni untuk Jurusan TEI</label>
                <textarea
                  rows={2}
                  required
                  value={tracerTestimonial}
                  onChange={(e) => setTracerTestimonial(e.target.value)}
                  placeholder="Ceritakan pengalaman belajar di TEI SMKN 1 Jabon dan manfaatnya di dunia kerja..."
                  className="w-full px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Kirim Data Alumni</span>
                </button>
              </div>
            </form>
          </div>

        </div>
      )}

      {/* ========================================================= */}
      {/* 3. MITRA INDUSTRI & KERJASAMA (DUDIKA)                    */}
      {/* ========================================================= */}
      {subTab === 'mitra' && (
        <div className="space-y-8 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Perusahaan Mitra Industri (DUDIKA)</h2>
              <p className="text-xs text-slate-500">Jejaring resmi kerjasama kurikulum, tempat PKL, guru tamu, dan penyaluran kerja</p>
            </div>
            <div className="flex items-center gap-2">
              {isAdminLoggedIn && (
                <button
                  type="button"
                  onClick={handleOpenCreatePartner}
                  className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ Tambah Mitra</span>
                </button>
              )}
              <span className="px-3 py-1 bg-blue-100 text-blue-900 font-bold text-xs rounded-lg">
                {partners.length} Mitra Industri
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-blue-900 font-bold text-sm shrink-0">
                      <Building2 className="w-6 h-6 text-blue-900" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{p.name}</h3>
                      <p className="text-xs text-slate-500">{p.sector}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-1.5 text-xs text-slate-600">
                    <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                    <span>{p.location}</span>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    <span className="text-[11px] font-bold text-slate-700">Bentuk Kerjasama Resmi:</span>
                    <div className="flex flex-wrap gap-1">
                      {p.cooperationType.map((type, i) => (
                        <span key={i} className="px-2 py-0.5 bg-blue-50 text-blue-900 text-[10px] font-semibold rounded-md border border-blue-200">
                          ✓ {type}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {isAdminLoggedIn && (
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleOpenEditPartner(p)}
                      className="flex-1 py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-blue-50 text-blue-900 border border-slate-200 text-xs font-bold flex items-center justify-center gap-1 transition"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Mitra</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePartner(p)}
                      className="py-1.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold flex items-center justify-center transition"
                      title="Hapus Mitra"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. MODAL PREVIEW FOTO PENUH                                */}
      {/* ========================================================= */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedPhoto(null)}
        >
          <div 
            className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full shadow-2xl border border-slate-700 animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video sm:aspect-4/3 max-h-[70vh] bg-black">
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.title}
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white transition shadow"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 bg-white space-y-1">
              <h3 className="text-base font-bold text-slate-900">{selectedPhoto.title}</h3>
              <p className="text-xs text-slate-600">Peraih Prestasi: <span className="font-semibold text-slate-900">{selectedPhoto.winner}</span></p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 5. MODAL QUICK PHOTO UPLOAD                                */}
      {/* ========================================================= */}
      {isAdminLoggedIn && quickPhotoAch && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setQuickPhotoAch(null)}
        >
          <div 
            className="bg-white rounded-3xl overflow-hidden max-w-xl w-full shadow-2xl border border-slate-200 animate-scaleUp p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase">
                  Foto Dokumentasi Prestasi
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1 line-clamp-1">
                  {quickPhotoAch.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQuickPhotoAch(null)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <ImageUploader
                value={tempPhotoUrl}
                onChange={(url) => setTempPhotoUrl(url)}
                label="Pilih / Upload Foto Dokumentasi"
                placeholder="https://images.unsplash.com/..."
                helpText="Unggah foto piala, sertifikat, atau momen juara dari perangkat atau tempel tautan gambar."
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setQuickPhotoAch(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs hover:bg-slate-50 transition"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  updateAchievementPhoto(quickPhotoAch.id, tempPhotoUrl);
                  setQuickPhotoAch(null);
                  showToast('Foto dokumentasi prestasi berhasil disimpan!');
                }}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow transition"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Simpan Foto Prestasi</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 6. MODAL PRESTASI (CREATE / EDIT)                         */}
      {/* ========================================================= */}
      {achModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp max-h-[92vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-amber-400 text-slate-950 font-bold">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {editingAch ? 'Edit Data Prestasi' : 'Tambah Prestasi Baru'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Pencapaian Siswa LKS & Kompetisi Vokasi
                  </p>
                </div>
              </div>
              <button
                onClick={() => setAchModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAch} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Nama Prestasi / Raihan Juara <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={achForm.title}
                  onChange={(e) => setAchForm({ ...achForm, title: e.target.value })}
                  placeholder="Contoh: Juara 1 Robotika Nasional / Juara 2 LKS Wilker"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">
                    Nama Siswa / Peraih <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={achForm.winner}
                    onChange={(e) => setAchForm({ ...achForm, winner: e.target.value })}
                    placeholder="Contoh: Achmad Maulana & Tim TEI"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Tingkat Prestasi</label>
                  <select
                    value={achForm.level}
                    onChange={(e) => setAchForm({ ...achForm, level: e.target.value as any })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  >
                    <option value="Kabupaten">Kabupaten / Sidoarjo</option>
                    <option value="Provinsi">Wilker / Provinsi Jawa Timur</option>
                    <option value="Nasional">Nasional</option>
                    <option value="Internasional">Internasional</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Tahun Kegiatan</label>
                  <input
                    type="text"
                    required
                    value={achForm.year}
                    onChange={(e) => setAchForm({ ...achForm, year: e.target.value })}
                    placeholder="Contoh: 2024"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Bidang Lomba</label>
                  <input
                    type="text"
                    value={achForm.field}
                    onChange={(e) => setAchForm({ ...achForm, field: e.target.value })}
                    placeholder="Contoh: Industrial Electronics / IoT"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Ajang / Nama Kompetisi</label>
                <input
                  type="text"
                  value={achForm.event}
                  onChange={(e) => setAchForm({ ...achForm, event: e.target.value })}
                  placeholder="Contoh: LKS SMK Tingkat Provinsi Jawa Timur XXXII"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Guru Pembimbing / Pembina</label>
                  <input
                    type="text"
                    value={achForm.supervisor}
                    onChange={(e) => setAchForm({ ...achForm, supervisor: e.target.value })}
                    placeholder="Contoh: Bpk. Dani Sukma, S.Pd."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Keterangan / Piagam Penghargaan</label>
                  <input
                    type="text"
                    value={achForm.certificateInfo}
                    onChange={(e) => setAchForm({ ...achForm, certificateInfo: e.target.value })}
                    placeholder="Contoh: Sertifikat Resmi Disdik & Medali Emas"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <ImageUploader
                  value={achForm.imageUrl}
                  onChange={(url) => setAchForm({ ...achForm, imageUrl: url })}
                  label="Foto Prestasi / Momen Juara / Sertifikat"
                  placeholder="https://images.unsplash.com/..."
                  helpText="Bisa upload langsung dari HP/Laptop atau tempel tautan foto."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setAchModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-2 transition shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingAch ? 'Simpan Perubahan' : 'Tambahkan Prestasi'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 7. MODAL ALUMNI (CREATE / EDIT)                           */}
      {/* ========================================================= */}
      {almModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp max-h-[92vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-cyan-500 text-slate-950 font-bold">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {editingAlm ? 'Edit Data Alumni' : 'Tambah Profil & Testimoni Alumni'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Tracer Study & Rekam Jejak Sukses Lulusan TEI
                  </p>
                </div>
              </div>
              <button
                onClick={() => setAlmModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAlm} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">
                    Nama Lengkap Alumni <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={almForm.name}
                    onChange={(e) => setAlmForm({ ...almForm, name: e.target.value })}
                    placeholder="Contoh: Danang Prasetya, S.Tr.T."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Tahun Kelulusan</label>
                  <input
                    type="text"
                    required
                    value={almForm.graduationYear}
                    onChange={(e) => setAlmForm({ ...almForm, graduationYear: e.target.value })}
                    placeholder="Contoh: 2021"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Status Alumni</label>
                  <select
                    value={almForm.type}
                    onChange={(e) => setAlmForm({ ...almForm, type: e.target.value as any })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  >
                    <option value="bekerja">Bekerja di Industri / Pabrik</option>
                    <option value="kuliah">Melanjutkan Studi / Kuliah</option>
                    <option value="wirausaha">Wirausaha / Mandiri</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Jabatan / Profesi</label>
                  <input
                    type="text"
                    required
                    value={almForm.currentRole}
                    onChange={(e) => setAlmForm({ ...almForm, currentRole: e.target.value })}
                    placeholder="Contoh: PLC Automation Engineer"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Nama Perusahaan / Kampus</label>
                <input
                  type="text"
                  required
                  value={almForm.companyOrCampus}
                  onChange={(e) => setAlmForm({ ...almForm, companyOrCampus: e.target.value })}
                  placeholder="Contoh: PT Schneider Electric Manufacturing / PENS Surabaya"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Pesan & Testimoni Alumni <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={almForm.testimonial}
                  onChange={(e) => setAlmForm({ ...almForm, testimonial: e.target.value })}
                  placeholder="Ceritakan pengalaman belajar di TEI SMKN 1 Jabon..."
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div className="pt-2 border-t border-slate-100">
                <ImageUploader
                  value={almForm.imageUrl}
                  onChange={(url) => setAlmForm({ ...almForm, imageUrl: url })}
                  label="Foto Profil Alumni"
                  placeholder="https://images.unsplash.com/..."
                  helpText="Bisa unggah foto diri profesional dari perangkat atau gunakan kamera."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setAlmModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-2 transition shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingAlm ? 'Simpan Perubahan' : 'Tambahkan Alumni'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 8. MODAL MITRA INDUSTRI (CREATE / EDIT)                   */}
      {/* ========================================================= */}
      {partnerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp max-h-[92vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-600 text-white font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {editingPartner ? 'Edit Mitra Industri' : 'Tambah Mitra Industri Baru'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Kemitraan DUDIKA TEI SMKN 1 Jabon
                  </p>
                </div>
              </div>
              <button
                onClick={() => setPartnerModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePartner} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Nama Perusahaan / Institusi <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={partnerForm.name}
                  onChange={(e) => setPartnerForm({ ...partnerForm, name: e.target.value })}
                  placeholder="Contoh: PT Omron Manufacturing of Indonesia"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Sektor / Bidang Industri</label>
                  <input
                    type="text"
                    required
                    value={partnerForm.sector}
                    onChange={(e) => setPartnerForm({ ...partnerForm, sector: e.target.value })}
                    placeholder="Contoh: Otomasi Industri & Sensor"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Lokasi Perusahaan</label>
                  <input
                    type="text"
                    required
                    value={partnerForm.location}
                    onChange={(e) => setPartnerForm({ ...partnerForm, location: e.target.value })}
                    placeholder="Contoh: Surabaya / Sidoarjo"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Bentuk Kerjasama Resmi (Pisahkan dengan koma)
                </label>
                <input
                  type="text"
                  value={partnerForm.cooperationText}
                  onChange={(e) => setPartnerForm({ ...partnerForm, cooperationText: e.target.value })}
                  placeholder="PKL Siswa, Rekrutmen Kerja, Sinkronisasi Kurikulum"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div className="pt-2 border-t border-slate-100">
                <ImageUploader
                  value={partnerForm.logoUrl}
                  onChange={(url) => setPartnerForm({ ...partnerForm, logoUrl: url })}
                  label="Logo Perusahaan / Foto Pabrik"
                  placeholder="https://images.unsplash.com/..."
                  helpText="Unggah logo perusahaan mitra."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setPartnerModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-2 transition shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingPartner ? 'Simpan Perubahan' : 'Tambahkan Mitra'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 9. MODAL QUICK AUTH ADMIN                                 */}
      {/* ========================================================= */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-xl bg-blue-900 text-amber-300 font-bold">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Verifikasi Pengurus / Admin</h3>
                  <p className="text-xs text-slate-500">Masuk untuk mengelola data kejuruan</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setAuthModalOpen(false);
                  setAuthError('');
                  setAuthPassword('');
                }}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleQuickLogin} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Password Admin</label>
                <input
                  type="password"
                  required
                  autoFocus
                  placeholder="Masukkan kata sandi admin..."
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-900"
                />
                <p className="text-[11px] text-slate-400 mt-1">Kata sandi default: <span className="font-mono font-bold text-slate-600">password admin</span></p>
              </div>

              {authError && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                  {authError}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalOpen(false);
                    setAuthError('');
                    setAuthPassword('');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold transition shadow"
                >
                  Buka Kunci Akses
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* In-App Confirm Delete Modal */}
      <ConfirmModal
        isOpen={deleteConfirm.isOpen}
        title={deleteConfirm.title}
        message={deleteConfirm.message}
        confirmLabel="Ya, Hapus Sekarang"
        cancelLabel="Batal"
        isDanger={true}
        onConfirm={deleteConfirm.onConfirm}
        onCancel={() => setDeleteConfirm(prev => ({ ...prev, isOpen: false }))}
      />

    </div>
  );
};

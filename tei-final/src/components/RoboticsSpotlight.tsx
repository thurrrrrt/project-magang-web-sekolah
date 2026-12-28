import React, { useState } from 'react';
import { 
  Trophy, Award, Users, MapPin, ZoomIn, X, Sparkles, CheckCircle2, 
  ChevronRight, Camera, Upload, Check, Edit3, Plus, Trash2, Layers, 
  RotateCcw, AlertTriangle, ShieldCheck, KeyRound
} from 'lucide-react';
import { RoboticsChampionshipPhoto, RoboticsContingentPhoto } from './OfficialPhotos';
import { useData } from '../context/DataContext';
import { ImageUploader, MultiImageUploader, MultiUploadItem } from './ImageUploader';
import { defaultSpotlightGallery } from '../data/initialData';
import { SpotlightGalleryPhoto } from '../types';

interface RoboticsPhotoItem {
  id: string;
  title: string;
  badge: string;
  badgeColor: string;
  prizeText?: string;
  location: string;
  description: string;
  teamMembers?: string[];
  mentors?: string[];
  bannerText?: string;
  photoUrl?: string;
}

export const RoboticsSpotlight: React.FC = () => {
  const { 
    departmentInfo, 
    achievements, 
    updateAchievement,
    updateSpotlightPhoto, 
    updateSpotlightMentors,
    updateSpotlightMembers,
    addSpotlightPhoto,
    addMultipleSpotlightPhotos,
    updateSpotlightGalleryPhoto,
    deleteSpotlightGalleryPhoto,
    resetSpotlightGallery,
    isAdminLoggedIn,
    loginAdmin
  } = useData();

  const [selectedPhoto, setSelectedPhoto] = useState<RoboticsPhotoItem | null>(null);
  const [uploadModalTarget, setUploadModalTarget] = useState<'robotics' | 'contingent' | null>(null);
  const [tempPhotoUrl, setTempPhotoUrl] = useState<string>('');

  const [editMentorsTarget, setEditMentorsTarget] = useState<'robotics' | 'contingent' | null>(null);
  const [tempMentorsText, setTempMentorsText] = useState<string>('');
  const [tempMembersText, setTempMembersText] = useState<string>('');

  // Batch Multi Upload Modal State
  const [isBatchUploadOpen, setIsBatchUploadOpen] = useState(false);

  // Single Add Photo Modal State
  const [isAddSinglePhotoOpen, setIsAddSinglePhotoOpen] = useState(false);
  const [newSinglePhoto, setNewSinglePhoto] = useState({
    title: '',
    badge: 'DOKUMENTASI PRESTASI',
    location: 'SMKN 1 Jabon',
    description: '',
    url: ''
  });

  // Edit Specific Photo Modal State
  const [editingPhoto, setEditingPhoto] = useState<RoboticsPhotoItem | null>(null);
  const [editPhotoUrl, setEditPhotoUrl] = useState('');
  const [editPhotoTitle, setEditPhotoTitle] = useState('');
  const [editPhotoBadge, setEditPhotoBadge] = useState('');
  const [editPhotoLocation, setEditPhotoLocation] = useState('');
  const [editPhotoDescription, setEditPhotoDescription] = useState('');

  // Quick PIN modal for non-logged in users wanting to manage
  const [loginPromptOpen, setLoginPromptOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Helper to parse winner names into string array
  const parseTeamMembers = (winnerStr?: string): string[] => {
    if (!winnerStr) return ["Moch. Argaputra Almu'min", "Sofyan Salim Al-Hudri"];
    const cleaned = winnerStr.replace(/\s*\([^)]*\)/g, '').trim();
    const members = cleaned.split(/[,&]/).map(s => s.trim()).filter(Boolean);
    return members.length > 0 ? members : ["Moch. Argaputra Almu'min", "Sofyan Salim Al-Hudri"];
  };

  // Find any achievements that match robot championship or contingent
  const matchingRobotAch = achievements.find(a => 
    a.id === 'ach-robotik-nasional-1' ||
    a.title.toLowerCase().includes('patung ganesha') ||
    a.title.toLowerCase().includes('robot') || 
    a.field.toLowerCase().includes('robot') ||
    a.title.toLowerCase().includes('mobile') ||
    (a.level === 'Nasional' && a.title.toLowerCase().includes('juara 1'))
  );

  const matchingContingentAch = achievements.find(a => 
    a.id === 'ach-robotik-jatim-1' ||
    a.title.toLowerCase().includes('kontingen') || 
    a.title.toLowerCase().includes('gubernur') ||
    a.event.toLowerCase().includes('pelepasan')
  );

  const defaultRobotMentors = [
    'Drs. Bambang Hariyanto, S.T., M.Pd. (Kepala Jurusan TEI)',
    'Abdul Aziz, S.T. (Instruktur & Pembina Robotika)',
    'Drs. H. Abdul Rofiq, M.M. (Kepala SMKN 1 Jabon)'
  ];

  const defaultContingentMentors = [
    'Dra. Hj. Khofifah Indar Parawansa, M.Si. (Gubernur Jatim)',
    'Kepala Dinas Pendidikan Provinsi Jawa Timur',
    'Tim Pembina & Pendamping LKS SMK Jatim'
  ];

  const robotMentors = departmentInfo.spotlightPhotos?.roboticsMentors && departmentInfo.spotlightPhotos.roboticsMentors.length > 0
    ? departmentInfo.spotlightPhotos.roboticsMentors
    : (matchingRobotAch?.mentors && matchingRobotAch.mentors.length > 0
        ? matchingRobotAch.mentors
        : (matchingRobotAch?.supervisor
            ? matchingRobotAch.supervisor.split(/[,;\n]/).map(s => s.trim()).filter(Boolean)
            : defaultRobotMentors));

  const contingentMentors = departmentInfo.spotlightPhotos?.contingentMentors && departmentInfo.spotlightPhotos.contingentMentors.length > 0
    ? departmentInfo.spotlightPhotos.contingentMentors
    : (matchingContingentAch?.mentors && matchingContingentAch.mentors.length > 0
        ? matchingContingentAch.mentors
        : (matchingContingentAch?.supervisor
            ? matchingContingentAch.supervisor.split(/[,;\n]/).map(s => s.trim()).filter(Boolean)
            : defaultContingentMentors));

  const robotMembers = departmentInfo.spotlightPhotos?.roboticsMembers && departmentInfo.spotlightPhotos.roboticsMembers.length > 0
    ? departmentInfo.spotlightPhotos.roboticsMembers
    : (matchingRobotAch?.winner 
        ? parseTeamMembers(matchingRobotAch.winner) 
        : ["Moch. Argaputra Almu'min", "Sofyan Salim Al-Hudri"]);

  const contingentMembers = departmentInfo.spotlightPhotos?.contingentMembers && departmentInfo.spotlightPhotos.contingentMembers.length > 0
    ? departmentInfo.spotlightPhotos.contingentMembers
    : (matchingContingentAch?.winner 
        ? parseTeamMembers(matchingContingentAch.winner)
        : [
            'Delegasi Siswa Mobile Robotics SMKN 1 Jabon',
            'Siswa-Siswi Juara LKS Wilayah Kerja se-Jawa Timur'
          ]);

  // Effective photo URLs: prioritizes spotlightPhotos, then falls back to matching achievement image
  const championshipPhotoUrl = departmentInfo.spotlightPhotos?.roboticsChampionshipUrl || matchingRobotAch?.imageUrl || '';
  const contingentPhotoUrl = departmentInfo.spotlightPhotos?.contingentJatimUrl || matchingContingentAch?.imageUrl || '';

  const championshipTitle = matchingRobotAch?.title || 'Penerimaan Hadiah Juara 1 Robotika di Depan Patung Ganesha Kemendikdasmen';

  const handleOpenUploadModal = (target: 'robotics' | 'contingent') => {
    if (!isAdminLoggedIn) return;
    setUploadModalTarget(target);
    setTempPhotoUrl(target === 'robotics' ? championshipPhotoUrl : contingentPhotoUrl);
  };

  const handleSaveUploadedPhoto = () => {
    if (!isAdminLoggedIn) return;
    if (uploadModalTarget === 'robotics') {
      updateSpotlightPhoto('roboticsChampionshipUrl', tempPhotoUrl);
    } else if (uploadModalTarget === 'contingent') {
      updateSpotlightPhoto('contingentJatimUrl', tempPhotoUrl);
    }
    setUploadModalTarget(null);
  };

  const handleOpenEditMentorsModal = (target: 'robotics' | 'contingent') => {
    if (!isAdminLoggedIn) return;
    setEditMentorsTarget(target);
    if (target === 'robotics') {
      setTempMentorsText(robotMentors.join('\n'));
      setTempMembersText(robotMembers.join('\n'));
    } else {
      setTempMentorsText(contingentMentors.join('\n'));
      setTempMembersText(contingentMembers.join('\n'));
    }
  };

  const handleSaveMentors = () => {
    if (!isAdminLoggedIn || !editMentorsTarget) return;
    const newMentors = tempMentorsText.split(/[\n,;]/).map(s => s.trim()).filter(Boolean);
    const newMembers = tempMembersText.split(/[\n,;]/).map(s => s.trim()).filter(Boolean);

    if (editMentorsTarget === 'robotics') {
      updateSpotlightMentors('roboticsMentors', newMentors);
      if (newMembers.length > 0) {
        updateSpotlightMembers('roboticsMembers', newMembers);
      }
      if (matchingRobotAch) {
        updateAchievement(matchingRobotAch.id, {
          ...matchingRobotAch,
          supervisor: newMentors.join(', '),
          mentors: newMentors,
          winner: newMembers.length > 0 ? newMembers.join(', ') : matchingRobotAch.winner
        });
      }
    } else {
      updateSpotlightMentors('contingentMentors', newMentors);
      if (newMembers.length > 0) {
        updateSpotlightMembers('contingentMembers', newMembers);
      }
      if (matchingContingentAch) {
        updateAchievement(matchingContingentAch.id, {
          ...matchingContingentAch,
          supervisor: newMentors.join(', '),
          mentors: newMentors,
          winner: newMembers.length > 0 ? newMembers.join(', ') : matchingContingentAch.winner
        });
      }
    }

    if (selectedPhoto) {
      setSelectedPhoto(prev => prev ? {
        ...prev,
        teamMembers: newMembers.length > 0 ? newMembers : prev.teamMembers,
        mentors: newMentors.length > 0 ? newMentors : prev.mentors
      } : null);
    }

    setEditMentorsTarget(null);
  };

  // Dynamic Gallery Data from DepartmentInfo (preserves unlimited uploaded photos)
  const currentGalleryData: SpotlightGalleryPhoto[] = 
    departmentInfo.spotlightPhotos?.gallery && departmentInfo.spotlightPhotos.gallery.length > 0
      ? departmentInfo.spotlightPhotos.gallery
      : defaultSpotlightGallery;

  const photos: RoboticsPhotoItem[] = currentGalleryData.map((item, idx) => {
    // Spotlight 1: Juara 1 Nasional Kemendikdasmen
    if (idx === 0 || item.id === 'juara-1-nasional' || item.id === 'spotlight-1') {
      return {
        ...item,
        id: item.id || 'spotlight-1',
        title: championshipTitle || item.title,
        badge: item.badge || 'JUARA 1 NASIONAL',
        badgeColor: item.badgeColor || 'bg-amber-400 text-slate-950',
        prizeText: matchingRobotAch?.certificateInfo || item.prizeText || 'Hadiah Pembinaan Rp 5.000.000,- & Medali Emas',
        location: item.location || 'Gedung Kemendikdasmen / Kemendikbudristek RI, Jakarta',
        bannerText: item.bannerText || 'PENDIDIKAN BERMUTU UNTUK SEMUA — KEMENDIKDASMEN',
        description: item.description || 'Tim Robotik SMKN 1 Jabon (Tim Javostic) mengalungkan medali emas dan menerima penghargaan simbolis Rp 5.000.000,- atas keberhasilan menjuarai kompetisi Autonomous Mobile Robotics tingkat Nasional.',
        teamMembers: robotMembers,
        mentors: robotMentors,
        photoUrl: championshipPhotoUrl || item.photoUrl
      };
    }
    // Spotlight 2: Pelepasan Kontingen Jatim
    if (idx === 1 || item.id === 'pelepasan-gubernur-jatim' || item.id === 'spotlight-2') {
      return {
        ...item,
        id: item.id || 'spotlight-2',
        title: item.title || 'Pelepasan & Pembekalan Kontingen LKS Nasional Jawa Timur Bersama Gubernur Jatim',
        badge: item.badge || 'KONTINGEN LKS NASIONAL JATIM',
        badgeColor: item.badgeColor || 'bg-emerald-500 text-white',
        prizeText: item.prizeText || 'Representasi Resmi Vokasi SMK Jawa Timur',
        location: item.location || 'Gedung Pertemuan / BPSDM Jawa Timur, Surabaya',
        bannerText: item.bannerText || 'PELEPASAN DAN PEMBEKALAN PESERTA LOMBA KOMPETENSI SISWA (LKS) TINGKAT NASIONAL',
        description: item.description || 'Foto bersama kontingen LKS Nasional Jawa Timur bersama Gubernur Jawa Timur Ibu Dra. Hj. Khofifah Indar Parawansa, M.Si. serta jajaran Kepala Dinas Pendidikan Provinsi Jawa Timur.',
        teamMembers: contingentMembers,
        mentors: contingentMentors,
        photoUrl: contingentPhotoUrl || item.photoUrl
      };
    }
    // Any other photo uploaded by user or default
    return {
      ...item,
      id: item.id || `spotlight-${idx + 1}`,
      badgeColor: item.badgeColor || 'bg-blue-600 text-white',
      location: item.location || 'Laboratorium Otomasi & Robotika TEI',
      prizeText: item.prizeText || 'Dokumentasi Riset & Kompetisi Robotika'
    };
  });

  // Action: Open Edit for specific photo
  const handleOpenEditPhoto = (photo: RoboticsPhotoItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setEditingPhoto(photo);
    setEditPhotoUrl(photo.photoUrl || '');
    setEditPhotoTitle(photo.title || '');
    setEditPhotoBadge(photo.badge || 'DOKUMENTASI PRESTASI');
    setEditPhotoLocation(photo.location || 'SMKN 1 Jabon');
    setEditPhotoDescription(photo.description || '');
  };

  // Action: Save Edited photo
  const handleSaveEditedPhoto = () => {
    if (!editingPhoto) return;
    updateSpotlightGalleryPhoto(editingPhoto.id, {
      title: editPhotoTitle,
      badge: editPhotoBadge,
      location: editPhotoLocation,
      description: editPhotoDescription,
      photoUrl: editPhotoUrl
    });
    // If it's the first photo, also sync roboticsChampionshipUrl
    if (editingPhoto.id === photos[0]?.id || editingPhoto.id === 'juara-1-nasional' || editingPhoto.id === 'spotlight-1') {
      updateSpotlightPhoto('roboticsChampionshipUrl', editPhotoUrl);
    }
    // If it's the second photo, also sync contingentJatimUrl
    if (editingPhoto.id === photos[1]?.id || editingPhoto.id === 'pelepasan-gubernur-jatim' || editingPhoto.id === 'spotlight-2') {
      updateSpotlightPhoto('contingentJatimUrl', editPhotoUrl);
    }
    setEditingPhoto(null);
    if (selectedPhoto && selectedPhoto.id === editingPhoto.id) {
      setSelectedPhoto({
        ...selectedPhoto,
        title: editPhotoTitle,
        badge: editPhotoBadge,
        location: editPhotoLocation,
        description: editPhotoDescription,
        photoUrl: editPhotoUrl
      });
    }
  };

  // Action: Delete photo
  const handleDeleteGalleryPhoto = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (window.confirm('Hapus foto dokumentasi ini dari galeri?')) {
      deleteSpotlightGalleryPhoto(id);
      if (selectedPhoto && selectedPhoto.id === id) {
        setSelectedPhoto(null);
      }
    }
  };

  // Action: Batch upload multiple photos
  const handleSaveBatchPhotos = (items: MultiUploadItem[]) => {
    addMultipleSpotlightPhotos(items.map((item, idx) => ({
      title: item.title || `Dokumentasi Prestasi #${photos.length + idx + 1}`,
      badge: item.badge || 'DOKUMENTASI PRESTASI',
      badgeColor: 'bg-amber-400 text-slate-950',
      location: item.location || 'SMKN 1 Jabon',
      description: item.description || 'Dokumentasi kegiatan dan capaian kejuaraan robotika TEI SMKN 1 Jabon.',
      photoUrl: item.url
    })));
    setIsBatchUploadOpen(false);
  };

  // Action: Add 1 single photo
  const handleSaveSinglePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSinglePhoto.url) {
      alert('Pilih file gambar atau masukkan URL gambar terlebih dahulu.');
      return;
    }
    addSpotlightPhoto({
      title: newSinglePhoto.title || `Dokumentasi Prestasi #${photos.length + 1}`,
      badge: newSinglePhoto.badge || 'DOKUMENTASI PRESTASI',
      badgeColor: 'bg-amber-400 text-slate-950',
      location: newSinglePhoto.location || 'SMKN 1 Jabon',
      description: newSinglePhoto.description || 'Dokumentasi prestasi robotika TEI SMKN 1 Jabon.',
      photoUrl: newSinglePhoto.url,
      teamMembers: robotMembers,
      mentors: robotMentors
    });
    setNewSinglePhoto({ title: '', badge: 'DOKUMENTASI PRESTASI', location: 'SMKN 1 Jabon', description: '', url: '' });
    setIsAddSinglePhotoOpen(false);
  };

  // Quick PIN login helper
  const handleQuickPinLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await loginAdmin('admin', pinInput)) {
      setLoginPromptOpen(false);
      setPinInput('');
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  return (
    <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-blue-800/50 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header Banner */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-blue-800/60 pb-6 mb-8">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Dokumentasi Prestasi Anak Robotik TEI</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Prestasi Juara 1 Robotik & Kontingen LKS Nasional
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            Kebanggaan SMK Negeri 1 Jabon menorehkan prestasi puncak di tingkat Nasional dalam kompetisi LKS Autonomous Mobile Robotics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center">
            <div className="text-xl font-black text-amber-400">JUARA 1</div>
            <div className="text-[10px] uppercase font-bold text-slate-300">Tingkat Nasional</div>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center">
            <div className="text-xl font-black text-emerald-400">LKS DIKMEN</div>
            <div className="text-[10px] uppercase font-bold text-slate-300">Kemendikdasmen</div>
          </div>
        </div>
      </div>

      {/* 2 Main Featured Cards */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Card 1: Juara 1 di Kemendikdasmen */}
        <div className="bg-slate-900/80 rounded-2xl border border-slate-700/80 overflow-hidden hover:border-amber-400/60 transition group flex flex-col justify-between">
          <div>
            {/* Visual Graphic or Real Uploaded Photo */}
            <div className="relative h-72 sm:h-80 overflow-hidden bg-slate-950">
              {championshipPhotoUrl ? (
                <div className="w-full h-full relative group/img">
                  <img
                    src={championshipPhotoUrl}
                    alt="Penerimaan Hadiah Juara 1 Robotika di Depan Patung Ganesha Kemendikdasmen"
                    className="w-full h-full object-cover group-hover/img:scale-105 transition duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&auto=format&fit=crop&q=80';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30 pointer-events-none" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black tracking-wider uppercase shadow">
                    Foto Dokumentasi Asli
                  </div>
                </div>
              ) : (
                <RoboticsChampionshipPhoto className="w-full h-full" />
              )}

              {/* Action Buttons on Photo */}
              <div className="absolute top-3 right-3 flex items-center gap-2">
                {isAdminLoggedIn && (
                  <button
                    type="button"
                    onClick={() => handleOpenUploadModal('robotics')}
                    className="px-3 py-1.5 rounded-lg bg-slate-950/85 hover:bg-amber-400 hover:text-slate-950 text-amber-300 text-xs font-bold flex items-center gap-1.5 shadow border border-amber-400/40 backdrop-blur-sm transition"
                    title="Upload atau ganti foto penerimaan piala / patung Ganesha (Khusus Admin)"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>{championshipPhotoUrl ? 'Ganti Foto' : 'Upload Foto'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(photos[0])}
                  className="px-3 py-1.5 rounded-lg bg-slate-950/80 hover:bg-blue-600 text-white text-xs font-bold flex items-center gap-1.5 shadow border border-white/20 backdrop-blur-sm transition"
                  title="Perbesar Pratinjau Foto"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Perbesar</span>
                </button>
              </div>
            </div>

            {/* Body Info */}
            <div className="p-5 space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-[11px] font-extrabold bg-amber-400 text-slate-950">
                  JUARA 1 NASIONAL
                </span>
                <span className="text-xs text-slate-400">LKS Dikmen 2026</span>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition">
                {championshipTitle}
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed">
                Tim Robotik SMKN 1 Jabon (Tim Javostic) mengalungkan medali emas dan menerima penghargaan simbolis Rp 5.000.000,- atas keberhasilan menjuarai kompetisi Autonomous Mobile Robotics tingkat Nasional.
              </p>

              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1 text-xs text-slate-300">
                <div className="flex items-center gap-1.5 text-amber-300 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Anggota Tim: {robotMembers.join(', ')}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-rose-400" />
                  <span>Gedung Kemendikdasmen / Kemendikbudristek RI, Jakarta</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 pt-0 flex gap-2">
            <button
              onClick={() => setSelectedPhoto(photos[0])}
              className="flex-1 py-2.5 rounded-xl bg-blue-600/30 hover:bg-blue-600 text-blue-200 hover:text-white border border-blue-500/40 text-xs font-bold flex items-center justify-center gap-2 transition"
            >
              <span>Lihat Dokumentasi & Roster</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            {isAdminLoggedIn && (
              <>
                <button
                  type="button"
                  onClick={() => handleOpenEditMentorsModal('robotics')}
                  className="px-3.5 py-2.5 rounded-xl bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/40 text-xs font-bold flex items-center justify-center gap-1.5 transition"
                  title="Edit Pembimbing & Peserta Robotika (Khusus Admin)"
                >
                  <Edit3 className="w-4 h-4" />
                  <span className="hidden sm:inline">Edit Pembimbing</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenUploadModal('robotics')}
                  className="px-3.5 py-2.5 rounded-xl bg-amber-400/20 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-400/40 text-xs font-bold flex items-center justify-center gap-1.5 transition"
                  title="Upload foto Juara 1 Robotika (Khusus Admin)"
                >
                  <Camera className="w-4 h-4" />
                  <span className="hidden sm:inline">Ganti Foto</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Card 2: Pelepasan Bersama Gubernur Khofifah */}
        <div className="bg-slate-900/80 rounded-2xl border border-slate-700/80 overflow-hidden hover:border-emerald-400/60 transition group flex flex-col justify-between">
          <div>
            {/* Visual Graphic or Real Uploaded Photo */}
            <div className="relative h-72 sm:h-80 overflow-hidden bg-slate-950">
              {contingentPhotoUrl ? (
                <div className="w-full h-full relative group/img">
                  <img
                    src={contingentPhotoUrl}
                    alt="Pelepasan Kontingen LKS Nasional Bersama Gubernur Jawa Timur"
                    className="w-full h-full object-cover group-hover/img:scale-105 transition duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30 pointer-events-none" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-black tracking-wider uppercase shadow">
                    Foto Dokumentasi Asli
                  </div>
                </div>
              ) : (
                <RoboticsContingentPhoto className="w-full h-full" />
              )}

              {/* Action Buttons on Photo */}
              <div className="absolute top-3 right-3 flex items-center gap-2">
                {isAdminLoggedIn && (
                  <button
                    type="button"
                    onClick={() => handleOpenUploadModal('contingent')}
                    className="px-3 py-1.5 rounded-lg bg-slate-950/85 hover:bg-emerald-500 hover:text-white text-emerald-300 text-xs font-bold flex items-center gap-1.5 shadow border border-emerald-400/40 backdrop-blur-sm transition"
                    title="Upload atau ganti foto pelepasan kontingen LKS (Khusus Admin)"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>{contingentPhotoUrl ? 'Ganti Foto' : 'Upload Foto'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(photos[1])}
                  className="px-3 py-1.5 rounded-lg bg-slate-950/80 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 shadow border border-white/20 backdrop-blur-sm transition"
                  title="Perbesar Pratinjau Foto"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Perbesar</span>
                </button>
              </div>
            </div>

            {/* Body Info */}
            <div className="p-5 space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-[11px] font-extrabold bg-emerald-500 text-white">
                  KONTINGEN RESMI JATIM
                </span>
                <span className="text-xs text-slate-400">Pelepasan LKS Nasional</span>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition">
                Pelepasan Kontingen LKS Nasional Bersama Gubernur Jawa Timur
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed">
                Siswa dan guru pembina bidang Mobile Robotics SMKN 1 Jabon mengenakan jaket kebesaran hijau-putih kontingen Jawa Timur diapit oleh Gubernur Ibu Khofifah dan pimpinan Dinas Pendidikan Jatim sebelum bertanding.
              </p>

              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1 text-xs text-slate-300">
                <div className="flex items-center gap-1.5 text-emerald-300 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Dihadiri: Gubernur Jatim & Kepala Dinas Pendidikan Prov. Jatim</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-amber-400" />
                  <span>Surabaya, Jawa Timur</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 pt-0 flex gap-2">
            <button
              onClick={() => setSelectedPhoto(photos[1])}
              className="flex-1 py-2.5 rounded-xl bg-emerald-600/30 hover:bg-emerald-600 text-emerald-200 hover:text-white border border-emerald-500/40 text-xs font-bold flex items-center justify-center gap-2 transition"
            >
              <span>Lihat Rincian Kontingen Jatim</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            {isAdminLoggedIn && (
              <>
                <button
                  type="button"
                  onClick={() => handleOpenEditMentorsModal('contingent')}
                  className="px-3.5 py-2.5 rounded-xl bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/40 text-xs font-bold flex items-center justify-center gap-1.5 transition"
                  title="Edit Pembimbing & Peserta Kontingen (Khusus Admin)"
                >
                  <Edit3 className="w-4 h-4" />
                  <span className="hidden sm:inline">Edit Pembimbing</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenUploadModal('contingent')}
                  className="px-3.5 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-white border border-emerald-500/40 text-xs font-bold flex items-center justify-center gap-1.5 transition"
                  title="Upload foto pelepasan kontingen (Khusus Admin)"
                >
                  <Camera className="w-4 h-4" />
                  <span className="hidden sm:inline">Ganti Foto</span>
                </button>
              </>
            )}
          </div>
        </div>

      </div>

      {/* Galeri Dokumentasi Foto Prestasi & Robotika LKS */}
      <div className="relative z-10 mt-8 pt-8 border-t border-blue-800/60 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h3 className="text-lg font-bold text-white">
                Galeri Dokumentasi Foto Prestasi & Kontingen Robotika
              </h3>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Dokumentasi visual lengkap capaian kejuaraan, pengujian di arena lomba, wiring otomasi, hingga pelepasan kontingen.
            </p>
          </div>

          {/* Badge Jumlah Foto Tersedia */}
          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1.5 rounded-full bg-blue-900/80 border border-blue-600/50 text-xs text-blue-200 font-bold shadow">
              {photos.length} Foto Dokumentasi
            </span>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((item, idx) => (
            <div
              key={item.id || idx}
              onClick={() => setSelectedPhoto(item)}
              className="bg-slate-900/90 rounded-2xl border border-slate-700/80 hover:border-amber-400/70 transition duration-300 overflow-hidden group flex flex-col justify-between cursor-pointer shadow-md hover:shadow-xl hover:translate-y-[-2px] relative"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-950">
                  {item.photoUrl ? (
                    <img
                      src={item.photoUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&auto=format&fit=crop&q=80';
                      }}
                    />
                  ) : item.id === 'juara-1-nasional' || idx === 0 ? (
                    <RoboticsChampionshipPhoto className="w-full h-full" />
                  ) : item.id === 'pelepasan-gubernur-jatim' || idx === 1 ? (
                    <RoboticsContingentPhoto className="w-full h-full" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-slate-500">
                      <Camera className="w-8 h-8 text-slate-600 mb-1" />
                      <span className="text-[11px]">Foto Belum Diunggah</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-black/20 pointer-events-none" />
                  
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-slate-950/80 text-white text-[10px] font-black border border-white/20">
                      #{idx + 1}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-wider shadow ${item.badgeColor || 'bg-amber-400 text-slate-950'}`}>
                      {item.badge}
                    </span>
                  </div>

                  {/* Top Right Buttons on Card */}
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                    <div className="p-1.5 rounded-lg bg-slate-950/70 text-white group-hover:bg-blue-600 transition shadow">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  <div className="absolute bottom-2 left-3 right-3 text-[11px] text-amber-300 font-semibold flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-rose-400 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition line-clamp-2 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0 flex items-center justify-between border-t border-slate-800/80 mt-2 text-xs">
                <span className="text-slate-400 text-[11px]">
                  Dokumentasi #{idx + 1}
                </span>
                <span className="text-amber-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition text-[11px]">
                  <span>Lihat Foto Penuh</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Popup Preview */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-8 text-white shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold mb-2 ${selectedPhoto.badgeColor}`}>
                  {selectedPhoto.badge}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {selectedPhoto.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>{selectedPhoto.location}</span>
                </p>
              </div>
              <button
                onClick={() => setSelectedPhoto(null)}
                className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Banner recreation */}
            {selectedPhoto.bannerText && (
              <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-700/60 text-center">
                <span className="text-xs font-black tracking-widest text-amber-300 uppercase">
                  {selectedPhoto.bannerText}
                </span>
              </div>
            )}

            {/* Visual Photo Rendering (Real photo or illustration) */}
            <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-950 relative">
              {selectedPhoto.photoUrl ? (
                <div className="relative group">
                  <img
                    src={selectedPhoto.photoUrl}
                    alt={selectedPhoto.title}
                    className="w-full max-h-[60vh] object-contain mx-auto"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&auto=format&fit=crop&q=80';
                    }}
                  />
                </div>
              ) : selectedPhoto.id === 'juara-1-nasional' ? (
                <RoboticsChampionshipPhoto className="w-full h-72 sm:h-80" />
              ) : selectedPhoto.id === 'pelepasan-gubernur-jatim' ? (
                <RoboticsContingentPhoto className="w-full h-72 sm:h-80" />
              ) : (
                <div className="w-full h-72 sm:h-80 flex flex-col items-center justify-center bg-slate-900 text-slate-400 p-6 text-center space-y-2">
                  <Trophy className="w-12 h-12 text-amber-400" />
                  <p className="text-sm font-bold text-white">{selectedPhoto.title}</p>
                </div>
              )}
            </div>

            {/* Prize & Status Pill */}
            {selectedPhoto.prizeText && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 via-blue-500/20 to-emerald-500/20 border border-white/20 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-lg">
                    🏆
                  </div>
                  <div>
                    <div className="text-xs text-slate-300 font-medium">Predikat & Keterangan:</div>
                    <div className="text-sm font-bold text-amber-300">{selectedPhoto.prizeText}</div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold">
                  SMK Negeri 1 Jabon
                </span>
              </div>
            )}

            {/* Description */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Deskripsi Dokumentasi</h4>
              <p className="text-sm text-slate-200 leading-relaxed bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
                {selectedPhoto.description}
              </p>
            </div>

            {/* Team and Mentors Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-amber-300 flex items-center gap-1.5">
                    <Users className="w-4 h-4" />
                    <span>Siswa / Peserta:</span>
                  </h5>
                  {isAdminLoggedIn && (selectedPhoto.id === 'juara-1-nasional' || selectedPhoto.id === 'pelepasan-gubernur-jatim' || selectedPhoto.id === 'spotlight-1' || selectedPhoto.id === 'spotlight-2') && (
                    <button
                      type="button"
                      onClick={() => handleOpenEditMentorsModal((selectedPhoto.id === 'juara-1-nasional' || selectedPhoto.id === 'spotlight-1') ? 'robotics' : 'contingent')}
                      className="text-[11px] font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1 hover:underline"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit Siswa</span>
                    </button>
                  )}
                </div>
                <ul className="space-y-1 text-slate-300">
                  {(selectedPhoto.teamMembers && selectedPhoto.teamMembers.length > 0
                    ? selectedPhoto.teamMembers
                    : robotMembers
                  ).map((m, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-emerald-300 flex items-center gap-1.5">
                    <Award className="w-4 h-4" />
                    <span>Pembimbing & Pimpinan:</span>
                  </h5>
                  {isAdminLoggedIn && (selectedPhoto.id === 'juara-1-nasional' || selectedPhoto.id === 'pelepasan-gubernur-jatim' || selectedPhoto.id === 'spotlight-1' || selectedPhoto.id === 'spotlight-2') && (
                    <button
                      type="button"
                      onClick={() => handleOpenEditMentorsModal((selectedPhoto.id === 'juara-1-nasional' || selectedPhoto.id === 'spotlight-1') ? 'robotics' : 'contingent')}
                      className="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 hover:underline"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit Pembimbing</span>
                    </button>
                  )}
                </div>
                <ul className="space-y-1 text-slate-300">
                  {(selectedPhoto.mentors && selectedPhoto.mentors.length > 0
                    ? selectedPhoto.mentors
                    : robotMentors
                  ).map((mentor, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      <span>{mentor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Buttons in Modal */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              {isAdminLoggedIn ? (
                <>
                  {(selectedPhoto.id === 'juara-1-nasional' || selectedPhoto.id === 'spotlight-1' || selectedPhoto.id === 'pelepasan-gubernur-jatim' || selectedPhoto.id === 'spotlight-2') && (
                    <button
                      onClick={() => {
                        const target = (selectedPhoto.id === 'juara-1-nasional' || selectedPhoto.id === 'spotlight-1') ? 'robotics' : 'contingent';
                        handleOpenEditMentorsModal(target);
                      }}
                      className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>Edit Pembimbing</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      handleOpenEditPhoto(selectedPhoto);
                    }}
                    className="py-3 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition shadow"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Upload / Ganti Foto Ini</span>
                  </button>

                  {photos.length > 2 && (
                    <button
                      onClick={() => handleDeleteGalleryPhoto(selectedPhoto.id)}
                      className="py-3 px-4 rounded-xl bg-rose-600/80 hover:bg-rose-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Hapus Foto</span>
                    </button>
                  )}
                </>
              ) : (
                <button
                  onClick={() => setLoginPromptOpen(true)}
                  className="py-3 px-5 rounded-xl bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-amber-300 font-bold text-xs flex items-center justify-center gap-2 transition shadow border border-amber-400/30"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>Mode Admin: Login Cepat untuk Ganti Foto</span>
                </button>
              )}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition"
              >
                Tutup Pratinjau
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Modal Edit Pembimbing & Peserta (Khusus Admin) */}
      {isAdminLoggedIn && editMentorsTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-3xl p-6 text-slate-800 shadow-2xl space-y-5 animate-scaleUp">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className={`p-2.5 rounded-xl text-white font-bold ${editMentorsTarget === 'robotics' ? 'bg-amber-500' : 'bg-emerald-600'}`}>
                  <Edit3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {editMentorsTarget === 'robotics'
                      ? 'Edit Pembimbing & Peserta Juara 1 Robotika'
                      : 'Edit Pembimbing & Delegasi Kontingen Jatim'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Atur nama guru pembimbing/pembina dan siswa yang tampil pada dokumentasi resmi.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setEditMentorsTarget(null)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Inputs */}
            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-800 mb-1 flex items-center justify-between">
                  <span>Daftar Guru Pembina / Pembimbing & Pimpinan:</span>
                  <span className="text-[11px] text-emerald-600 font-normal">Satu nama per baris</span>
                </label>
                <textarea
                  rows={4}
                  value={tempMentorsText}
                  onChange={(e) => setTempMentorsText(e.target.value)}
                  placeholder="Contoh:&#10;Drs. Bambang Hariyanto, S.T., M.Pd. (Kepala Jurusan TEI)&#10;Abdul Aziz, S.T. (Instruktur & Pembina Robotika)&#10;Drs. H. Abdul Rofiq, M.M. (Kepala SMKN 1 Jabon)"
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-800"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1 flex items-center justify-between">
                  <span>Daftar Siswa / Peserta:</span>
                  <span className="text-[11px] text-amber-600 font-normal">Satu nama per baris</span>
                </label>
                <textarea
                  rows={3}
                  value={tempMembersText}
                  onChange={(e) => setTempMembersText(e.target.value)}
                  placeholder="Contoh:&#10;Moch. Argaputra Almu'min&#10;Sofyan Salim Al-Hudri"
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-800"
                />
              </div>

              <div className="p-3 bg-blue-50/80 rounded-xl border border-blue-200 text-blue-900 text-[11px] leading-relaxed">
                💡 <strong>Tips:</strong> Perubahan akan langsung otomatis disinkronkan ke kartu spotlight robotika di Beranda, kartu prestasi, dan database.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditMentorsTarget(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleSaveMentors}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 transition shadow-md"
              >
                <Check className="w-4 h-4" />
                <span>Simpan Perubahan Pembimbing & Peserta</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Instant Upload Modal for Spotlight Photos (Khusus Admin) */}
      {isAdminLoggedIn && uploadModalTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-3xl p-6 text-slate-800 shadow-2xl space-y-5 animate-scaleUp">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className={`p-2.5 rounded-xl text-white font-bold ${uploadModalTarget === 'robotics' ? 'bg-amber-500' : 'bg-emerald-600'}`}>
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {uploadModalTarget === 'robotics'
                      ? 'Upload Foto Juara 1 Robotika Nasional'
                      : 'Upload Foto Pelepasan Kontingen LKS Jatim'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {uploadModalTarget === 'robotics'
                      ? 'Dokumentasi penyerahan piala / medali di depan patung Ganesha Kemendikdasmen'
                      : 'Dokumentasi pelepasan kontingen bersama Ibu Khofifah (Gubernur Jatim)'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setUploadModalTarget(null)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Uploader Component */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <ImageUploader
                value={tempPhotoUrl}
                onChange={(val) => setTempPhotoUrl(val)}
                label="Pilih File Foto Dokumentasi Asli (HP/Laptop atau URL)"
                placeholder="https://... atau klik Upload File dari HP/Laptop"
                helpText="Foto yang diunggah akan langsung tampil di kartu spotlight Juara Robotik di Beranda & Halaman Prestasi."
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setUploadModalTarget(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleSaveUploadedPhoto}
                className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-2 transition shadow-md"
              >
                <Check className="w-4 h-4" />
                <span>Simpan & Terapkan Foto</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Modal Upload Banyak Foto Sekaligus (Batch Uploader - Khusus Admin) */}
      {isAdminLoggedIn && isBatchUploadOpen && (
        <MultiImageUploader
          onSaveBatch={handleSaveBatchPhotos}
          onCancel={() => setIsBatchUploadOpen(false)}
          defaultCategory="Dokumentasi Robotika & Prestasi"
        />
      )}

      {/* Modal Tambah 1 Foto Dokumentasi (Khusus Admin) */}
      {isAdminLoggedIn && isAddSinglePhotoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-3xl p-6 text-slate-800 shadow-2xl space-y-4 animate-scaleUp">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-blue-600 text-white font-bold">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Tambah 1 Foto Dokumentasi</h3>
                  <p className="text-xs text-slate-500">Unggah foto kegiatan atau prestasi baru ke galeri</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAddSinglePhotoOpen(false)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSinglePhoto} className="space-y-3.5 text-xs">
              <ImageUploader
                value={newSinglePhoto.url}
                onChange={(val) => setNewSinglePhoto(prev => ({ ...prev, url: val }))}
                label="Pilih / Upload File Foto (dari HP/Laptop)"
                placeholder="https://... atau klik Upload File"
                helpText="Kompresi otomatis resolusi hingga < 1MB untuk performa cepat."
              />

              <div>
                <label className="block font-bold text-slate-700 mb-1">Judul Foto / Kegiatan:</label>
                <input
                  type="text"
                  required
                  value={newSinglePhoto.title}
                  onChange={(e) => setNewSinglePhoto(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Contoh: Perakitan Modul Otomasi Robotika"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kategori / Badge:</label>
                  <input
                    type="text"
                    value={newSinglePhoto.badge}
                    onChange={(e) => setNewSinglePhoto(prev => ({ ...prev, badge: e.target.value }))}
                    placeholder="DOKUMENTASI PRESTASI"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Lokasi:</label>
                  <input
                    type="text"
                    value={newSinglePhoto.location}
                    onChange={(e) => setNewSinglePhoto(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="SMKN 1 Jabon"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Deskripsi Singkat:</label>
                <textarea
                  rows={2}
                  value={newSinglePhoto.description}
                  onChange={(e) => setNewSinglePhoto(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Ceritakan momen kegiatan atau prestasi yang ada di foto..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddSinglePhotoOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center gap-1.5 shadow"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan ke Galeri</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Edit / Ganti Foto Spesifik */}
      {editingPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-3xl p-6 text-slate-800 shadow-2xl space-y-4 animate-scaleUp">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-500 text-slate-950 font-bold">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Ganti Foto & Edit Info Dokumentasi</h3>
                  <p className="text-xs text-slate-500">Perbarui file foto atau informasi untuk kartu ini saja</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingPhoto(null)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <ImageUploader
                value={editPhotoUrl}
                onChange={(val) => setEditPhotoUrl(val)}
                label="Ganti File Foto (dari HP/Laptop atau URL):"
                placeholder="https://... atau klik Upload File"
                helpText="Foto baru akan langsung menggantikan foto ini di galeri tanpa mengubah foto lainnya."
              />

              <div>
                <label className="block font-bold text-slate-700 mb-1">Judul Dokumentasi:</label>
                <input
                  type="text"
                  value={editPhotoTitle}
                  onChange={(e) => setEditPhotoTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kategori / Badge:</label>
                  <input
                    type="text"
                    value={editPhotoBadge}
                    onChange={(e) => setEditPhotoBadge(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Lokasi:</label>
                  <input
                    type="text"
                    value={editPhotoLocation}
                    onChange={(e) => setEditPhotoLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Deskripsi:</label>
                <textarea
                  rows={2}
                  value={editPhotoDescription}
                  onChange={(e) => setEditPhotoDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingPhoto(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleSaveEditedPhoto}
                  className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold flex items-center gap-1.5 shadow"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Quick PIN Login untuk Pengelolaan Galeri */}
      {loginPromptOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-sm bg-white border border-slate-200 rounded-3xl p-6 text-slate-800 shadow-2xl space-y-4 animate-scaleUp">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-blue-900 text-white">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Akses Admin Galeri</h3>
                  <p className="text-xs text-slate-500">Masukkan PIN Admin untuk mengelola foto</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => { setLoginPromptOpen(false); setPinError(false); }}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleQuickPinLogin} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  PIN / Password Admin:
                </label>
                <input
                  type="password"
                  autoFocus
                  required
                  value={pinInput}
                  onChange={(e) => { setPinInput(e.target.value); setPinError(false); }}
                  placeholder="password admin yang dikonfigurasi di server"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:border-blue-900 focus:outline-none"
                />
                {pinError && (
                  <p className="text-[11px] text-rose-600 font-semibold mt-1">
                    PIN salah. Gunakan PIN: password admin
                  </p>
                )}
              </div>

              <div className="p-2.5 bg-blue-50 rounded-xl text-[11px] text-blue-900">
                Gunakan sandi default: <strong>password admin</strong> atau <strong>password admin</strong>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => { setLoginPromptOpen(false); setPinError(false); }}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold shadow"
                >
                  Masuk & Buka Akses
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
};


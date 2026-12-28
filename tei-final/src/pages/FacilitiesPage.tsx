import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Facility } from '../types';
import { ImageUploader } from '../components/ImageUploader';
import { 
  Cpu, 
  Wrench, 
  Maximize2, 
  CheckCircle2, 
  ShieldAlert, 
  Users, 
  Sparkles,
  Search,
  Filter,
  Layers,
  X,
  Camera,
  Edit3,
  Check,
  Lock,
  Upload,
  AlertCircle,
  Save,
  Image as ImageIcon,
  Plus,
  Trash2
} from 'lucide-react';

const DEFAULT_FACILITY_FALLBACK = "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&auto=format&fit=crop&q=80";

const FACILITY_PRESETS = [
  {
    title: 'Trainer PLC & Otomasi Industri',
    url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80',
    desc: 'Ruang meja kerja trainer PLC Omron / Siemens & modular conveyor'
  },
  {
    title: 'Bengkel Fabrikasi PCB & Solder',
    url: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&auto=format&fit=crop&q=80',
    desc: 'Stasiun solder temperatur terkontrol, osiloskop & PCB router'
  },
  {
    title: 'Sistem Pneumatik & Hidrolik Festo',
    url: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&auto=format&fit=crop&q=80',
    desc: 'Dual-sided trainer elektropneumatik, kompresor & sistem fluida'
  },
  {
    title: 'Lab IoT & Robotika Cerdas',
    url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80',
    desc: 'Arena uji mobile robotics, 3D printing & kit sensor ESP32'
  },
  {
    title: 'Lab Komputer CAD & Desain Sirkuit',
    url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    desc: 'PC workstation desain Altium Designer, Eagle CAD & simulator TIA Portal'
  },
  {
    title: 'Mesin Industri & Mekatronika',
    url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80',
    desc: 'Perakitan komponen elektromekanik & sensor industri terintegrasi'
  }
];

export const FacilitiesPage: React.FC = () => {
  const { facilities, addFacility, updateFacility, deleteFacility, updateFacilityPhoto, isAdminLoggedIn, loginAdmin } = useData();
  const [selectedCategory, setSelectedCategory] = useState<string>('semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Modals state
  const [activeModalFac, setActiveModalFac] = useState<Facility | null>(null);
  const [uploadingFac, setUploadingFac] = useState<Facility | null>(null);
  const [tempPhotoUrl, setTempPhotoUrl] = useState<string>('');
  const [editingFac, setEditingFac] = useState<Facility | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState<boolean>(false);

  // Edit/Create form state
  const [editForm, setEditForm] = useState({
    name: '',
    category: 'plc' as Facility['category'],
    roomNumber: '',
    capacity: '',
    description: '',
    equipmentText: '',
    specificationsText: '',
    imageUrl: ''
  });

  // Admin Quick Auth state
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authPassword, setAuthPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [pendingAction, setPendingAction] = useState<{ type: 'upload' | 'edit' | 'create'; fac?: Facility } | null>(null);

  // Success Toast state
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const categories = [
    { id: 'semua', label: 'Semua Bengkel & Lab' },
    { id: 'plc', label: 'Lab PLC & Otomasi' },
    { id: 'elektronika', label: 'Bengkel PCB & Solder' },
    { id: 'pneumatik', label: 'Lab Pneumatik Festo' },
    { id: 'robotika', label: 'Lab IoT & Robotika' },
    { id: 'cad', label: 'Lab Komputer CAD' },
  ];

  const filteredFacilities = facilities.filter(fac => {
    const matchesCategory = selectedCategory === 'semua' || fac.category === selectedCategory;
    const matchesSearch = fac.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          fac.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          fac.equipment.some(e => e.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Open Create Facility Modal
  const handleOpenCreateModal = () => {
    if (!isAdminLoggedIn) {
      setPendingAction({ type: 'create' });
      setAuthModalOpen(true);
      return;
    }
    setEditForm({
      name: '',
      category: 'plc',
      roomNumber: '',
      capacity: '36 Siswa',
      description: '',
      equipmentText: '',
      specificationsText: '',
      imageUrl: ''
    });
    setIsCreateOpen(true);
  };

  // Save New Facility
  const handleSaveCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editForm.name.trim()) {
      alert('Nama bengkel / laboratorium wajib diisi.');
      return;
    }

    const parsedEquipment = editForm.equipmentText
      .split(/[\n,;]/)
      .map(s => s.trim())
      .filter(Boolean);

    const parsedSpecs = editForm.specificationsText
      .split(/[\n,;]/)
      .map(s => s.trim())
      .filter(Boolean);

    addFacility({
      name: editForm.name.trim(),
      category: editForm.category,
      roomNumber: editForm.roomNumber.trim() || 'Gedung Kejuruan TEI',
      capacity: editForm.capacity.trim() || '36 Siswa',
      description: editForm.description.trim() || 'Fasilitas pembelajaran vokasi elektronika industri.',
      equipment: parsedEquipment.length > 0 ? parsedEquipment : ['Modul Praktikum Berstandar Industri', 'Alat Ukur Digital'],
      specifications: parsedSpecs.length > 0 ? parsedSpecs : ['Tegangan Kerja 220V AC / 24V DC', 'Dilengkapi Pemutus Daya ELCB'],
      safetyRules: ['Wajib Mengenakan Wearpack & Sepatu Safety', 'Mematuhi SOP Operasional Alat'],
      imageUrl: editForm.imageUrl.trim() || DEFAULT_FACILITY_FALLBACK
    });

    showToast(`Bengkel / Lab "${editForm.name}" berhasil ditambahkan!`);
    setIsCreateOpen(false);
  };

  // Delete Facility
  const handleDeleteFacility = (fac: Facility, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isAdminLoggedIn) {
      setAuthModalOpen(true);
      return;
    }
    if (window.confirm(`Apakah Anda yakin ingin menghapus bengkel/fasilitas "${fac.name}" (${fac.roomNumber})?`)) {
      deleteFacility(fac.id);
      if (activeModalFac?.id === fac.id) {
        setActiveModalFac(null);
      }
      showToast(`Fasilitas "${fac.name}" telah dihapus.`);
    }
  };

  // Open Upload Photo Modal
  const handleOpenUploadModal = (fac: Facility) => {
    if (!isAdminLoggedIn) {
      setPendingAction({ type: 'upload', fac });
      setAuthModalOpen(true);
      return;
    }
    setUploadingFac(fac);
    setTempPhotoUrl(fac.imageUrl || DEFAULT_FACILITY_FALLBACK);
  };

  // Save Uploaded Photo
  const handleSavePhoto = () => {
    if (!uploadingFac) return;
    const finalUrl = tempPhotoUrl.trim() || DEFAULT_FACILITY_FALLBACK;
    updateFacilityPhoto(uploadingFac.id, finalUrl);
    
    // Also sync with active modal if open
    if (activeModalFac && activeModalFac.id === uploadingFac.id) {
      setActiveModalFac({ ...activeModalFac, imageUrl: finalUrl });
    }

    showToast(`Foto untuk "${uploadingFac.name}" berhasil disimpan!`);
    setUploadingFac(null);
  };

  // Open Full Edit Modal
  const handleOpenEditModal = (fac: Facility) => {
    if (!isAdminLoggedIn) {
      setPendingAction({ type: 'edit', fac });
      setAuthModalOpen(true);
      return;
    }
    setEditingFac(fac);
    setEditForm({
      name: fac.name,
      category: fac.category,
      roomNumber: fac.roomNumber,
      capacity: fac.capacity,
      description: fac.description,
      equipmentText: fac.equipment.join('\n'),
      specificationsText: fac.specifications ? fac.specifications.join('\n') : '',
      imageUrl: fac.imageUrl || DEFAULT_FACILITY_FALLBACK
    });
  };

  // Save Full Edit
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFac) return;

    const parsedEquipment = editForm.equipmentText
      .split(/[\n,;]/)
      .map(s => s.trim())
      .filter(Boolean);

    const parsedSpecs = editForm.specificationsText
      .split(/[\n,;]/)
      .map(s => s.trim())
      .filter(Boolean);

    const updatedData: Partial<Facility> = {
      name: editForm.name.trim(),
      category: editForm.category,
      roomNumber: editForm.roomNumber.trim() || 'Gedung B',
      capacity: editForm.capacity.trim() || '36 Siswa',
      description: editForm.description.trim(),
      equipment: parsedEquipment.length > 0 ? parsedEquipment : editingFac.equipment,
      specifications: parsedSpecs.length > 0 ? parsedSpecs : editingFac.specifications,
      imageUrl: editForm.imageUrl.trim() || DEFAULT_FACILITY_FALLBACK
    };

    updateFacility(editingFac.id, updatedData);

    if (activeModalFac && activeModalFac.id === editingFac.id) {
      setActiveModalFac({ ...activeModalFac, ...updatedData });
    }

    showToast(`Data bengkel "${editForm.name}" berhasil diperbarui!`);
    setEditingFac(null);
  };

  // Handle Admin Quick Login
  const handleQuickLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await loginAdmin('admin', authPassword);
    if (success) {
      setAuthModalOpen(false);
      setAuthPassword('');
      setAuthError('');
      showToast('Login admin berhasil!');
      if (pendingAction) {
        if (pendingAction.type === 'upload' && pendingAction.fac) {
          setUploadingFac(pendingAction.fac);
          setTempPhotoUrl(pendingAction.fac.imageUrl || DEFAULT_FACILITY_FALLBACK);
        } else if (pendingAction.type === 'edit' && pendingAction.fac) {
          handleOpenEditModal(pendingAction.fac);
        } else if (pendingAction.type === 'create') {
          handleOpenCreateModal();
        }
        setPendingAction(null);
      }
    } else {
      setAuthError('Password salah. Silakan coba lagi');
    }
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
            <Wrench className="w-3.5 h-3.5 text-amber-400" />
            <span>Sarana & Prasarana Praktikum Kejuruan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Fasilitas Bengkel & Laboratorium TEI
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Dilengkapi peralatan berstandar industri modern untuk mendukung pembelajaran berbasis Teaching Factory (TeFa), riset inovasi robotika, dan Uji Sertifikasi Kompetensi BNSP.
          </p>
          
          {isAdminLoggedIn && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Mode Admin Aktif: Anda dapat menambah, mengedit, mengganti foto, atau menghapus fasilitas bengkel.</span>
            </div>
          )}
        </div>

        { isAdminLoggedIn && (
        <div className="shrink-0">
          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Bengkel / Lab Baru</span>
          </button>
        </div>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        {/* Category Pill Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                selectedCategory === cat.id
                  ? 'bg-blue-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari ruang / nama alat..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none transition"
          />
        </div>
      </div>

      {/* Facility Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredFacilities.map((fac) => (
          <div 
            key={fac.id}
            className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between group relative"
          >
            <div>
              {/* Image & Badges with Edit / Upload shortcuts */}
              <div className="relative h-56 overflow-hidden bg-slate-900">
                <img 
                  src={fac.imageUrl || DEFAULT_FACILITY_FALLBACK} 
                  alt={fac.name} 
                  onError={(e) => {
                    e.currentTarget.src = DEFAULT_FACILITY_FALLBACK;
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40"></div>
                
                {/* Top badges: Room & Quick Upload Button */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-lg bg-blue-900/90 text-white font-bold text-xs backdrop-blur-sm shadow">
                    {fac.roomNumber}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {isAdminLoggedIn && (
                      <button
                        type="button"
                        onClick={() => handleOpenUploadModal(fac)}
                        className="px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-amber-500 text-amber-300 hover:text-slate-950 font-bold text-[11px] backdrop-blur-md transition flex items-center gap-1 border border-white/20 shadow"
                        title="Upload / Ganti Foto Bengkel Ini"
                      >
                        <Camera className="w-3 h-3" />
                        <span>Ganti Foto</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveModalFac(fac)}
                      className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white transition"
                      title="Lihat Pratinjau Penuh"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Bottom of Image: Capacity */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                  <span className="flex items-center gap-1 font-semibold text-slate-200 bg-slate-950/60 px-2.5 py-1 rounded-md backdrop-blur-sm">
                    <Users className="w-3.5 h-3.5 text-amber-400" />
                    Kapasitas: {fac.capacity}
                  </span>
                  
                  <span className="text-[11px] text-slate-300 font-medium capitalize bg-slate-900/70 px-2 py-0.5 rounded">
                    {fac.category}
                  </span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-900 transition leading-snug">
                      {fac.name}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed line-clamp-3">
                    {fac.description}
                  </p>
                </div>

                {/* Equipment Highlights */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-blue-700" />
                    Daftar Alat Praktikum Utama:
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {fac.equipment.slice(0, 3).map((eq, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{eq}</span>
                      </li>
                    ))}
                    {fac.equipment.length > 3 && (
                      <li className="text-[11px] text-blue-800 font-semibold pl-5">
                        +{fac.equipment.length - 3} alat lainnya...
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom Card Footer with Actions */}
            <div className="p-6 pt-0 space-y-2">
              <button
                type="button"
                onClick={() => setActiveModalFac(fac)}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-blue-50 text-blue-950 font-bold text-xs border border-slate-200 hover:border-blue-300 transition flex items-center justify-center gap-1.5"
              >
                <span>Lihat Spesifikasi Lengkap & SOP</span>
                <Maximize2 className="w-3.5 h-3.5" />
              </button>

              {/* Action Buttons for Edit, Upload & Delete (Hanya untuk Admin) */}
              {isAdminLoggedIn && (
                <div className="grid grid-cols-12 gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenEditModal(fac)}
                    className="col-span-5 py-2 px-2 rounded-xl bg-slate-50 hover:bg-emerald-50 text-emerald-700 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 text-xs font-bold transition flex items-center justify-center gap-1"
                    title="Edit Nama Bengkel, Ruang, dan Alat"
                  >
                    <Edit3 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenUploadModal(fac)}
                    className="col-span-4 py-2 px-2 rounded-xl bg-slate-50 hover:bg-amber-50 text-amber-700 hover:text-amber-800 border border-slate-200 hover:border-amber-300 text-xs font-bold transition flex items-center justify-center gap-1"
                    title="Ganti atau Upload Foto Bengkel"
                  >
                    <Camera className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Foto</span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => handleDeleteFacility(fac, e)}
                    className="col-span-3 py-2 px-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 hover:text-rose-800 border border-rose-200 text-xs font-bold transition flex items-center justify-center"
                    title="Hapus Fasilitas Ini"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredFacilities.length === 0 && (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
          <p className="text-sm font-semibold text-slate-700">Tidak ada fasilitas bengkel atau lab yang cocok dengan pencarian Anda.</p>
          <button
            onClick={() => { setSelectedCategory('semua'); setSearchQuery(''); }}
            className="px-4 py-2 text-xs font-bold bg-blue-900 text-white rounded-xl"
          >
            Reset Filter Pencarian
          </button>
        </div>
      )}

      {/* STANDAR K3 & KESELAMATAN BENGKEL TEI */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Keselamatan dan Kesehatan Kerja</span>
            <h2 className="text-2xl font-bold text-white">Standar K3 & Budaya 5S/5R Bengkel TEI</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
            <span className="text-xs font-bold text-amber-400">1. APD Wajib</span>
            <p className="text-xs text-slate-300">Wajib mengenakan wearpack kejuruan, sepatu safety berisolator, kacamata pelindung solder, dan masker uap flux.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
            <span className="text-xs font-bold text-amber-400">2. Proteksi ESD</span>
            <p className="text-xs text-slate-300">Penggunaan grounding wrist-strap dan matras anti-statis untuk mencegah kerusakan komponen semikonduktor IC dan MOSFET.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
            <span className="text-xs font-bold text-amber-400">3. Emergency Stop & APAR</span>
            <p className="text-xs text-slate-300">Setiap meja praktikum terhubung tombol darurat dan panel ELCB, serta tersedianya APAR CO2 di tiap sudut lab.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
            <span className="text-xs font-bold text-amber-400">4. Budaya 5R (5S)</span>
            <p className="text-xs text-slate-300">Ringkas, Rapi, Resik, Rawat, dan Rajin. Alat ukur dikembalikan ke rak tersusun rapi setelah selesai jam praktikum.</p>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 1. DETAIL FACILITY MODAL (SOP & SPESIFIKASI)               */}
      {/* ========================================================= */}
      {activeModalFac && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            
            {/* Modal Header with Image */}
            <div className="relative h-64 bg-slate-900 shrink-0">
              <img 
                src={activeModalFac.imageUrl || DEFAULT_FACILITY_FALLBACK} 
                alt={activeModalFac.name} 
                onError={(e) => {
                  e.currentTarget.src = DEFAULT_FACILITY_FALLBACK;
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
              
              <div className="absolute top-4 right-4 flex items-center gap-2">
                {isAdminLoggedIn && (
                  <button
                    type="button"
                    onClick={() => {
                      const f = activeModalFac;
                      handleOpenUploadModal(f);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-amber-500 text-amber-300 hover:text-slate-950 text-xs font-bold backdrop-blur-sm transition flex items-center gap-1.5 border border-white/20"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Ganti Foto</span>
                  </button>
                )}
                <button
                  onClick={() => setActiveModalFac(null)}
                  className="p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded bg-blue-600 text-[11px] font-bold">
                    {activeModalFac.roomNumber}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800/80 text-amber-300 text-[11px] font-semibold">
                    Kapasitas: {activeModalFac.capacity}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">{activeModalFac.name}</h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Deskripsi Ruangan</h4>
                <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                  {activeModalFac.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Daftar Peralatan Lengkap</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeModalFac.equipment.map((eq, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{eq}</span>
                    </div>
                  ))}
                </div>
              </div>

              {activeModalFac.specifications && activeModalFac.specifications.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Spesifikasi Lingkungan & Kelistrikan</h4>
                  <div className="space-y-1.5">
                    {activeModalFac.specifications.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const f = activeModalFac;
                    handleOpenEditModal(f);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Spesifikasi</span>
                </button>

                {isAdminLoggedIn && (
                  <button
                    type="button"
                    onClick={() => handleDeleteFacility(activeModalFac)}
                    className="px-3.5 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold text-xs flex items-center gap-1.5 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                )}
              </div>

              <button
                onClick={() => setActiveModalFac(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition"
              >
                Tutup
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. MODAL UPLOAD / GANTI FOTO BENGKEL (HANYA ADMIN)         */}
      {/* ========================================================= */}
      {isAdminLoggedIn && uploadingFac && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-xl bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Upload / Ganti Foto Bengkel
                  </h3>
                  <p className="text-xs text-slate-500">
                    {uploadingFac.name} ({uploadingFac.roomNumber})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setUploadingFac(null)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Current Preview */}
            <div className="space-y-2">
              <span className="block text-xs font-bold text-slate-700">
                Pratinjau Foto Ruangan / Bengkel Saat Ini:
              </span>
              <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-950 border border-slate-200">
                <img 
                  src={tempPhotoUrl || DEFAULT_FACILITY_FALLBACK} 
                  alt="Pratinjau Bengkel" 
                  onError={(e) => {
                    e.currentTarget.src = DEFAULT_FACILITY_FALLBACK;
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-slate-900/80 text-amber-300 text-[10px] font-bold">
                  {uploadingFac.roomNumber}
                </div>
              </div>
            </div>

            {/* Image Uploader Component */}
            <ImageUploader
              value={tempPhotoUrl}
              onChange={setTempPhotoUrl}
              label="Pilih Foto dari Perangkat atau Masukkan URL Gambar:"
              placeholder="https://images.unsplash.com/..."
              helpText="Unggah foto langsung dari laptop/HP Anda (otomatis dikompresi) atau tempelkan URL gambar."
            />

            {/* Quick Presets Section */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <span className="block text-xs font-bold text-slate-700">
                Atau Pilih Foto Standar Industri Siap Pakai:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {FACILITY_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setTempPhotoUrl(preset.url)}
                    className="p-2 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 transition text-left group flex flex-col justify-between"
                  >
                    <div className="h-14 rounded-lg overflow-hidden mb-1.5 bg-slate-100">
                      <img 
                        src={preset.url} 
                        alt={preset.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>
                    <span className="text-[10px] font-bold text-slate-800 line-clamp-1 group-hover:text-blue-900">
                      {preset.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setUploadingFac(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleSavePhoto}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-2 transition shadow-md"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Foto Bengkel</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 3. MODAL EDIT DATA BENGKEL & LABORATORIUM (HANYA ADMIN)     */}
      {/* ========================================================= */}
      {isAdminLoggedIn && editingFac && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 animate-scaleUp max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-600 text-white font-bold shadow-md">
                  <Edit3 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Edit Data Bengkel & Laboratorium
                  </h3>
                  <p className="text-xs text-slate-500">
                    Perbarui nama, ruangan, kapasitas, alat praktikum, dan foto bengkel.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setEditingFac(null)}
                className="p-2 rounded-xl bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              
              {/* Nama Bengkel */}
              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Nama Bengkel / Laboratorium <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  placeholder="Contoh: Laboratorium Sistem Pneumatik & Hidrolik"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none focus:ring-1 focus:ring-blue-800"
                />
              </div>

              {/* Kategori, Ruangan, Kapasitas */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Kategori Bengkel</label>
                  <select
                    value={editForm.category}
                    onChange={(e) => setEditForm({ ...editForm, category: e.target.value as any })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  >
                    <option value="plc">PLC & Otomasi</option>
                    <option value="elektronika">PCB & Soldering</option>
                    <option value="pneumatik">Pneumatik & Hidrolik</option>
                    <option value="robotika">IoT & Robotika</option>
                    <option value="cad">CAD Komputer</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Lokasi Ruang</label>
                  <input
                    type="text"
                    required
                    value={editForm.roomNumber}
                    onChange={(e) => setEditForm({ ...editForm, roomNumber: e.target.value })}
                    placeholder="Gedung B - Ruang B.106"
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Kapasitas Siswa</label>
                  <input
                    type="text"
                    required
                    value={editForm.capacity}
                    onChange={(e) => setEditForm({ ...editForm, capacity: e.target.value })}
                    placeholder="32 Siswa"
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              {/* Deskripsi */}
              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Deskripsi Fungsi Bengkel <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  placeholder="Jelaskan fungsi laboratorium dan kegiatan praktikum..."
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              {/* Peralatan Utama */}
              <div>
                <label className="block font-bold text-slate-800 mb-1 flex items-center justify-between">
                  <span>Daftar Alat Praktikum Utama:</span>
                  <span className="text-[11px] text-blue-700 font-normal">Satu alat per baris atau pisahkan koma</span>
                </label>
                <textarea
                  rows={3}
                  value={editForm.equipmentText}
                  onChange={(e) => setEditForm({ ...editForm, equipmentText: e.target.value })}
                  placeholder="8 Unit Dual-Sided Festo Electro-Pneumatic Trainer Station&#10;Kompresor Udara Silent Khusus Laboratorium&#10;Perangkat Lunak FluidSIM Festo Licensed"
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              {/* Spesifikasi Lingkungan / Kelistrikan */}
              <div>
                <label className="block font-bold text-slate-800 mb-1 flex items-center justify-between">
                  <span>Spesifikasi Lingkungan & Kelistrikan / K3 (Opsional):</span>
                  <span className="text-[11px] text-slate-500 font-normal">Satu per baris</span>
                </label>
                <textarea
                  rows={2}
                  value={editForm.specificationsText}
                  onChange={(e) => setEditForm({ ...editForm, specificationsText: e.target.value })}
                  placeholder="Tekanan Kerja Aman 4-6 Bar&#10;Pipa Distribusi Aluminium Festo"
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              {/* Foto Bengkel Uploader */}
              <div className="pt-2 border-t border-slate-100">
                <ImageUploader
                  value={editForm.imageUrl}
                  onChange={(url) => setEditForm({ ...editForm, imageUrl: url })}
                  label="Foto Fasilitas / Ruangan Bengkel"
                  placeholder="https://images.unsplash.com/..."
                  helpText="Unggah foto langsung dari HP/komputer atau tempel tautan gambar."
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingFac(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 transition shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Perubahan Bengkel</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 3.5 MODAL TAMBAH BENGKEL / LAB BARU (CREATE)              */}
      {/* ========================================================= */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 animate-scaleUp max-h-[92vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-amber-400 text-slate-950 font-bold">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Tambah Bengkel & Laboratorium Baru
                  </h3>
                  <p className="text-xs text-slate-500">
                    Fasilitas Praktik Kejuruan Teknik Elektronika Industri
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveCreate} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Nama Bengkel / Laboratorium <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  placeholder="Contoh: Lab Robotika Cerdas & Sistem Otomasi Vision"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Kategori</label>
                  <select
                    value={editForm.category}
                    onChange={(e) => setEditForm({ ...editForm, category: e.target.value as any })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  >
                    <option value="plc">PLC & Otomasi</option>
                    <option value="elektronika">PCB & Soldering</option>
                    <option value="pneumatik">Pneumatik & Hidrolik</option>
                    <option value="robotika">IoT & Robotika</option>
                    <option value="cad">CAD Komputer</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Lokasi / Ruangan</label>
                  <input
                    type="text"
                    required
                    value={editForm.roomNumber}
                    onChange={(e) => setEditForm({ ...editForm, roomNumber: e.target.value })}
                    placeholder="Contoh: Gedung B - R.107"
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Kapasitas Siswa</label>
                  <input
                    type="text"
                    required
                    value={editForm.capacity}
                    onChange={(e) => setEditForm({ ...editForm, capacity: e.target.value })}
                    placeholder="Contoh: 36 Siswa"
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Deskripsi Fungsi Bengkel <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  placeholder="Jelaskan fungsi laboratorium dan kompetensi praktikum yang diajarkan..."
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1 flex items-center justify-between">
                  <span>Daftar Alat Praktikum Utama:</span>
                  <span className="text-[11px] text-blue-700 font-normal">Satu alat per baris atau pisahkan koma</span>
                </label>
                <textarea
                  rows={3}
                  value={editForm.equipmentText}
                  onChange={(e) => setEditForm({ ...editForm, equipmentText: e.target.value })}
                  placeholder="10 Trainer Robot Lengan 6-DOF&#10;Kamera Industri OpenCV Vision&#10;Workstation Komputer GPU"
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1 flex items-center justify-between">
                  <span>Spesifikasi Lingkungan & SOP K3:</span>
                  <span className="text-[11px] text-slate-500 font-normal">Satu per baris</span>
                </label>
                <textarea
                  rows={2}
                  value={editForm.specificationsText}
                  onChange={(e) => setEditForm({ ...editForm, specificationsText: e.target.value })}
                  placeholder="Catu Daya Terstabilisir 220V&#10;Lantai Anti-Statis (ESD Safe)"
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div className="pt-2 border-t border-slate-100">
                <ImageUploader
                  value={editForm.imageUrl}
                  onChange={(url) => setEditForm({ ...editForm, imageUrl: url })}
                  label="Foto Fasilitas / Ruangan Bengkel"
                  placeholder="https://images.unsplash.com/..."
                  helpText="Unggah foto langsung atau tempelkan URL gambar."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-2 transition shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambahkan Bengkel Baru</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. MODAL LOGIN ADMIN CEPAT (JIKA BELUM LOGIN)             */}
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
                  <h3 className="text-base font-bold text-slate-900">
                    Akses Admin Diperlukan
                  </h3>
                  <p className="text-xs text-slate-500">
                    Masukkan password admin untuk mengedit bengkel & mengunggah foto.
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setAuthModalOpen(false);
                  setAuthPassword('');
                  setAuthError('');
                }}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleQuickLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Password Administrator:
                </label>
                <input
                  type="password"
                  required
                  autoFocus
                  value={authPassword}
                  onChange={(e) => {
                    setAuthPassword(e.target.value);
                    setAuthError('');
                  }}
                  placeholder="Masukkan password admin..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:border-blue-900 focus:outline-none focus:ring-1 focus:ring-blue-900 font-medium"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  💡 Hint default: <strong>password admin</strong>
                </p>
              </div>

              {authError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalOpen(false);
                    setAuthPassword('');
                    setAuthError('');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 font-semibold text-xs hover:bg-slate-200 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs transition shadow"
                >
                  Masuk & Lanjutkan
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

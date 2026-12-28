import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { PartnerCompany } from '../types';
import { ConfirmModal } from './ConfirmModal';
import { 
  Cpu, 
  Plus, 
  Edit3, 
  Trash2, 
  Building2, 
  X, 
  Check, 
  MapPin, 
  Briefcase, 
  Layers, 
  Sparkles,
  ExternalLink,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

interface FooterPartnersProps {
  openAdminModal: () => void;
}

const COMMON_COOPERATION_TYPES = [
  'Praktik Kerja Lapangan (PKL)',
  'Magang Industri Siswa',
  'Sertifikasi Kompetensi BNSP',
  'Teaching Factory (TeFa)',
  'Perekrutan Tenaga Kerja',
  'Guru Tamu dari Industri',
  'Sinkronisasi Kurikulum Industri',
  'Hibah Modul & Alat Otomasi'
];

export const FooterPartners: React.FC<FooterPartnersProps> = ({ openAdminModal }) => {
  const { partners, addPartner, updatePartner, deletePartner, isAdminLoggedIn } = useData();

  // Modal States
  const [selectedPartner, setSelectedPartner] = useState<PartnerCompany | null>(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingPartnerId, setEditingPartnerId] = useState<string | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [sector, setSector] = useState('');
  const [location, setLocation] = useState('');
  const [cooperationType, setCooperationType] = useState<string[]>([]);
  const [customCoop, setCustomCoop] = useState('');
  const [logoUrl, setLogoUrl] = useState('');

  // Delete Confirmation State
  const [partnerToDelete, setPartnerToDelete] = useState<PartnerCompany | null>(null);

  // Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Open Create Form
  const handleOpenCreate = () => {
    if (!isAdminLoggedIn) {
      openAdminModal();
      return;
    }
    setEditingPartnerId(null);
    setName('');
    setSector('');
    setLocation('');
    setCooperationType(['Praktik Kerja Lapangan (PKL)', 'Teaching Factory (TeFa)']);
    setCustomCoop('');
    setLogoUrl('');
    setIsFormModalOpen(true);
  };

  // Open Edit Form
  const handleOpenEdit = (partner: PartnerCompany, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isAdminLoggedIn) {
      openAdminModal();
      return;
    }
    setEditingPartnerId(partner.id);
    setName(partner.name);
    setSector(partner.sector || '');
    setLocation(partner.location || '');
    setCooperationType(partner.cooperationType && partner.cooperationType.length > 0 ? partner.cooperationType : ['Praktik Kerja Lapangan (PKL)']);
    setCustomCoop('');
    setLogoUrl(partner.logoUrl || '');
    setSelectedPartner(null);
    setIsFormModalOpen(true);
  };

  // Handle Delete Request
  const handleDelete = (partner: PartnerCompany, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isAdminLoggedIn) {
      openAdminModal();
      return;
    }
    setPartnerToDelete(partner);
  };

  // Execute Delete
  const handleConfirmDelete = () => {
    if (!partnerToDelete) return;
    const targetName = partnerToDelete.name;
    deletePartner(partnerToDelete.id);
    if (selectedPartner?.id === partnerToDelete.id) {
      setSelectedPartner(null);
    }
    setPartnerToDelete(null);
    showToast(`Mitra "${targetName}" berhasil dihapus.`);
  };

  // Toggle Cooperation Type Tag
  const toggleCoopType = (type: string) => {
    if (cooperationType.includes(type)) {
      setCooperationType(cooperationType.filter(t => t !== type));
    } else {
      setCooperationType([...cooperationType, type]);
    }
  };

  // Add Custom Cooperation
  const handleAddCustomCoop = () => {
    if (!customCoop.trim()) return;
    if (!cooperationType.includes(customCoop.trim())) {
      setCooperationType([...cooperationType, customCoop.trim()]);
    }
    setCustomCoop('');
  };

  // Save Partner (Create or Update)
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Nama mitra / industri wajib diisi.');
      return;
    }

    const payload = {
      name: name.trim(),
      sector: sector.trim() || 'Industri Elektronika & Otomasi',
      location: location.trim() || 'Sidoarjo, Jawa Timur',
      cooperationType: cooperationType.length > 0 ? cooperationType : ['Praktik Kerja Lapangan (PKL)'],
      logoUrl: logoUrl.trim() || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&auto=format&fit=crop&q=80'
    };

    if (editingPartnerId) {
      updatePartner(editingPartnerId, payload);
      showToast(`Mitra "${payload.name}" berhasil diperbarui!`);
    } else {
      addPartner(payload);
      showToast(`Mitra "${payload.name}" berhasil ditambahkan!`);
    }

    setIsFormModalOpen(false);
    setEditingPartnerId(null);
  };

  return (
    <>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-amber-400 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 animate-fadeIn text-xs">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Top Pre-Footer Partners Preview */}
      <div className="bg-slate-900/60 border-b border-slate-800/80 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Header Info */}
          <div className="flex items-center gap-3.5 shrink-0">
            <div className="w-11 h-11 rounded-xl bg-blue-900/40 border border-blue-700/50 flex items-center justify-center text-blue-400 shadow-inner">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-white tracking-wide">
                  Mitra Industri & Sertifikasi Terpercaya
                </h4>
                <span className="px-2 py-0.5 rounded-full bg-blue-950 border border-blue-700/60 text-blue-300 text-[10px] font-bold">
                  {partners.length} Mitra
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Kerjasama Teaching Factory, Magang PKL, dan Uji Kompetensi BNSP
              </p>
            </div>
          </div>

          {/* Partner Pills with CRUD Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="group relative inline-flex items-center bg-slate-800/90 hover:bg-slate-800 rounded-lg border border-slate-700/80 hover:border-amber-400/60 transition shadow-sm"
              >
                {/* Clickable Pill to READ details */}
                <button
                  type="button"
                  onClick={() => setSelectedPartner(partner)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white flex items-center gap-2 transition"
                  title="Klik untuk melihat rincian kerjasama industri"
                >
                  <Building2 className="w-3.5 h-3.5 text-amber-400/80 shrink-0 group-hover:text-amber-300" />
                  <span className="font-semibold">{partner.name}</span>
                </button>

                {/* Inline Action Icons for Admin (UPDATE & DELETE) */}
                {isAdminLoggedIn && (
                  <div className="flex items-center gap-0.5 pr-1.5 border-l border-slate-700/60 pl-1">
                    <button
                      type="button"
                      onClick={(e) => handleOpenEdit(partner, e)}
                      className="p-1 text-slate-400 hover:text-amber-300 hover:bg-slate-700/80 rounded transition"
                      title="Edit data mitra ini"
                    >
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDelete(partner, e)}
                      className="p-1 text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 rounded transition"
                      title="Hapus mitra ini"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            ))}

            {/* Empty state if no partners */}
            {partners.length === 0 && (
              <span className="text-xs text-slate-500 italic py-1">
                Belum ada mitra industri terdaftar.
              </span>
            )}

            {/* CREATE: Button Tambah Mitra (Hanya tampil bagi Admin) */}
            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={handleOpenCreate}
                className="px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition shadow-sm bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-amber-950/40"
                title="Tambah mitra industri baru"
              >
                <Plus className="w-3.5 h-3.5 font-bold" />
                <span>Tambah Mitra</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ========================================================
          MODAL 1: READ / DETAIL MITRA INDUSTRI
          ======================================================== */}
      {selectedPartner && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
          onClick={() => setSelectedPartner(null)}
        >
          <div 
            className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                    Informasi Kerjasama Industri
                  </span>
                  <h3 className="text-base font-extrabold text-white">
                    {selectedPartner.name}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPartner(null)}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4 text-xs">
              {/* Sektor */}
              <div className="space-y-1">
                <span className="text-slate-400 font-medium flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-blue-400" />
                  Bidang & Sektor Industri:
                </span>
                <p className="font-semibold text-slate-200 pl-5 text-sm">
                  {selectedPartner.sector || 'Teknologi Elektronika & Manufaktur Industri'}
                </p>
              </div>

              {/* Lokasi */}
              <div className="space-y-1">
                <span className="text-slate-400 font-medium flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  Lokasi / Alamat Perusahaan:
                </span>
                <p className="font-semibold text-slate-200 pl-5">
                  {selectedPartner.location || 'Sidoarjo, Jawa Timur'}
                </p>
              </div>

              {/* Bentuk Kerjasama */}
              <div className="space-y-2 pt-1 border-t border-slate-800/80">
                <span className="text-slate-400 font-medium flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-amber-400" />
                  Program & Bentuk Kerjasama:
                </span>
                <div className="flex flex-wrap gap-1.5 pl-1">
                  {selectedPartner.cooperationType && selectedPartner.cooperationType.length > 0 ? (
                    selectedPartner.cooperationType.map((coop, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-blue-950/80 border border-blue-700/60 text-blue-200 font-medium text-[11px]"
                      >
                        ✓ {coop}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-500 italic">
                      Praktik Kerja Lapangan (PKL) & Kerjasama Vokasi
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer with CRUD Actions */}
            <div className="p-4 bg-slate-950/60 border-t border-slate-800 flex items-center justify-between gap-3">
              {isAdminLoggedIn ? (
                <div className="flex items-center gap-2 w-full">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(selectedPartner)}
                    className="flex-1 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Mitra</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(selectedPartner)}
                    className="px-3 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900 border border-rose-800/60 text-rose-300 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                    title="Hapus mitra ini"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between w-full">
                  <span className="text-[11px] text-slate-500">
                    Kerjasama Resmi TEI SMKN 1 Jabon
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedPartner(null)}
                    className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition"
                  >
                    Tutup
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL 2: CREATE / UPDATE FORM MITRA INDUSTRI
          ======================================================== */}
      {isFormModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn"
          onClick={() => setIsFormModalOpen(false)}
        >
          <div 
            className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-slate-950 font-bold ${editingPartnerId ? 'bg-amber-400' : 'bg-emerald-400'}`}>
                  {editingPartnerId ? <Edit3 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">
                    {editingPartnerId ? 'Edit Mitra Industri' : 'Tambah Mitra Industri Baru'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {editingPartnerId ? 'Perbarui informasi instansi dan bentuk kerjasama' : 'Tambahkan instansi atau perusahaan rekanan TEI'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsFormModalOpen(false)}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              {/* Nama Perusahaan */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-200 flex items-center justify-between">
                  <span>Nama Mitra / Perusahaan / Lembaga *</span>
                  <span className="text-[10px] text-amber-400">Wajib diisi</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: PT Maspion Group, PT Panasonic, LSP P-1 BNSP"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder:text-slate-500 text-xs focus:outline-hidden focus:ring-2 focus:ring-amber-400 transition"
                />
              </div>

              {/* Sektor / Bidang */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-200">
                  Bidang / Sektor Industri
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Manufaktur Elektronika, Otomasi Industri & PLC"
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder:text-slate-500 text-xs focus:outline-hidden focus:ring-2 focus:ring-amber-400 transition"
                />
              </div>

              {/* Lokasi */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-200">
                  Lokasi / Wilayah Perusahaan
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Gedangan & Aloha, Sidoarjo"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder:text-slate-500 text-xs focus:outline-hidden focus:ring-2 focus:ring-amber-400 transition"
                />
              </div>

              {/* Bentuk Kerjasama (Checklist & Custom) */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-200">
                  Bentuk Kerjasama (Pilih yang sesuai)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {COMMON_COOPERATION_TYPES.map((type) => {
                    const isSelected = cooperationType.includes(type);
                    return (
                      <button
                        type="button"
                        key={type}
                        onClick={() => toggleCoopType(type)}
                        className={`px-3 py-2 rounded-xl text-[11px] font-medium text-left border flex items-center gap-2 transition ${
                          isSelected
                            ? 'bg-blue-900/60 border-blue-500 text-blue-100 font-bold'
                            : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[9px] border ${
                          isSelected ? 'bg-amber-400 border-amber-400 text-slate-950 font-black' : 'border-slate-600'
                        }`}>
                          {isSelected && '✓'}
                        </div>
                        <span className="truncate">{type}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Input Tambahan Custom Tag */}
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    placeholder="Bentuk kerjasama lainnya (contoh: Uji Sertifikasi IoT)"
                    value={customCoop}
                    onChange={(e) => setCustomCoop(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCustomCoop();
                      }
                    }}
                    className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder:text-slate-500 text-xs focus:outline-hidden focus:ring-2 focus:ring-amber-400 transition"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomCoop}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition border border-slate-700"
                  >
                    Tambah
                  </button>
                </div>
              </div>

              {/* URL Logo (Opsional) */}
              <div className="space-y-1.5 pt-1 border-t border-slate-800">
                <label className="text-xs font-bold text-slate-200">
                  URL Logo / Gambar (Opsional)
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder:text-slate-500 text-xs focus:outline-hidden focus:ring-2 focus:ring-amber-400 transition"
                />
              </div>

              {/* Form Action Buttons */}
              <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsFormModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition shadow"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{editingPartnerId ? 'Simpan Perubahan' : 'Tambahkan Mitra'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIRM DELETE MODAL */}
      <ConfirmModal
        isOpen={!!partnerToDelete}
        title="Konfirmasi Hapus Mitra Industri"
        message={`Apakah Anda yakin ingin menghapus mitra "${partnerToDelete?.name || ''}" dari daftar kerjasama DUDIKA?\n\nTindakan ini akan menghapus data dari daftar kerjasama.`}
        confirmLabel="Ya, Hapus Mitra"
        cancelLabel="Batal"
        isDanger={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPartnerToDelete(null)}
      />
    </>
  );
};

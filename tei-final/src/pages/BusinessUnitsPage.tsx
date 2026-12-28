import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { BusinessUnit } from '../types';
import { ImageUploader } from '../components/ImageUploader';
import { 
  ShoppingBag, 
  Clock, 
  Lightbulb, 
  Wrench, 
  Sparkles, 
  CheckCircle2, 
  MessageSquare, 
  Send, 
  ShieldCheck, 
  Search, 
  ArrowRight, 
  Info, 
  Building2, 
  Cpu, 
  Edit3, 
  Plus, 
  Trash2, 
  Save, 
  Lock, 
  Check, 
  X 
} from 'lucide-react';

const DEFAULT_UNIT_IMG = 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80';

interface BusinessUnitsPageProps {
  onEditUnitAdmin?: (unitId?: string) => void;
}

export const BusinessUnitsPage: React.FC<BusinessUnitsPageProps> = ({ onEditUnitAdmin }) => {
  const { 
    businessUnits, 
    addBusinessUnit, 
    updateBusinessUnit, 
    deleteBusinessUnit, 
    departmentInfo, 
    addMessage, 
    isAdminLoggedIn, 
    loginAdmin 
  } = useData();

  const [selectedCategory, setSelectedCategory] = useState<string>('semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUnit, setSelectedUnit] = useState<BusinessUnit | null>(null);

  // In-page Create / Edit Modal State
  const [unitModalOpen, setUnitModalOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState<BusinessUnit | null>(null);
  const [unitForm, setUnitForm] = useState({
    title: '',
    category: 'produk' as BusinessUnit['category'],
    tagline: '',
    priceRange: 'Rp 2.500.000 - Rp 6.000.000',
    description: '',
    featuresText: '',
    specsText: '',
    targetAudience: 'Masjid, Perkantoran, Sekolah',
    contactPerson: 'Unit TeFa TEI',
    imageUrl: '',
    fullDetails: ''
  });

  // Admin Quick Auth State
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authId, setAuthId] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [pendingAction, setPendingAction] = useState<{ type: 'create' | 'edit'; data?: BusinessUnit } | null>(null);

  // Success Toast
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };
  
  // Fast Consultation / Order Form State
  const [orderName, setOrderName] = useState('');
  const [orderPhone, setOrderPhone] = useState('');
  const [orderEmail, setOrderEmail] = useState('');
  const [orderUnitId, setOrderUnitId] = useState<string>(businessUnits[0]?.id || '');
  const [orderNotes, setOrderNotes] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  const filteredUnits = businessUnits.filter(unit => {
    const matchCategory = selectedCategory === 'semua' || unit.category === selectedCategory;
    const matchSearch = unit.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        unit.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        unit.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'produk':
        return <Clock className="w-4 h-4 text-emerald-600" />;
      case 'daur_ulang':
        return <Lightbulb className="w-4 h-4 text-amber-600" />;
      case 'jasa':
        return <Wrench className="w-4 h-4 text-blue-600" />;
      default:
        return <ShoppingBag className="w-4 h-4 text-indigo-600" />;
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'produk':
        return 'Produk Inovasi Mikrokontroler';
      case 'daur_ulang':
        return 'Daur Ulang & Eco-Lighting';
      case 'jasa':
        return 'Jasa Instalasi & Servis';
      default:
        return 'Unit Usaha';
    }
  };

  // ================= CRUD HANDLERS =================
  const handleOpenCreateUnit = () => {
    if (!isAdminLoggedIn) {
      setPendingAction({ type: 'create' });
      setAuthModalOpen(true);
      return;
    }
    setEditingUnit(null);
    setUnitForm({
      title: '',
      category: 'produk',
      tagline: '',
      priceRange: 'Sesuai Spesifikasi Teknis',
      description: '',
      featuresText: '',
      specsText: '',
      targetAudience: 'Masjid, Sekolah, Perkantoran, Industri',
      contactPerson: 'Unit Produksi TEI',
      imageUrl: '',
      fullDetails: ''
    });
    setUnitModalOpen(true);
  };

  const handleOpenEditUnit = (unit: BusinessUnit, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isAdminLoggedIn) {
      setPendingAction({ type: 'edit', data: unit });
      setAuthModalOpen(true);
      return;
    }
    setEditingUnit(unit);
    setUnitForm({
      title: unit.title,
      category: unit.category,
      tagline: unit.tagline,
      priceRange: unit.priceRange,
      description: unit.description,
      featuresText: unit.features.join('\n'),
      specsText: (unit.specs || []).join('\n'),
      targetAudience: unit.targetAudience,
      contactPerson: unit.contactPerson || 'Unit TeFa TEI',
      imageUrl: unit.imageUrl || '',
      fullDetails: unit.fullDetails || ''
    });
    setUnitModalOpen(true);
  };

  const handleSaveUnit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!unitForm.title.trim()) {
      alert('Nama / judul unit usaha wajib diisi.');
      return;
    }

    const features = unitForm.featuresText
      .split(/[\n;]/)
      .map(s => s.trim())
      .filter(Boolean);

    const specs = unitForm.specsText
      .split(/[\n;]/)
      .map(s => s.trim())
      .filter(Boolean);

    const unitData = {
      title: unitForm.title.trim(),
      category: unitForm.category,
      tagline: unitForm.tagline.trim() || 'Produk & Jasa Vokasi Elektronika Industri',
      priceRange: unitForm.priceRange.trim() || 'Harga Terjangkau',
      description: unitForm.description.trim() || 'Layanan wirausaha dan inovasi kejuruan TEI SMKN 1 Jabon.',
      imageUrl: unitForm.imageUrl.trim() || DEFAULT_UNIT_IMG,
      features: features.length > 0 ? features : ['Garansi Servis & Purna Jual', 'Komponen Berstandar Industri'],
      specs: specs.length > 0 ? specs : undefined,
      targetAudience: unitForm.targetAudience.trim() || 'Umum & Industri',
      contactPerson: unitForm.contactPerson.trim() || 'Koordinator TeFa TEI',
      fullDetails: unitForm.fullDetails.trim() || undefined
    };

    if (editingUnit) {
      updateBusinessUnit(editingUnit.id, unitData);
      if (selectedUnit?.id === editingUnit.id) {
        setSelectedUnit({ ...selectedUnit, ...unitData });
      }
      showToast(`Unit Usaha "${unitForm.title}" berhasil diperbarui!`);
    } else {
      addBusinessUnit(unitData);
      showToast(`Unit Usaha "${unitForm.title}" berhasil ditambahkan!`);
    }

    setUnitModalOpen(false);
  };

  const handleDeleteUnit = (unit: BusinessUnit, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isAdminLoggedIn) {
      setAuthModalOpen(true);
      return;
    }
    if (window.confirm(`Apakah Anda yakin ingin menghapus unit usaha "${unit.title}"?`)) {
      deleteBusinessUnit(unit.id);
      if (selectedUnit?.id === unit.id) {
        setSelectedUnit(null);
      }
      showToast(`Unit usaha "${unit.title}" telah dihapus.`);
    }
  };

  const handleQuickLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = authId.trim() || 'admin';
    const pw = authPassword.trim();
    const success = await loginAdmin(id, pw);
    if (success) {
      setAuthModalOpen(false);
      setAuthId('');
      setAuthPassword('');
      setAuthError('');
      showToast('Login admin berhasil! Akses manajemen unit usaha aktif.');
      if (pendingAction) {
        if (pendingAction.type === 'create') handleOpenCreateUnit();
        else if (pendingAction.type === 'edit' && pendingAction.data) handleOpenEditUnit(pendingAction.data);
        setPendingAction(null);
      }
    } else {
      setAuthError('ID atau Password salah. (Bawaan: admin / admin123)');
    }
  };

  const handleSendOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderName || !orderPhone) return;

    const chosenUnit = businessUnits.find(u => u.id === orderUnitId);
    const unitTitle = chosenUnit ? chosenUnit.title : 'Konsultasi Layanan Usaha';

    addMessage({
      name: `${orderName} [Pesanan TeFa: ${unitTitle}]`,
      email: orderEmail || `${orderPhone}@wirausaha.tei`,
      phone: orderPhone,
      category: 'Kerjasama Industri',
      message: `Permintaan Pesanan / Konsultasi Wirausaha TEI:\nUnit: ${unitTitle}\nCatatan / Kebutuhan: ${orderNotes || 'Mohon info pemesanan dan jadwal survei.'}`
    });

    setFormSuccess(true);
    setOrderName('');
    setOrderPhone('');
    setOrderEmail('');
    setOrderNotes('');
    setTimeout(() => setFormSuccess(false), 6000);
  };

  const getWhatsAppUrl = (unit: BusinessUnit) => {
    const rawWa = departmentInfo.contact?.whatsapp || (departmentInfo as any).whatsapp || '0812-3456-7890';
    const digits = rawWa.replace(/\D/g, '');
    const cleanPhone = digits.startsWith('0') ? '62' + digits.substring(1) : (digits.startsWith('62') ? digits : '62' + digits);
    const msg = `Halo Tim Teaching Factory TEI SMKN 1 Jabon, saya tertarik untuk memesan atau berkonsultasi mengenai produk/jasa inovasi: *${unit.title}* (${unit.category}). Mohon informasi ketersediaan, spesifikasi teknis, dan prosedur pemesanannya. Terima kasih.`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
  };

  const openWhatsApp = (unit: BusinessUnit) => {
    window.open(getWhatsAppUrl(unit), '_blank', 'noopener,noreferrer');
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

      {/* 1. Header Hero Banner */}
      <section className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-bold shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-slate-950" />
            <span>Unit Produksi & Teaching Factory (TeFa)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Unit Usaha & Inovasi TEI
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Mewadahi kompetensi siswa dalam rekayasa teknologi nyata yang bernilai ekonomis, siap pakai, bergaransi, dan melayani kebutuhan masyarakat, masjid, instansi sekolah, maupun industri.
          </p>
          {isAdminLoggedIn && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Mode Pengurus Aktif: Anda dapat menambah, mengedit, dan menghapus unit usaha & produk.</span>
            </div>
          )}
        </div>

        {isAdminLoggedIn && (
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleOpenCreateUnit}
              className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Unit Usaha Baru</span>
            </button>
          </div>
        )}
      </section>

      {/* 2. Filter & Search Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap gap-1">
          <button
            onClick={() => setSelectedCategory('semua')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              selectedCategory === 'semua'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Semua Unit ({businessUnits.length})
          </button>
          <button
            onClick={() => setSelectedCategory('produk')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              selectedCategory === 'produk'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-emerald-500" />
            <span>Jam Digital & Running Text</span>
          </button>
          <button
            onClick={() => setSelectedCategory('daur_ulang')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              selectedCategory === 'daur_ulang'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            <span>Rekondisi Lampu LED</span>
          </button>
          <button
            onClick={() => setSelectedCategory('jasa')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              selectedCategory === 'jasa'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Wrench className="w-3.5 h-3.5 text-blue-500" />
            <span>Servis AC & Elektronik</span>
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari produk atau layanan..."
            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-900"
          />
        </div>
      </div>

      {/* 3. Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {filteredUnits.map((unit) => (
          <div
            key={unit.id}
            className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between group"
          >
            <div>
              <div className="relative h-52 overflow-hidden bg-slate-900">
                <img
                  src={unit.imageUrl}
                  alt={unit.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = DEFAULT_UNIT_IMG;
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-blue-900/90 text-white text-[11px] font-bold backdrop-blur-xs flex items-center gap-1.5 shadow">
                  {getCategoryIcon(unit.category)}
                  <span>{getCategoryLabel(unit.category)}</span>
                </div>
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black shadow">
                  {unit.priceRange}
                </div>
                <div className="absolute bottom-3 right-3 flex items-center gap-1.5 z-10">
                  <a
                    href={getWhatsAppUrl(unit)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md hover:shadow-lg transition cursor-pointer"
                    title="Buka Chat WhatsApp Langsung"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Chat WA</span>
                  </a>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
                    {unit.title}
                  </h3>
                  <p className="text-xs font-semibold text-blue-900 mt-1">
                    {unit.tagline}
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {unit.description}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <div className="text-[11px] font-bold text-slate-800 uppercase tracking-wider">
                    Keunggulan & Fitur:
                  </div>
                  <div className="space-y-1">
                    {unit.features.slice(0, 3).map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2 text-xs text-slate-600">
                  <Building2 className="w-3.5 h-3.5 text-blue-900 shrink-0 mt-0.5" />
                  <span className="truncate"><strong>Sasaran:</strong> {unit.targetAudience}</span>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 space-y-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedUnit(unit)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <Info className="w-3.5 h-3.5 text-blue-900" />
                  <span>Detail</span>
                </button>
                <a
                  href={getWhatsAppUrl(unit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition"
                  title="Hubungi Admin Unit Usaha via WhatsApp"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Chat WA</span>
                </a>
              </div>

              {isAdminLoggedIn && (
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={(e) => handleOpenEditUnit(unit, e)}
                    className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-emerald-50 text-emerald-700 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 text-xs font-bold transition flex items-center justify-center gap-1.5"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Unit</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleDeleteUnit(unit, e)}
                    className="py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition flex items-center justify-center"
                    title="Hapus Unit Usaha"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredUnits.length === 0 && (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
          <p className="text-sm font-semibold text-slate-700">Tidak ada unit usaha yang sesuai dengan pencarian Anda.</p>
          <button
            onClick={() => { setSelectedCategory('semua'); setSearchQuery(''); }}
            className="px-4 py-2 text-xs font-bold bg-blue-900 text-white rounded-xl"
          >
            Reset Filter
          </button>
        </div>
      )}

      {/* 4. FAST ORDER / CONSULTATION SECTION */}
      <section id="fast-order-section" className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-black text-slate-900">
            Formulir Pemesanan & Survei Layanan TeFa
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Ingin memesan jam digital jadwal sholat untuk masjid Anda, meremajakan lampu LED rusak, atau menjadwalkan servis rutin AC? Isi formulir di bawah ini.
          </p>
        </div>

        {formSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Permintaan pesanan Anda telah berhasil tercatat! Tim kami akan segera menghubungi nomor WhatsApp Anda.</span>
          </div>
        )}

        <form onSubmit={handleSendOrder} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap / Instansi *</label>
              <input
                type="text"
                required
                value={orderName}
                onChange={(e) => setOrderName(e.target.value)}
                placeholder="Contoh: Bpk. Ahmad (Pengurus Masjid An-Nur)"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nomor Telepon / WhatsApp *</label>
              <input
                type="tel"
                required
                value={orderPhone}
                onChange={(e) => setOrderPhone(e.target.value)}
                placeholder="Contoh: 081234567890"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Pilih Unit Usaha / Layanan *</label>
              <select
                value={orderUnitId}
                onChange={(e) => setOrderUnitId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
              >
                {businessUnits.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.title} ({u.priceRange})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Alamat Email (Opsional)</label>
              <input
                type="email"
                value={orderEmail}
                onChange={(e) => setOrderEmail(e.target.value)}
                placeholder="email@domain.com"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Kebutuhan / Spesifikasi / Catatan Lokasi</label>
            <textarea
              rows={3}
              value={orderNotes}
              onChange={(e) => setOrderNotes(e.target.value)}
              placeholder="Contoh: Ukuran jam masjid yang diinginkan 130x30 cm, atau jumlah lampu LED yang ingin diservis 10 buah..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-[11px] text-slate-500 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Data Anda aman dan diteruskan langsung ke koordinator Unit Produksi TEI.</span>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow transition"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Kirim Permintaan Sekarang</span>
            </button>
          </div>
        </form>
      </section>

      {/* ========================================================= */}
      {/* 5. MODAL DETAIL SPESIFIKASI UNIT USAHA (READ VIEW)        */}
      {/* ========================================================= */}
      {selectedUnit && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-900 text-[11px] font-bold mb-2">
                  {getCategoryIcon(selectedUnit.category)}
                  <span>{getCategoryLabel(selectedUnit.category)}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {selectedUnit.title}
                </h3>
                <p className="text-xs text-blue-900 font-semibold mt-0.5">
                  {selectedUnit.tagline}
                </p>
              </div>
              <button
                onClick={() => setSelectedUnit(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center shrink-0 font-bold"
              >
                ✕
              </button>
            </div>

            {/* Modal Image */}
            <div className="h-52 rounded-2xl overflow-hidden relative bg-slate-900">
              <img
                src={selectedUnit.imageUrl}
                alt={selectedUnit.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black">
                {selectedUnit.priceRange}
              </div>
            </div>

            {/* Description & Full Details */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Deskripsi & Ruang Lingkup:</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                {selectedUnit.fullDetails || selectedUnit.description}
              </p>
            </div>

            {/* Technical Specifications */}
            {selectedUnit.specs && selectedUnit.specs.length > 0 && (
              <div className="space-y-2 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-blue-900" />
                  <span>Spesifikasi Teknis & Material:</span>
                </h4>
                <ul className="space-y-1 text-xs text-slate-700">
                  {selectedUnit.specs.map((spec, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2">
                      <span className="text-blue-900 font-bold">•</span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Modal Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
              {isAdminLoggedIn ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const u = selectedUnit;
                      setSelectedUnit(null);
                      handleOpenEditUnit(u);
                    }}
                    className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow transition"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>Edit Unit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteUnit(selectedUnit)}
                    className="py-2.5 px-3 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold text-xs flex items-center gap-1.5 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Hapus</span>
                  </button>
                </div>
              ) : <div />}

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <a
                  href={getWhatsAppUrl(selectedUnit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow transition cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat WhatsApp Langsung</span>
                </a>
                <button
                  onClick={() => setSelectedUnit(null)}
                  className="py-2.5 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Tutup
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 6. MODAL FORM UNIT USAHA (CREATE & UPDATE)                */}
      {/* ========================================================= */}
      {unitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp max-h-[92vh] overflow-y-auto">
            
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-blue-900 text-amber-300 font-bold">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {editingUnit ? 'Edit Data Unit Usaha' : 'Tambah Unit Usaha & Produk Baru'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Teaching Factory (TeFa) Elektronika Industri
                  </p>
                </div>
              </div>
              <button
                onClick={() => setUnitModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveUnit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Nama / Judul Unit Usaha <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={unitForm.title}
                  onChange={(e) => setUnitForm({ ...unitForm, title: e.target.value })}
                  placeholder="Contoh: Jam Digital Masjid & Display Jadwal Sholat Otomatis"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Kategori Usaha</label>
                  <select
                    value={unitForm.category}
                    onChange={(e) => setUnitForm({ ...unitForm, category: e.target.value as any })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  >
                    <option value="produk">Produk Inovasi Mikrokontroler</option>
                    <option value="daur_ulang">Daur Ulang & Eco-Lighting</option>
                    <option value="jasa">Jasa Instalasi & Servis AC</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Estimasi Rentang Harga / Biaya</label>
                  <input
                    type="text"
                    required
                    value={unitForm.priceRange}
                    onChange={(e) => setUnitForm({ ...unitForm, priceRange: e.target.value })}
                    placeholder="Contoh: Rp 2.500.000 - Rp 6.000.000"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Tagline Singkat</label>
                <input
                  type="text"
                  value={unitForm.tagline}
                  onChange={(e) => setUnitForm({ ...unitForm, tagline: e.target.value })}
                  placeholder="Contoh: Akurasi Tinggi berbasis GPS & RTC presisi"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Deskripsi Singkat Layanan <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={2}
                  required
                  value={unitForm.description}
                  onChange={(e) => setUnitForm({ ...unitForm, description: e.target.value })}
                  placeholder="Jelaskan ringkasan produk atau jasa yang ditawarkan..."
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1 flex items-center justify-between">
                    <span>Keunggulan & Fitur Utama:</span>
                    <span className="text-[11px] text-blue-700 font-normal">Satu per baris</span>
                  </label>
                  <textarea
                    rows={3}
                    value={unitForm.featuresText}
                    onChange={(e) => setUnitForm({ ...unitForm, featuresText: e.target.value })}
                    placeholder="Sinkronisasi GPS Satelit&#10;Alarm Tartil Otomatis&#10;Garansi Servis 1 Tahun"
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1 flex items-center justify-between">
                    <span>Spesifikasi Teknis:</span>
                    <span className="text-[11px] text-slate-500 font-normal">Satu per baris</span>
                  </label>
                  <textarea
                    rows={3}
                    value={unitForm.specsText}
                    onChange={(e) => setUnitForm({ ...unitForm, specsText: e.target.value })}
                    placeholder="Modul LED P10 SMD Outdoor&#10;Mikrokontroler ESP32 Dual Core&#10;Power Supply Switching 5V 40A"
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Sasaran Pengguna / Target Pasar</label>
                  <input
                    type="text"
                    value={unitForm.targetAudience}
                    onChange={(e) => setUnitForm({ ...unitForm, targetAudience: e.target.value })}
                    placeholder="Masjid, Sekolah, Perkantoran, Industri"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Penanggung Jawab / Kontak</label>
                  <input
                    type="text"
                    value={unitForm.contactPerson}
                    onChange={(e) => setUnitForm({ ...unitForm, contactPerson: e.target.value })}
                    placeholder="Koordinator TeFa TEI"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <ImageUploader
                  value={unitForm.imageUrl}
                  onChange={(url) => setUnitForm({ ...unitForm, imageUrl: url })}
                  label="Foto Produk / Dokumentasi Unit Usaha"
                  placeholder="https://images.unsplash.com/..."
                  helpText="Unggah foto produk atau layanan wirausaha langsung dari HP/komputer."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setUnitModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-2 transition shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingUnit ? 'Simpan Perubahan' : 'Tambahkan Unit Usaha'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 7. MODAL QUICK AUTH ADMIN                                 */}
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
                  <p className="text-xs text-slate-500">Masuk untuk mengelola produk & unit usaha</p>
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

            <form onSubmit={handleQuickLogin} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">ID Pengguna Admin</label>
                <input
                  type="text"
                  required
                  placeholder="ID Admin (contoh: admin)"
                  value={authId}
                  onChange={(e) => {
                    setAuthId(e.target.value);
                    setAuthError('');
                  }}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Kata Sandi / Password Admin</label>
                <input
                  type="password"
                  required
                  placeholder="Masukkan kata sandi admin..."
                  value={authPassword}
                  onChange={(e) => {
                    setAuthPassword(e.target.value);
                    setAuthError('');
                  }}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-900"
                />
              </div>

              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] flex items-center justify-between">
                <span className="text-amber-900 font-medium">Bawaan: admin / admin123</span>
                <button
                  type="button"
                  onClick={() => {
                    setAuthId('admin');
                    setAuthPassword('admin123');
                    setAuthError('');
                  }}
                  className="px-2 py-0.5 rounded bg-amber-200 hover:bg-amber-300 font-bold text-slate-900 text-[10px]"
                >
                  Isi Otomatis
                </button>
              </div>

              {authError && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {authError}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalOpen(false);
                    setAuthId('');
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

    </div>
  );
};

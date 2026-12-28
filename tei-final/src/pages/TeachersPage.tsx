import React, { useState, useRef } from 'react';
import { useData } from '../context/DataContext';
import { Teacher } from '../types';
import { TeacherPhoto } from '../components/TeacherPhoto';
import { ImageUploader, compressImageFile } from '../components/ImageUploader';
import { 
  Users, 
  Award, 
  GraduationCap, 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  X,
  Mail,
  ShieldCheck,
  Search,
  Plus,
  Edit3,
  Trash2,
  Check,
  Camera,
  Briefcase
} from 'lucide-react';

export const TeachersPage: React.FC = () => {
  const { teachers, addTeacher, updateTeacher, deleteTeacher, isAdminLoggedIn, loginAdmin } = useData();
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // CRUD Modal States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingTeacherId, setEditingTeacherId] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [adminIdInput, setAdminIdInput] = useState('');
  const [adminPin, setAdminPin] = useState('');
  const [authError, setAuthError] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Quick Photo Upload for Admin
  const quickFileInputRef = useRef<HTMLInputElement>(null);
  const [photoTargetTeacherId, setPhotoTargetTeacherId] = useState<string | null>(null);

  const handleQuickPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !photoTargetTeacherId) return;
    try {
      const dataUrl = await compressImageFile(file);
      updateTeacher(photoTargetTeacherId, { imageUrl: dataUrl });
      setToastMessage('Foto guru berhasil diperbarui!');
      setTimeout(() => setToastMessage(null), 3000);
    } catch {
      alert('Gagal memproses file foto.');
    } finally {
      if (e.target) e.target.value = '';
      setPhotoTargetTeacherId(null);
    }
  };

  // Form Fields
  const [name, setName] = useState('');
  const [title, setTitle] = useState('Guru Produktif');
  const [role, setRole] = useState('Guru Produktif Kejuruan TEI');
  const [nip, setNip] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [education, setEducation] = useState('');
  const [subjectsText, setSubjectsText] = useState('');
  const [certificationsText, setCertificationsText] = useState('');
  const [quote, setQuote] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleOpenCreate = () => {
    if (!isAdminLoggedIn) {
      setAuthModalOpen(true);
      return;
    }
    setEditingTeacherId(null);
    setName('');
    setTitle('Guru Produktif');
    setRole('Guru Produktif Kejuruan TEI');
    setNip('');
    setSpecialization('');
    setEducation('');
    setSubjectsText('');
    setCertificationsText('');
    setQuote('');
    setImageUrl('');
    setIsFormModalOpen(true);
  };

  const handleOpenEdit = (teacher: Teacher, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isAdminLoggedIn) {
      setAuthModalOpen(true);
      return;
    }
    setEditingTeacherId(teacher.id);
    setName(teacher.name);
    setTitle(teacher.title || 'Guru Produktif');
    setRole(teacher.role || 'Guru Produktif Kejuruan TEI');
    setNip(teacher.nip || '');
    setSpecialization(teacher.specialization || '');
    setEducation(teacher.education || '');
    setSubjectsText(teacher.subjects ? teacher.subjects.join(', ') : '');
    setCertificationsText(teacher.certifications ? teacher.certifications.join(', ') : '');
    setQuote(teacher.quote || '');
    setImageUrl(teacher.imageUrl || '');
    setSelectedTeacher(null);
    setIsFormModalOpen(true);
  };

  const handleDeleteTeacher = (teacher: Teacher, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isAdminLoggedIn) {
      setAuthModalOpen(true);
      return;
    }
    if (window.confirm(`Apakah Anda yakin ingin menghapus data guru "${teacher.name}"?`)) {
      deleteTeacher(teacher.id);
      if (selectedTeacher?.id === teacher.id) {
        setSelectedTeacher(null);
      }
      showToast(`Data guru "${teacher.name}" berhasil dihapus.`);
    }
  };

  const handleSaveTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Nama guru wajib diisi.');
      return;
    }

    const parsedSubjects = subjectsText
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const parsedCertifications = certificationsText
      .split(',')
      .map(c => c.trim())
      .filter(c => c.length > 0);

    const payload = {
      name: name.trim(),
      title: title.trim() || 'Guru Produktif',
      role: role.trim() || 'Guru Produktif Kejuruan TEI',
      nip: nip.trim(),
      specialization: specialization.trim() || 'Otomasi Industri & Elektronika',
      education: education.trim() || 'S1 Pendidikan Teknik Elektro',
      subjects: parsedSubjects.length > 0 ? parsedSubjects : ['Sistem Kontrol Terprogram (PLC)', 'Mikrokontroler'],
      certifications: parsedCertifications.length > 0 ? parsedCertifications : ['Sertifikat Pendidik Profesional', 'Asesor Kompetensi BNSP'],
      quote: quote.trim() || 'Keahlian vokasi terapan membangun kemandirian masa depan.',
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80'
    };

    if (editingTeacherId) {
      updateTeacher(editingTeacherId, payload);
      showToast(`Data guru "${payload.name}" berhasil diperbarui!`);
    } else {
      addTeacher(payload);
      showToast(`Guru baru "${payload.name}" berhasil ditambahkan!`);
    }

    setIsFormModalOpen(false);
    setEditingTeacherId(null);
  };

  const handleAdminAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = adminIdInput.trim() || 'admin';
    const pw = adminPin.trim();
    if (await loginAdmin(id, pw)) {
      setAuthModalOpen(false);
      setAdminIdInput('');
      setAdminPin('');
      setAuthError(false);
      showToast('Login admin berhasil! Akses CRUD pendidik aktif.');
    } else {
      setAuthError(true);
    }
  };

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.subjects.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-amber-400 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 animate-fadeIn text-xs">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-800/80 text-blue-200 text-xs font-semibold">
            <Users className="w-3.5 h-3.5 text-amber-400" />
            <span>Pendidik & Tenaga Kependidikan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Tenaga Pendidik Produktif TEI
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Guru-guru kejuruan berdedikasi tinggi, berpendidikan linier Magister/Sarjana Teknik Elektro, bersertifikasi Asesor BNSP dan spesialis industri internasional.
          </p>
        </div>

        {/* CREATE: Tambah Guru Button (Khusus Admin) */}
        {isAdminLoggedIn && (
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleOpenCreate}
              className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Data Guru</span>
            </button>
          </div>
        )}
      </div>

      {/* Hidden File Input for Quick Photo Change */}
      <input
        ref={quickFileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleQuickPhotoUpload}
      />

      {/* Search Bar & Stats */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="text-xs font-semibold text-slate-600">
          Menampilkan <strong className="text-blue-900">{filteredTeachers.length}</strong> guru produktif & staf teknis bengkel
        </div>
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama guru / bidang keahlian..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none transition"
          />
        </div>
      </div>

      {/* Teachers Grid (READ with UPDATE & DELETE controls) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTeachers.map((teacher) => (
          <div
            key={teacher.id}
            className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between group relative"
          >
            <div>
              {/* Teacher Image */}
              <div className="relative h-64 bg-slate-100 overflow-hidden">
                <TeacherPhoto
                  teacher={teacher}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                
                {/* Admin Quick Action Floating Buttons */}
                {isAdminLoggedIn && (
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPhotoTargetTeacherId(teacher.id);
                        quickFileInputRef.current?.click();
                      }}
                      className="p-2 rounded-xl bg-blue-900/90 text-amber-300 hover:bg-blue-900 hover:text-amber-400 backdrop-blur-sm border border-blue-700 transition shadow"
                      title="Ganti Foto Guru Langsung (Unggah dari HP/Laptop)"
                    >
                      <Camera className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleOpenEdit(teacher, e)}
                      className="p-2 rounded-xl bg-slate-900/80 text-amber-300 hover:bg-slate-900 hover:text-amber-400 backdrop-blur-sm border border-slate-700 transition shadow"
                      title="Edit data guru ini"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteTeacher(teacher, e)}
                      className="p-2 rounded-xl bg-rose-950/80 text-rose-300 hover:bg-rose-900 hover:text-rose-200 backdrop-blur-sm border border-rose-800/60 transition shadow"
                      title="Hapus data guru ini"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <span className="px-2.5 py-0.5 rounded bg-blue-900/90 text-amber-300 font-bold text-[10px] uppercase tracking-wider backdrop-blur-sm">
                    {teacher.title}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1 leading-tight">
                    {teacher.name}
                  </h3>
                  {teacher.nip && (
                    <p className="text-[10px] text-slate-300 font-mono mt-0.5">NIP: {teacher.nip}</p>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Spesialisasi</span>
                  <p className="text-xs font-bold text-blue-900 mt-0.5">{teacher.specialization}</p>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Pendidikan Terakhir</span>
                  <p className="text-xs text-slate-700 mt-0.5">{teacher.education}</p>
                </div>

                {/* Certifications preview */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Sertifikasi & Kompetensi:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {teacher.certifications.slice(0, 2).map((cert, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-medium rounded-md border border-slate-200">
                        {cert}
                      </span>
                    ))}
                    {teacher.certifications.length > 2 && (
                      <span className="px-1.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-md">
                        +{teacher.certifications.length - 2} lagi
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Button Actions */}
            <div className="p-6 pt-0 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedTeacher(teacher)}
                className="flex-1 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-900 text-white font-bold text-xs transition"
              >
                Lihat Profil Lengkap
              </button>
              {isAdminLoggedIn && (
                <button
                  type="button"
                  onClick={(e) => handleOpenEdit(teacher, e)}
                  className="p-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 transition border border-amber-300"
                  title="Edit Data"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* ========================================================
          DETAIL TEACHER MODAL (READ with UPDATE & DELETE)
          ======================================================== */}
      {selectedTeacher && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="p-6 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white flex items-start justify-between relative">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-amber-400 shrink-0 bg-slate-800">
                  <TeacherPhoto
                    teacher={selectedTeacher}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="px-2 py-0.5 bg-amber-500 text-slate-950 text-[10px] font-bold rounded uppercase">
                    {selectedTeacher.title}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">{selectedTeacher.name}</h3>
                  <p className="text-xs text-slate-300">{selectedTeacher.role}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTeacher(null)}
                className="p-1 rounded-full text-slate-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs">
              {selectedTeacher.quote && (
                <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 text-blue-950 italic">
                  "{selectedTeacher.quote}"
                </div>
              )}

              <div>
                <h4 className="font-bold text-slate-500 uppercase tracking-wider">Bidang Keahlian & Spesialisasi</h4>
                <p className="font-semibold text-slate-900 text-sm mt-0.5">{selectedTeacher.specialization}</p>
              </div>

              <div>
                <h4 className="font-bold text-slate-500 uppercase tracking-wider">Riwayat Pendidikan</h4>
                <p className="text-slate-700 mt-0.5">{selectedTeacher.education}</p>
              </div>

              <div>
                <h4 className="font-bold text-slate-500 uppercase tracking-wider mb-1.5">Sertifikasi Kompetensi & Profesi</h4>
                <div className="space-y-1.5">
                  {selectedTeacher.certifications.map((c, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-500 uppercase tracking-wider mb-1.5">Mata Pelajaran yang Diampu</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTeacher.subjects.map((sub, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-md bg-blue-100 text-blue-900 font-semibold text-xs">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer with Edit/Delete Actions */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
              {isAdminLoggedIn ? (
                <div className="flex items-center gap-2 w-full">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(selectedTeacher)}
                    className="flex-1 py-2 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Data Guru Ini</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteTeacher(selectedTeacher)}
                    className="py-2 px-4 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSelectedTeacher(null)}
                  className="ml-auto px-5 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs"
                >
                  Tutup
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      {/* ========================================================
          CREATE & UPDATE FORM MODAL
          ======================================================== */}
      {isFormModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn"
          onClick={() => setIsFormModalOpen(false)}
        >
          <div 
            className="bg-white rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl border border-slate-200 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Form Header */}
            <div className="p-6 bg-gradient-to-r from-blue-950 to-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-slate-950 font-bold ${editingTeacherId ? 'bg-amber-400' : 'bg-emerald-400'}`}>
                  {editingTeacherId ? <Edit3 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">
                    {editingTeacherId ? 'Edit Data Guru' : 'Tambah Guru & Staf Baru'}
                  </h3>
                  <p className="text-xs text-slate-300">
                    Tenaga Pendidik Jurusan Teknik Elektronika Industri
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsFormModalOpen(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Inputs */}
            <form onSubmit={handleSaveTeacher} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
              {/* Nama Guru */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Nama Lengkap & Gelar *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ir. Budi Santoso, M.T."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              {/* Title / Jabatan */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Jabatan / Sebutan Singkat</label>
                  <input
                    type="text"
                    placeholder="Contoh: Kepala Konsentrasi Keahlian / Guru Produktif"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">NIP (Opsional)</label>
                  <input
                    type="text"
                    placeholder="Contoh: 19820514 200801 1 009"
                    value={nip}
                    onChange={(e) => setNip(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Spesialisasi */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Bidang Keahlian / Spesialisasi</label>
                <input
                  type="text"
                  placeholder="Contoh: Sistem Otomasi PLC, Pneumatik, & SCADA Industri"
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              {/* Pendidikan */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Riwayat Pendidikan Terakhir</label>
                <input
                  type="text"
                  placeholder="Contoh: S2 Teknik Elektro Otomasi ITS Surabaya"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              {/* Mata Pelajaran (Dipisah Koma) */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700">
                  Mata Pelajaran yang Diampu (Pisahkan dengan tanda koma)
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Pemrograman PLC, Rangkaian Elektronika, Sensor & Tranduser"
                  value={subjectsText}
                  onChange={(e) => setSubjectsText(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              {/* Sertifikasi (Dipisah Koma) */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700">
                  Sertifikasi & Lisensi Keahlian (Pisahkan dengan tanda koma)
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Asesor Kompetensi LSP BNSP, Schneider Certified Integrator"
                  value={certificationsText}
                  onChange={(e) => setCertificationsText(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              {/* Motto / Kutipan */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Motto / Pesan Guru (Opsional)</label>
                <input
                  type="text"
                  placeholder="Contoh: Presisi dalam berkarya, unggul dalam teknologi."
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              {/* Foto Guru via ImageUploader */}
              <div className="pt-2 border-t border-slate-100">
                <ImageUploader
                  value={imageUrl}
                  onChange={setImageUrl}
                  label="Foto Guru Resmi"
                  placeholder="https://images.unsplash.com/..."
                  showOfficialPreset={true}
                  helpText="Unggah foto resmi guru dari HP/Laptop atau tempel URL link gambar."
                />
              </div>

              {/* Form Buttons */}
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsFormModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold flex items-center gap-1.5 transition shadow"
                >
                  <Check className="w-4 h-4" />
                  <span>{editingTeacherId ? 'Simpan Perubahan' : 'Tambahkan Guru'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QUICK ADMIN AUTH MODAL */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl border border-slate-200 text-left space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">Verifikasi Login Pengurus</h3>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600">
              Masukkan ID dan Sandi Administrator untuk mengaktifkan fitur CRUD dan unggah foto lokal pendidik.
            </p>
            <form onSubmit={handleAdminAuth} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">ID Pengguna Admin</label>
                <input
                  type="text"
                  placeholder="ID Admin (contoh: admin)"
                  value={adminIdInput}
                  onChange={(e) => {
                    setAdminIdInput(e.target.value);
                    setAuthError(false);
                  }}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Kata Sandi / Password</label>
                <input
                  type="password"
                  placeholder="Password Admin (contoh: admin123)"
                  value={adminPin}
                  onChange={(e) => {
                    setAdminPin(e.target.value);
                    setAuthError(false);
                  }}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              {authError && (
                <p className="text-[11px] text-rose-600 font-bold bg-rose-50 p-2 rounded-lg border border-rose-200">
                  ID atau Sandi tidak sesuai. Gunakan ID: admin dan PW: admin123
                </p>
              )}

              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] flex items-center justify-between">
                <span className="text-amber-900 font-medium">Bawaan: admin / admin123</span>
                <button
                  type="button"
                  onClick={() => {
                    setAdminIdInput('admin');
                    setAdminPin('admin123');
                    setAuthError(false);
                  }}
                  className="px-2 py-0.5 rounded bg-amber-200 hover:bg-amber-300 font-bold text-slate-900 text-[10px]"
                >
                  Isi Otomatis
                </button>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold shadow"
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

import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { StudentProject, ActivityGallery } from '../types';
import { ImageUploader } from '../components/ImageUploader';
import { 
  FolderKanban, 
  Cpu, 
  Building2, 
  MapPin, 
  Calendar, 
  Award, 
  CheckCircle2, 
  Maximize2, 
  X, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Lock, 
  Check, 
  Sparkles,
  Search
} from 'lucide-react';

const DEFAULT_PROJECT_IMG = 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80';
const DEFAULT_ACTIVITY_IMG = 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&auto=format&fit=crop&q=80';

export const GalleryPortfolioPage: React.FC = () => {
  const { 
    projects, 
    addProject, 
    updateProject, 
    deleteProject, 
    activities, 
    addActivity, 
    updateActivity, 
    deleteActivity, 
    isAdminLoggedIn, 
    loginAdmin 
  } = useData();

  const [activeTab, setActiveTab] = useState<'karya' | 'pkl' | 'kunjungan'>('karya');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Read Modal state
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<ActivityGallery | null>(null);

  // Project Create/Edit Modal state
  const [projectModalOpen, setProjectModalOpen] = useState<boolean>(false);
  const [editingProject, setEditingProject] = useState<StudentProject | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    category: 'iot' as StudentProject['category'],
    year: '2025',
    description: '',
    imageUrl: '',
    award: '',
    supervisor: 'Drs. H. Mulyadi, M.T.',
    studentsText: '',
    featuresText: '',
    componentsText: ''
  });

  // Activity Create/Edit Modal state
  const [activityModalOpen, setActivityModalOpen] = useState<boolean>(false);
  const [editingActivity, setEditingActivity] = useState<ActivityGallery | null>(null);
  const [activityForm, setActivityForm] = useState({
    title: '',
    type: 'pkl' as ActivityGallery['type'],
    date: 'Maret 2025',
    location: '',
    description: '',
    imageUrl: '',
    partnerCompany: ''
  });

  // Admin Quick Auth state
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authPassword, setAuthPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [pendingAction, setPendingAction] = useState<{
    type: 'create-project' | 'edit-project' | 'create-activity' | 'edit-activity';
    data?: any;
  } | null>(null);

  // Toast feedback state
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // Filtered Lists
  const pklActivities = activities.filter(a => a.type === 'pkl');
  const kiActivities = activities.filter(a => a.type !== 'pkl');

  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.supervisor.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.students.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredPkl = pklActivities.filter(a =>
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (a.partnerCompany && a.partnerCompany.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredKi = kiActivities.filter(a =>
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (a.partnerCompany && a.partnerCompany.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // ================= PROJECT CRUD HANDLERS =================
  const handleOpenCreateProject = () => {
    if (!isAdminLoggedIn) {
      setPendingAction({ type: 'create-project' });
      setAuthModalOpen(true);
      return;
    }
    setEditingProject(null);
    setProjectForm({
      title: '',
      category: 'iot',
      year: new Date().getFullYear().toString(),
      description: '',
      imageUrl: '',
      award: '',
      supervisor: 'Drs. H. Mulyadi, M.T.',
      studentsText: '',
      featuresText: '',
      componentsText: ''
    });
    setProjectModalOpen(true);
  };

  const handleOpenEditProject = (proj: StudentProject, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isAdminLoggedIn) {
      setPendingAction({ type: 'edit-project', data: proj });
      setAuthModalOpen(true);
      return;
    }
    setEditingProject(proj);
    setProjectForm({
      title: proj.title,
      category: proj.category,
      year: proj.year,
      description: proj.description,
      imageUrl: proj.imageUrl || '',
      award: proj.award || '',
      supervisor: proj.supervisor,
      studentsText: proj.students.join(', '),
      featuresText: proj.features.join('\n'),
      componentsText: proj.components.join(', ')
    });
    setProjectModalOpen(true);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title.trim()) {
      alert('Judul proyek karya siswa wajib diisi.');
      return;
    }

    const students = projectForm.studentsText
      .split(/[,;\n]/)
      .map(s => s.trim())
      .filter(Boolean);

    const features = projectForm.featuresText
      .split(/[\n;]/)
      .map(s => s.trim())
      .filter(Boolean);

    const components = projectForm.componentsText
      .split(/[,;\n]/)
      .map(s => s.trim())
      .filter(Boolean);

    const projectData = {
      title: projectForm.title.trim(),
      category: projectForm.category,
      year: projectForm.year.trim() || new Date().getFullYear().toString(),
      description: projectForm.description.trim() || 'Karya inovasi rancang bangun elektronika dan otomasi.',
      imageUrl: projectForm.imageUrl.trim() || DEFAULT_PROJECT_IMG,
      features: features.length > 0 ? features : ['Monitoring & Otomasi Real-time', 'Sistem Fail-safe Terintegrasi'],
      components: components.length > 0 ? components : ['Mikrokontroler ESP32', 'Modul Relay & Sensor'],
      students: students.length > 0 ? students : ['Siswa Angkatan ' + projectForm.year],
      supervisor: projectForm.supervisor.trim() || 'Tim Guru Kejuruan TEI',
      award: projectForm.award.trim() || undefined
    };

    if (editingProject) {
      updateProject(editingProject.id, projectData);
      if (selectedProject?.id === editingProject.id) {
        setSelectedProject({ ...selectedProject, ...projectData });
      }
      showToast(`Karya "${projectForm.title}" berhasil diperbarui!`);
    } else {
      addProject(projectData);
      showToast(`Karya inovasi "${projectForm.title}" berhasil ditambahkan!`);
    }

    setProjectModalOpen(false);
  };

  const handleDeleteProject = (proj: StudentProject, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isAdminLoggedIn) {
      setAuthModalOpen(true);
      return;
    }
    if (window.confirm(`Apakah Anda yakin ingin menghapus karya "${proj.title}"?`)) {
      deleteProject(proj.id);
      if (selectedProject?.id === proj.id) {
        setSelectedProject(null);
      }
      showToast(`Karya "${proj.title}" telah dihapus.`);
    }
  };

  // ================= ACTIVITY CRUD HANDLERS =================
  const handleOpenCreateActivity = (type: ActivityGallery['type']) => {
    if (!isAdminLoggedIn) {
      setPendingAction({ type: 'create-activity', data: { type } });
      setAuthModalOpen(true);
      return;
    }
    setEditingActivity(null);
    setActivityForm({
      title: '',
      type: type,
      date: 'Tahun Pelajaran ' + new Date().getFullYear(),
      location: '',
      description: '',
      imageUrl: '',
      partnerCompany: ''
    });
    setActivityModalOpen(true);
  };

  const handleOpenEditActivity = (act: ActivityGallery, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isAdminLoggedIn) {
      setPendingAction({ type: 'edit-activity', data: act });
      setAuthModalOpen(true);
      return;
    }
    setEditingActivity(act);
    setActivityForm({
      title: act.title,
      type: act.type,
      date: act.date,
      location: act.location,
      description: act.description,
      imageUrl: act.imageUrl || '',
      partnerCompany: act.partnerCompany || ''
    });
    setActivityModalOpen(true);
  };

  const handleSaveActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activityForm.title.trim() || !activityForm.location.trim()) {
      alert('Judul kegiatan dan lokasi wajib diisi.');
      return;
    }

    const activityData = {
      title: activityForm.title.trim(),
      type: activityForm.type,
      date: activityForm.date.trim() || '2025',
      location: activityForm.location.trim(),
      description: activityForm.description.trim() || 'Dokumentasi kegiatan pembelajaran dan kemitraan industri.',
      imageUrl: activityForm.imageUrl.trim() || DEFAULT_ACTIVITY_IMG,
      partnerCompany: activityForm.partnerCompany.trim() || undefined
    };

    if (editingActivity) {
      updateActivity(editingActivity.id, activityData);
      if (selectedActivity?.id === editingActivity.id) {
        setSelectedActivity({ ...selectedActivity, ...activityData });
      }
      showToast(`Dokumentasi "${activityForm.title}" berhasil diperbarui!`);
    } else {
      addActivity(activityData);
      showToast(`Dokumentasi "${activityForm.title}" berhasil ditambahkan!`);
    }

    setActivityModalOpen(false);
  };

  const handleDeleteActivity = (act: ActivityGallery, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isAdminLoggedIn) {
      setAuthModalOpen(true);
      return;
    }
    if (window.confirm(`Apakah Anda yakin ingin menghapus kegiatan "${act.title}"?`)) {
      deleteActivity(act.id);
      if (selectedActivity?.id === act.id) {
        setSelectedActivity(null);
      }
      showToast(`Kegiatan "${act.title}" telah dihapus.`);
    }
  };

  // ================= ADMIN QUICK LOGIN =================
  const handleQuickLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await loginAdmin('admin', authPassword);
    if (success) {
      setAuthModalOpen(false);
      setAuthPassword('');
      setAuthError('');
      showToast('Login admin berhasil!');
      if (pendingAction) {
        if (pendingAction.type === 'create-project') handleOpenCreateProject();
        else if (pendingAction.type === 'edit-project') handleOpenEditProject(pendingAction.data);
        else if (pendingAction.type === 'create-activity') handleOpenCreateActivity(pendingAction.data?.type || 'pkl');
        else if (pendingAction.type === 'edit-activity') handleOpenEditActivity(pendingAction.data);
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
            <FolderKanban className="w-3.5 h-3.5 text-amber-400" />
            <span>Dokumentasi Vokasi & Rekayasa Teknologi</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Galeri Kegiatan & Portofolio Siswa
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Kumpulan hasil karya inovatif siswa, rekam jejak Praktik Kerja Lapangan (PKL) 6 bulan di industri manufaktur, dan kunjungan industri ke perusahaan teknologi terkemuka.
          </p>
          {isAdminLoggedIn && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Mode Pengurus Aktif: Anda memiliki akses penuh untuk Menambah (Create), Mengedit (Update), dan Menghapus (Delete) portofolio & kegiatan.</span>
            </div>
          )}
        </div>

        { isAdminLoggedIn && (
        <div className="shrink-0">
          {activeTab === 'karya' ? (
            <button
              type="button"
              onClick={handleOpenCreateProject}
              className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Karya Siswa</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleOpenCreateActivity(activeTab === 'pkl' ? 'pkl' : 'kunjungan_industri')}
              className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Dokumentasi {activeTab === 'pkl' ? 'PKL' : 'Kunjungan'}</span>
            </button>
          )}
        </div>
        )}
      </div>

      {/* Navigation Tabs (3 Main Sections) */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-1">
          <button
            id="tab-karya-btn"
            onClick={() => { setActiveTab('karya'); setSearchQuery(''); }}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === 'karya'
                ? 'bg-blue-900 text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Cpu className="w-4 h-4 text-amber-300" />
            <span>1. Karya & Produk Siswa ({projects.length})</span>
          </button>

          <button
            id="tab-pkl-btn"
            onClick={() => { setActiveTab('pkl'); setSearchQuery(''); }}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === 'pkl'
                ? 'bg-blue-900 text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Building2 className="w-4 h-4 text-cyan-300" />
            <span>2. Praktik Kerja Lapangan (PKL) ({pklActivities.length})</span>
          </button>

          <button
            id="tab-kunjungan-btn"
            onClick={() => { setActiveTab('kunjungan'); setSearchQuery(''); }}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === 'kunjungan'
                ? 'bg-blue-900 text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <MapPin className="w-4 h-4 text-emerald-300" />
            <span>3. Kunjungan Industri ({kiActivities.length})</span>
          </button>
        </div>

        {/* Search Box */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari karya atau kegiatan..."
            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-900"
          />
        </div>
      </div>

      {/* 1. KARYA & PRODUK SISWA VIEW */}
      {activeTab === 'karya' && (
        <div className="space-y-8 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Produk Teknologi Terapan Siswa TEI</h2>
              <p className="text-xs text-slate-500">Hasil pembelajaran Teaching Factory (TeFa), perakitan mikrokontroler, PLC dan IoT</p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 bg-amber-100 text-amber-900 rounded-lg self-start sm:self-auto">
              ★ Produk Berstandar Inovasi & Lomba
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-60 overflow-hidden bg-slate-900">
                    <img
                      src={proj.imageUrl}
                      alt={proj.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = DEFAULT_PROJECT_IMG;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-blue-900/90 text-amber-300 font-bold text-xs backdrop-blur-sm shadow">
                      {proj.category.toUpperCase()} · {proj.year}
                    </div>

                    {proj.award && (
                      <div className="absolute bottom-3 left-3 right-3 px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs shadow truncate">
                        ★ {proj.award}
                      </div>
                    )}
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-900 transition">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed line-clamp-3">
                        {proj.description}
                      </p>
                    </div>

                    {/* Features list */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-100">
                      <span className="text-xs font-bold text-slate-800">Fitur & Keunggulan Produk:</span>
                      <ul className="space-y-1 text-xs text-slate-600">
                        {proj.features.slice(0, 3).map((f, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Team & Supervisor */}
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-[11px] space-y-1">
                      <div className="text-slate-700 truncate">
                        <strong className="text-slate-900">Tim Siswa:</strong> {proj.students.join(', ')}
                      </div>
                      <div className="text-slate-500 truncate">
                        <strong>Pembimbing:</strong> {proj.supervisor}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-2">
                  <button
                    onClick={() => setSelectedProject(proj)}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-blue-900 text-white font-bold text-xs transition flex items-center justify-center gap-1.5"
                  >
                    <span>Detail Komponen & Skema Kerja</span>
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>

                  {isAdminLoggedIn && (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={(e) => handleOpenEditProject(proj, e)}
                        className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-emerald-50 text-emerald-700 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 text-xs font-bold transition flex items-center justify-center gap-1.5"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Karya</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleDeleteProject(proj, e)}
                        className="py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition flex items-center justify-center"
                        title="Hapus Karya"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
              <p className="text-sm font-semibold text-slate-700">Tidak ada karya yang cocok dengan pencarian Anda.</p>
              <button
                onClick={() => setSearchQuery('')}
                className="px-4 py-2 text-xs font-bold bg-blue-900 text-white rounded-xl"
              >
                Reset Pencarian
              </button>
            </div>
          )}
        </div>
      )}

      {/* 2. PRAKTIK KERJA LAPANGAN (PKL) VIEW */}
      {activeTab === 'pkl' && (
        <div className="space-y-8 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Dokumentasi Praktik Kerja Lapangan (PKL) Siswa</h2>
              <p className="text-xs text-slate-500">Pengalaman kerja nyata selama 6 bulan di divisi maintenance, instrumen, dan otomasi industri</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPkl.map((act) => (
              <div
                key={act.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-slate-900">
                    <img
                      src={act.imageUrl}
                      alt={act.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = DEFAULT_ACTIVITY_IMG;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-blue-900/90 text-white font-bold text-[11px]">
                      PKL Industri
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center gap-1.5 text-[11px] text-amber-700 font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{act.date}</span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-900 transition">
                      {act.title}
                    </h3>

                    <div className="space-y-1 text-xs text-slate-600">
                      {act.partnerCompany && (
                        <div className="flex items-center gap-1.5 text-blue-900 font-semibold truncate">
                          <Building2 className="w-3.5 h-3.5 shrink-0" />
                          <span>{act.partnerCompany}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1.5 text-slate-500 truncate">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{act.location}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {act.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 space-y-2">
                  <button
                    onClick={() => setSelectedActivity(act)}
                    className="w-full py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-blue-950 font-bold text-xs border border-slate-200 hover:border-blue-300 transition flex items-center justify-center gap-1"
                  >
                    <span>Detail Dokumentasi</span>
                    <Maximize2 className="w-3 h-3" />
                  </button>

                  {isAdminLoggedIn && (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={(e) => handleOpenEditActivity(act, e)}
                        className="flex-1 py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-emerald-50 text-emerald-700 hover:text-emerald-800 border border-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleDeleteActivity(act, e)}
                        className="py-1.5 px-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition flex items-center justify-center"
                        title="Hapus Kegiatan"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredPkl.length === 0 && (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
              <p className="text-sm font-semibold text-slate-700">Tidak ada dokumentasi PKL yang cocok dengan pencarian Anda.</p>
              <button
                onClick={() => setSearchQuery('')}
                className="px-4 py-2 text-xs font-bold bg-blue-900 text-white rounded-xl"
              >
                Reset Pencarian
              </button>
            </div>
          )}
        </div>
      )}

      {/* 3. KUNJUNGAN INDUSTRI (KI) VIEW */}
      {activeTab === 'kunjungan' && (
        <div className="space-y-8 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Kunjungan Industri & Eksplorasi Pabrik Manufaktur</h2>
              <p className="text-xs text-slate-500">Mengenalkan ekosistem kerja otomasi, assembly line robotik, dan budaya 5R industri Jepang</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredKi.map((act) => (
              <div
                key={act.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-slate-900">
                    <img
                      src={act.imageUrl}
                      alt={act.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = DEFAULT_ACTIVITY_IMG;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-emerald-700 text-white font-bold text-[11px]">
                      Kunjungan Industri
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center gap-1.5 text-[11px] text-amber-700 font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{act.date}</span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-900 transition">
                      {act.title}
                    </h3>

                    <div className="space-y-1 text-xs text-slate-600">
                      {act.partnerCompany && (
                        <div className="flex items-center gap-1.5 text-blue-900 font-semibold truncate">
                          <Building2 className="w-3.5 h-3.5 shrink-0" />
                          <span>{act.partnerCompany}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1.5 text-slate-500 truncate">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{act.location}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {act.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 space-y-2">
                  <button
                    onClick={() => setSelectedActivity(act)}
                    className="w-full py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-blue-950 font-bold text-xs border border-slate-200 hover:border-blue-300 transition flex items-center justify-center gap-1"
                  >
                    <span>Detail Dokumentasi</span>
                    <Maximize2 className="w-3 h-3" />
                  </button>

                  {isAdminLoggedIn && (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={(e) => handleOpenEditActivity(act, e)}
                        className="flex-1 py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-emerald-50 text-emerald-700 hover:text-emerald-800 border border-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleDeleteActivity(act, e)}
                        className="py-1.5 px-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition flex items-center justify-center"
                        title="Hapus Kegiatan"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredKi.length === 0 && (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
              <p className="text-sm font-semibold text-slate-700">Tidak ada kunjungan industri yang cocok dengan pencarian Anda.</p>
              <button
                onClick={() => setSearchQuery('')}
                className="px-4 py-2 text-xs font-bold bg-blue-900 text-white rounded-xl"
              >
                Reset Pencarian
              </button>
            </div>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* 1. MODAL DETAIL KARYA SISWA (READ VIEW)                   */}
      {/* ========================================================= */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            
            <div className="relative h-64 bg-slate-900 shrink-0">
              <img
                src={selectedProject.imageUrl}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = DEFAULT_PROJECT_IMG;
                }}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 transition"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="px-2.5 py-0.5 rounded bg-blue-600 text-white text-[11px] font-bold uppercase">
                  {selectedProject.category.toUpperCase()} · TAHUN {selectedProject.year}
                </span>
                <h3 className="text-xl font-bold text-white mt-1">{selectedProject.title}</h3>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs">
              {selectedProject.award && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-bold flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{selectedProject.award}</span>
                </div>
              )}

              <div>
                <h4 className="font-bold text-slate-500 uppercase tracking-wider">Deskripsi Teknis</h4>
                <p className="text-slate-700 mt-1 leading-relaxed">{selectedProject.description}</p>
              </div>

              <div>
                <h4 className="font-bold text-slate-500 uppercase tracking-wider mb-1.5">Fitur Utama Sistem</h4>
                <div className="space-y-1.5">
                  {selectedProject.features.map((f, i) => (
                    <div key={i} className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-500 uppercase tracking-wider mb-1.5">Komponen Elektronika & Modul Utama</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.components.map((c, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-900 font-semibold">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="text-slate-800">
                  <strong>Tim Pengembang:</strong> {selectedProject.students.join(', ')}
                </div>
                <div className="text-slate-600">
                  <strong>Guru Pembimbing:</strong> {selectedProject.supervisor}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              {isAdminLoggedIn ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const proj = selectedProject;
                      setSelectedProject(null);
                      handleOpenEditProject(proj);
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Karya</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(selectedProject)}
                    className="px-3.5 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold text-xs flex items-center gap-1.5 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              ) : <div />}

              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs"
              >
                Tutup
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. MODAL DETAIL KEGIATAN PKL / KI (READ VIEW)             */}
      {/* ========================================================= */}
      {selectedActivity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            
            <div className="relative h-64 bg-slate-900 shrink-0">
              <img
                src={selectedActivity.imageUrl}
                alt={selectedActivity.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = DEFAULT_ACTIVITY_IMG;
                }}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedActivity(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 transition"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="px-2.5 py-0.5 rounded bg-amber-500 text-slate-950 text-[11px] font-bold uppercase">
                  {selectedActivity.type === 'pkl' ? 'Praktik Kerja Lapangan' : 'Kunjungan Industri & Kegiatan'}
                </span>
                <h3 className="text-lg font-bold text-white mt-1">{selectedActivity.title}</h3>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs">
              <div className="flex flex-wrap gap-4 text-slate-600 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span>Waktu: <strong>{selectedActivity.date}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-rose-600" />
                  <span>Lokasi: <strong>{selectedActivity.location}</strong></span>
                </div>
                {selectedActivity.partnerCompany && (
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-emerald-600" />
                    <span>Perusahaan: <strong>{selectedActivity.partnerCompany}</strong></span>
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-bold text-slate-500 uppercase tracking-wider">Ulasan Kegiatan</h4>
                <p className="text-slate-700 mt-1 leading-relaxed text-sm">{selectedActivity.description}</p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              {isAdminLoggedIn ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const act = selectedActivity;
                      setSelectedActivity(null);
                      handleOpenEditActivity(act);
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Kegiatan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteActivity(selectedActivity)}
                    className="px-3.5 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold text-xs flex items-center gap-1.5 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              ) : <div />}

              <button
                onClick={() => setSelectedActivity(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs"
              >
                Tutup
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 3. MODAL FORM KARYA SISWA (CREATE & UPDATE)               */}
      {/* ========================================================= */}
      {projectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp max-h-[92vh] overflow-y-auto">
            
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-blue-900 text-amber-300 font-bold">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {editingProject ? 'Edit Karya Inovasi Siswa' : 'Tambah Karya Inovasi Siswa Baru'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Teaching Factory (TeFa) & Portofolio Rekayasa TEI
                  </p>
                </div>
              </div>
              <button
                onClick={() => setProjectModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Nama / Judul Karya Inovasi <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  placeholder="Contoh: Mesin Sortir Benda Logam Berbasis PLC & Sensor Induktif"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Kategori Rekayasa</label>
                  <select
                    value={projectForm.category}
                    onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value as any })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  >
                    <option value="iot">Internet of Things (IoT)</option>
                    <option value="otomasi">Otomasi Industri & PLC</option>
                    <option value="robotika">Robotika & Vision System</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Tahun Pembuatan</label>
                  <input
                    type="text"
                    required
                    value={projectForm.year}
                    onChange={(e) => setProjectForm({ ...projectForm, year: e.target.value })}
                    placeholder="Contoh: 2025"
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Penghargaan / Lomba (Opsional)</label>
                <input
                  type="text"
                  value={projectForm.award}
                  onChange={(e) => setProjectForm({ ...projectForm, award: e.target.value })}
                  placeholder="Contoh: Juara 1 LKS Otomasi Tingkat Provinsi Jawa Barat 2025"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">Deskripsi Teknis Cara Kerja</label>
                <textarea
                  rows={3}
                  required
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  placeholder="Jelaskan prinsip kerja alat, algoritma kontrol, dan kegunaannya..."
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1 flex items-center justify-between">
                    <span>Fitur Unggulan Produk:</span>
                    <span className="text-[11px] text-blue-700 font-normal">Satu per baris</span>
                  </label>
                  <textarea
                    rows={3}
                    value={projectForm.featuresText}
                    onChange={(e) => setProjectForm({ ...projectForm, featuresText: e.target.value })}
                    placeholder="Deteksi Kecepatan 120 pcs/menit&#10;Koneksi Cloud Dashboard&#10;Emergency Stop Pneumatik"
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1 flex items-center justify-between">
                    <span>Komponen Elektronika:</span>
                    <span className="text-[11px] text-slate-500 font-normal">Pisahkan dengan koma</span>
                  </label>
                  <textarea
                    rows={3}
                    value={projectForm.componentsText}
                    onChange={(e) => setProjectForm({ ...projectForm, componentsText: e.target.value })}
                    placeholder="PLC Omron CP1E, Sensor Induktif Autonics, Silinder SMC, Modul ESP32"
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Nama Anggota Tim Siswa (pisahkan koma)</label>
                  <input
                    type="text"
                    value={projectForm.studentsText}
                    onChange={(e) => setProjectForm({ ...projectForm, studentsText: e.target.value })}
                    placeholder="Rafi Ahmad, Aditya Pratama, Bayu Setiawan"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Guru Pembimbing Teknis</label>
                  <input
                    type="text"
                    value={projectForm.supervisor}
                    onChange={(e) => setProjectForm({ ...projectForm, supervisor: e.target.value })}
                    placeholder="Drs. H. Mulyadi, M.T."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <ImageUploader
                  value={projectForm.imageUrl}
                  onChange={(url) => setProjectForm({ ...projectForm, imageUrl: url })}
                  label="Foto Produk / Karya Siswa"
                  placeholder="https://images.unsplash.com/..."
                  helpText="Unggah foto modul atau mesin inovasi siswa langsung dari perangkat."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setProjectModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-2 transition shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingProject ? 'Simpan Perubahan' : 'Tambahkan Karya'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. MODAL FORM KEGIATAN PKL / KI (CREATE & UPDATE)         */}
      {/* ========================================================= */}
      {activityModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 animate-scaleUp max-h-[92vh] overflow-y-auto">
            
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-700 text-white font-bold">
                  {activityForm.type === 'pkl' ? <Building2 className="w-5 h-5" /> : <MapPin className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {editingActivity ? 'Edit Dokumentasi Kegiatan' : 'Tambah Dokumentasi Kegiatan Baru'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {activityForm.type === 'pkl' ? 'Praktik Kerja Lapangan (PKL) Industri' : 'Kunjungan Industri & Studi Ekskursi'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActivityModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveActivity} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Judul Kegiatan Dokumentasi <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={activityForm.title}
                  onChange={(e) => setActivityForm({ ...activityForm, title: e.target.value })}
                  placeholder="Contoh: On Job Training Divisi Otomasi Manufaktur"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Tipe Kegiatan</label>
                  <select
                    value={activityForm.type}
                    onChange={(e) => setActivityForm({ ...activityForm, type: e.target.value as any })}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  >
                    <option value="pkl">Praktik Kerja Lapangan (PKL)</option>
                    <option value="kunjungan">Kunjungan Industri</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">Waktu / Tanggal</label>
                  <input
                    type="text"
                    required
                    value={activityForm.date}
                    onChange={(e) => setActivityForm({ ...activityForm, date: e.target.value })}
                    placeholder="Contoh: Januari - Juni 2025"
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Perusahaan / Mitra Industri</label>
                  <input
                    type="text"
                    value={activityForm.partnerCompany}
                    onChange={(e) => setActivityForm({ ...activityForm, partnerCompany: e.target.value })}
                    placeholder="Contoh: PT Omron Manufacturing of Indonesia"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1">
                    Lokasi / Kota <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={activityForm.location}
                    onChange={(e) => setActivityForm({ ...activityForm, location: e.target.value })}
                    placeholder="Contoh: Kawasan Industri EJIP, Cikarang"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1">
                  Deskripsi Kegiatan <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={activityForm.description}
                  onChange={(e) => setActivityForm({ ...activityForm, description: e.target.value })}
                  placeholder="Ceritakan ruang lingkup pembelajaran siswa, mesin yang dipelajari, serta kompetensi industri yang diperoleh..."
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 font-medium focus:border-blue-800 focus:outline-none"
                />
              </div>

              <div className="pt-2 border-t border-slate-100">
                <ImageUploader
                  value={activityForm.imageUrl}
                  onChange={(url) => setActivityForm({ ...activityForm, imageUrl: url })}
                  label="Foto Dokumentasi Kegiatan"
                  placeholder="https://images.unsplash.com/..."
                  helpText="Unggah foto kegiatan PKL atau kunjungan industri."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActivityModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-2 transition shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingActivity ? 'Simpan Perubahan' : 'Tambahkan Kegiatan'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 5. MODAL QUICK AUTH ADMIN                                 */}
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
                  <p className="text-xs text-slate-500">Masuk untuk mengelola portofolio & galeri kegiatan</p>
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
                <label className="block font-bold text-slate-700 mb-1">
                  Password Admin
                </label>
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

    </div>
  );
};

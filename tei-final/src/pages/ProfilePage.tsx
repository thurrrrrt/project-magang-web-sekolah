import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { TeacherPhoto } from '../components/TeacherPhoto';
import { ConfirmModal } from '../components/ConfirmModal';
import { OrgStructureMember } from '../types';
import { ImageUploader, compressImageFile } from '../components/ImageUploader';
import { 
  Target, 
  Compass, 
  History, 
  BookOpen, 
  CheckCircle2, 
  GraduationCap, 
  UserCheck, 
  Sparkles,
  Layers,
  Quote,
  Lightbulb,
  Cpu,
  Wrench,
  ShieldCheck,
  Scale,
  Briefcase,
  Radio,
  SlidersHorizontal,
  Home,
  Droplets,
  Edit3,
  Trash2,
  Plus,
  X,
  Check,
  RotateCcw,
  AlertCircle,
  Save,
  Camera
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { 
    departmentInfo, 
    teachers,
    isAdminLoggedIn,
    headSpeech,
    updateHeadSpeech,
    resetHeadSpeech,
    orgMembers,
    addOrgMember,
    updateOrgMember,
    deleteOrgMember,
    resetOrgMembers
  } = useData();

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Sambutan Modal State
  const [isSpeechModalOpen, setIsSpeechModalOpen] = useState(false);
  const [speechForm, setSpeechForm] = useState({
    badge: headSpeech.badge,
    title: headSpeech.title,
    greetingParagraph1: headSpeech.greetingParagraph1,
    greetingParagraph2: headSpeech.greetingParagraph2,
    focusArea: headSpeech.focusArea,
    certification: headSpeech.certification,
    education: headSpeech.education,
    headName: headSpeech.headName || departmentInfo.headOfDepartment,
    headRole: headSpeech.headRole || 'Kepala Program Keahlian TEI SMKN 1 Jabon',
    headNip: headSpeech.headNip || '19720415 199802 1 003'
  });

  const handleOpenSpeechModal = () => {
    setSpeechForm({
      badge: headSpeech.badge,
      title: headSpeech.title,
      greetingParagraph1: headSpeech.greetingParagraph1,
      greetingParagraph2: headSpeech.greetingParagraph2,
      focusArea: headSpeech.focusArea,
      certification: headSpeech.certification,
      education: headSpeech.education,
      headName: headSpeech.headName || departmentInfo.headOfDepartment,
      headRole: headSpeech.headRole || 'Kepala Program Keahlian TEI SMKN 1 Jabon',
      headNip: headSpeech.headNip || '19720415 199802 1 003'
    });
    setIsSpeechModalOpen(true);
  };

  const handleSaveSpeech = (e: React.FormEvent) => {
    e.preventDefault();
    updateHeadSpeech(speechForm);
    setIsSpeechModalOpen(false);
    showToast('Teks sambutan kepala jurusan berhasil diperbarui.');
  };

  // Struktur Organisasi Modal State
  const [isOrgModalOpen, setIsOrgModalOpen] = useState(false);
  const [editingOrgId, setEditingOrgId] = useState<string | null>(null);
  const [orgForm, setOrgForm] = useState({
    level: '',
    role: '',
    name: '',
    note: '',
    photo: ''
  });

  // Quick upload handler for admin directly from card
  const handleQuickUploadOrgPhoto = async (memberId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Mohon pilih file gambar (JPG, PNG, WebP).');
      return;
    }
    try {
      const compressed = await compressImageFile(file);
      updateOrgMember(memberId, { photo: compressed });
      const member = orgMembers.find(m => m.id === memberId);
      showToast(`Foto ${member ? member.name : 'personil'} berhasil diperbarui!`);
    } catch (err) {
      console.error('Gagal mengunggah foto personil:', err);
      alert('Terjadi kesalahan saat memproses gambar.');
    } finally {
      e.target.value = '';
    }
  };

  const handleRemoveOrgPhoto = (memberId: string) => {
    updateOrgMember(memberId, { photo: '' });
    showToast('Foto personil berhasil dihapus.');
  };

  // Confirm Modal State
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

  const handleOpenAddOrg = () => {
    setEditingOrgId(null);
    setOrgForm({
      level: 'MANAJEMEN TEI',
      role: '',
      name: '',
      note: '',
      photo: ''
    });
    setIsOrgModalOpen(true);
  };

  const handleOpenEditOrg = (m: OrgStructureMember) => {
    setEditingOrgId(m.id);
    setOrgForm({
      level: m.level,
      role: m.role,
      name: m.name,
      note: m.note,
      photo: m.photo || ''
    });
    setIsOrgModalOpen(true);
  };

  const handleSaveOrg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgForm.role.trim() || !orgForm.name.trim()) {
      alert('Mohon isi nama dan jabatan');
      return;
    }

    const orgData = {
      level: orgForm.level.trim().toUpperCase() || 'STRUKTUR JURUSAN',
      role: orgForm.role.trim(),
      name: orgForm.name.trim(),
      note: orgForm.note.trim(),
      photo: orgForm.photo.trim() || undefined
    };

    if (editingOrgId) {
      updateOrgMember(editingOrgId, orgData);
      showToast('Data personalia organisasi berhasil diperbarui.');
    } else {
      addOrgMember(orgData);
      showToast('Personalia organisasi baru berhasil ditambahkan.');
    }
    setIsOrgModalOpen(false);
  };

  const handleDeleteOrg = (m: OrgStructureMember) => {
    setDeleteConfirm({
      isOpen: true,
      title: 'Hapus Personalia Organisasi',
      message: `Apakah Anda yakin ingin menghapus "${m.role} - ${m.name}" dari struktur organisasi?`,
      onConfirm: () => {
        deleteOrgMember(m.id);
        setDeleteConfirm(prev => ({ ...prev, isOpen: false }));
        showToast('Personalia berhasil dihapus dari struktur organisasi.');
      }
    });
  };

  const studentApplications = [
    {
      id: "app-1",
      number: "01",
      title: "Lampu Garasi Terprogram",
      desc: "Merancang dan membuat sistem penerangan garasi terprogram dengan logika otomasi cerdas, timer digital, dan integrasi kendali saklar otomatis.",
      icon: Lightbulb,
      tag: "Otomasi Penerangan"
    },
    {
      id: "app-2",
      number: "02",
      title: "Kontrol Tower Air Tepat Guna",
      desc: "Sistem pengisian dan pengurasan tandon/tower air otomatis (Water Level Controller) tepat guna berbasis sensor level cairan dan proteksi pompa.",
      icon: Droplets,
      tag: "Sistem Kontrol Level"
    },
    {
      id: "app-3",
      number: "03",
      title: "Alarm Pengaman Rumah",
      desc: "Sistem alarm keamanan rumah terpadu dengan sensor gerak PIR, sensor magnetik pintu/jendela, serta indikator sirine peringatan dini.",
      icon: ShieldCheck,
      tag: "Keamanan Terpadu"
    },
    {
      id: "app-4",
      number: "04",
      title: "Aplikasi Pemakaian Berbagai Sensor",
      desc: "Rancang bangun aplikasi pemakaian sensor suhu, ultrasonik, proximity induktif/kapasitif, sensor gas, LDR, hingga load cell untuk kebutuhan industri & rumah tangga.",
      icon: SlidersHorizontal,
      tag: "Instrumentasi & Sensor"
    }
  ];

  const graduateCapabilities = [
    {
      number: "1",
      title: "Tenaga Ahli Elektronika Industri",
      desc: "Mampu berkiprah sebagai teknisi dan tenaga ahli di bidang Teknik Elektronika Industri yang handal, berintegritas, dan bersaing baik di tingkat lokal maupun Nasional.",
      icon: Briefcase,
      badge: "Lokal & Nasional"
    },
    {
      number: "2",
      title: "Instalasi Peralatan Industri Multi-Skala",
      desc: "Kompeten melakukan instalasi, pengkabelan (wiring) panel, integrasi rangkaian kontrol, dan pemasangan peralatan elektronika industri skala besar, menengah, maupun kecil.",
      icon: Cpu,
      badge: "Besar, Menengah & Kecil"
    },
    {
      number: "3",
      title: "Pemeliharaan & Perbaikan Instrumen",
      desc: "Mampu mendiagnosa kerusakan, memperbaiki instrumen elektronika, melakukan kalibrasi, serta memelihara sistem kendali mesin industri secara preventif dan korektif.",
      icon: Wrench,
      badge: "Maintenance & Repair"
    }
  ];

  const specificGoals = [
    {
      num: "1",
      title: "Keterampilan, Pengetahuan & Sikap Kompeten",
      text: "Membekali peserta didik dengan keterampilan, pengetahuan, dan sikap profesional agar kompeten serta berdaya saing tinggi di bidang Teknik Elektronika Industri."
    },
    {
      num: "2",
      title: "Kesiapan Kerja Mandiri & DUDI Tingkat Menengah",
      text: "Mendidik peserta didik dengan keahlian dan keterampilan dalam Kompetensi Keahlian Teknik Elektronika Industri agar dapat bekerja baik secara mandiri (wirausaha) atau mengisi lowongan pekerjaan di dunia usaha dan dunia industri (DUDI) sebagai tenaga kerja tingkat menengah."
    },
    {
      num: "3",
      title: "Pengembangan Karir, Kompetisi & Sikap Profesional",
      text: "Mendidik peserta didik agar mampu memilih karir yang tepat, siap berkompetisi secara sehat, dan senantiasa mengembangkan sikap profesionalisme dalam bidang Teknik Elektronika Industri."
    }
  ];

  const missionsList = departmentInfo.missions && departmentInfo.missions.length > 0
    ? departmentInfo.missions
    : [
        "Membekali peserta didik dengan kemampuan pengelolaan informasi berlandaskan nilai-nilai luhur Pancasila.",
        "Membantu siswa agar memiliki kecakapan hidup (life skills).",
        "Mendidik tenaga muda yang mandiri dan unggul dalam prestasi bidang elektronika industri.",
        "Menjadikan peserta didik menjadi tenaga produktif yang mempunyai jati diri dan adaptif terhadap pengembangan zaman."
      ];

  const curriculumCompetencies = [
    {
      title: "Dasar-Dasar Teknik Elektronika (Kelas X)",
      topics: [
        "Keselamatan dan Kesehatan Kerja Lingkungan Hidup (K3LH) & Budaya Kerja 5S/5R Industri",
        "Penggunaan Alat Ukur Listrik & Elektronika (Multimeter Analog/Digital, Osiloskop)",
        "Komponen Pasif dan Aktif (Resistor, Kapasitor, Dioda, Transistor BJT & MOSFET)",
        "Teknik Soldering dan Desain Sirkuit Dasar pada PCB"
      ]
    },
    {
      title: "Penerapan Rangkaian Elektronika & Daya (Kelas XI)",
      topics: [
        "Sirkuit Catu Daya Teregulasi Linier & Switching Mode Power Supply (SMPS)",
        "Penguat Operasional (Op-Amp) Inverting, Non-Inverting, Komparator, & Filter Aktif",
        "Elektronika Daya: TRIAC, SCR, DIAC, dan Driver Motor DC/AC",
        "Sensor & Transduser Industri (Termokopel, Load Cell, Sensor Ultrasonik & Optik)"
      ]
    },
    {
      title: "Sistem Kendali PLC & Elektropneumatik (Kelas XI & XII)",
      topics: [
        "Arsitektur Hardware & Pemrograman Ladder Diagram PLC Siemens S7-1200 & Omron",
        "Instruksi Timer, Counter, Math, Shift Register, dan High-Speed Counter (HSC)",
        "Instalasi Sistem Elektropneumatik & Hidrolik Festo (Solenoid Valve 5/2, Actuator)",
        "Wiring Panel Kontrol Standar Industri & Integrasi HMI Touchscreen"
      ]
    },
    {
      title: "Sistem Robotika, Mikrokontroler & IoT (Kelas XII)",
      topics: [
        "Pemrograman Mikrokontroler 32-Bit (ESP32, STM32) dengan C/C++ dan MicroPython",
        "Protokol Komunikasi Data Industri (UART, I2C, SPI, RS-485 Modbus, MQTT Cloud)",
        "Rancang Bangun Robot Line Follower Berkecepatan Tinggi & Robot Lengan Pemindah",
        "Pembuatan Projek Kreatif dan Kewirausahaan (PKK) Berbasis Teaching Factory"
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-800/80 text-blue-200 text-xs font-semibold border border-blue-700/50">
            <GraduationCap className="w-4 h-4 text-amber-400" />
            <span>Rumpun Teknologi & Rekayasa · SMK Negeri 1 Jabon</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Profil Jurusan Teknik Elektronika Industri (TEI)
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Kompetensi keahlian unggulan berakreditasi A yang fokus pada pembentukan tenaga ahli mandiri, produktif, adaptif, dan komunikatif di era industri modern.
          </p>
        </div>
      </div>

      {/* 1. TENTANG & DESKRIPSI RESMI PROGRAM KEAHLIAN */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              <span>Kompetensi Keahlian Unggulan</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              Teknik Elektronika Industri SMKN 1 Jabon
            </h2>

            <div className="prose prose-slate max-w-none text-sm sm:text-base text-slate-700 leading-relaxed space-y-3">
              <p className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-medium text-slate-800">
                Merupakan salah satu <strong>kompetensi keahlian unggulan</strong> di SMK Negeri 1 Jabon pada <strong>rumpun Teknologi & Rekayasa</strong>. Kompetensi keahlian Teknik Elektronika Industri terus mengalami kemajuan dan peningkatan dalam prestasi dan minat peserta didik. Pada tahun ajaran baru 2021/2022, SMK Negeri 1 Jabon menerima siswa baru untuk kompetensi keahlian Teknik Elektronika Industri (TEI) sebanyak <strong>2 rombel</strong>.
              </p>
              <p className="text-slate-600 text-sm">
                Proses pembelajaran di jurusan TEI mengintegrasikan teori keteknikan dan praktik bengkel secara komprehensif, mulai dari perancangan skema elektronika, pemrograman mikrokontroler, instalasi PLC, kontrol sensor industri, hingga perakitan produk terapan berstandar mutu industri.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-200 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-900 text-white flex items-center justify-center shrink-0 mt-0.5">
                <Layers className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase text-blue-900 tracking-wider">Kapasitas Belajar</span>
                <p className="text-base font-extrabold text-slate-900 mt-0.5">2 Rombel / Angkatan</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Rumpun Teknologi & Rekayasa</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5 text-emerald-200" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase text-emerald-900 tracking-wider">Status Akreditasi</span>
                <p className="text-base font-extrabold text-slate-900 mt-0.5">Akreditasi A (Unggul)</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Lisensi TUK Mandiri BNSP</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                <Target className="w-5 h-5 text-amber-100" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase text-amber-900 tracking-wider">Karakter Lulusan</span>
                <p className="text-base font-extrabold text-slate-900 mt-0.5">Produktif, Adaptif, Komunikatif</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Siap Bekerja & Berwirausaha</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. VISI DAN MISI JURUSAN TEKNIK ELEKTRONIKA INDUSTRI */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* VISI */}
        <div className="lg:col-span-5 bg-gradient-to-br from-blue-900 via-blue-950 to-slate-950 text-white p-8 sm:p-10 rounded-3xl shadow-lg border border-blue-800 flex flex-col justify-between space-y-6">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-blue-800/80 border border-blue-600 flex items-center justify-center text-amber-400 mb-5 shadow">
              <Target className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Visi Jurusan</span>
            <h2 className="text-2xl font-black mt-1 text-white">VISI TEI SMKN 1 JABON</h2>
            
            <div className="mt-6 p-5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
              <p className="text-base sm:text-lg font-bold text-white leading-relaxed text-center sm:text-left">
                "{departmentInfo.vision || "Mewujudkan Program Keahlian Teknik Elektronika Industri yang produktif, adaptif dan komunikatif"}"
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-blue-950/70 border border-blue-800/80">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider">Nilai Utama</h4>
            <div className="grid grid-cols-3 gap-2 mt-2 text-center text-xs font-bold">
              <span className="py-1.5 px-2 rounded-lg bg-white/10 text-white">Produktif</span>
              <span className="py-1.5 px-2 rounded-lg bg-white/10 text-white">Adaptif</span>
              <span className="py-1.5 px-2 rounded-lg bg-white/10 text-white">Komunikatif</span>
            </div>
          </div>
        </div>

        {/* MISI */}
        <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-slate-200 space-y-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Misi Program Keahlian</span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">MISI JURUSAN TEI</h3>
            </div>
          </div>

          <div className="space-y-3.5 pt-1">
            {missionsList.map((misi, idx) => (
              <div key={idx} className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 hover:bg-blue-50/30 transition">
                <div className="w-7 h-7 rounded-full bg-blue-900 text-amber-300 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  {idx + 1}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  {misi}
                </p>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* 3. TUJUAN PENDIDIKAN & TUJUAN KHUSUS KOMPETENSI KEAHLIAN TEI */}
      <section className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold">
            <Scale className="w-3.5 h-3.5 text-blue-700" />
            <span>Landasan Hukum & Tujuan Kejuruan</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Tujuan Kompetensi Keahlian Teknik Elektronika Industri
          </h2>
          
          {/* Legal Basis Box */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 text-white space-y-2 border border-slate-800">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Scale className="w-4 h-4" />
              <span>Landasan Undang-Undang Sistem Pendidikan Nasional (UU SPN)</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Berdasarkan <strong>UU SPN Pasal 3</strong> mengenai Tujuan Pendidikan Nasional dan <strong>Penjelasan Pasal 15</strong>, pendidikan kejuruan diselenggarakan untuk mempersiapkan peserta didik terutama untuk bekerja dalam bidang tertentu.
            </p>
          </div>
        </div>

        {/* Specific Goals Cards */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
            Secara Khusus Tujuan Kompetensi Keahlian TEI Adalah:
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {specificGoals.map((g, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between space-y-4 hover:border-blue-400 hover:shadow-md transition"
              >
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-900 text-amber-300 font-extrabold text-sm flex items-center justify-center">
                    {g.num}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 leading-snug">
                    {g.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {g.text}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex items-center gap-1.5 text-[11px] font-semibold text-blue-900">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Kompetensi Terstandar</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. KEMAMPUAN TAMATAN (PROFIL KOMPETENSI LULUSAN) */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-blue-900/80 px-3.5 py-1 rounded-full border border-blue-700">
            Profil Lulusan
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Kemampuan Tamatan (Kompetensi Lulusan)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Tiga pilar kualifikasi utama tamatan Teknik Elektronika Industri SMKN 1 Jabon yang siap diserap dunia kerja
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {graduateCapabilities.map((cap, idx) => {
            const IconComp = cap.icon;
            return (
              <div 
                key={idx}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15 hover:border-amber-400/60 transition flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-200 text-[10px] font-bold border border-blue-400/30">
                      {cap.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white leading-snug">
                    {cap.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {cap.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 text-[11px] text-amber-300 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Kualifikasi Kerja Teruji</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. APLIKASI & PRODUK REKAYASA YANG MAMPU DIBUAT SISWA */}
      <section className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold">
              <Cpu className="w-3.5 h-3.5 text-blue-700" />
              <span>Karya & Portofolio Siswa</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Aplikasi Rekayasa yang Mampu Dibuat Peserta Didik
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Peserta didik Kompetensi Keahlian Teknik Elektronika Industri SMKN 1 Jabon terampil merancang dan membuat:
            </p>
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-amber-100 text-amber-900 font-bold text-xs shrink-0">
            ★ Berbasis Praktik & TeFa
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {studentApplications.map((item) => {
            const AppIcon = item.icon;
            return (
              <div 
                key={item.id}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-blue-500 hover:shadow-md transition flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-blue-900 text-amber-300 flex items-center justify-center group-hover:bg-blue-800 transition">
                      <AppIcon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-black text-slate-400 group-hover:text-blue-900 transition">
                      {item.number}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-blue-900 uppercase tracking-wider">
                      {item.tag}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 mt-0.5 group-hover:text-blue-900 transition">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 text-[11px] font-semibold text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Siap Terap & Tepat Guna</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. SAMBUTAN KEPALA PROGRAM KEAHLIAN */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Official / Custom Portrait */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="w-56 sm:w-64 h-72 sm:h-80 rounded-2xl overflow-hidden shadow-xl border-4 border-amber-400/80 relative bg-slate-800">
              <TeacherPhoto
                imageUrl={departmentInfo.headImageUrl || teachers.find(t => t.id === 'g-1' || t.title.toLowerCase().includes('kepala program'))?.imageUrl}
                name={headSpeech.headName || departmentInfo.headOfDepartment}
                title={headSpeech.headRole || "Kepala Program Keahlian TEI"}
                isHeadOfDepartment={true}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center mt-3">
              <h4 className="text-base font-bold text-slate-900">{headSpeech.headName || departmentInfo.headOfDepartment}</h4>
              <p className="text-xs text-blue-900 font-semibold">{headSpeech.headRole || 'Kepala Program Keahlian TEI SMKN 1 Jabon'}</p>
              {headSpeech.headNip && (
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-mono border border-slate-200">
                  NIP: {headSpeech.headNip}
                </span>
              )}
            </div>
          </div>

          {/* Speech / Welcome Note */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                <Quote className="w-3.5 h-3.5 text-amber-700" />
                <span>{headSpeech.badge || "Sambutan Kepala Jurusan"}</span>
              </div>

              {isAdminLoggedIn && (
                <button
                  type="button"
                  onClick={handleOpenSpeechModal}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold rounded-xl border border-blue-200 transition shadow-sm"
                  title="Edit teks sambutan, judul, dan data kepala jurusan"
                >
                  <Edit3 className="w-3.5 h-3.5 text-blue-700" />
                  <span>Edit Sambutan</span>
                </button>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {headSpeech.title || "Membangun Generasi Teknisi Otomasi Cerdas & Berkarakter"}
            </h2>

            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              <p>
                {headSpeech.greetingParagraph1 || "Assalamu'alaikum Warahmatullahi Wabarakatuh. Selamat datang di portal resmi Program Keahlian Teknik Elektronika Industri (TEI) SMK Negeri 1 Jabon, Sidoarjo."}
              </p>
              <p>
                {headSpeech.greetingParagraph2 || "Di era transformasi industri manufaktur dan digitalisasi 4.0, kebutuhan akan tenaga teknisi yang menguasai sistem kendali otomatisasi seperti PLC, pneumatik, robotika, dan IoT semakin meningkat pesat. Di SMKN 1 Jabon, kami berkomitmen memberikan fasilitas bengkel praktikum terlengkap serta kurikulum berbasis Teaching Factory dan sertifikasi kompetensi BNSP agar seluruh peserta didik siap bersaing di kancah nasional maupun global."}
              </p>
            </div>

            <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400">Fokus Keahlian</span>
                <p className="font-bold text-slate-800 mt-0.5">{headSpeech.focusArea || "PLC & Otomasi Industri"}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400">Sertifikasi</span>
                <p className="font-bold text-emerald-700 mt-0.5">{headSpeech.certification || "Asesor BNSP LSP-P1"}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400">Pendidikan</span>
                <p className="font-bold text-blue-900 mt-0.5">{headSpeech.education || "S2 PTK UNESA / S1 ITS"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. STRUKTUR ORGANISASI JURUSAN */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left max-w-2xl space-y-1.5">
            <span className="text-xs font-bold text-blue-800 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-200 inline-block">
              Tata Kelola & Personalia
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Struktur Organisasi Jurusan TEI
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Mulai dari Kepala Sekolah, Ketua Program Keahlian, Kepala Bengkel hingga Staf Teknis Laboratorium
            </p>
          </div>

          {isAdminLoggedIn && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleOpenAddOrg}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow-sm transition"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Personalia</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeleteConfirm({
                    isOpen: true,
                    title: 'Reset Struktur Organisasi',
                    message: 'Apakah Anda yakin ingin mengembalikan struktur organisasi ke daftar bawaan?',
                    onConfirm: () => {
                      resetOrgMembers();
                      setDeleteConfirm(prev => ({ ...prev, isOpen: false }));
                      showToast('Struktur organisasi berhasil direset ke standar bawaan.');
                    }
                  });
                }}
                className="inline-flex items-center gap-1 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl border border-slate-300 transition"
                title="Reset ke struktur bawaan"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          )}
        </div>

        {/* Organizational Hierarchy Chart */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orgMembers.map((org) => (
            <div key={org.id} className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4 hover:border-blue-400 transition relative group">
              <div>
                {/* Card Header: Level & Admin Actions */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider truncate pr-2">
                    {org.level}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {isAdminLoggedIn && (
                      <div className="flex items-center gap-1">
                        {/* Quick Upload Photo Button */}
                        <label
                          className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 transition cursor-pointer flex items-center gap-1 text-[11px] font-bold border border-amber-200"
                          title="Unggah / Ganti Foto Personil"
                        >
                          <Camera className="w-3.5 h-3.5 text-amber-700" />
                          <span className="hidden sm:inline text-[10px]">Foto</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleQuickUploadOrgPhoto(org.id, e)}
                          />
                        </label>

                        <button
                          type="button"
                          onClick={() => handleOpenEditOrg(org)}
                          className="p-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition border border-blue-200"
                          title="Edit Data Personalia"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteOrg(org)}
                          className="p-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 transition border border-rose-200"
                          title="Hapus Personalia"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0"></span>
                  </div>
                </div>

                {/* Profile Details with Photo Avatar */}
                <div className="flex items-center gap-3.5">
                  {/* Avatar Container with Upload overlay for admin */}
                  <div className="relative group/avatar shrink-0">
                    <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-200 group-hover:border-blue-400 transition shadow-sm relative flex items-center justify-center">
                      {org.photo ? (
                        <img
                          src={org.photo}
                          alt={org.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900 text-amber-300 flex flex-col items-center justify-center font-bold">
                          <span className="text-sm font-black tracking-tight">
                            {org.name.split(' ').map(n => n[0]).filter(c => c && c.match(/[A-Za-z]/)).slice(0, 2).join('').toUpperCase() || 'TEI'}
                          </span>
                        </div>
                      )}

                      {/* Admin hover overlay */}
                      {isAdminLoggedIn && (
                        <label
                          className="absolute inset-0 bg-black/60 opacity-0 group-hover/avatar:opacity-100 flex flex-col items-center justify-center text-white cursor-pointer transition backdrop-blur-[2px]"
                          title="Klik untuk ganti foto"
                        >
                          <Camera className="w-5 h-5 text-amber-300" />
                          <span className="text-[9px] font-bold mt-0.5 text-amber-200">Ganti</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleQuickUploadOrgPhoto(org.id, e)}
                          />
                        </label>
                      )}
                    </div>

                    {/* Admin Camera Badge on Avatar */}
                    {isAdminLoggedIn && (
                      <label
                        className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-amber-400 hover:bg-amber-500 text-slate-950 flex items-center justify-center shadow-md cursor-pointer transition border-2 border-white"
                        title="Unggah Foto Baru"
                      >
                        <Camera className="w-3 h-3" />
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleQuickUploadOrgPhoto(org.id, e)}
                        />
                      </label>
                    )}
                  </div>

                  {/* Name & Role */}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs sm:text-sm font-bold text-blue-900 leading-snug">
                      {org.role}
                    </h3>
                    <p className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5 leading-tight">
                      {org.name}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom: Note & Photo Clear button for admin */}
              <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="truncate">{org.note}</span>
                </div>
                {isAdminLoggedIn && org.photo && (
                  <button
                    type="button"
                    onClick={() => handleRemoveOrgPhoto(org.id)}
                    className="text-[10px] text-slate-400 hover:text-rose-600 font-semibold transition shrink-0"
                    title="Hapus foto ini"
                  >
                    Hapus Foto
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. KURIKULUM & STRUKTUR MATA PELAJARAN */}
      <section className="bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-200 space-y-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Kurikulum Merdeka Kejuruan</span>
            <h2 className="text-2xl font-bold text-slate-900">Struktur Mata Pelajaran Produktif TEI</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {curriculumCompetencies.map((curr, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-900 font-bold text-xs flex items-center justify-center shrink-0">
                  {idx + 1}
                </div>
                <h3 className="text-sm font-bold text-slate-900">{curr.title}</h3>
              </div>

              <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                {curr.topics.map((t, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL: EDIT SAMBUTAN KEPALA JURUSAN */}
      {isSpeechModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-2xl rounded-3xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 bg-gradient-to-r from-blue-900 to-slate-900 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold">Edit Sambutan Kepala Program Keahlian</h3>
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Badge / Label Sambutan</label>
                  <input
                    type="text"
                    value={speechForm.badge}
                    onChange={e => setSpeechForm({ ...speechForm, badge: e.target.value })}
                    placeholder="Contoh: Sambutan Kepala Jurusan"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nama Kepala Program</label>
                  <input
                    type="text"
                    value={speechForm.headName}
                    onChange={e => setSpeechForm({ ...speechForm, headName: e.target.value })}
                    placeholder="Nama Lengkap & Gelar"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Jabatan Resmi</label>
                  <input
                    type="text"
                    value={speechForm.headRole}
                    onChange={e => setSpeechForm({ ...speechForm, headRole: e.target.value })}
                    placeholder="Contoh: Kepala Program Keahlian TEI SMKN 1 Jabon"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">NIP (Opsional)</label>
                  <input
                    type="text"
                    value={speechForm.headNip}
                    onChange={e => setSpeechForm({ ...speechForm, headNip: e.target.value })}
                    placeholder="Contoh: 19720415 199802 1 003"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Judul / Headline Sambutan</label>
                <input
                  type="text"
                  value={speechForm.title}
                  onChange={e => setSpeechForm({ ...speechForm, title: e.target.value })}
                  placeholder="Contoh: Membangun Generasi Teknisi Otomasi Cerdas & Berkarakter"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Paragraf Pembuka (Salam & Selamat Datang)</label>
                <textarea
                  rows={3}
                  value={speechForm.greetingParagraph1}
                  onChange={e => setSpeechForm({ ...speechForm, greetingParagraph1: e.target.value })}
                  placeholder="Ketik paragraf pembuka..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Paragraf Inti Sambutan</label>
                <textarea
                  rows={4}
                  value={speechForm.greetingParagraph2}
                  onChange={e => setSpeechForm({ ...speechForm, greetingParagraph2: e.target.value })}
                  placeholder="Ketik pesan inti mengenai visi, kurikulum, atau kompetensi peserta didik..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Fokus Keahlian</label>
                  <input
                    type="text"
                    value={speechForm.focusArea}
                    onChange={e => setSpeechForm({ ...speechForm, focusArea: e.target.value })}
                    placeholder="PLC & Otomasi Industri"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Sertifikasi</label>
                  <input
                    type="text"
                    value={speechForm.certification}
                    onChange={e => setSpeechForm({ ...speechForm, certification: e.target.value })}
                    placeholder="Asesor BNSP LSP-P1"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Pendidikan</label>
                  <input
                    type="text"
                    value={speechForm.education}
                    onChange={e => setSpeechForm({ ...speechForm, education: e.target.value })}
                    placeholder="S2 PTK UNESA / S1 ITS"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-200">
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
                  <span>Simpan Sambutan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: TAMBAH / EDIT PERSONALIA ORGANISASI */}
      {isOrgModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-lg rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
            <div className="px-6 py-4 bg-gradient-to-r from-blue-900 to-slate-900 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold">
                  {editingOrgId ? 'Edit Personalia Organisasi' : 'Tambah Personalia Organisasi'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOrgModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-white/10 transition text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveOrg} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Kategori Tingkat / Level</label>
                <input
                  type="text"
                  value={orgForm.level}
                  onChange={e => setOrgForm({ ...orgForm, level: e.target.value })}
                  placeholder="Contoh: PIMPINAN SEKOLAH, KETUA PROGRAM KEAHLIAN, MANAJEMEN LABORATORIUM"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl uppercase font-semibold"
                  required
                />
                <p className="text-[10px] text-slate-400 mt-1">Gunakan huruf kapital singkat untuk badge tingkat jabatan</p>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Jabatan Struktural</label>
                <input
                  type="text"
                  value={orgForm.role}
                  onChange={e => setOrgForm({ ...orgForm, role: e.target.value })}
                  placeholder="Contoh: Kepala Bengkel & Laboratorium TEI"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Nama Lengkap & Gelar Personel</label>
                <input
                  type="text"
                  value={orgForm.name}
                  onChange={e => setOrgForm({ ...orgForm, name: e.target.value })}
                  placeholder="Contoh: Ahmad Fauzi, S.Pd., S.T., Gr."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Tupoksi / Catatan Tugas Singkat</label>
                <input
                  type="text"
                  value={orgForm.note}
                  onChange={e => setOrgForm({ ...orgForm, note: e.target.value })}
                  placeholder="Contoh: Pengelola Sarana, K3 & Praktikum"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  required
                />
              </div>

              <div>
                <ImageUploader
                  value={orgForm.photo}
                  onChange={(url) => setOrgForm({ ...orgForm, photo: url })}
                  label="Foto Personil Organisasi (Opsional)"
                  placeholder="https://images.unsplash.com/..."
                  helpText="Pilih foto langsung dari laptop/HP (format JPG, PNG) atau masukkan link URL foto."
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsOrgModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl shadow-md transition flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingOrgId ? 'Simpan Perubahan' : 'Tambahkan Personalia'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirm Modal */}
      <ConfirmModal
        isOpen={deleteConfirm.isOpen}
        title={deleteConfirm.title}
        message={deleteConfirm.message}
        onConfirm={deleteConfirm.onConfirm}
        onCancel={() => setDeleteConfirm(prev => ({ ...prev, isOpen: false }))}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-2.5 animate-fadeIn text-xs">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
};

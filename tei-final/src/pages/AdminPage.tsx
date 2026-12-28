import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { 
  SlidersHorizontal, 
  Users, 
  Cpu, 
  FolderKanban, 
  Trophy, 
  Building2, 
  Bell, 
  Mail, 
  Settings, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  Download, 
  Upload, 
  RotateCcw, 
  Lock, 
  LogOut,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  HelpCircle,
  Save,
  Calendar,
  MapPin,
  Image as ImageIcon,
  ShoppingBag,
  Wrench,
  Lightbulb,
  Clock,
  Tag,
  Camera,
  Layers,
  RefreshCw,
  Quote,
  UserCheck
} from 'lucide-react';
import { 
  Teacher, 
  Facility, 
  StudentProject, 
  ActivityGallery,
  Achievement, 
  PartnerCompany, 
  Announcement,
  BusinessUnit,
  SpotlightGalleryPhoto,
  HeadSpeechInfo,
  OrgStructureMember
} from '../types';
import { KepalaJurusanPhoto } from '../components/OfficialPhotos';
import { TeacherPhoto } from '../components/TeacherPhoto';
import { ImageUploader, MultiImageUploader, MultiUploadItem, compressImageFile } from '../components/ImageUploader';
import { defaultSpotlightGallery } from '../data/initialData';
import { ConfirmModal } from '../components/ConfirmModal';

export const AdminPage: React.FC<{ 
  onLogout: () => void; 
  initialTab?: 'guru' | 'usaha' | 'berita' | 'fasilitas' | 'karya' | 'prestasi' | 'mitra' | 'pesan' | 'pengaturan';
  targetEditUnitId?: string | null;
  targetEditAchId?: string | null;
}> = ({ onLogout, initialTab, targetEditUnitId, targetEditAchId }) => {
  const { 
    departmentInfo, 
    updateDepartmentInfo,
    teachers, addTeacher, updateTeacher, deleteTeacher,
    facilities, addFacility, updateFacility, deleteFacility,
    projects, addProject, updateProject, deleteProject,
    activities, addActivity, updateActivity, deleteActivity,
    achievements, addAchievement, updateAchievement, deleteAchievement, resetAchievementsToDefault,
    alumni, addAlumni, updateAlumni, deleteAlumni,
    partners, addPartner, updatePartner, deletePartner,
    announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement,
    businessUnits, addBusinessUnit, updateBusinessUnit, deleteBusinessUnit,
    messages, toggleMessageStatus, deleteMessage,
    resetToDefaultData, exportDataJSON, importDataJSON,
    updateSpotlightPhoto,
    updateSpotlightMentors,
    updateSpotlightMembers,
    addSpotlightPhoto,
    addMultipleSpotlightPhotos,
    updateSpotlightGalleryPhoto,
    deleteSpotlightGalleryPhoto,
    resetSpotlightGallery,
    updateHeroPhoto,
    headSpeech,
    updateHeadSpeech,
    resetHeadSpeech,
    orgMembers,
    addOrgMember,
    updateOrgMember,
    deleteOrgMember,
    resetOrgMembers
  } = useData();

  const [adminTab, setAdminTab] = useState<'berita' | 'guru' | 'usaha' | 'fasilitas' | 'karya' | 'prestasi' | 'mitra' | 'pesan' | 'pengaturan'>(initialTab || 'guru');
  const [notification, setNotification] = useState<{ msg: string; type?: 'success' | 'info' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'info' = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  };

  // In-App Confirm Modal State
  const [adminConfirm, setAdminConfirm] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  const askConfirm = (title: string, message: string, onConfirm: () => void, confirmLabel = 'Ya, Hapus') => {
    setAdminConfirm({
      isOpen: true,
      title,
      message,
      confirmLabel,
      onConfirm: () => {
        onConfirm();
        setAdminConfirm(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  // ==========================================
  // 1. GURU & STAF STATE (TAMBAH & EDIT)
  // ==========================================
  const [editingTeacherId, setEditingTeacherId] = useState<string | null>(null);
  const [teacherName, setTeacherName] = useState('');
  const [teacherNip, setTeacherNip] = useState('');
  const [teacherTitle, setTeacherTitle] = useState('');
  const [teacherRole, setTeacherRole] = useState('Guru Produktif TEI');
  const [teacherSpec, setTeacherSpec] = useState('');
  const [teacherEdu, setTeacherEdu] = useState('');
  const [teacherCerts, setTeacherCerts] = useState('');
  const [teacherSubjects, setTeacherSubjects] = useState('');
  const [teacherImage, setTeacherImage] = useState('');
  const [teacherQuote, setTeacherQuote] = useState('');

  const resetTeacherForm = () => {
    setEditingTeacherId(null);
    setTeacherName('');
    setTeacherNip('');
    setTeacherTitle('');
    setTeacherRole('Guru Produktif TEI');
    setTeacherSpec('');
    setTeacherEdu('');
    setTeacherCerts('');
    setTeacherSubjects('');
    setTeacherImage('');
    setTeacherQuote('');
  };

  const startEditTeacher = (t: Teacher) => {
    setEditingTeacherId(t.id);
    setTeacherName(t.name);
    setTeacherNip(t.nip || '');
    setTeacherTitle(t.title);
    setTeacherRole(t.role);
    setTeacherSpec(t.specialization);
    setTeacherEdu(t.education);
    setTeacherCerts(t.certifications?.join(', ') || '');
    setTeacherSubjects(t.subjects?.join(', ') || '');
    setTeacherImage(t.imageUrl || '');
    setTeacherQuote(t.quote || '');
    showToast(`Memuat data guru: ${t.name}`, 'info');
  };

  const handleSaveTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherName.trim() || !teacherSpec.trim()) return;

    const teacherData = {
      name: teacherName.trim(),
      nip: teacherNip.trim() || undefined,
      title: teacherTitle.trim() || 'Guru Kejuruan TEI',
      role: teacherRole.trim() || 'Guru Produktif TEI',
      specialization: teacherSpec.trim(),
      education: teacherEdu.trim() || 'S1 Pendidikan Teknik Elektro',
      certifications: teacherCerts ? teacherCerts.split(',').map(s => s.trim()).filter(Boolean) : ['Sertifikasi BNSP Elektronika'],
      subjects: teacherSubjects ? teacherSubjects.split(',').map(s => s.trim()).filter(Boolean) : ['Sistem Kendali Industri'],
      imageUrl: teacherImage.trim() || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
      quote: teacherQuote.trim() || undefined
    };

    if (editingTeacherId) {
      updateTeacher(editingTeacherId, teacherData);
      // If editing the department head, keep departmentInfo in sync
      if (editingTeacherId === 'g-1' || teacherTitle.toLowerCase().includes('kepala program') || teacherTitle.toLowerCase().includes('kepala jurusan')) {
        updateDepartmentInfo({
          ...departmentInfo,
          headOfDepartment: teacherName.trim(),
          headImageUrl: teacherImage.trim() || undefined
        });
      }
      showToast(`Data guru "${teacherName}" berhasil diperbarui!`);
    } else {
      addTeacher(teacherData);
      showToast(`Guru baru "${teacherName}" berhasil ditambahkan!`);
    }
    resetTeacherForm();
  };

  // ==========================================
  // 2. PENGUMUMAN STATE (TAMBAH & EDIT)
  // ==========================================
  const [editingAnnId, setEditingAnnId] = useState<string | null>(null);
  const [annTitle, setAnnTitle] = useState('');
  const [annCategory, setAnnCategory] = useState<'Akademik' | 'LKS & Prestasi' | 'PKL / Industri' | 'Uji Kompetensi' | 'Umum'>('Akademik');
  const [annAuthor, setAnnAuthor] = useState('Humas TEI');
  const [annContent, setAnnContent] = useState('');
  const [annPinned, setAnnPinned] = useState(false);

  const resetAnnForm = () => {
    setEditingAnnId(null);
    setAnnTitle('');
    setAnnCategory('Akademik');
    setAnnAuthor('Humas TEI');
    setAnnContent('');
    setAnnPinned(false);
  };

  const startEditAnn = (ann: Announcement) => {
    setEditingAnnId(ann.id);
    setAnnTitle(ann.title);
    setAnnCategory(ann.category);
    setAnnAuthor(ann.author);
    setAnnContent(ann.content);
    setAnnPinned(!!ann.pinned);
    showToast(`Memuat pengumuman: ${ann.title}`, 'info');
  };

  const handleSaveAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) return;
    const today = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

    if (editingAnnId) {
      updateAnnouncement(editingAnnId, {
        title: annTitle.trim(),
        category: annCategory,
        author: annAuthor.trim(),
        content: annContent.trim(),
        pinned: annPinned
      });
      showToast(`Pengumuman "${annTitle}" berhasil diperbarui!`);
    } else {
      addAnnouncement({
        title: annTitle.trim(),
        category: annCategory,
        date: today,
        author: annAuthor.trim(),
        content: annContent.trim(),
        pinned: annPinned
      });
      showToast('Pengumuman baru berhasil diterbitkan!');
    }
    resetAnnForm();
  };

  // ==========================================
  // 3. FASILITAS & LAB STATE (TAMBAH & EDIT)
  // ==========================================
  const [editingFacId, setEditingFacId] = useState<string | null>(null);
  const [facName, setFacName] = useState('');
  const [facCat, setFacCat] = useState<'plc' | 'elektronika' | 'robotika' | 'pneumatik' | 'cad'>('plc');
  const [facRoom, setFacRoom] = useState('Gedung B');
  const [facCap, setFacCap] = useState('36 Siswa');
  const [facDesc, setFacDesc] = useState('');
  const [facEquipment, setFacEquipment] = useState('');
  const [facImage, setFacImage] = useState('');

  const resetFacForm = () => {
    setEditingFacId(null);
    setFacName('');
    setFacCat('plc');
    setFacRoom('Gedung B');
    setFacCap('36 Siswa');
    setFacDesc('');
    setFacEquipment('');
    setFacImage('');
  };

  const startEditFac = (f: Facility) => {
    setEditingFacId(f.id);
    setFacName(f.name);
    setFacCat((f.category === 'semua' ? 'plc' : f.category) as any);
    setFacRoom(f.roomNumber);
    setFacCap(f.capacity);
    setFacDesc(f.description);
    setFacEquipment(f.equipment?.join(', ') || '');
    setFacImage(f.imageUrl || '');
    showToast(`Memuat fasilitas: ${f.name}`, 'info');
  };

  const handleSaveFacility = (e: React.FormEvent) => {
    e.preventDefault();
    if (!facName.trim() || !facDesc.trim()) return;

    const facData = {
      name: facName.trim(),
      category: facCat,
      capacity: facCap.trim() || '36 Siswa',
      roomNumber: facRoom.trim() || 'Gedung B',
      description: facDesc.trim(),
      equipment: facEquipment ? facEquipment.split(',').map(e => e.trim()).filter(Boolean) : ['Trainer Kit Industri'],
      imageUrl: facImage.trim() || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80'
    };

    if (editingFacId) {
      updateFacility(editingFacId, facData);
      showToast(`Fasilitas "${facName}" berhasil diperbarui!`);
    } else {
      addFacility(facData);
      showToast(`Fasilitas "${facName}" berhasil ditambahkan!`);
    }
    resetFacForm();
  };

  // ==========================================
  // 4. KARYA SISWA STATE (TAMBAH & EDIT)
  // ==========================================
  const [editingProjId, setEditingProjId] = useState<string | null>(null);
  const [projTitle, setProjTitle] = useState('');
  const [projCat, setProjCat] = useState<'iot' | 'plc' | 'robotika' | 'hardware'>('plc');
  const [projYear, setProjYear] = useState('2025');
  const [projStudents, setProjStudents] = useState('');
  const [projSupervisor, setProjSupervisor] = useState('Drs. Bambang Hariyanto, S.T., M.Pd.');
  const [projDesc, setProjDesc] = useState('');
  const [projAward, setProjAward] = useState('');
  const [projImage, setProjImage] = useState('');

  const resetProjForm = () => {
    setEditingProjId(null);
    setProjTitle('');
    setProjCat('plc');
    setProjYear('2025');
    setProjStudents('');
    setProjSupervisor('Drs. Bambang Hariyanto, S.T., M.Pd.');
    setProjDesc('');
    setProjAward('');
    setProjImage('');
  };

  const startEditProj = (p: StudentProject) => {
    setEditingProjId(p.id);
    setProjTitle(p.title);
    setProjCat(p.category === 'lainnya' ? 'plc' : p.category);
    setProjYear(p.year);
    setProjStudents(p.students?.join(', ') || '');
    setProjSupervisor(p.supervisor);
    setProjDesc(p.description);
    setProjAward(p.award || '');
    setProjImage(p.imageUrl || '');
    showToast(`Memuat karya siswa: ${p.title}`, 'info');
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim() || !projDesc.trim()) return;

    const projData = {
      title: projTitle.trim(),
      category: projCat,
      year: projYear.trim() || '2025',
      students: projStudents ? projStudents.split(',').map(s => s.trim()).filter(Boolean) : ['Siswa TEI'],
      supervisor: projSupervisor.trim() || 'Drs. Bambang Hariyanto, S.T., M.Pd.',
      description: projDesc.trim(),
      features: ['Sistem kendali otomatis', 'Monitoring sensor real-time'],
      components: ['Microcontroller / PLC', 'Sensor Industri', 'Aktuator'],
      imageUrl: projImage.trim() || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80',
      award: projAward.trim() || undefined
    };

    if (editingProjId) {
      updateProject(editingProjId, projData);
      showToast(`Karya siswa "${projTitle}" berhasil diperbarui!`);
    } else {
      addProject(projData);
      showToast(`Karya baru "${projTitle}" berhasil ditambahkan!`);
    }
    resetProjForm();
  };

  // Sub-tab switcher for Galeri & Portofolio Karya
  const [karyaSubTab, setKaryaSubTab] = useState<'portofolio' | 'galeri'>('portofolio');

  // ==========================================
  // 4b. GALERI DOKUMENTASI KEGIATAN & PKL STATE (TAMBAH & EDIT)
  // ==========================================
  const [editingActId, setEditingActId] = useState<string | null>(null);
  const [actTitle, setActTitle] = useState('');
  const [actType, setActType] = useState<'pkl' | 'kunjungan_industri' | 'bengkel' | 'kegiatan'>('pkl');
  const [actDate, setActDate] = useState('');
  const [actLocation, setActLocation] = useState('');
  const [actPartner, setActPartner] = useState('');
  const [actDesc, setActDesc] = useState('');
  const [actImage, setActImage] = useState('');

  const resetActForm = () => {
    setEditingActId(null);
    setActTitle('');
    setActType('pkl');
    setActDate('');
    setActLocation('');
    setActPartner('');
    setActDesc('');
    setActImage('');
  };

  const startEditAct = (a: ActivityGallery) => {
    setEditingActId(a.id);
    setActTitle(a.title);
    setActType(a.type);
    setActDate(a.date);
    setActLocation(a.location);
    setActPartner(a.partnerCompany || '');
    setActDesc(a.description);
    setActImage(a.imageUrl || '');
    showToast(`Memuat dokumentasi: ${a.title}`, 'info');
  };

  const handleSaveActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!actTitle.trim() || !actDesc.trim()) return;

    const actData = {
      title: actTitle.trim(),
      type: actType,
      date: actDate.trim() || '2025',
      location: actLocation.trim() || 'Kawasan Industri Sidoarjo',
      partnerCompany: actPartner.trim() || undefined,
      description: actDesc.trim(),
      imageUrl: actImage.trim() || 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&auto=format&fit=crop&q=80'
    };

    if (editingActId) {
      updateActivity(editingActId, actData);
      showToast(`Dokumentasi "${actTitle}" berhasil diperbarui!`);
    } else {
      addActivity(actData);
      showToast(`Dokumentasi baru "${actTitle}" berhasil ditambahkan!`);
    }
    resetActForm();
  };

  // ==========================================
  // 5. PRESTASI LKS STATE (TAMBAH & EDIT)
  // ==========================================
  const [editingAchId, setEditingAchId] = useState<string | null>(targetEditAchId || null);
  const [achTitle, setAchTitle] = useState('');
  const [achEvent, setAchEvent] = useState('');
  const [achLevel, setAchLevel] = useState<'Kabupaten' | 'Wilayah Kerja' | 'Provinsi' | 'Nasional' | 'Internasional'>('Nasional');
  const [achYear, setAchYear] = useState('2025');
  const [achWinner, setAchWinner] = useState('');
  const [achSupervisor, setAchSupervisor] = useState('');
  const [achField, setAchField] = useState('Electronics / Industrial Control');
  const [achImageUrl, setAchImageUrl] = useState('');
  const [achCertificateInfo, setAchCertificateInfo] = useState('');

  const resetAchForm = () => {
    setEditingAchId(null);
    setAchTitle('');
    setAchEvent('');
    setAchLevel('Nasional');
    setAchYear('2025');
    setAchWinner('');
    setAchSupervisor('');
    setAchField('Electronics / Industrial Control');
    setAchImageUrl('');
    setAchCertificateInfo('');
  };

  const startEditAch = (a: Achievement) => {
    setEditingAchId(a.id);
    setAchTitle(a.title);
    setAchEvent(a.event);
    setAchLevel(a.level);
    setAchYear(a.year);
    setAchWinner(a.winner);
    setAchSupervisor(a.supervisor || (a.mentors ? a.mentors.join(', ') : ''));
    setAchField(a.field);
    const initialImg = a.imageUrl || (
      a.id === 'ach-robotik-nasional-1' 
        ? (departmentInfo.spotlightPhotos?.roboticsChampionshipUrl || currentSpotlightGallery[0]?.photoUrl || '')
        : a.id === 'ach-robotik-jatim-1'
          ? (departmentInfo.spotlightPhotos?.contingentJatimUrl || currentSpotlightGallery[1]?.photoUrl || '')
          : ''
    );
    setAchImageUrl(initialImg);
    setAchCertificateInfo(a.certificateInfo || '');
    showToast(`Memuat prestasi: ${a.title}`, 'info');

    // Smooth scroll to form
    const formEl = document.getElementById('prestasi-admin-form');
    if (formEl) formEl.scrollIntoView({ behavior: 'smooth' });
  };

  // If targetEditAchId prop provided
  useEffect(() => {
    if (targetEditAchId) {
      const found = achievements.find(a => a.id === targetEditAchId);
      if (found) {
        setAdminTab('prestasi');
        startEditAch(found);
      }
    }
  }, [targetEditAchId, achievements]);

  const handleSaveAchievement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!achTitle.trim() || !achWinner.trim()) return;

    const supervisorStr = achSupervisor.trim();
    const mentorsArr = supervisorStr 
      ? supervisorStr.split(/[,;\n]/).map(s => s.trim()).filter(Boolean)
      : undefined;

    const achData: Omit<Achievement, 'id'> = {
      title: achTitle.trim(),
      event: achEvent.trim() || 'Lomba Kompetensi Siswa (LKS)',
      level: achLevel,
      year: achYear.trim() || '2025',
      winner: achWinner.trim(),
      supervisor: supervisorStr || undefined,
      mentors: mentorsArr,
      field: achField.trim() || 'Electronics',
      imageUrl: achImageUrl.trim() || undefined,
      certificateInfo: achCertificateInfo.trim() || undefined
    };

    if (editingAchId) {
      updateAchievement(editingAchId, achData);
      showToast(`Prestasi "${achTitle}" & data pembimbing berhasil diperbarui!`);
    } else {
      addAchievement(achData);
      showToast(`Prestasi "${achTitle}" & pembimbing berhasil ditambahkan!`);
    }

    // Auto-sync uploaded photo to spotlight cards if applicable
    if (achImageUrl.trim()) {
      if (
        editingAchId === 'ach-robotik-nasional-1' || 
        achTitle.toLowerCase().includes('robot') || 
        achField.toLowerCase().includes('robot') ||
        achTitle.toLowerCase().includes('mobile')
      ) {
        updateSpotlightPhoto('roboticsChampionshipUrl', achImageUrl.trim());
      }
      if (
        editingAchId === 'ach-robotik-jatim-1' || 
        achTitle.toLowerCase().includes('kontingen') || 
        achTitle.toLowerCase().includes('gubernur') ||
        achEvent.toLowerCase().includes('pelepasan')
      ) {
        updateSpotlightPhoto('contingentJatimUrl', achImageUrl.trim());
      }
    }

    // Auto-sync mentors to spotlight if applicable
    if (mentorsArr && mentorsArr.length > 0) {
      if (
        editingAchId === 'ach-robotik-nasional-1' || 
        achTitle.toLowerCase().includes('robot') || 
        achField.toLowerCase().includes('robot') ||
        achTitle.toLowerCase().includes('mobile')
      ) {
        updateSpotlightMentors('roboticsMentors', mentorsArr);
      }
      if (
        editingAchId === 'ach-robotik-jatim-1' || 
        achTitle.toLowerCase().includes('kontingen') || 
        achTitle.toLowerCase().includes('gubernur')
      ) {
        updateSpotlightMentors('contingentMentors', mentorsArr);
      }
    }

    resetAchForm();
  };

  const defaultRoboticsMentors = [
    'Drs. Bambang Hariyanto, S.T., M.Pd. (Kepala Jurusan TEI)',
    'Abdul Aziz, S.T. (Instruktur & Pembina Robotika)',
    'Drs. H. Abdul Rofiq, M.M. (Kepala SMKN 1 Jabon)'
  ];

  const defaultContingentMentors = [
    'Dra. Hj. Khofifah Indar Parawansa, M.Si. (Gubernur Jatim)',
    'Kepala Dinas Pendidikan Provinsi Jawa Timur',
    'Tim Pembina & Pendamping LKS SMK Jatim'
  ];

  const [adminSpotlightRobot, setAdminSpotlightRobot] = useState<string>(departmentInfo.spotlightPhotos?.roboticsChampionshipUrl || '');
  const [adminSpotlightContingent, setAdminSpotlightContingent] = useState<string>(departmentInfo.spotlightPhotos?.contingentJatimUrl || '');

  const [adminSpotlightRobotMentors, setAdminSpotlightRobotMentors] = useState<string>(
    (departmentInfo.spotlightPhotos?.roboticsMentors || defaultRoboticsMentors).join('\n')
  );
  const [adminSpotlightContingentMentors, setAdminSpotlightContingentMentors] = useState<string>(
    (departmentInfo.spotlightPhotos?.contingentMentors || defaultContingentMentors).join('\n')
  );

  const [adminSpotlightRobotMembers, setAdminSpotlightRobotMembers] = useState<string>(
    (departmentInfo.spotlightPhotos?.roboticsMembers || ["Moch. Argaputra Almu'min", "Sofyan Salim Al-Hudri"]).join('\n')
  );
  const [adminSpotlightContingentMembers, setAdminSpotlightContingentMembers] = useState<string>(
    (departmentInfo.spotlightPhotos?.contingentMembers || [
      'Delegasi Siswa Mobile Robotics SMKN 1 Jabon',
      'Siswa-Siswi Juara LKS Wilayah Kerja se-Jawa Timur'
    ]).join('\n')
  );

  useEffect(() => {
    if (departmentInfo.spotlightPhotos?.roboticsChampionshipUrl !== undefined) {
      setAdminSpotlightRobot(departmentInfo.spotlightPhotos.roboticsChampionshipUrl);
    }
    if (departmentInfo.spotlightPhotos?.contingentJatimUrl !== undefined) {
      setAdminSpotlightContingent(departmentInfo.spotlightPhotos.contingentJatimUrl);
    }
    if (departmentInfo.spotlightPhotos?.roboticsMentors) {
      setAdminSpotlightRobotMentors(departmentInfo.spotlightPhotos.roboticsMentors.join('\n'));
    }
    if (departmentInfo.spotlightPhotos?.contingentMentors) {
      setAdminSpotlightContingentMentors(departmentInfo.spotlightPhotos.contingentMentors.join('\n'));
    }
    if (departmentInfo.spotlightPhotos?.roboticsMembers) {
      setAdminSpotlightRobotMembers(departmentInfo.spotlightPhotos.roboticsMembers.join('\n'));
    }
    if (departmentInfo.spotlightPhotos?.contingentMembers) {
      setAdminSpotlightContingentMembers(departmentInfo.spotlightPhotos.contingentMembers.join('\n'));
    }
  }, [departmentInfo.spotlightPhotos]);

  // ==========================================
  // SPOTLIGHT & PRESTASI GALLERY STATE & HANDLERS
  // ==========================================
  const currentSpotlightGallery: SpotlightGalleryPhoto[] = 
    departmentInfo.spotlightPhotos?.gallery && departmentInfo.spotlightPhotos.gallery.length > 0
      ? departmentInfo.spotlightPhotos.gallery
      : defaultSpotlightGallery;

  const [isBatchSpotlightOpen, setIsBatchSpotlightOpen] = useState(false);
  const [isAddSingleSpotlightOpen, setIsAddSingleSpotlightOpen] = useState(false);
  const [newSpotlightPhoto, setNewSpotlightPhoto] = useState({
    title: '',
    badge: 'DOKUMENTASI PRESTASI',
    location: 'SMKN 1 Jabon',
    description: '',
    url: ''
  });

  const [editingSpotlightItem, setEditingSpotlightItem] = useState<SpotlightGalleryPhoto | null>(null);
  const [editSpotlightUrl, setEditSpotlightUrl] = useState('');
  const [editSpotlightTitle, setEditSpotlightTitle] = useState('');
  const [editSpotlightBadge, setEditSpotlightBadge] = useState('');
  const [editSpotlightLocation, setEditSpotlightLocation] = useState('');
  const [editSpotlightDescription, setEditSpotlightDescription] = useState('');

  const handleSaveBatchSpotlight = (items: MultiUploadItem[]) => {
    const formattedPhotos = items.map((item, idx) => ({
      title: item.title || `Dokumentasi Prestasi #${currentSpotlightGallery.length + idx + 1}`,
      badge: item.badge ? item.badge.toUpperCase() : 'DOKUMENTASI PRESTASI',
      badgeColor: 'bg-amber-400 text-slate-950',
      location: item.location || 'SMKN 1 Jabon',
      description: item.description || item.title || 'Dokumentasi capaian prestasi dan kegiatan siswa TEI SMKN 1 Jabon.',
      photoUrl: item.url
    }));
    addMultipleSpotlightPhotos(formattedPhotos);
    setIsBatchSpotlightOpen(false);
    showToast(`Berhasil menambahkan ${items.length} foto ke galeri dokumentasi!`);
  };

  const handleSaveSingleSpotlight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSpotlightPhoto.url && !newSpotlightPhoto.title) {
      alert('Mohon unggah foto atau masukkan judul dokumentasi.');
      return;
    }
    addSpotlightPhoto({
      title: newSpotlightPhoto.title || 'Dokumentasi Prestasi TEI',
      badge: newSpotlightPhoto.badge || 'DOKUMENTASI PRESTASI',
      badgeColor: 'bg-amber-400 text-slate-950',
      location: newSpotlightPhoto.location || 'SMKN 1 Jabon',
      description: newSpotlightPhoto.description || 'Dokumentasi prestasi dan kegiatan siswa TEI SMKN 1 Jabon.',
      photoUrl: newSpotlightPhoto.url
    });
    setNewSpotlightPhoto({
      title: '',
      badge: 'DOKUMENTASI PRESTASI',
      location: 'SMKN 1 Jabon',
      description: '',
      url: ''
    });
    setIsAddSingleSpotlightOpen(false);
    showToast('Foto dokumentasi baru berhasil ditambahkan ke galeri!');
  };

  const handleOpenEditSpotlightPhoto = (item: SpotlightGalleryPhoto) => {
    const idx = currentSpotlightGallery.findIndex(g => g.id === item.id);
    const effectiveUrl = 
      (idx === 0 || item.id === 'spotlight-1' || item.id === 'juara-1-nasional')
        ? (departmentInfo.spotlightPhotos?.roboticsChampionshipUrl || achievements.find(a => a.id === 'ach-robotik-nasional-1')?.imageUrl || item.photoUrl || '')
        : (idx === 1 || item.id === 'spotlight-2' || item.id === 'pelepasan-gubernur-jatim')
          ? (departmentInfo.spotlightPhotos?.contingentJatimUrl || achievements.find(a => a.id === 'ach-robotik-jatim-1')?.imageUrl || item.photoUrl || '')
          : (item.photoUrl || '');

    setEditingSpotlightItem(item);
    setEditSpotlightUrl(effectiveUrl);
    setEditSpotlightTitle(item.title);
    setEditSpotlightBadge(item.badge);
    setEditSpotlightLocation(item.location || 'SMKN 1 Jabon');
    setEditSpotlightDescription(item.description || '');
  };

  const handleSaveEditedSpotlightPhoto = () => {
    if (!editingSpotlightItem) return;
    const targetIdx = currentSpotlightGallery.findIndex(g => g.id === editingSpotlightItem.id);
    updateSpotlightGalleryPhoto(editingSpotlightItem.id, {
      title: editSpotlightTitle,
      badge: editSpotlightBadge,
      location: editSpotlightLocation,
      description: editSpotlightDescription,
      photoUrl: editSpotlightUrl
    });

    if (targetIdx === 0 || editingSpotlightItem.id === 'spotlight-1' || editingSpotlightItem.id === 'juara-1-nasional') {
      updateSpotlightPhoto('roboticsChampionshipUrl', editSpotlightUrl);
      setAdminSpotlightRobot(editSpotlightUrl);
      updateAchievement('ach-robotik-nasional-1', { imageUrl: editSpotlightUrl });
    } else if (targetIdx === 1 || editingSpotlightItem.id === 'spotlight-2' || editingSpotlightItem.id === 'pelepasan-gubernur-jatim') {
      updateSpotlightPhoto('contingentJatimUrl', editSpotlightUrl);
      setAdminSpotlightContingent(editSpotlightUrl);
      updateAchievement('ach-robotik-jatim-1', { imageUrl: editSpotlightUrl });
    }

    setEditingSpotlightItem(null);
    showToast('Foto dokumentasi galeri berhasil diperbarui!');
  };

  const handleDeleteSpotlightPhoto = (id: string) => {
    askConfirm(
      'Konfirmasi Hapus Foto Galeri',
      'Apakah Anda yakin ingin menghapus foto ini dari galeri dokumentasi kegiatan?',
      () => {
        deleteSpotlightGalleryPhoto(id);
        showToast('Foto dokumentasi berhasil dihapus dari galeri.');
      }
    );
  };

  // ==========================================
  // 6. MITRA INDUSTRI STATE (TAMBAH & EDIT)
  // ==========================================
  const [editingPartnerId, setEditingPartnerId] = useState<string | null>(null);
  const [partnerName, setPartnerName] = useState('');
  const [partnerSector, setPartnerSector] = useState('');
  const [partnerLoc, setPartnerLoc] = useState('Sidoarjo, Jawa Timur');
  const [partnerTypes, setPartnerTypes] = useState('');

  const resetPartnerForm = () => {
    setEditingPartnerId(null);
    setPartnerName('');
    setPartnerSector('');
    setPartnerLoc('Sidoarjo, Jawa Timur');
    setPartnerTypes('');
  };

  const startEditPartner = (p: PartnerCompany) => {
    setEditingPartnerId(p.id);
    setPartnerName(p.name);
    setPartnerSector(p.sector);
    setPartnerLoc(p.location);
    setPartnerTypes(p.cooperationType?.join(', ') || '');
    showToast(`Memuat mitra industri: ${p.name}`, 'info');
  };

  const handleSavePartner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerName.trim() || !partnerSector.trim()) return;

    const partnerData = {
      name: partnerName.trim(),
      sector: partnerSector.trim(),
      location: partnerLoc.trim() || 'Sidoarjo, Jawa Timur',
      cooperationType: partnerTypes ? partnerTypes.split(',').map(t => t.trim()).filter(Boolean) : ['Praktik Kerja Lapangan (PKL)', 'Rekrutmen Kerja'],
      logoUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&auto=format&fit=crop&q=80'
    };

    if (editingPartnerId) {
      updatePartner(editingPartnerId, partnerData);
      showToast(`Mitra "${partnerName}" berhasil diperbarui!`);
    } else {
      addPartner(partnerData);
      showToast(`Mitra industri "${partnerName}" berhasil ditambahkan!`);
    }
    resetPartnerForm();
  };

  // ==========================================
  // WIRAUSAHA TEI & TEFA STATE (TAMBAH, EDIT, & UPLOAD FOTO)
  // ==========================================
  const [editingUnitId, setEditingUnitId] = useState<string | null>(targetEditUnitId || null);
  const [unitTitle, setUnitTitle] = useState('');
  const [unitTagline, setUnitTagline] = useState('');
  const [unitCategory, setUnitCategory] = useState<'produk' | 'daur_ulang' | 'jasa'>('produk');
  const [unitPriceRange, setUnitPriceRange] = useState('');
  const [unitAvailability, setUnitAvailability] = useState('Tersedia & Siap Pesan');
  const [unitImageUrl, setUnitImageUrl] = useState('');
  const [unitDescription, setUnitDescription] = useState('');
  const [unitFullDetails, setUnitFullDetails] = useState('');
  const [unitFeatures, setUnitFeatures] = useState('');
  const [unitSpecs, setUnitSpecs] = useState('');
  const [unitTargetAudience, setUnitTargetAudience] = useState('');
  const [unitWhatsappMessage, setUnitWhatsappMessage] = useState('');

  const resetUnitForm = () => {
    setEditingUnitId(null);
    setUnitTitle('');
    setUnitTagline('');
    setUnitCategory('produk');
    setUnitPriceRange('');
    setUnitAvailability('Tersedia & Siap Pesan');
    setUnitImageUrl('');
    setUnitDescription('');
    setUnitFullDetails('');
    setUnitFeatures('');
    setUnitSpecs('');
    setUnitTargetAudience('');
    setUnitWhatsappMessage('');
  };

  const startEditUnit = (u: BusinessUnit) => {
    setEditingUnitId(u.id);
    setUnitTitle(u.title);
    setUnitTagline(u.tagline);
    setUnitCategory(u.category);
    setUnitPriceRange(u.priceRange);
    setUnitAvailability(u.availability);
    setUnitImageUrl(u.imageUrl || '');
    setUnitDescription(u.description);
    setUnitFullDetails(u.fullDetails || '');
    setUnitFeatures(u.features ? u.features.join('\n') : '');
    setUnitSpecs(u.specs ? u.specs.join('\n') : '');
    setUnitTargetAudience(u.targetAudience);
    setUnitWhatsappMessage(u.whatsappMessage || '');
    showToast(`Memuat data wirausaha: ${u.title}`, 'info');

    // Smooth scroll to form
    const formEl = document.getElementById('wirausaha-admin-form');
    if (formEl) formEl.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (targetEditUnitId) {
      const found = businessUnits.find(u => u.id === targetEditUnitId);
      if (found) {
        startEditUnit(found);
      }
    }
  }, [targetEditUnitId, businessUnits]);

  const handleSaveBusinessUnit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!unitTitle.trim() || !unitPriceRange.trim()) {
      alert('Nama Unit Usaha dan Estimasi Harga wajib diisi.');
      return;
    }

    const featuresList = unitFeatures
      .split('\n')
      .map(f => f.trim())
      .filter(Boolean);

    const specsList = unitSpecs
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);

    const unitData = {
      title: unitTitle.trim(),
      tagline: unitTagline.trim() || 'Unit Inovasi & Produksi Kejuruan TEI',
      category: unitCategory,
      priceRange: unitPriceRange.trim(),
      availability: unitAvailability.trim() || 'Tersedia & Siap Pesan',
      imageUrl: unitImageUrl.trim() || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80',
      description: unitDescription.trim() || 'Produk dan layanan teknologi tepat guna berstandar industri.',
      fullDetails: unitFullDetails.trim() || undefined,
      features: featuresList.length > 0 ? featuresList : ['Kualitas teruji', 'Supervisi guru ahli', 'Garansi purna jual'],
      specs: specsList.length > 0 ? specsList : undefined,
      targetAudience: unitTargetAudience.trim() || 'Sekolah, Instansi, dan Masyarakat Umum',
      whatsappMessage: unitWhatsappMessage.trim() || undefined
    };

    if (editingUnitId) {
      updateBusinessUnit(editingUnitId, unitData);
      showToast(`Unit usaha "${unitTitle}" & gambar berhasil diperbarui!`);
    } else {
      addBusinessUnit(unitData);
      showToast(`Unit usaha "${unitTitle}" & gambar berhasil ditambahkan!`);
    }
    resetUnitForm();
  };

  // ==========================================
  // 7. PENGATURAN UMUM / PROFIL JURUSAN
  // ==========================================
  const [deptName, setDeptName] = useState(departmentInfo.name);
  const [deptSchoolName, setDeptSchoolName] = useState(departmentInfo.schoolName);
  const [deptHeadName, setDeptHeadName] = useState(departmentInfo.headOfDepartment);
  const [deptHeadImage, setDeptHeadImage] = useState(
    departmentInfo.headImageUrl || 
    teachers.find(t => t.id === 'g-1' || t.title.toLowerCase().includes('kepala'))?.imageUrl || 
    ''
  );
  const [deptHeroImage, setDeptHeroImage] = useState(
    departmentInfo.heroImageUrl || 
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=80'
  );
  const [deptHeroTagline, setDeptHeroTagline] = useState(departmentInfo.heroTagline || 'Pusat Praktikum Mandiri');
  const [deptHeroTitle, setDeptHeroTitle] = useState(departmentInfo.heroTitle || 'Lab PLC Siemens & Festo Didactic');
  const [deptHeroSubtitle, setDeptHeroSubtitle] = useState(departmentInfo.heroSubtitle || 'Ruang Praktik Berstandar Industri 4.0');

  // Synchronize with external changes to departmentInfo (e.g. from HomePage modal or direct upload)
  useEffect(() => {
    if (departmentInfo.heroImageUrl) setDeptHeroImage(departmentInfo.heroImageUrl);
    if (departmentInfo.heroTagline) setDeptHeroTagline(departmentInfo.heroTagline);
    if (departmentInfo.heroTitle) setDeptHeroTitle(departmentInfo.heroTitle);
    if (departmentInfo.heroSubtitle) setDeptHeroSubtitle(departmentInfo.heroSubtitle);
  }, [departmentInfo.heroImageUrl, departmentInfo.heroTagline, departmentInfo.heroTitle, departmentInfo.heroSubtitle]);
  const [deptTagline, setDeptTagline] = useState(departmentInfo.tagline);
  const [deptDesc, setDeptDesc] = useState(departmentInfo.description);
  const [deptVision, setDeptVision] = useState(departmentInfo.vision);
  const [deptMissions, setDeptMissions] = useState(departmentInfo.missions.join('\n'));
  const [deptGoals, setDeptGoals] = useState((departmentInfo.goals || []).join('\n'));
  const [deptLegalBasis, setDeptLegalBasis] = useState(departmentInfo.legalBasis || 'Undang-Undang Sistem Pendidikan Nasional (UU SPN) Pasal 3 mengenai Tujuan Pendidikan Nasional dan Penjelasan Pasal 15 yang mempersiapkan peserta didik terutama untuk bekerja dalam bidang tertentu.');
  const [deptStudentApps, setDeptStudentApps] = useState((departmentInfo.studentApplications || [
    'Merancang dan membuat lampu garasi terprogram',
    'Kontrol tower air yang tepat guna (Water Level Control)',
    'Alarm pengaman rumah terpadu',
    'Berbagai macam aplikasi pemakaian sensor-sensor elektronika & industri'
  ]).join('\n'));
  const [deptGraduateCapabilities, setDeptGraduateCapabilities] = useState((departmentInfo.graduateCapabilities || [
    'Sebagai tenaga ahli di bidang Teknik Elektronika Industri baik skala lokal maupun Nasional',
    'Instalasi peralatan Elektronika Industri baik skala besar, menengah, dan kecil',
    'Memperbaiki dan merawat instrumen elektronika serta sistem kendali otomatisasi industri'
  ]).join('\n'));
  const [deptEmail, setDeptEmail] = useState(departmentInfo.contact.email);
  const [deptPhone, setDeptPhone] = useState(departmentInfo.contact.phone);
  const [deptWA, setDeptWA] = useState(departmentInfo.contact.whatsapp);
  const [deptAddress, setDeptAddress] = useState(departmentInfo.contact.address);
  const [deptWorkshopHours, setDeptWorkshopHours] = useState(departmentInfo.contact.workshopHours);
  const [importJsonText, setImportJsonText] = useState('');

  const handleSaveDepartmentSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const headImg = deptHeadImage.trim() || undefined;

    updateDepartmentInfo({
      ...departmentInfo,
      name: deptName,
      schoolName: deptSchoolName,
      headOfDepartment: deptHeadName,
      headImageUrl: headImg,
      heroImageUrl: deptHeroImage.trim() || undefined,
      heroTagline: deptHeroTagline.trim() || undefined,
      heroTitle: deptHeroTitle.trim() || undefined,
      heroSubtitle: deptHeroSubtitle.trim() || undefined,
      tagline: deptTagline,
      description: deptDesc,
      vision: deptVision,
      missions: deptMissions.split('\n').map(m => m.trim()).filter(Boolean),
      goals: deptGoals.split('\n').map(g => g.trim()).filter(Boolean),
      legalBasis: deptLegalBasis,
      studentApplications: deptStudentApps.split('\n').map(a => a.trim()).filter(Boolean),
      graduateCapabilities: deptGraduateCapabilities.split('\n').map(c => c.trim()).filter(Boolean),
      contact: {
        ...departmentInfo.contact,
        email: deptEmail,
        phone: deptPhone,
        whatsapp: deptWA,
        address: deptAddress,
        workshopHours: deptWorkshopHours
      }
    });

    // Also synchronize the head teacher in the teachers list
    const headTeacher = teachers.find(t => t.id === 'g-1' || t.title.toLowerCase().includes('kepala'));
    if (headTeacher) {
      updateTeacher(headTeacher.id, {
        name: deptHeadName,
        imageUrl: headImg || 'official_asn'
      });
    }

    showToast('Profil dan informasi umum jurusan berhasil disimpan!');
  };

  const handleImport = () => {
    if (!importJsonText.trim()) return;
    const success = importDataJSON(importJsonText.trim());
    if (success) {
      showToast('Data berhasil diimpor!');
      setImportJsonText('');
    } else {
      alert('Format JSON tidak valid.');
    }
  };

  // Sub-tab in Pengaturan
  const [pengaturanSubTab, setPengaturanSubTab] = useState<'identitas' | 'sambutan' | 'struktur' | 'backup'>('identitas');

  // Sambutan State in Admin
  const [speechAdminForm, setSpeechAdminForm] = useState({
    badge: headSpeech?.badge || 'Sambutan Kepala Jurusan',
    title: headSpeech?.title || 'Membangun Generasi Teknisi Otomasi Cerdas & Berkarakter',
    greetingParagraph1: headSpeech?.greetingParagraph1 || '',
    greetingParagraph2: headSpeech?.greetingParagraph2 || '',
    focusArea: headSpeech?.focusArea || 'PLC & Otomasi Industri',
    certification: headSpeech?.certification || 'Asesor BNSP LSP-P1',
    education: headSpeech?.education || 'S2 PTK UNESA / S1 ITS',
    headName: headSpeech?.headName || 'Drs. Bambang Hariyanto, S.T., M.Pd.',
    headRole: headSpeech?.headRole || 'Kepala Program Keahlian TEI SMKN 1 Jabon',
    headNip: headSpeech?.headNip || '19720415 199802 1 003'
  });

  useEffect(() => {
    if (headSpeech) {
      setSpeechAdminForm({
        badge: headSpeech.badge || 'Sambutan Kepala Jurusan',
        title: headSpeech.title || 'Membangun Generasi Teknisi Otomasi Cerdas & Berkarakter',
        greetingParagraph1: headSpeech.greetingParagraph1 || '',
        greetingParagraph2: headSpeech.greetingParagraph2 || '',
        focusArea: headSpeech.focusArea || 'PLC & Otomasi Industri',
        certification: headSpeech.certification || 'Asesor BNSP LSP-P1',
        education: headSpeech.education || 'S2 PTK UNESA / S1 ITS',
        headName: headSpeech.headName || 'Drs. Bambang Hariyanto, S.T., M.Pd.',
        headRole: headSpeech.headRole || 'Kepala Program Keahlian TEI SMKN 1 Jabon',
        headNip: headSpeech.headNip || '19720415 199802 1 003'
      });
    }
  }, [headSpeech]);

  const handleSaveSpeechAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    updateHeadSpeech(speechAdminForm);
    showToast('Kata-kata dan data sambutan kepala jurusan berhasil disimpan!');
  };

  // Org Members State in Admin
  const [editingAdminOrgId, setEditingAdminOrgId] = useState<string | null>(null);
  const [orgAdminForm, setOrgAdminForm] = useState({
    level: '',
    role: '',
    name: '',
    note: '',
    photo: ''
  });

  const resetOrgAdminForm = () => {
    setEditingAdminOrgId(null);
    setOrgAdminForm({ level: '', role: '', name: '', note: '', photo: '' });
  };

  const handleEditAdminOrg = (item: OrgStructureMember) => {
    setEditingAdminOrgId(item.id);
    setOrgAdminForm({
      level: item.level,
      role: item.role,
      name: item.name,
      note: item.note,
      photo: item.photo || ''
    });
    showToast(`Memuat data personel: ${item.name}`, 'info');
  };

  const handleSaveAdminOrg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgAdminForm.name.trim() || !orgAdminForm.role.trim()) {
      alert('Nama dan jabatan struktural wajib diisi.');
      return;
    }

    const orgData = {
      level: orgAdminForm.level.trim().toUpperCase() || 'STRUKTUR JURUSAN',
      role: orgAdminForm.role.trim(),
      name: orgAdminForm.name.trim(),
      note: orgAdminForm.note.trim(),
      photo: orgAdminForm.photo.trim() || undefined
    };

    if (editingAdminOrgId) {
      updateOrgMember(editingAdminOrgId, orgData);
      showToast(`Data personel "${orgAdminForm.name}" berhasil diperbarui!`);
    } else {
      addOrgMember(orgData);
      showToast(`Personel baru "${orgAdminForm.name}" berhasil ditambahkan!`);
    }
    resetOrgAdminForm();
  };

  const handleAdminQuickUploadOrgPhoto = async (memberId: string, e: React.ChangeEvent<HTMLInputElement>) => {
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

  const handleAdminRemoveOrgPhoto = (memberId: string) => {
    updateOrgMember(memberId, { photo: '' });
    showToast('Foto personil berhasil dihapus.');
  };

  const handleDeleteAdminOrg = (item: OrgStructureMember) => {
    askConfirm(
      'Konfirmasi Hapus Personel',
      `Apakah Anda yakin ingin menghapus "${item.name}" (${item.role}) dari struktur organisasi jurusan?`,
      () => {
        deleteOrgMember(item.id);
        if (editingAdminOrgId === item.id) {
          resetOrgAdminForm();
        }
        showToast(`Personel "${item.name}" berhasil dihapus.`);
      }
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      
      {/* Toast Notification */}
      {notification && (
        <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl shadow-2xl border text-xs font-bold flex items-center gap-2.5 animate-bounce ${
          notification.type === 'info' 
            ? 'bg-slate-900 text-cyan-300 border-cyan-400/40' 
            : 'bg-slate-900 text-amber-300 border-amber-400/40'
        }`}>
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{notification.msg}</span>
        </div>
      )}

      {/* Admin Top Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-xl shadow">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-400 text-[10px] font-bold uppercase tracking-wider">
                Mode Admin Aktif
              </span>
              <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Siap Edit & Tambah Data
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Panel Pengelolaan & Edit Data TEI
            </h1>
            <p className="text-xs text-slate-400">
              SMK Negeri 1 Jabon · Klik tombol <strong>Edit</strong> pada kartu untuk mengubah nama, deskripsi, foto, dan data lainnya
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={exportDataJSON}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition"
            title="Download Cadangan JSON"
          >
            <Download className="w-3.5 h-3.5 text-amber-400" />
            <span>Cadangkan Data JSON</span>
          </button>

          <button
            onClick={onLogout}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 shadow transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar Sesi</span>
          </button>
        </div>
      </div>

      {/* Admin Tab Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: 'guru', label: `Guru & Staf (${teachers.length})`, icon: Users },
          { id: 'usaha', label: `Wirausaha TEI (${businessUnits.length})`, icon: ShoppingBag },
          { id: 'berita', label: `Pengumuman (${announcements.length})`, icon: Bell },
          { id: 'fasilitas', label: `Fasilitas & Lab (${facilities.length})`, icon: Cpu },
          { id: 'karya', label: `Galeri & Portofolio (${projects.length + activities.length})`, icon: FolderKanban },
          { id: 'prestasi', label: `Prestasi (${achievements.length})`, icon: Trophy },
          { id: 'mitra', label: `Mitra DUDI (${partners.length})`, icon: Building2 },
          { id: 'pesan', label: `Pesan Masuk (${messages.length})`, icon: Mail },
          { id: 'pengaturan', label: 'Profil Jurusan & Backup', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = adminTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setAdminTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                isActive
                  ? 'bg-blue-900 text-white shadow-md border-b-2 border-amber-400'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-500'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ========================================================
          TAB 1: KELOLA GURU & STAF (DILENGKAPI FITUR EDIT LENGKAP)
          ======================================================== */}
      {adminTab === 'guru' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
          {/* Form Tambah / Edit */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                {editingTeacherId ? (
                  <>
                    <Edit3 className="w-5 h-5 text-amber-600 animate-pulse" />
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Edit Data Guru</h3>
                      <span className="text-[11px] text-amber-700 font-semibold">Mengubah: {teacherName || 'Guru'}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 text-blue-900" />
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Tambah Guru Produktif TEI</h3>
                      <span className="text-[11px] text-slate-500">Masukkan tenaga pendidik baru</span>
                    </div>
                  </>
                )}
              </div>

              {editingTeacherId && (
                <button
                  type="button"
                  onClick={resetTeacherForm}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold flex items-center gap-1 transition"
                  title="Batalkan Edit"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Batal</span>
                </button>
              )}
            </div>

            <form onSubmit={handleSaveTeacher} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nama Lengkap & Gelar <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={teacherName}
                  onChange={(e) => setTeacherName(e.target.value)}
                  placeholder="Contoh: Drs. Bambang Hariyanto, S.T., M.Pd."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">NIP (Nomor Induk Pegawai)</label>
                  <input
                    type="text"
                    value={teacherNip}
                    onChange={(e) => setTeacherNip(e.target.value)}
                    placeholder="19720415 199802 1 003"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono text-[11px]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Jabatan / Posisi</label>
                  <input
                    type="text"
                    value={teacherTitle}
                    onChange={(e) => setTeacherTitle(e.target.value)}
                    placeholder="Kepala Program Keahlian TEI"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Kategori Peran</label>
                  <select
                    value={teacherRole}
                    onChange={(e) => setTeacherRole(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  >
                    <option value="Kepala Program Keahlian">Kepala Program Keahlian</option>
                    <option value="Kepala Bengkel & Lab">Kepala Bengkel & Lab</option>
                    <option value="Koordinator Kurikulum & Industri">Koordinator Kurikulum & Industri</option>
                    <option value="Guru Produktif TEI">Guru Produktif TEI</option>
                    <option value="Wali Kelas & Guru Kejuruan">Wali Kelas & Guru Kejuruan</option>
                    <option value="Toolman & Teknisi Lab">Toolman & Teknisi Lab</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Pendidikan Terakhir</label>
                  <input
                    type="text"
                    value={teacherEdu}
                    onChange={(e) => setTeacherEdu(e.target.value)}
                    placeholder="S2 PTK UNESA / S1 ITS"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Bidang Spesialisasi & Keahlian <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={teacherSpec}
                  onChange={(e) => setTeacherSpec(e.target.value)}
                  placeholder="Sistem Kendali Industri & PLC, Pneumatik, IoT"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Sertifikasi Keahlian (pisahkan koma)</label>
                <input
                  type="text"
                  value={teacherCerts}
                  onChange={(e) => setTeacherCerts(e.target.value)}
                  placeholder="Asesor Kompetensi BNSP, Siemens Mechatronics Level 2"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Mata Pelajaran yang Diampu (pisahkan koma)</label>
                <input
                  type="text"
                  value={teacherSubjects}
                  onChange={(e) => setTeacherSubjects(e.target.value)}
                  placeholder="Sistem Kendali PLC, Pemrograman Mikro, K3LL"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <ImageUploader
                value={teacherImage}
                onChange={setTeacherImage}
                label="Foto Profil Guru / Tenaga Pendidik"
                placeholder="https://images.unsplash.com/..."
                showOfficialPreset={editingTeacherId === 'g-1' || teacherTitle.toLowerCase().includes('kepala')}
                helpText="Unggah foto langsung dari laptop/HP (format JPG, PNG) atau tempel URL link gambar."
              />

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Kutipan / Motto Mengajar (Opsional)</label>
                <input
                  type="text"
                  value={teacherQuote}
                  onChange={(e) => setTeacherQuote(e.target.value)}
                  placeholder="Keahlian praktikum adalah gerbang menuju masa depan industri."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl italic"
                />
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button
                  type="submit"
                  className={`flex-1 py-2.5 rounded-xl text-white font-bold transition flex items-center justify-center gap-1.5 shadow ${
                    editingTeacherId 
                      ? 'bg-amber-600 hover:bg-amber-500' 
                      : 'bg-blue-900 hover:bg-blue-800'
                  }`}
                >
                  {editingTeacherId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span>{editingTeacherId ? 'Simpan Perubahan Guru' : 'Simpan Data Guru'}</span>
                </button>

                {editingTeacherId && (
                  <button
                    type="button"
                    onClick={resetTeacherForm}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition"
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* List Guru dengan Tombol Edit & Hapus */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Daftar Guru Produktif ({teachers.length})
                </h3>
                <p className="text-xs text-slate-500">Klik tombol <strong>Edit</strong> untuk mengubah nama, posisi, dan rincian guru</p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-900 font-bold text-xs border border-blue-200">
                TEI SMKN 1 Jabon
              </span>
            </div>

            <div className="space-y-3">
              {teachers.map((t) => {
                const isBeingEdited = editingTeacherId === t.id;
                const isHead = t.id === 'g-1' || t.title.toLowerCase().includes('kepala program');

                return (
                  <div 
                    key={t.id} 
                    className={`p-4 rounded-2xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isBeingEdited 
                        ? 'bg-amber-50/80 border-amber-400 shadow-md ring-2 ring-amber-300' 
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-14 rounded-xl overflow-hidden shadow-sm shrink-0 border border-slate-300 bg-slate-800">
                        <TeacherPhoto
                          teacher={t}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="text-xs space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                          {isBeingEdited && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 font-bold text-[10px] uppercase tracking-wider">
                              Sedang Diedit
                            </span>
                          )}
                        </div>
                        <p className="text-blue-900 font-semibold">{t.title}</p>
                        <p className="text-slate-500 text-[11px]">Spesialisasi: {t.specialization}</p>
                        {t.nip && (
                          <p className="text-slate-400 font-mono text-[10px]">NIP: {t.nip}</p>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons: Edit & Delete */}
                    <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                      <button
                        onClick={() => startEditTeacher(t)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                          isBeingEdited
                            ? 'bg-amber-600 text-white shadow'
                            : 'bg-blue-100 hover:bg-blue-200 text-blue-900'
                        }`}
                        title="Edit Data Guru Ini"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => {
                          askConfirm(
                            'Konfirmasi Hapus Guru',
                            `Apakah Anda yakin ingin menghapus data guru "${t.name}"?`,
                            () => {
                              deleteTeacher(t.id);
                              if (editingTeacherId === t.id) resetTeacherForm();
                              showToast(`Data guru "${t.name}" dihapus.`);
                            }
                          );
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                        title="Hapus Guru"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          TAB WIRAUSAHA TEI (UNIT PRODUKSI & TEFA - TAMBAH, EDIT, UPLOAD GAMBAR)
          ======================================================== */}
      {adminTab === 'usaha' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
          {/* Form Tambah / Edit Unit Usaha */}
          <div id="wirausaha-admin-form" className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                {editingUnitId ? (
                  <>
                    <Edit3 className="w-5 h-5 text-amber-600 animate-pulse" />
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Edit Unit Wirausaha & Gambar</h3>
                      <span className="text-[11px] text-amber-700 font-semibold">Mengubah: {unitTitle || 'Unit Usaha'}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 text-blue-900" />
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Tambah Produk / Jasa Wirausaha</h3>
                      <span className="text-[11px] text-slate-500">Unit produksi Teaching Factory TEI SMKN 1 Jabon</span>
                    </div>
                  </>
                )}
              </div>

              {editingUnitId && (
                <button
                  type="button"
                  onClick={resetUnitForm}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold flex items-center gap-1 transition"
                  title="Batalkan Edit"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Batal</span>
                </button>
              )}
            </div>

            <form onSubmit={handleSaveBusinessUnit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nama Produk / Layanan Usaha <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={unitTitle}
                  onChange={(e) => setUnitTitle(e.target.value)}
                  placeholder="Contoh: Jam Waktu Sholat Digital & Jadwal Otomatis"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Slogan / Tagline Produk</label>
                <input
                  type="text"
                  value={unitTagline}
                  onChange={(e) => setUnitTagline(e.target.value)}
                  placeholder="Contoh: Display Mikrokontroler Presisi Tinggi & Running Text"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Kategori Layanan</label>
                  <select
                    value={unitCategory}
                    onChange={(e) => setUnitCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-medium"
                  >
                    <option value="produk">Produk Inovasi Mikrokontroler</option>
                    <option value="daur_ulang">Daur Ulang & Eco-Lighting</option>
                    <option value="jasa">Jasa Instalasi & Servis</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Rentang Biaya / Harga <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={unitPriceRange}
                    onChange={(e) => setUnitPriceRange(e.target.value)}
                    placeholder="Contoh: Rp 1.500.000 - Rp 3.800.000"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Status Ketersediaan</label>
                  <input
                    type="text"
                    value={unitAvailability}
                    onChange={(e) => setUnitAvailability(e.target.value)}
                    placeholder="Contoh: Tersedia & Siap Pesan / Pre-Order"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Sasaran Pengguna / Pasar</label>
                  <input
                    type="text"
                    value={unitTargetAudience}
                    onChange={(e) => setUnitTargetAudience(e.target.value)}
                    placeholder="Contoh: Masjid, Mushola, Sekolah, Masyarakat"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              {/* IMAGE UPLOADER COMPONENT (UPLOAD DARI PERANGKAT / URL) */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <ImageUploader
                  value={unitImageUrl}
                  onChange={setUnitImageUrl}
                  label="Foto / Gambar Unit Wirausaha (Upload File atau URL)"
                  placeholder="https://images.unsplash.com/... atau pilih file gambar"
                  helpText="Unggah foto langsung dari laptop/HP Anda (format JPG, PNG) atau tempel tautan gambar web."
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Deskripsi Singkat Produk</label>
                <textarea
                  rows={2}
                  value={unitDescription}
                  onChange={(e) => setUnitDescription(e.target.value)}
                  placeholder="Ringkasan tentang produk, manfaat, dan kualitas pengerjaan siswa TEI..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl leading-relaxed"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Rincian Lengkap & Ruang Lingkup Layanan</label>
                <textarea
                  rows={3}
                  value={unitFullDetails}
                  onChange={(e) => setUnitFullDetails(e.target.value)}
                  placeholder="Uraikan detail alur pengerjaan, material, supervisi guru pembimbing, dan jaminan garansi..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl leading-relaxed"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Keunggulan & Fitur Utama (Satu poin per baris)
                </label>
                <textarea
                  rows={3}
                  value={unitFeatures}
                  onChange={(e) => setUnitFeatures(e.target.value)}
                  placeholder={"Akurasi jadwal sholat otomatis dengan RTC DS3231\nRunning text pesan informasi & jeda iqomah\nPengaturan mudah via WiFi / Bluetooth Android\nGaransi servis dan suku cadang resmi 1 tahun"}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Spesifikasi Teknis & Komponen (Satu poin per baris)
                </label>
                <textarea
                  rows={3}
                  value={unitSpecs}
                  onChange={(e) => setUnitSpecs(e.target.value)}
                  placeholder={"Modul Mikrokontroler: ATmega328P / ESP32 Industrial Grade\nDisplay: LED Dot Matrix P10 Red / RGB High Contrast\nPower Supply: Switching 5V 10A Over-Voltage Protection"}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Draf Pesan Konsultasi WhatsApp (Opsional)</label>
                <input
                  type="text"
                  value={unitWhatsappMessage}
                  onChange={(e) => setUnitWhatsappMessage(e.target.value)}
                  placeholder="Contoh: Halo TEI SMKN 1 Jabon, saya ingin konsultasi pemesanan Jam Sholat Digital..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button
                  type="submit"
                  className={`flex-1 py-2.5 rounded-xl text-white font-bold transition flex items-center justify-center gap-1.5 shadow ${
                    editingUnitId 
                      ? 'bg-amber-600 hover:bg-amber-500' 
                      : 'bg-blue-900 hover:bg-blue-800'
                  }`}
                >
                  {editingUnitId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span>{editingUnitId ? 'Simpan Perubahan Unit & Gambar' : 'Simpan Produk / Layanan Baru'}</span>
                </button>

                {editingUnitId && (
                  <button
                    type="button"
                    onClick={resetUnitForm}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition"
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* List Unit Wirausaha TEI dengan Tombol Edit & Hapus */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Daftar Unit Wirausaha & Layanan ({businessUnits.length})
                </h3>
                <p className="text-xs text-slate-500">
                  Klik tombol <strong>Edit</strong> untuk memperbarui data teknis, harga, atau mengganti gambar
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold text-xs border border-amber-300 self-start sm:self-auto">
                TeFa TEI SMKN 1 Jabon
              </span>
            </div>

            <div className="space-y-4">
              {businessUnits.map((unit) => {
                const isBeingEdited = editingUnitId === unit.id;
                const isProduk = unit.category === 'produk';
                const isDaurUlang = unit.category === 'daur_ulang';

                return (
                  <div
                    key={unit.id}
                    className={`p-4 rounded-2xl border transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                      isBeingEdited
                        ? 'bg-amber-50/90 border-amber-400 shadow-md ring-2 ring-amber-300'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3.5 flex-1 min-w-0">
                      {/* Image Thumbnail with Overlay */}
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-slate-800 shrink-0 border border-slate-300 shadow-sm">
                        <img
                          src={unit.imageUrl}
                          alt={unit.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80';
                          }}
                        />
                        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/80 to-transparent p-1 text-[9px] text-amber-300 text-center font-bold">
                          {unit.availability}
                        </div>
                      </div>

                      {/* Info Content */}
                      <div className="text-xs space-y-1.5 flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            isProduk
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : isDaurUlang
                              ? 'bg-amber-100 text-amber-800 border border-amber-300'
                              : 'bg-blue-100 text-blue-800 border border-blue-300'
                          }`}>
                            {isProduk ? 'Produk Inovasi' : isDaurUlang ? 'Daur Ulang' : 'Jasa Servis'}
                          </span>

                          <span className="px-2 py-0.5 rounded bg-slate-200/80 text-slate-700 text-[10px] font-bold font-mono">
                            {unit.priceRange}
                          </span>

                          {isBeingEdited && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 font-bold text-[10px] uppercase tracking-wider">
                              Sedang Diedit
                            </span>
                          )}
                        </div>

                        <h4 className="font-extrabold text-slate-900 text-sm leading-snug">
                          {unit.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 font-medium line-clamp-1">
                          {unit.tagline}
                        </p>
                        <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                          {unit.description}
                        </p>

                        {unit.features && unit.features.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {unit.features.slice(0, 2).map((feat, idx) => (
                              <span key={idx} className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[10px] text-slate-600">
                                ✓ {feat}
                              </span>
                            ))}
                            {unit.features.length > 2 && (
                              <span className="text-[10px] text-slate-400 font-semibold self-center">
                                +{unit.features.length - 2} lainnya
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex sm:flex-col items-center gap-2 self-end sm:self-center shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200 w-full sm:w-auto justify-end">
                      <button
                        type="button"
                        onClick={() => startEditUnit(unit)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                          isBeingEdited
                            ? 'bg-amber-600 text-white shadow'
                            : 'bg-blue-100 hover:bg-blue-200 text-blue-900'
                        }`}
                        title="Edit Data & Gambar"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit & Ganti Foto</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          askConfirm(
                            'Konfirmasi Hapus Unit Usaha',
                            `Apakah Anda yakin ingin menghapus unit wirausaha "${unit.title}"?`,
                            () => {
                              deleteBusinessUnit(unit.id);
                              if (editingUnitId === unit.id) resetUnitForm();
                              showToast(`Unit usaha "${unit.title}" berhasil dihapus.`);
                            }
                          );
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                        title="Hapus Unit Wirausaha"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {adminTab === 'berita' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
          {/* Add / Edit Form */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                {editingAnnId ? (
                  <>
                    <Edit3 className="w-5 h-5 text-amber-600 animate-pulse" />
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Edit Pengumuman</h3>
                      <span className="text-[11px] text-amber-700 font-semibold">Mengubah: {annTitle || 'Pengumuman'}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 text-blue-900" />
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Tambah Pengumuman Baru</h3>
                      <span className="text-[11px] text-slate-500">Publikasikan agenda dan info TEI</span>
                    </div>
                  </>
                )}
              </div>

              {editingAnnId && (
                <button
                  type="button"
                  onClick={resetAnnForm}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold flex items-center gap-1 transition"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Batal</span>
                </button>
              )}
            </div>

            <form onSubmit={handleSaveAnnouncement} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Judul Berita / Pengumuman <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="Contoh: Jadwal Uji Sertifikasi Kompetensi BNSP"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Kategori</label>
                  <select
                    value={annCategory}
                    onChange={(e) => setAnnCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  >
                    <option value="Akademik">Akademik</option>
                    <option value="LKS & Prestasi">LKS & Prestasi</option>
                    <option value="PKL / Industri">PKL / Industri</option>
                    <option value="Uji Kompetensi">Uji Kompetensi</option>
                    <option value="Umum">Umum</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Penulis / Sumber</label>
                  <input
                    type="text"
                    value={annAuthor}
                    onChange={(e) => setAnnAuthor(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Isi Berita Lengkap <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={annContent}
                  onChange={(e) => setAnnContent(e.target.value)}
                  placeholder="Tuliskan isi pengumuman secara rinci..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="ann-pin"
                  checked={annPinned}
                  onChange={(e) => setAnnPinned(e.target.checked)}
                  className="rounded text-blue-900"
                />
                <label htmlFor="ann-pin" className="text-slate-700 font-semibold cursor-pointer">
                  Sematkan di Beranda Utama (📌 Pinned)
                </label>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button
                  type="submit"
                  className={`flex-1 py-2.5 rounded-xl text-white font-bold transition flex items-center justify-center gap-1.5 shadow ${
                    editingAnnId 
                      ? 'bg-amber-600 hover:bg-amber-500' 
                      : 'bg-blue-900 hover:bg-blue-800'
                  }`}
                >
                  {editingAnnId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span>{editingAnnId ? 'Simpan Perubahan Pengumuman' : 'Terbitkan Pengumuman'}</span>
                </button>

                {editingAnnId && (
                  <button
                    type="button"
                    onClick={resetAnnForm}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition"
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* List Table */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Daftar Pengumuman Aktif ({announcements.length})
                </h3>
                <p className="text-xs text-slate-500">Klik <strong>Edit</strong> untuk memperbarui isi atau status pin berita</p>
              </div>
            </div>

            <div className="space-y-3">
              {announcements.map((ann) => {
                const isBeingEdited = editingAnnId === ann.id;

                return (
                  <div 
                    key={ann.id} 
                    className={`p-4 rounded-2xl border flex items-start justify-between gap-4 transition ${
                      isBeingEdited 
                        ? 'bg-amber-50/80 border-amber-400 shadow-md ring-2 ring-amber-300' 
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-900 font-bold text-[10px]">
                          {ann.category}
                        </span>
                        <span className="text-slate-400 text-[11px]">{ann.date}</span>
                        {ann.pinned && <span className="text-amber-600 font-bold text-[10px]">📌 Pinned</span>}
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">{ann.title}</h4>
                      <p className="text-slate-600 line-clamp-2">{ann.content}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => startEditAnn(ann)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                          isBeingEdited
                            ? 'bg-amber-600 text-white shadow'
                            : 'bg-blue-100 hover:bg-blue-200 text-blue-900'
                        }`}
                        title="Edit Pengumuman Ini"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => {
                          askConfirm(
                            'Konfirmasi Hapus Berita/Pengumuman',
                            `Apakah Anda yakin ingin menghapus pengumuman "${ann.title}"?`,
                            () => {
                              deleteAnnouncement(ann.id);
                              if (editingAnnId === ann.id) resetAnnForm();
                              showToast('Pengumuman berhasil dihapus.');
                            }
                          );
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                        title="Hapus Berita"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          TAB 3: KELOLA FASILITAS & LAB (DILENGKAPI FITUR EDIT)
          ======================================================== */}
      {adminTab === 'fasilitas' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
          {/* Add / Edit Form */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                {editingFacId ? (
                  <>
                    <Edit3 className="w-5 h-5 text-amber-600 animate-pulse" />
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Edit Fasilitas & Lab</h3>
                      <span className="text-[11px] text-amber-700 font-semibold">Mengubah: {facName || 'Fasilitas'}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 text-blue-900" />
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Tambah Bengkel / Lab Baru</h3>
                      <span className="text-[11px] text-slate-500">Ruang praktik kejuruan TEI</span>
                    </div>
                  </>
                )}
              </div>

              {editingFacId && (
                <button
                  type="button"
                  onClick={resetFacForm}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold flex items-center gap-1 transition"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Batal</span>
                </button>
              )}
            </div>

            <form onSubmit={handleSaveFacility} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nama Ruang / Bengkel <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={facName}
                  onChange={(e) => setFacName(e.target.value)}
                  placeholder="Contoh: Lab Robotika & Otomasi Industri"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Kategori</label>
                  <select
                    value={facCat}
                    onChange={(e) => setFacCat(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  >
                    <option value="plc">PLC & Otomasi</option>
                    <option value="elektronika">PCB & Solder</option>
                    <option value="pneumatik">Pneumatik</option>
                    <option value="robotika">IoT & Robotika</option>
                    <option value="cad">CAD Komputer</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Lokasi Ruang</label>
                  <input
                    type="text"
                    value={facRoom}
                    onChange={(e) => setFacRoom(e.target.value)}
                    placeholder="Gedung B Lt. 1"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Kapasitas Siswa</label>
                <input
                  type="text"
                  value={facCap}
                  onChange={(e) => setFacCap(e.target.value)}
                  placeholder="36 Siswa"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Deskripsi Fungsi Lab <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={facDesc}
                  onChange={(e) => setFacDesc(e.target.value)}
                  placeholder="Jelaskan fungsi laboratorium dan kegiatan praktikum yang dilaksanakan..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Alat Utama (pisahkan koma)</label>
                <input
                  type="text"
                  value={facEquipment}
                  onChange={(e) => setFacEquipment(e.target.value)}
                  placeholder="Trainer PLC Siemens S7-1200, 3D Printer, Osiloskop Digital"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <ImageUploader
                value={facImage}
                onChange={setFacImage}
                label="Foto Fasilitas / Ruang Praktik"
                placeholder="https://images.unsplash.com/..."
                helpText="Unggah foto ruangan/bengkel dari komputer/HP atau tempel URL link gambar."
              />

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                <span className="text-[11px] font-bold text-slate-700 block">Pilihan Cepat Foto Laboratorium Standar Industri:</span>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setFacImage('https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80')}
                    className="p-1.5 rounded-lg border border-slate-200 hover:border-blue-500 bg-white text-[10px] text-slate-700 font-semibold text-center truncate"
                  >
                    Lab PLC
                  </button>
                  <button
                    type="button"
                    onClick={() => setFacImage('https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&auto=format&fit=crop&q=80')}
                    className="p-1.5 rounded-lg border border-slate-200 hover:border-blue-500 bg-white text-[10px] text-slate-700 font-semibold text-center truncate"
                  >
                    Bengkel Solder
                  </button>
                  <button
                    type="button"
                    onClick={() => setFacImage('https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&auto=format&fit=crop&q=80')}
                    className="p-1.5 rounded-lg border border-slate-200 hover:border-blue-500 bg-white text-[10px] text-slate-700 font-semibold text-center truncate"
                  >
                    Lab Pneumatik
                  </button>
                  <button
                    type="button"
                    onClick={() => setFacImage('https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80')}
                    className="p-1.5 rounded-lg border border-slate-200 hover:border-blue-500 bg-white text-[10px] text-slate-700 font-semibold text-center truncate"
                  >
                    IoT Robotika
                  </button>
                  <button
                    type="button"
                    onClick={() => setFacImage('https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80')}
                    className="p-1.5 rounded-lg border border-slate-200 hover:border-blue-500 bg-white text-[10px] text-slate-700 font-semibold text-center truncate"
                  >
                    Lab CAD PC
                  </button>
                  <button
                    type="button"
                    onClick={() => setFacImage('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80')}
                    className="p-1.5 rounded-lg border border-slate-200 hover:border-blue-500 bg-white text-[10px] text-slate-700 font-semibold text-center truncate"
                  >
                    Mekatronika
                  </button>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button
                  type="submit"
                  className={`flex-1 py-2.5 rounded-xl text-white font-bold transition flex items-center justify-center gap-1.5 shadow ${
                    editingFacId 
                      ? 'bg-amber-600 hover:bg-amber-500' 
                      : 'bg-blue-900 hover:bg-blue-800'
                  }`}
                >
                  {editingFacId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span>{editingFacId ? 'Simpan Perubahan Fasilitas' : 'Simpan Fasilitas'}</span>
                </button>

                {editingFacId && (
                  <button
                    type="button"
                    onClick={resetFacForm}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition"
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* List Fasilitas */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Daftar Fasilitas ({facilities.length})
                </h3>
                <p className="text-xs text-slate-500">Klik <strong>Edit</strong> untuk mengubah nama bengkel atau daftar alat</p>
              </div>
            </div>

            <div className="space-y-3">
              {facilities.map((f) => {
                const isBeingEdited = editingFacId === f.id;

                return (
                  <div 
                    key={f.id} 
                    className={`p-4 rounded-2xl border flex items-center justify-between gap-4 transition ${
                      isBeingEdited 
                        ? 'bg-amber-50/80 border-amber-400 shadow-md ring-2 ring-amber-300' 
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {/* Facility Thumbnail */}
                      <div className="relative w-20 h-16 rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shrink-0 group/thumb">
                        <img 
                          src={f.imageUrl || 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&auto=format&fit=crop&q=80'} 
                          alt={f.name}
                          onError={(e) => {
                            e.currentTarget.src = 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&auto=format&fit=crop&q=80';
                          }}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            startEditFac(f);
                            // Scroll up slightly to form image uploader
                            window.scrollTo({ top: 400, behavior: 'smooth' });
                          }}
                          className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover/thumb:opacity-100 transition flex items-center justify-center text-amber-300 text-[10px] font-bold"
                          title="Ganti Foto"
                        >
                          <Camera className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-xs space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-900 font-bold text-[10px]">
                            {f.roomNumber}
                          </span>
                          <span className="text-slate-400 text-[11px]">Kapasitas: {f.capacity}</span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm truncate">{f.name}</h4>
                        <p className="text-slate-600 line-clamp-1">{f.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          startEditFac(f);
                          window.scrollTo({ top: 400, behavior: 'smooth' });
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                          isBeingEdited
                            ? 'bg-amber-600 text-white shadow'
                            : 'bg-blue-100 hover:bg-blue-200 text-blue-900'
                        }`}
                        title="Edit Fasilitas & Ganti Foto"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit & Foto</span>
                      </button>

                      <button
                        onClick={() => {
                          askConfirm(
                            'Konfirmasi Hapus Fasilitas',
                            `Apakah Anda yakin ingin menghapus data fasilitas "${f.name}"?`,
                            () => {
                              deleteFacility(f.id);
                              if (editingFacId === f.id) resetFacForm();
                              showToast('Fasilitas berhasil dihapus.');
                            }
                          );
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                        title="Hapus Fasilitas"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          TAB 4: KELOLA GALERI KEGIATAN & PORTOFOLIO KARYA
          ======================================================== */}
      {adminTab === 'karya' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Sub-tab switcher: Portofolio vs Galeri Kegiatan */}
          <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-2 items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setKaryaSubTab('portofolio')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                  karyaSubTab === 'portofolio'
                    ? 'bg-blue-900 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Cpu className="w-4 h-4 text-amber-400" />
                <span>1. Portofolio Karya & Produk Siswa ({projects.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setKaryaSubTab('galeri')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                  karyaSubTab === 'galeri'
                    ? 'bg-blue-900 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <ImageIcon className="w-4 h-4 text-cyan-400" />
                <span>2. Galeri Foto Kegiatan & PKL / Kunjungan ({activities.length})</span>
              </button>
            </div>

            <span className="text-[11px] text-slate-500 hidden sm:inline px-3 font-medium">
              Kelola link foto atau unggah file langsung untuk karya dan dokumentasi kegiatan
            </span>
          </div>

          {/* SUB-TAB 1: PORTOFOLIO KARYA SISWA */}
          {karyaSubTab === 'portofolio' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Add / Edit Form */}
              <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    {editingProjId ? (
                      <>
                        <Edit3 className="w-5 h-5 text-amber-600 animate-pulse" />
                        <div>
                          <h3 className="text-base font-bold text-slate-900">Edit Karya Siswa</h3>
                          <span className="text-[11px] text-amber-700 font-semibold">Mengubah: {projTitle || 'Karya'}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <Plus className="w-5 h-5 text-blue-900" />
                        <div>
                          <h3 className="text-base font-bold text-slate-900">Tambah Portofolio Karya Siswa</h3>
                          <span className="text-[11px] text-slate-500">Inovasi alat & produk hasil siswa</span>
                        </div>
                      </>
                    )}
                  </div>

                  {editingProjId && (
                    <button
                      type="button"
                      onClick={resetProjForm}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold flex items-center gap-1 transition"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Batal</span>
                    </button>
                  )}
                </div>

                <form onSubmit={handleSaveProject} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Judul Karya / Produk <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={projTitle}
                      onChange={(e) => setProjTitle(e.target.value)}
                      placeholder="Contoh: Sistem Konveyor Sorter Berbasis PLC & Visi Kamera"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Kategori</label>
                      <select
                        value={projCat}
                        onChange={(e) => setProjCat(e.target.value as any)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                      >
                        <option value="plc">PLC & Otomasi</option>
                        <option value="iot">Internet of Things</option>
                        <option value="robotika">Robotika</option>
                        <option value="hardware">Hardware / PCB</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Tahun Pembuatan</label>
                      <input
                        type="text"
                        value={projYear}
                        onChange={(e) => setProjYear(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Nama Siswa Pembuat (pisahkan koma)</label>
                    <input
                      type="text"
                      value={projStudents}
                      onChange={(e) => setProjStudents(e.target.value)}
                      placeholder="Bagas Pradana, Dimas Kurnia, Rendi Pratama"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Guru Pembimbing</label>
                    <input
                      type="text"
                      value={projSupervisor}
                      onChange={(e) => setProjSupervisor(e.target.value)}
                      placeholder="Drs. Bambang Hariyanto, S.T., M.Pd."
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Prestasi / Penghargaan Karya (Opsional)</label>
                    <input
                      type="text"
                      value={projAward}
                      onChange={(e) => setProjAward(e.target.value)}
                      placeholder="Contoh: Juara 1 Gelar Inovasi Teknologi Tepat Guna"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Deskripsi Teknis Karya <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={projDesc}
                      onChange={(e) => setProjDesc(e.target.value)}
                      placeholder="Jelaskan cara kerja sistem, sensor yang digunakan, dan manfaat alat..."
                      className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <ImageUploader
                    value={projImage}
                    onChange={setProjImage}
                    label="Foto Produk / Karya Siswa (Link URL atau Upload File)"
                    placeholder="https://images.unsplash.com/..."
                    helpText="Unggah foto produk dari HP/laptop atau tempel URL link gambar."
                  />

                  <div className="pt-2 flex items-center gap-2">
                    <button
                      type="submit"
                      className={`flex-1 py-2.5 rounded-xl text-white font-bold transition flex items-center justify-center gap-1.5 shadow ${
                        editingProjId 
                          ? 'bg-amber-600 hover:bg-amber-500' 
                          : 'bg-blue-900 hover:bg-blue-800'
                      }`}
                    >
                      {editingProjId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      <span>{editingProjId ? 'Simpan Perubahan Karya' : 'Simpan Portofolio Karya'}</span>
                    </button>

                    {editingProjId && (
                      <button
                        type="button"
                        onClick={resetProjForm}
                        className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition"
                      >
                        Batal
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* List Karya */}
              <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Daftar Portofolio Karya Siswa ({projects.length})
                    </h3>
                    <p className="text-xs text-slate-500">Klik <strong>Edit</strong> untuk mengubah data foto, deskripsi, atau nama siswa</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {projects.map((p) => {
                    const isBeingEdited = editingProjId === p.id;

                    return (
                      <div 
                        key={p.id} 
                        className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition ${
                          isBeingEdited 
                            ? 'bg-amber-50/80 border-amber-400 shadow-md ring-2 ring-amber-300' 
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex items-start sm:items-center gap-3.5 w-full sm:w-auto">
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-800 shrink-0 border border-slate-300">
                            <img
                              src={p.imageUrl}
                              alt={p.title}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300&auto=format&fit=crop&q=80';
                              }}
                            />
                          </div>

                          <div className="text-xs space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-900 font-bold text-[10px]">
                                {p.category.toUpperCase()} ({p.year})
                              </span>
                              {p.award && (
                                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold text-[10px]">
                                  ★ {p.award}
                                </span>
                              )}
                            </div>
                            <h4 className="font-bold text-slate-900 text-sm">{p.title}</h4>
                            <p className="text-slate-500 text-[11px]">Siswa: {p.students.join(', ')}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          <button
                            onClick={() => startEditProj(p)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                              isBeingEdited
                                ? 'bg-amber-600 text-white shadow'
                                : 'bg-blue-100 hover:bg-blue-200 text-blue-900'
                            }`}
                            title="Edit Karya Ini"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>

                          <button
                            onClick={() => {
                              askConfirm(
                                'Konfirmasi Hapus Karya Siswa',
                                `Apakah Anda yakin ingin menghapus karya "${p.title}"?`,
                                () => {
                                  deleteProject(p.id);
                                  if (editingProjId === p.id) resetProjForm();
                                  showToast('Karya siswa berhasil dihapus.');
                                }
                              );
                            }}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                            title="Hapus Karya"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB 2: GALERI KEGIATAN & PKL */}
          {karyaSubTab === 'galeri' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Add / Edit Form */}
              <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    {editingActId ? (
                      <>
                        <Edit3 className="w-5 h-5 text-amber-600 animate-pulse" />
                        <div>
                          <h3 className="text-base font-bold text-slate-900">Edit Foto & Dokumentasi</h3>
                          <span className="text-[11px] text-amber-700 font-semibold">Mengubah: {actTitle || 'Kegiatan'}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <Plus className="w-5 h-5 text-blue-900" />
                        <div>
                          <h3 className="text-base font-bold text-slate-900">Tambah Foto Galeri / PKL</h3>
                          <span className="text-[11px] text-slate-500">Dokumentasi PKL, Kunjungan Industri, & Praktik</span>
                        </div>
                      </>
                    )}
                  </div>

                  {editingActId && (
                    <button
                      type="button"
                      onClick={resetActForm}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold flex items-center gap-1 transition"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Batal</span>
                    </button>
                  )}
                </div>

                <form onSubmit={handleSaveActivity} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Judul Kegiatan / Dokumentasi <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={actTitle}
                      onChange={(e) => setActTitle(e.target.value)}
                      placeholder="Contoh: Praktik Kerja Lapangan Divisi PLC & Instrumentasi"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Jenis Kegiatan</label>
                      <select
                        value={actType}
                        onChange={(e) => setActType(e.target.value as any)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                      >
                        <option value="pkl">Praktik Kerja Lapangan (PKL)</option>
                        <option value="kunjungan_industri">Kunjungan Industri (KI)</option>
                        <option value="bengkel">Praktik Bengkel / TeFa</option>
                        <option value="kegiatan">Kegiatan & Lomba</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Waktu / Periode</label>
                      <input
                        type="text"
                        value={actDate}
                        onChange={(e) => setActDate(e.target.value)}
                        placeholder="Contoh: Juli - Des 2024 / Mei 2025"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Lokasi Kegiatan</label>
                    <input
                      type="text"
                      value={actLocation}
                      onChange={(e) => setActLocation(e.target.value)}
                      placeholder="Contoh: PT Panasonic Industrial Devices, Pasuruan"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Perusahaan / DUDI Mitra (Opsional)</label>
                    <input
                      type="text"
                      value={actPartner}
                      onChange={(e) => setActPartner(e.target.value)}
                      placeholder="Contoh: PT Schneider Electric Manufacturing"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Deskripsi / Ulasan Kegiatan <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={actDesc}
                      onChange={(e) => setActDesc(e.target.value)}
                      placeholder="Ceritakan aktivitas yang dilakukan siswa, teknologi yang dipelajari, dan pengalaman industri..."
                      className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <ImageUploader
                    value={actImage}
                    onChange={setActImage}
                    label="Foto Dokumentasi Kegiatan (Link URL atau Upload File)"
                    placeholder="https://images.unsplash.com/..."
                    helpText="Unggah foto langsung dari HP/komputer atau tempel link URL gambar dokumentasi."
                  />

                  <div className="pt-2 flex items-center gap-2">
                    <button
                      type="submit"
                      className={`flex-1 py-2.5 rounded-xl text-white font-bold transition flex items-center justify-center gap-1.5 shadow ${
                        editingActId 
                          ? 'bg-amber-600 hover:bg-amber-500' 
                          : 'bg-blue-900 hover:bg-blue-800'
                      }`}
                    >
                      {editingActId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      <span>{editingActId ? 'Simpan Perubahan Dokumentasi' : 'Simpan Foto Galeri'}</span>
                    </button>

                    {editingActId && (
                      <button
                        type="button"
                        onClick={resetActForm}
                        className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition"
                      >
                        Batal
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* List Galeri */}
              <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Daftar Dokumentasi Galeri & PKL ({activities.length})
                    </h3>
                    <p className="text-xs text-slate-500">Klik <strong>Edit</strong> untuk mengganti link foto atau deskripsi dokumentasi</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {activities.map((act) => {
                    const isBeingEdited = editingActId === act.id;

                    const typeLabels: Record<string, { label: string; color: string }> = {
                      pkl: { label: 'PKL Industri', color: 'bg-cyan-100 text-cyan-900' },
                      kunjungan_industri: { label: 'Kunjungan Industri', color: 'bg-emerald-100 text-emerald-900' },
                      bengkel: { label: 'Praktik Bengkel', color: 'bg-amber-100 text-amber-900' },
                      kegiatan: { label: 'Kegiatan / Lomba', color: 'bg-purple-100 text-purple-900' }
                    };

                    const typeInfo = typeLabels[act.type] || { label: 'Dokumentasi', color: 'bg-slate-100 text-slate-900' };

                    return (
                      <div 
                        key={act.id} 
                        className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition ${
                          isBeingEdited 
                            ? 'bg-amber-50/80 border-amber-400 shadow-md ring-2 ring-amber-300' 
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex items-start sm:items-center gap-3.5 w-full sm:w-auto">
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-800 shrink-0 border border-slate-300">
                            <img
                              src={act.imageUrl}
                              alt={act.title}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=300&auto=format&fit=crop&q=80';
                              }}
                            />
                          </div>

                          <div className="text-xs space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${typeInfo.color}`}>
                                {typeInfo.label}
                              </span>
                              <span className="text-[10px] text-slate-500 font-medium">
                                {act.date}
                              </span>
                            </div>
                            <h4 className="font-bold text-slate-900 text-sm">{act.title}</h4>
                            <p className="text-slate-500 text-[11px] flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-slate-400" />
                              <span>{act.location}</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          <button
                            onClick={() => startEditAct(act)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                              isBeingEdited
                                ? 'bg-amber-600 text-white shadow'
                                : 'bg-blue-100 hover:bg-blue-200 text-blue-900'
                            }`}
                            title="Edit Dokumentasi Ini"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>

                          <button
                            onClick={() => {
                              askConfirm(
                                'Konfirmasi Hapus Dokumentasi',
                                `Apakah Anda yakin ingin menghapus dokumentasi "${act.title}"?`,
                                () => {
                                  deleteActivity(act.id);
                                  if (editingActId === act.id) resetActForm();
                                  showToast('Dokumentasi berhasil dihapus.');
                                }
                              );
                            }}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                            title="Hapus Dokumentasi"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* ========================================================
          TAB 5: KELOLA PRESTASI JUARA LKS (DILENGKAPI FITUR EDIT & UPLOAD GAMBAR)
          ======================================================== */}
      {adminTab === 'prestasi' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Spotlight Hero Photos Management Card */}
          <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 text-white shadow-xl border border-blue-800/60 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-blue-800/50 pb-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-400/40">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Galeri Dokumentasi & Foto Spotlight Prestasi</span>
                </div>
                <h3 className="text-xl font-extrabold text-white">
                  Kelola Seluruh Foto Dokumentasi Juara & Robotika TEI
                </h3>
                <p className="text-xs text-slate-300 max-w-2xl">
                  Semua foto di bawah ini tampil langsung di galeri halaman publik dan spotlight juara ({currentSpotlightGallery.length} foto tersedia). Anda dapat mengunggah banyak foto sekaligus, menambah foto baru, mengganti foto atau menghapus foto.
                </p>
              </div>

              {/* Action Buttons: Batch Upload, Add 1 Photo, Reset */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsBatchSpotlightOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs font-black flex items-center gap-2 shadow-lg transition active:scale-95"
                >
                  <Layers className="w-4 h-4" />
                  <span>Upload Banyak Foto Sekaligus</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsAddSingleSpotlightOpen(true)}
                  className="px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 shadow transition"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah 1 Foto</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    askConfirm(
                      'Kembalikan Galeri Foto Bawaan',
                      'Kembalikan galeri foto ke 6 foto dokumentasi bawaan standar?',
                      () => {
                        resetSpotlightGallery();
                        showToast('Galeri dokumentasi dikembalikan ke 6 foto bawaan.');
                      },
                      'Ya, Kembalikan'
                    );
                  }}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700 transition"
                  title="Reset galeri ke 6 foto bawaan"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <span className="px-3 py-1.5 rounded-full bg-blue-900/80 border border-blue-600/50 text-[11px] text-blue-200 font-bold shadow">
                  {currentSpotlightGallery.length} Foto Aktif di Galeri Publik
                </span>
              </div>
            </div>

            {/* Grid Semua Foto Dokumentasi (6+ Foto) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {currentSpotlightGallery.map((item, idx) => {
                const effectivePhoto = 
                  (idx === 0 || item.id === 'spotlight-1' || item.id === 'juara-1-nasional')
                    ? (departmentInfo.spotlightPhotos?.roboticsChampionshipUrl || achievements.find(a => a.id === 'ach-robotik-nasional-1')?.imageUrl || item.photoUrl)
                    : (idx === 1 || item.id === 'spotlight-2' || item.id === 'pelepasan-gubernur-jatim')
                      ? (departmentInfo.spotlightPhotos?.contingentJatimUrl || achievements.find(a => a.id === 'ach-robotik-jatim-1')?.imageUrl || item.photoUrl)
                      : item.photoUrl;

                const effectiveTitle = 
                  (idx === 0 || item.id === 'spotlight-1' || item.id === 'juara-1-nasional')
                    ? (achievements.find(a => a.id === 'ach-robotik-nasional-1')?.title || item.title)
                    : (idx === 1 || item.id === 'spotlight-2' || item.id === 'pelepasan-gubernur-jatim')
                      ? (achievements.find(a => a.id === 'ach-robotik-jatim-1')?.title || item.title)
                      : item.title;

                return (
                  <div
                    key={item.id || idx}
                    className="bg-slate-900/95 rounded-2xl border border-slate-700/80 hover:border-amber-400/60 transition duration-200 overflow-hidden flex flex-col justify-between shadow-lg"
                  >
                    <div>
                      {/* Image Preview Container */}
                      <div className="relative h-44 bg-slate-950 overflow-hidden group">
                        {effectivePhoto ? (
                          <img
                            src={effectivePhoto}
                            alt={effectiveTitle}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&auto=format&fit=crop&q=80';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-slate-500">
                            <Camera className="w-8 h-8 text-slate-600 mb-1" />
                            <span className="text-[11px]">Foto Belum Diunggah</span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30 pointer-events-none" />

                        {/* Index & Badge */}
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded-md bg-slate-950/85 text-white text-[10px] font-black border border-white/20">
                            #{idx + 1}
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-wider shadow ${item.badgeColor || 'bg-amber-400 text-slate-950'}`}>
                            {item.badge}
                          </span>
                        </div>

                        {/* Location text */}
                        {item.location && (
                          <div className="absolute bottom-2 left-2.5 right-2.5 text-[11px] text-amber-300 font-medium truncate flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                            <span className="truncate">{item.location}</span>
                          </div>
                        )}
                      </div>

                      {/* Content Details */}
                      <div className="p-4 space-y-2">
                        <h4 className="text-xs font-bold text-white line-clamp-2 leading-relaxed">
                          {effectiveTitle}
                        </h4>
                        {item.description && (
                          <p className="text-[11px] text-slate-400 line-clamp-2 leading-normal">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>

                  {/* Actions Footer */}
                  <div className="p-3 bg-slate-950/60 border-t border-slate-800 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenEditSpotlightPhoto(item)}
                      className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition shadow"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Ganti Foto / Edit</span>
                    </button>

                    {currentSpotlightGallery.length > 2 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteSpotlightPhoto(item.id)}
                        className="p-1.5 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-400 hover:text-white text-xs transition border border-slate-700 hover:border-rose-500"
                        title="Hapus foto dari galeri"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                );
              })}
            </div>

            {/* Pembimbing & Peserta Tim Robotika & Kontingen */}
            <div className="pt-4 border-t border-blue-800/60 space-y-4">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Pengaturan Pembimbing & Anggota Tim (Spotlight Juara 1 & Kontingen)
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Robotika */}
                <div className="bg-slate-900/90 rounded-2xl p-4 border border-amber-500/30 space-y-3">
                  <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                    <span>Tim Robotika (Juara 1 Nasional Mobile Robotics)</span>
                  </span>
                  
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 mb-1">
                      Pembimbing & Instruktur: (1 nama per baris)
                    </label>
                    <textarea
                      rows={2}
                      value={adminSpotlightRobotMentors}
                      onChange={(e) => setAdminSpotlightRobotMentors(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 mb-1">
                      Siswa / Peserta Tim: (1 nama per baris)
                    </label>
                    <textarea
                      rows={2}
                      value={adminSpotlightRobotMembers}
                      onChange={(e) => setAdminSpotlightRobotMembers(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const mentors = adminSpotlightRobotMentors.split(/[\n,;]/).map(s => s.trim()).filter(Boolean);
                      const members = adminSpotlightRobotMembers.split(/[\n,;]/).map(s => s.trim()).filter(Boolean);
                      updateSpotlightMentors('roboticsMentors', mentors);
                      updateSpotlightMembers('roboticsMembers', members);
                      showToast('Data Pembimbing & Peserta Robotika berhasil diperbarui!');
                    }}
                    className="w-full py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition shadow"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Simpan Data Tim Robotika</span>
                  </button>
                </div>

                {/* Kontingen Jatim */}
                <div className="bg-slate-900/90 rounded-2xl p-4 border border-emerald-500/30 space-y-3">
                  <span className="text-[11px] font-bold text-emerald-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Kontingen LKS Nasional Jatim (Bersama Ibu Gubernur)</span>
                  </span>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 mb-1">
                      Pembimbing & Pimpinan: (1 nama per baris)
                    </label>
                    <textarea
                      rows={2}
                      value={adminSpotlightContingentMentors}
                      onChange={(e) => setAdminSpotlightContingentMentors(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 mb-1">
                      Siswa / Delegasi: (1 nama per baris)
                    </label>
                    <textarea
                      rows={2}
                      value={adminSpotlightContingentMembers}
                      onChange={(e) => setAdminSpotlightContingentMembers(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const mentors = adminSpotlightContingentMentors.split(/[\n,;]/).map(s => s.trim()).filter(Boolean);
                      const members = adminSpotlightContingentMembers.split(/[\n,;]/).map(s => s.trim()).filter(Boolean);
                      updateSpotlightMentors('contingentMentors', mentors);
                      updateSpotlightMembers('contingentMembers', members);
                      showToast('Data Pembimbing & Delegasi Kontingen berhasil diperbarui!');
                    }}
                    className="w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition shadow"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Simpan Data Kontingen Jatim</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Add / Edit Form */}
          <div id="prestasi-admin-form" className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                {editingAchId ? (
                  <>
                    <Edit3 className="w-5 h-5 text-amber-600 animate-pulse" />
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Edit Prestasi & Ganti Foto</h3>
                      <span className="text-[11px] text-amber-700 font-semibold">Mengubah: {achTitle || 'Prestasi'}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 text-blue-900" />
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Tambah Prestasi & Upload Foto</h3>
                      <span className="text-[11px] text-slate-500">Catat capaian kompetisi & dokumentasi siswa TEI</span>
                    </div>
                  </>
                )}
              </div>

              {editingAchId && (
                <button
                  type="button"
                  onClick={resetAchForm}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold flex items-center gap-1 transition"
                  title="Batalkan Edit"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Batal</span>
                </button>
              )}
            </div>

            <form onSubmit={handleSaveAchievement} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Gelar / Titel Prestasi <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={achTitle}
                  onChange={(e) => setAchTitle(e.target.value)}
                  placeholder="Contoh: Juara 1 LKS Autonomous Mobile Robotics"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tingkat Kejuaraan</label>
                  <select
                    value={achLevel}
                    onChange={(e) => setAchLevel(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-medium"
                  >
                    <option value="Kabupaten">Kabupaten</option>
                    <option value="Wilayah Kerja">Wilayah Kerja</option>
                    <option value="Provinsi">Provinsi</option>
                    <option value="Nasional">Nasional</option>
                    <option value="Internasional">Internasional</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tahun Kejuaraan</label>
                  <input
                    type="text"
                    value={achYear}
                    onChange={(e) => setAchYear(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nama Siswa / Tim Pemenang <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={achWinner}
                  onChange={(e) => setAchWinner(e.target.value)}
                  placeholder="Contoh: Moch. Argaputra Almu'min & Sofyan Salim Al-Hudri"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1 flex items-center justify-between">
                  <span>Guru Pembina / Pembimbing & Pimpinan</span>
                  <span className="text-[11px] text-emerald-600 font-medium">Ditampilkan di Roster Dokumentasi</span>
                </label>
                <input
                  type="text"
                  value={achSupervisor}
                  onChange={(e) => setAchSupervisor(e.target.value)}
                  placeholder="Contoh: Drs. Bambang Hariyanto, S.T., M.Pd. (Kaprogli), Abdul Aziz, S.T. (Pembina)"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
                <p className="text-[10px] text-slate-500 mt-1">
                  Pisahkan dengan tanda koma (,) bila lebih dari satu pembimbing.
                </p>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nama Event / Penyelenggara</label>
                <input
                  type="text"
                  value={achEvent}
                  onChange={(e) => setAchEvent(e.target.value)}
                  placeholder="Contoh: LKS SMK Tingkat Nasional — Kemendikdasmen RI"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Bidang / Cabang Lomba</label>
                <input
                  type="text"
                  value={achField}
                  onChange={(e) => setAchField(e.target.value)}
                  placeholder="Contoh: Autonomous Mobile Robotics / Industrial Control"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              {/* IMAGE UPLOADER FOR PRESTASI (UPLOAD FILE DARI PERANGKAT / URL) */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <ImageUploader
                  value={achImageUrl}
                  onChange={setAchImageUrl}
                  label="Foto Dokumentasi Prestasi / Piala / Penyerahan Juara"
                  placeholder="https://images.unsplash.com/... atau pilih file foto"
                  helpText="Unggah foto piala, medali emas, foto siswa di podium juara, atau piagam penghargaan (JPG, PNG)."
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Keterangan Piagam / No. Sertifikat (Opsional)</label>
                <input
                  type="text"
                  value={achCertificateInfo}
                  onChange={(e) => setAchCertificateInfo(e.target.value)}
                  placeholder="Contoh: Kemendikdasmen RI · Hadiah Rp 5.000.000,- & Medali Emas"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button
                  type="submit"
                  className={`flex-1 py-2.5 rounded-xl text-white font-bold transition flex items-center justify-center gap-1.5 shadow ${
                    editingAchId 
                      ? 'bg-amber-600 hover:bg-amber-500' 
                      : 'bg-blue-900 hover:bg-blue-800'
                  }`}
                >
                  {editingAchId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span>{editingAchId ? 'Simpan Perubahan Prestasi & Foto' : 'Simpan Prestasi & Foto'}</span>
                </button>

                {editingAchId && (
                  <button
                    type="button"
                    onClick={resetAchForm}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition"
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* List Prestasi */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-3 gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Daftar Prestasi & Juara ({achievements.length})
                </h3>
                <p className="text-xs text-slate-500">Klik <strong>Edit & Ganti Foto</strong> untuk mengubah data pemenang atau mengunggah foto dokumentasi</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetAchievementsToDefault();
                    showToast('Data prestasi berhasil disinkronkan ke 5 prestasi unggulan!');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-300 flex items-center gap-1 transition"
                  title="Sinkronkan ulang daftar prestasi ke 5 slot bawaan"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Sinkronkan (5 Prestasi)</span>
                </button>
                <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold text-xs border border-amber-300">
                  Prestasi TEI
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {achievements.map((ach) => {
                const isBeingEdited = editingAchId === ach.id;
                const thumbnailImg = ach.imageUrl || (
                  ach.id === 'ach-robotik-nasional-1' 
                    ? (departmentInfo.spotlightPhotos?.roboticsChampionshipUrl || currentSpotlightGallery[0]?.photoUrl)
                    : ach.id === 'ach-robotik-jatim-1'
                      ? (departmentInfo.spotlightPhotos?.contingentJatimUrl || currentSpotlightGallery[1]?.photoUrl)
                      : ''
                );

                return (
                  <div 
                    key={ach.id} 
                    className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition ${
                      isBeingEdited 
                        ? 'bg-amber-50/80 border-amber-400 shadow-md ring-2 ring-amber-300' 
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3.5 flex-1 min-w-0">
                      {/* Image Thumbnail with Fallback Icon */}
                      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-slate-800 shrink-0 border border-slate-300 shadow-2xs flex items-center justify-center">
                        {thumbnailImg ? (
                          <img
                            src={thumbnailImg}
                            alt={ach.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=600&auto=format&fit=crop&q=80';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full bg-amber-50 flex flex-col items-center justify-center text-amber-700 p-2 text-center">
                            <Trophy className="w-6 h-6 text-amber-500 mb-1" />
                            <span className="text-[9px] font-bold text-amber-800 leading-tight">Belum Ada Foto</span>
                          </div>
                        )}
                        <div className="absolute bottom-0 inset-x-0 bg-slate-950/80 text-amber-300 text-[9px] text-center font-bold py-0.5">
                          {ach.year}
                        </div>
                      </div>

                      <div className="text-xs space-y-1 flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold text-[10px] border border-amber-300">
                            Tingkat {ach.level} ({ach.year})
                          </span>
                          {ach.imageUrl && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center gap-1">
                              ✓ Ada Foto
                            </span>
                          )}
                          {isBeingEdited && (
                            <span className="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-bold text-[10px]">
                              Sedang Diedit
                            </span>
                          )}
                        </div>

                        <h4 className="font-extrabold text-slate-900 text-sm leading-snug">{ach.title}</h4>
                        <p className="text-slate-500 text-[11px] line-clamp-1">{ach.event}</p>
                        <p className="text-slate-600 text-[11px]">
                          Pemenang: <span className="font-semibold text-slate-800">{ach.winner}</span>
                        </p>
                        {ach.supervisor && (
                          <p className="text-emerald-700 text-[11px]">
                            Pembimbing: <span className="font-semibold text-slate-800">{ach.supervisor}</span>
                          </p>
                        )}
                        <p className="text-slate-500 text-[10px]">
                          Bidang: <span className="font-medium text-slate-700">{ach.field}</span>
                        </p>
                        {ach.certificateInfo && (
                          <p className="text-slate-400 text-[10px] italic line-clamp-1">
                            {ach.certificateInfo}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center gap-2 self-end sm:self-center shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200 w-full sm:w-auto justify-end">
                      <button
                        onClick={() => startEditAch(ach)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                          isBeingEdited
                            ? 'bg-amber-600 text-white shadow'
                            : 'bg-blue-100 hover:bg-blue-200 text-blue-900'
                        }`}
                        title="Edit Prestasi Ini & Ganti Foto"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit & Ganti Foto</span>
                      </button>

                      <button
                        onClick={() => {
                          askConfirm(
                            'Konfirmasi Hapus Prestasi',
                            `Apakah Anda yakin ingin menghapus data prestasi "${ach.title}"?`,
                            () => {
                              deleteAchievement(ach.id);
                              if (editingAchId === ach.id) resetAchForm();
                              showToast('Prestasi berhasil dihapus.');
                            }
                          );
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                        title="Hapus Prestasi"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        </div>
      )}

      {/* ========================================================
          TAB 6: KELOLA MITRA INDUSTRI DUDIKA (DILENGKAPI FITUR EDIT)
          ======================================================== */}
      {adminTab === 'mitra' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
          {/* Add / Edit Form */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                {editingPartnerId ? (
                  <>
                    <Edit3 className="w-5 h-5 text-amber-600 animate-pulse" />
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Edit Mitra Industri</h3>
                      <span className="text-[11px] text-amber-700 font-semibold">Mengubah: {partnerName || 'Mitra'}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 text-blue-900" />
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Tambah Perusahaan Mitra DUDI</h3>
                      <span className="text-[11px] text-slate-500">Kerjasama PKL & Rekrutmen</span>
                    </div>
                  </>
                )}
              </div>

              {editingPartnerId && (
                <button
                  type="button"
                  onClick={resetPartnerForm}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold flex items-center gap-1 transition"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Batal</span>
                </button>
              )}
            </div>

            <form onSubmit={handleSavePartner} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nama Perusahaan / PT <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={partnerName}
                  onChange={(e) => setPartnerName(e.target.value)}
                  placeholder="Contoh: PT Panasonic Industrial Devices"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Sektor Usaha / Bidang <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={partnerSector}
                  onChange={(e) => setPartnerSector(e.target.value)}
                  placeholder="Contoh: Manufaktur Komponen Elektronika & Otomasi"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Lokasi Kawasan Industri</label>
                <input
                  type="text"
                  value={partnerLoc}
                  onChange={(e) => setPartnerLoc(e.target.value)}
                  placeholder="Kawasan Industri PIER Pasuruan / SIER Rungkut"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Bentuk Kerjasama (pisahkan koma)</label>
                <input
                  type="text"
                  value={partnerTypes}
                  onChange={(e) => setPartnerTypes(e.target.value)}
                  placeholder="Praktik Kerja Lapangan (PKL), Rekrutmen Lulusan, Guru Tamu"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button
                  type="submit"
                  className={`flex-1 py-2.5 rounded-xl text-white font-bold transition flex items-center justify-center gap-1.5 shadow ${
                    editingPartnerId 
                      ? 'bg-amber-600 hover:bg-amber-500' 
                      : 'bg-blue-900 hover:bg-blue-800'
                  }`}
                >
                  {editingPartnerId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span>{editingPartnerId ? 'Simpan Perubahan Mitra' : 'Simpan Mitra Industri'}</span>
                </button>

                {editingPartnerId && (
                  <button
                    type="button"
                    onClick={resetPartnerForm}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition"
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* List Mitra */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Daftar Mitra Industri DUDI ({partners.length})
                </h3>
                <p className="text-xs text-slate-500">Klik <strong>Edit</strong> untuk memperbarui kerjasama industri</p>
              </div>
            </div>

            <div className="space-y-3">
              {partners.map((p) => {
                const isBeingEdited = editingPartnerId === p.id;

                return (
                  <div 
                    key={p.id} 
                    className={`p-4 rounded-2xl border flex items-center justify-between gap-4 transition ${
                      isBeingEdited 
                        ? 'bg-amber-50/80 border-amber-400 shadow-md ring-2 ring-amber-300' 
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="text-xs space-y-1">
                      <h4 className="font-bold text-slate-900 text-sm">{p.name}</h4>
                      <p className="text-blue-900 font-semibold">{p.sector}</p>
                      <p className="text-slate-500 text-[11px]">{p.location}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => startEditPartner(p)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                          isBeingEdited
                            ? 'bg-amber-600 text-white shadow'
                            : 'bg-blue-100 hover:bg-blue-200 text-blue-900'
                        }`}
                        title="Edit Mitra Ini"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => {
                          askConfirm(
                            'Konfirmasi Hapus Mitra Industri',
                            `Apakah Anda yakin ingin menghapus mitra industri "${p.name}"?`,
                            () => {
                              deletePartner(p.id);
                              if (editingPartnerId === p.id) resetPartnerForm();
                              showToast('Mitra berhasil dihapus.');
                            }
                          );
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                        title="Hapus Mitra"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          TAB 7: KELOLA PESAN MASUK DARI PENGUNJUNG
          ======================================================== */}
      {adminTab === 'pesan' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Pesan Masuk dari Formulir Kontak ({messages.length})</h3>
              <p className="text-xs text-slate-500">Pesan dari wali murid, calon siswa, industri, dan alumni</p>
            </div>
          </div>

          {messages.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-12">Belum ada pesan masuk.</p>
          ) : (
            <div className="space-y-4">
              {messages.map((m) => (
                <div key={m.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">{m.name}</span>
                      <span className="px-2.5 py-0.5 rounded bg-blue-100 text-blue-900 font-bold text-[10px]">
                        {m.category}
                      </span>
                    </div>
                    <div className="text-slate-400 text-[11px]">{m.createdAt}</div>
                  </div>

                  <div className="text-slate-600">
                    <span className="font-semibold text-slate-800">Email:</span> {m.email} | <span className="font-semibold text-slate-800">Telp/WA:</span> {m.phone}
                  </div>

                  <p className="p-3.5 rounded-xl bg-white border border-slate-200 text-slate-800 leading-relaxed font-mono text-[11px]">
                    "{m.message}"
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => {
                        toggleMessageStatus(m.id);
                        showToast('Status pesan diperbarui.');
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                        m.status === 'sudah_dibalas'
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{m.status === 'sudah_dibalas' ? 'Status: Sudah Dibalas' : 'Tandai Selesai Dibalas'}</span>
                    </button>

                    <button
                      onClick={() => {
                        deleteMessage(m.id);
                        showToast('Pesan dihapus.');
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-600 transition"
                      title="Hapus Pesan"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================================================
          TAB 8: PROFIL JURUSAN, SAMBUTAN, STRUKTUR ORGANISASI & BACKUP
          ======================================================== */}
      {adminTab === 'pengaturan' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Sub Tab Navigation */}
          <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center gap-2">
            {[
              { id: 'identitas', label: 'Identitas & Profil Jurusan', icon: Settings },
              { id: 'sambutan', label: 'Kata-Kata Sambutan Kaprog', icon: Quote },
              { id: 'struktur', label: `Struktur Organisasi (${orgMembers.length})`, icon: Users },
              { id: 'backup', label: 'Cadangan & Pemulihan JSON', icon: Download }
            ].map(sub => {
              const SubIcon = sub.icon;
              const isCurrent = pengaturanSubTab === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setPengaturanSubTab(sub.id as any)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                    isCurrent 
                      ? 'bg-blue-900 text-white shadow border-b-2 border-amber-400' 
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <SubIcon className={`w-3.5 h-3.5 ${isCurrent ? 'text-amber-400' : 'text-slate-500'}`} />
                  <span>{sub.label}</span>
                </button>
              );
            })}
          </div>

          {/* SUBTAB 1: IDENTITAS & PROFIL JURUSAN */}
          {pengaturanSubTab === 'identitas' && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
              <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-900" />
                <span>Edit Identitas & Profil Jurusan</span>
              </h3>
              <p className="text-xs text-slate-500">Ubah nama kepala jurusan, visi misi, dan kontak resmi</p>
            </div>

            <form onSubmit={handleSaveDepartmentSettings} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nama Program Keahlian</label>
                  <input
                    type="text"
                    value={deptName}
                    onChange={(e) => setDeptName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nama Sekolah</label>
                  <input
                    type="text"
                    value={deptSchoolName}
                    onChange={(e) => setDeptSchoolName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Kepala Program Keahlian (Kaprog TEI)
                </label>
                <input
                  type="text"
                  value={deptHeadName}
                  onChange={(e) => setDeptHeadName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>

              <ImageUploader
                value={deptHeadImage}
                onChange={setDeptHeadImage}
                label="Foto Kepala Program Keahlian (Kaprog)"
                showOfficialPreset={true}
                placeholder="https://images.unsplash.com/..."
                helpText="Unggah foto Kaprog dari laptop/HP Anda atau tempel URL link gambar."
              />

              {/* Dedicated Hero Photo & Banner Section */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-blue-950 text-white border border-slate-700/80 shadow-md space-y-3.5">
                <div className="flex items-center justify-between border-b border-slate-700/80 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-blue-600 text-white">
                      <Camera className="w-4 h-4" />
                    </span>
                    <div>
                      <h4 className="font-bold text-white text-xs sm:text-sm">Foto Utama Beranda (Pusat Praktikum Mandiri)</h4>
                      <p className="text-[11px] text-slate-300">Foto hero card utama yang tampil di beranda depan jurusan</p>
                    </div>
                  </div>
                </div>

                <ImageUploader
                  value={deptHeroImage}
                  onChange={setDeptHeroImage}
                  label="Upload / Link Foto Hero Utama"
                  placeholder="https://images.unsplash.com/..."
                  helpText="Unggah foto lab/bengkel unggulan dari komputer/HP atau tempel tautan URL."
                />

                {/* Preset Options */}
                <div className="space-y-1.5 bg-slate-900/70 p-3 rounded-xl border border-slate-700/50">
                  <span className="text-[11px] font-bold text-amber-300 block">Pilihan Preset Cepat Lab Industri Berstandar:</span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setDeptHeroImage('https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=80');
                        setDeptHeroTitle('Lab PLC Siemens & Festo Didactic');
                        setDeptHeroTagline('Pusat Praktikum Mandiri');
                        setDeptHeroSubtitle('Ruang Praktik Berstandar Industri 4.0');
                      }}
                      className="p-1.5 rounded-lg border border-slate-700 hover:border-amber-400 bg-slate-800 text-[10px] text-slate-200 font-semibold text-left truncate transition"
                    >
                      ⚡ Lab PLC Siemens
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeptHeroImage('https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=1000&auto=format&fit=crop&q=80');
                        setDeptHeroTitle('Bengkel Fabrikasi PCB & Solder');
                        setDeptHeroTagline('Stasiun Perakitan Hardware');
                        setDeptHeroSubtitle('Peralatan Suhu Terkontrol & Anti-Statis ESD');
                      }}
                      className="p-1.5 rounded-lg border border-slate-700 hover:border-amber-400 bg-slate-800 text-[10px] text-slate-200 font-semibold text-left truncate transition"
                    >
                      🔌 Bengkel Solder PCB
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeptHeroImage('https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1000&auto=format&fit=crop&q=80');
                        setDeptHeroTitle('Sistem Pneumatik & Hidrolik Festo');
                        setDeptHeroTagline('Laboratorium Fluida & Aktuator');
                        setDeptHeroSubtitle('Simulasi Terintegrasi FluidSIM');
                      }}
                      className="p-1.5 rounded-lg border border-slate-700 hover:border-amber-400 bg-slate-800 text-[10px] text-slate-200 font-semibold text-left truncate transition"
                    >
                      💨 Lab Pneumatik Festo
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeptHeroImage('https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1000&auto=format&fit=crop&q=80');
                        setDeptHeroTitle('Lab IoT & Robotika Cerdas');
                        setDeptHeroTagline('Pusat Riset Inovasi Robotika');
                        setDeptHeroSubtitle('Arena Uji Mobile Robot & ESP32');
                      }}
                      className="p-1.5 rounded-lg border border-slate-700 hover:border-amber-400 bg-slate-800 text-[10px] text-slate-200 font-semibold text-left truncate transition"
                    >
                      🤖 IoT & Robotika
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeptHeroImage('https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1000&auto=format&fit=crop&q=80');
                        setDeptHeroTitle('Lab Komputer CAD & Desain Sirkuit');
                        setDeptHeroTagline('Workstation Desain Skematik');
                        setDeptHeroSubtitle('Software Altium Designer & TIA Portal');
                      }}
                      className="p-1.5 rounded-lg border border-slate-700 hover:border-amber-400 bg-slate-800 text-[10px] text-slate-200 font-semibold text-left truncate transition"
                    >
                      💻 Lab CAD & Desain
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeptHeroImage('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&auto=format&fit=crop&q=80');
                        setDeptHeroTitle('Mesin Industri & Mekatronika');
                        setDeptHeroTagline('Pusat Perakitan Otomasi Industri');
                        setDeptHeroSubtitle('Integrasi Sensor & Motor Driver');
                      }}
                      className="p-1.5 rounded-lg border border-slate-700 hover:border-amber-400 bg-slate-800 text-[10px] text-slate-200 font-semibold text-left truncate transition"
                    >
                      🏭 Mekatronika Industri
                    </button>
                  </div>
                </div>

                {/* Hero Card Text Customization */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  <div>
                    <label className="block font-semibold text-slate-300 text-[11px] mb-1">Tagline Atas</label>
                    <input
                      type="text"
                      value={deptHeroTagline}
                      onChange={(e) => setDeptHeroTagline(e.target.value)}
                      placeholder="Pusat Praktikum Mandiri"
                      className="w-full px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-300 text-[11px] mb-1">Judul Lab / Ruangan</label>
                    <input
                      type="text"
                      value={deptHeroTitle}
                      onChange={(e) => setDeptHeroTitle(e.target.value)}
                      placeholder="Lab PLC Siemens & Festo Didactic"
                      className="w-full px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-300 text-[11px] mb-1">Keterangan / Subjudul</label>
                    <input
                      type="text"
                      value={deptHeroSubtitle}
                      onChange={(e) => setDeptHeroSubtitle(e.target.value)}
                      placeholder="Ruang Praktik Berstandar Industri 4.0"
                      className="w-full px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs"
                    />
                  </div>
                </div>

                {/* Instant Save Button for Hero Photo */}
                <div className="pt-2 border-t border-slate-800 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      updateHeroPhoto(deptHeroImage, deptHeroTitle, deptHeroTagline, deptHeroSubtitle);
                      showToast('✅ Foto & Keterangan Beranda berhasil disimpan dan langsung aktif!');
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow transition"
                  >
                    <Save className="w-4 h-4" />
                    <span>Simpan Foto & Keterangan Hero Ini Sekarang</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Tagline Slogan Jurusan</label>
                <input
                  type="text"
                  value={deptTagline}
                  onChange={(e) => setDeptTagline(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Deskripsi Singkat Jurusan</label>
                <textarea
                  rows={3}
                  value={deptDesc}
                  onChange={(e) => setDeptDesc(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Visi Jurusan</label>
                <textarea
                  rows={2}
                  value={deptVision}
                  onChange={(e) => setDeptVision(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Misi Jurusan (1 baris per butir misi)</label>
                <textarea
                  rows={4}
                  value={deptMissions}
                  onChange={(e) => setDeptMissions(e.target.value)}
                  placeholder="Misi 1&#10;Misi 2&#10;Misi 3"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Landasan Hukum (UU SPN)</label>
                <textarea
                  rows={2}
                  value={deptLegalBasis}
                  onChange={(e) => setDeptLegalBasis(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Tujuan Khusus Kompetensi Keahlian (1 baris per poin)</label>
                <textarea
                  rows={3}
                  value={deptGoals}
                  onChange={(e) => setDeptGoals(e.target.value)}
                  placeholder="Tujuan 1&#10;Tujuan 2&#10;Tujuan 3"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Kemampuan Tamatan (Profil Lulusan - 1 baris per poin)</label>
                <textarea
                  rows={3}
                  value={deptGraduateCapabilities}
                  onChange={(e) => setDeptGraduateCapabilities(e.target.value)}
                  placeholder="Kemampuan 1&#10;Kemampuan 2&#10;Kemampuan 3"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Aplikasi Rekayasa yang Mampu Dibuat Siswa (1 baris per poin)</label>
                <textarea
                  rows={4}
                  value={deptStudentApps}
                  onChange={(e) => setDeptStudentApps(e.target.value)}
                  placeholder="Aplikasi 1&#10;Aplikasi 2&#10;Aplikasi 3"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono text-[11px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email Resmi</label>
                  <input
                    type="email"
                    value={deptEmail}
                    onChange={(e) => setDeptEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Telepon</label>
                  <input
                    type="text"
                    value={deptPhone}
                    onChange={(e) => setDeptPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">WhatsApp Center</label>
                  <input
                    type="text"
                    value={deptWA}
                    onChange={(e) => setDeptWA(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Alamat Bengkel & Sekolah</label>
                <input
                  type="text"
                  value={deptAddress}
                  onChange={(e) => setDeptAddress(e.target.value)}
                  placeholder="Panggreh, Kec. Jabon"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Jam Operasional Bengkel & Sekolah</label>
                <input
                  type="text"
                  value={deptWorkshopHours}
                  onChange={(e) => setDeptWorkshopHours(e.target.value)}
                  placeholder="Senin - Jumat: 06.45 - 15.00 WIB"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold transition flex items-center justify-center gap-1.5 shadow"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Perubahan Profil Jurusan</span>
              </button>
            </form>
          </div>
        )}

        {/* SUBTAB 2: KATA-KATA SAMBUTAN KEPALA PROGRAM KEAHLIAN */}
        {pengaturanSubTab === 'sambutan' && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Quote className="w-5 h-5 text-amber-500" />
                  <span>Edit Kata-Kata Sambutan Kepala Program Keahlian</span>
                </h3>
                <p className="text-xs text-slate-500">Ubah seluruh kata-kata sambutan, salam pembuka, visi lulusan, dan kredensial kepala jurusan</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  askConfirm(
                    'Reset Sambutan ke Bawaan',
                    'Apakah Anda yakin ingin mengembalikan teks dan data sambutan kepala jurusan ke pengaturan bawaan?',
                    () => {
                      resetHeadSpeech();
                      showToast('Teks sambutan berhasil dikembalikan ke pengaturan bawaan.');
                    },
                    'Ya, Kembalikan'
                  );
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl border border-slate-300 transition shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Sambutan</span>
              </button>
            </div>

            <form onSubmit={handleSaveSpeechAdmin} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Badge Label Sambutan</label>
                  <input
                    type="text"
                    value={speechAdminForm.badge}
                    onChange={(e) => setSpeechAdminForm({ ...speechAdminForm, badge: e.target.value })}
                    placeholder="Contoh: Sambutan Kepala Jurusan"
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nama Kepala Program Keahlian</label>
                  <input
                    type="text"
                    value={speechAdminForm.headName}
                    onChange={(e) => setSpeechAdminForm({ ...speechAdminForm, headName: e.target.value })}
                    placeholder="Nama & Gelar Lengkap"
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Jabatan Resmi</label>
                  <input
                    type="text"
                    value={speechAdminForm.headRole}
                    onChange={(e) => setSpeechAdminForm({ ...speechAdminForm, headRole: e.target.value })}
                    placeholder="Contoh: Kepala Program Keahlian TEI SMKN 1 Jabon"
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">NIP (Opsional)</label>
                  <input
                    type="text"
                    value={speechAdminForm.headNip}
                    onChange={(e) => setSpeechAdminForm({ ...speechAdminForm, headNip: e.target.value })}
                    placeholder="Contoh: 19720415 199802 1 003"
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Judul / Headline Sambutan</label>
                <input
                  type="text"
                  value={speechAdminForm.title}
                  onChange={(e) => setSpeechAdminForm({ ...speechAdminForm, title: e.target.value })}
                  placeholder="Membangun Generasi Teknisi Otomasi Cerdas & Berkarakter"
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Paragraf 1 (Salam & Selamat Datang)</label>
                <textarea
                  rows={4}
                  value={speechAdminForm.greetingParagraph1}
                  onChange={(e) => setSpeechAdminForm({ ...speechAdminForm, greetingParagraph1: e.target.value })}
                  placeholder="Tulis kalimat sambutan dan ucapan selamat datang..."
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-normal leading-relaxed"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Paragraf 2 (Pesan Inti, Kurikulum, Otomasi 4.0 & BNSP)</label>
                <textarea
                  rows={4}
                  value={speechAdminForm.greetingParagraph2}
                  onChange={(e) => setSpeechAdminForm({ ...speechAdminForm, greetingParagraph2: e.target.value })}
                  placeholder="Tulis pesan keunggulan kurikulum, bengkel industri, sertifikasi BNSP..."
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-normal leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Fokus Keahlian</label>
                  <input
                    type="text"
                    value={speechAdminForm.focusArea}
                    onChange={(e) => setSpeechAdminForm({ ...speechAdminForm, focusArea: e.target.value })}
                    placeholder="PLC & Otomasi Industri"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Sertifikasi Asesor</label>
                  <input
                    type="text"
                    value={speechAdminForm.certification}
                    onChange={(e) => setSpeechAdminForm({ ...speechAdminForm, certification: e.target.value })}
                    placeholder="Asesor BNSP LSP-P1"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Pendidikan Terakhir</label>
                  <input
                    type="text"
                    value={speechAdminForm.education}
                    onChange={(e) => setSpeechAdminForm({ ...speechAdminForm, education: e.target.value })}
                    placeholder="S2 PTK UNESA / S1 ITS"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold transition flex items-center justify-center gap-1.5 shadow"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Perubahan Sambutan</span>
              </button>
            </form>
          </div>
        )}

        {/* SUBTAB 3: STRUKTUR ORGANISASI & PERSONALIA JURUSAN */}
        {pengaturanSubTab === 'struktur' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
            {/* Form Tambah / Edit Personalia */}
            <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  {editingAdminOrgId ? (
                    <>
                      <Edit3 className="w-5 h-5 text-amber-600 animate-pulse" />
                      <div>
                        <h3 className="text-base font-bold text-slate-900">Edit Personalia</h3>
                        <span className="text-[11px] text-amber-700 font-semibold">Mengubah data personel</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <Plus className="w-5 h-5 text-blue-900" />
                      <div>
                        <h3 className="text-base font-bold text-slate-900">Tambah Personalia Baru</h3>
                        <span className="text-[11px] text-slate-500">Struktur Organisasi TEI</span>
                      </div>
                    </>
                  )}
                </div>

                {editingAdminOrgId && (
                  <button
                    type="button"
                    onClick={resetOrgAdminForm}
                    className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
                  >
                    Batal Edit
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveAdminOrg} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Kategori Tingkat / Level <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={orgAdminForm.level}
                    onChange={(e) => setOrgAdminForm({ ...orgAdminForm, level: e.target.value })}
                    placeholder="Contoh: PIMPINAN SEKOLAH, KETUA PROGRAM KEAHLIAN, MANAJEMEN LABORATORIUM"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl uppercase font-semibold"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Jabatan Struktural <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={orgAdminForm.role}
                    onChange={(e) => setOrgAdminForm({ ...orgAdminForm, role: e.target.value })}
                    placeholder="Contoh: Kepala Bengkel & Laboratorium TEI"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Nama Lengkap & Gelar Personel <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={orgAdminForm.name}
                    onChange={(e) => setOrgAdminForm({ ...orgAdminForm, name: e.target.value })}
                    placeholder="Contoh: Ahmad Fauzi, S.Pd., S.T., Gr."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Tupoksi / Catatan Tugas Singkat <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={orgAdminForm.note}
                    onChange={(e) => setOrgAdminForm({ ...orgAdminForm, note: e.target.value })}
                    placeholder="Contoh: Pengelola Sarana, K3 & Praktikum"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    required
                  />
                </div>

                <div>
                  <ImageUploader
                    value={orgAdminForm.photo}
                    onChange={(url) => setOrgAdminForm({ ...orgAdminForm, photo: url })}
                    label="Foto Personil Organisasi (Opsional)"
                    placeholder="https://images.unsplash.com/..."
                    helpText="Unggah foto langsung dari laptop/HP (format JPG, PNG) atau tempel tautan URL foto."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold transition flex items-center justify-center gap-1.5 shadow"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingAdminOrgId ? 'Simpan Perubahan Personel' : 'Tambahkan ke Struktur'}</span>
                </button>
              </form>
            </div>

            {/* Daftar Personalia Organisasi */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Daftar Personalia Organisasi ({orgMembers.length})</h3>
                  <p className="text-xs text-slate-500">Kelola foto, jabatan, dan data personel struktur organisasi jurusan</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    askConfirm(
                      'Reset Struktur Organisasi',
                      'Apakah Anda yakin ingin mengembalikan struktur organisasi ke daftar bawaan sistem?',
                      () => {
                        resetOrgMembers();
                        showToast('Struktur organisasi berhasil direset ke setelan awal.');
                      },
                      'Ya, Reset'
                    );
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl border border-slate-300 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Struktur</span>
                </button>
              </div>

              <div className="space-y-3">
                {orgMembers.map((member) => (
                  <div
                    key={member.id}
                    className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-4 hover:border-blue-400 transition"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {/* Avatar with Quick Upload Badge */}
                      <div className="relative group/avatar shrink-0">
                        <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-200 flex items-center justify-center shadow-inner">
                          {member.photo ? (
                            <img
                              src={member.photo}
                              alt={member.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-blue-900 to-slate-800 text-amber-300 flex items-center justify-center font-black text-sm">
                              {member.name.split(' ').map(n => n[0]).filter(c => c && c.match(/[A-Za-z]/)).slice(0, 2).join('').toUpperCase() || 'TEI'}
                            </div>
                          )}
                        </div>

                        {/* Quick Camera Upload Button on Avatar */}
                        <label
                          className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-amber-400 hover:bg-amber-500 text-slate-950 flex items-center justify-center shadow cursor-pointer border border-white transition"
                          title="Unggah / Ganti Foto"
                        >
                          <Camera className="w-3 h-3" />
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleAdminQuickUploadOrgPhoto(member.id, e)}
                          />
                        </label>
                      </div>

                      <div className="space-y-1 min-w-0">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block truncate">
                          {member.level}
                        </span>
                        <h4 className="text-xs font-bold text-blue-900 leading-snug">{member.role}</h4>
                        <p className="text-sm font-extrabold text-slate-900 truncate">{member.name}</p>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <UserCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{member.note}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {/* Upload Photo Button */}
                      <label
                        className="p-2 rounded-xl bg-amber-50 text-amber-800 hover:bg-amber-100 transition cursor-pointer border border-amber-200"
                        title="Unggah Foto Personil"
                      >
                        <Camera className="w-4 h-4 text-amber-700" />
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleAdminQuickUploadOrgPhoto(member.id, e)}
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => handleEditAdminOrg(member)}
                        className="p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition border border-blue-200"
                        title="Edit Personel"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteAdminOrg(member)}
                        className="p-2 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 transition border border-rose-200"
                        title="Hapus Personel"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SUBTAB 4: CADANGAN, IMPOR & RESET SISTEM */}
        {pengaturanSubTab === 'backup' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">
            {/* Backup & Import Data */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                <Download className="w-4 h-4 text-blue-900" />
                <span>Cadangan & Pemulihan (JSON)</span>
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed">
                Anda dapat mengunduh seluruh data (Guru, Pengumuman, Fasilitas, Karya, Prestasi, Sambutan, Struktur Organisasi, dll.) dalam format JSON untuk disimpan di komputer Anda.
              </p>

              <button
                onClick={exportDataJSON}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs flex items-center justify-center gap-2 shadow"
              >
                <Download className="w-4 h-4" />
                <span>Download File Cadangan JSON</span>
              </button>

              <div className="pt-3 border-t border-slate-100 space-y-2">
                <label className="block font-semibold text-xs text-slate-700">Impor Data dari JSON</label>
                <textarea
                  rows={4}
                  value={importJsonText}
                  onChange={(e) => setImportJsonText(e.target.value)}
                  placeholder="Tempelkan isi file JSON cadangan di sini..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono text-[10px]"
                />
                <button
                  type="button"
                  onClick={handleImport}
                  disabled={!importJsonText.trim()}
                  className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <Upload className="w-4 h-4" />
                  <span>Terapkan Impor JSON</span>
                </button>
              </div>
            </div>

            {/* Reset to Factory Default */}
            <div className="bg-rose-50 p-6 sm:p-8 rounded-3xl border border-rose-200 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <h4 className="text-base font-bold text-rose-900 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-rose-600" />
                  <span>Reset ke Data Bawaan Sistem</span>
                </h4>
                <p className="text-xs text-rose-700 leading-relaxed">
                  Tindakan ini akan mengembalikan seluruh data (guru, fasilitas, prestasi robotika, karya siswa, sambutan kepala jurusan, struktur personalia, dan wirausaha) ke kondisi awal pabrik.
                </p>
              </div>

              <button
                onClick={() => {
                  askConfirm(
                    'PERINGATAN: Reset ke Data Bawaan',
                    'PERINGATAN: Seluruh perubahan data (guru, fasilitas, prestasi, karya, sambutan, struktur) yang telah Anda buat akan dikembalikan ke data awal standar. Apakah Anda yakin ingin melanjutkan?',
                    () => {
                      resetToDefaultData();
                      showToast('Data berhasil di-reset ke setelan awal.');
                    },
                    'Ya, Kembalikan Data Awal'
                  );
                }}
                className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition shadow"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Kembalikan Seluruh Data ke Bawaan Awal</span>
              </button>
            </div>
          </div>
        )}
      </div>
    )}

      {/* MODAL: BATCH MULTI UPLOAD SPOTLIGHT PHOTOS */}
      {isBatchSpotlightOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl p-6 text-white shadow-2xl space-y-4 my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsBatchSpotlightOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Layers className="w-5 h-5 text-amber-400" />
              <div>
                <h3 className="text-base font-bold text-white">Upload Banyak Foto Prestasi Sekaligus</h3>
                <p className="text-xs text-slate-400">Pilih beberapa foto dokumentasi dari HP/Laptop Anda secara bersamaan</p>
              </div>
            </div>

            <MultiImageUploader
              onUploadPhotos={handleSaveBatchSpotlight}
              onClose={() => setIsBatchSpotlightOpen(false)}
              defaultBadge="DOKUMENTASI PRESTASI"
              defaultLocation="SMKN 1 Jabon"
            />
          </div>
        </div>
      )}

      {/* MODAL: TAMBAH 1 FOTO DOKUMENTASI */}
      {isAddSingleSpotlightOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl p-6 text-white shadow-2xl space-y-4 my-8">
            <button
              onClick={() => setIsAddSingleSpotlightOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Camera className="w-5 h-5 text-blue-400" />
              <div>
                <h3 className="text-base font-bold text-white">Tambah 1 Foto Dokumentasi</h3>
                <p className="text-xs text-slate-400">Unggah foto dokumentasi tunggal beserta informasi judul dan lokasi</p>
              </div>
            </div>

            <form onSubmit={handleSaveSingleSpotlight} className="space-y-4">
              <div className="bg-white rounded-xl p-3 text-slate-900">
                <ImageUploader
                  value={newSpotlightPhoto.url}
                  onChange={(val) => setNewSpotlightPhoto({ ...newSpotlightPhoto, url: val })}
                  label="Pilih Foto Dokumentasi"
                  placeholder="https://... atau klik Upload File dari HP/Laptop"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Judul Dokumentasi</label>
                <input
                  type="text"
                  value={newSpotlightPhoto.title}
                  onChange={(e) => setNewSpotlightPhoto({ ...newSpotlightPhoto, title: e.target.value })}
                  placeholder="Contoh: Finalis Robotika LKS Nasional 2025"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Badge Label</label>
                  <input
                    type="text"
                    value={newSpotlightPhoto.badge}
                    onChange={(e) => setNewSpotlightPhoto({ ...newSpotlightPhoto, badge: e.target.value })}
                    placeholder="DOKUMENTASI PRESTASI"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Lokasi / Venue</label>
                  <input
                    type="text"
                    value={newSpotlightPhoto.location}
                    onChange={(e) => setNewSpotlightPhoto({ ...newSpotlightPhoto, location: e.target.value })}
                    placeholder="Contoh: SMKN 1 Jabon / Surabaya"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Keterangan Tambahan (Opsional)</label>
                <textarea
                  rows={2}
                  value={newSpotlightPhoto.description}
                  onChange={(e) => setNewSpotlightPhoto({ ...newSpotlightPhoto, description: e.target.value })}
                  placeholder="Deskripsi singkat capaian atau kegiatan..."
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddSingleSpotlightOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan ke Galeri</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: GANTI FOTO & EDIT DOKUMENTASI */}
      {editingSpotlightItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl p-6 text-white shadow-2xl space-y-4 my-8">
            <button
              onClick={() => setEditingSpotlightItem(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Edit3 className="w-5 h-5 text-amber-400" />
              <div>
                <h3 className="text-base font-bold text-white">Ganti Foto & Edit Info Dokumentasi</h3>
                <p className="text-xs text-slate-400">Ubah foto atau keterangan untuk {editingSpotlightItem.title}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-3 text-slate-900">
                <ImageUploader
                  value={editSpotlightUrl}
                  onChange={(val) => setEditSpotlightUrl(val)}
                  label="Pilih / Upload Foto Baru"
                  placeholder="https://... atau klik Upload File dari HP/Laptop"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Judul Dokumentasi</label>
                <input
                  type="text"
                  value={editSpotlightTitle}
                  onChange={(e) => setEditSpotlightTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Badge Label</label>
                  <input
                    type="text"
                    value={editSpotlightBadge}
                    onChange={(e) => setEditSpotlightBadge(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Lokasi</label>
                  <input
                    type="text"
                    value={editSpotlightLocation}
                    onChange={(e) => setEditSpotlightLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Keterangan / Deskripsi</label>
                <textarea
                  rows={2}
                  value={editSpotlightDescription}
                  onChange={(e) => setEditSpotlightDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingSpotlightItem(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleSaveEditedSpotlightPhoto}
                  className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* In-App Confirmation Modal */}
      <ConfirmModal
        isOpen={adminConfirm.isOpen}
        title={adminConfirm.title}
        message={adminConfirm.message}
        confirmLabel={adminConfirm.confirmLabel || 'Ya, Hapus'}
        cancelLabel="Batal"
        isDanger={true}
        onConfirm={adminConfirm.onConfirm}
        onCancel={() => setAdminConfirm(prev => ({ ...prev, isOpen: false }))}
      />

    </div>
  );
};

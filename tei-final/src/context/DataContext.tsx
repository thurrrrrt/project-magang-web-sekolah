import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DepartmentInfo, Teacher, Facility, StudentProject, ActivityGallery, Achievement,
  Alumni, PartnerCompany, Announcement, ContactMessage, BusinessUnit,
  SpotlightGalleryPhoto, HeadSpeechInfo, OrgStructureMember
} from '../types';
import {
  initialDepartmentInfo, initialTeachers, initialFacilities, initialProjects,
  initialActivities, initialAchievements, initialAlumni, initialPartners,
  initialAnnouncements, initialBusinessUnits, defaultSpotlightGallery,
  defaultHeadSpeech, defaultOrgStructure
} from '../data/initialData';
import { api, clearAdminToken, getAdminToken } from '../lib/api';

interface DataContextType {
  departmentInfo: DepartmentInfo;
  updateDepartmentInfo: (info: DepartmentInfo) => void;
  updateHeroPhoto: (imageUrl: string, title?: string, tagline?: string, subtitle?: string) => void;
  headSpeech: HeadSpeechInfo;
  updateHeadSpeech: (info: Partial<HeadSpeechInfo>) => void;
  resetHeadSpeech: () => void;
  orgMembers: OrgStructureMember[];
  addOrgMember: (member: Omit<OrgStructureMember, 'id'>) => void;
  updateOrgMember: (id: string, member: Partial<OrgStructureMember>) => void;
  deleteOrgMember: (id: string) => void;
  resetOrgMembers: () => void;
  teachers: Teacher[];
  addTeacher: (teacher: Omit<Teacher, 'id'>) => void;
  updateTeacher: (id: string, teacher: Partial<Teacher>) => void;
  deleteTeacher: (id: string) => void;
  facilities: Facility[];
  addFacility: (facility: Omit<Facility, 'id'>) => void;
  updateFacility: (id: string, facility: Partial<Facility>) => void;
  updateFacilityPhoto: (id: string, imageUrl: string) => void;
  deleteFacility: (id: string) => void;
  projects: StudentProject[];
  addProject: (project: Omit<StudentProject, 'id'>) => void;
  updateProject: (id: string, project: Partial<StudentProject>) => void;
  deleteProject: (id: string) => void;
  activities: ActivityGallery[];
  addActivity: (activity: Omit<ActivityGallery, 'id'>) => void;
  updateActivity: (id: string, activity: Partial<ActivityGallery>) => void;
  deleteActivity: (id: string) => void;
  achievements: Achievement[];
  addAchievement: (achievement: Omit<Achievement, 'id'>) => void;
  updateAchievement: (id: string, achievement: Partial<Achievement>) => void;
  updateAchievementPhoto: (id: string, imageUrl: string) => void;
  deleteAchievement: (id: string) => void;
  resetAchievementsToDefault: () => void;
  alumni: Alumni[];
  addAlumni: (alumnus: Omit<Alumni, 'id'>) => void;
  updateAlumni: (id: string, alumnus: Partial<Alumni>) => void;
  deleteAlumni: (id: string) => void;
  partners: PartnerCompany[];
  addPartner: (partner: Omit<PartnerCompany, 'id'>) => void;
  updatePartner: (id: string, partner: Partial<PartnerCompany>) => void;
  deletePartner: (id: string) => void;
  announcements: Announcement[];
  addAnnouncement: (announcement: Omit<Announcement, 'id'>) => void;
  updateAnnouncement: (id: string, announcement: Partial<Announcement>) => void;
  deleteAnnouncement: (id: string) => void;
  businessUnits: BusinessUnit[];
  addBusinessUnit: (unit: Omit<BusinessUnit, 'id'>) => void;
  updateBusinessUnit: (id: string, unit: Partial<BusinessUnit>) => void;
  deleteBusinessUnit: (id: string) => void;
  messages: ContactMessage[];
  addMessage: (message: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>) => void;
  toggleMessageStatus: (id: string) => void;
  deleteMessage: (id: string) => void;
  isAdminLoggedIn: boolean;
  loginAdmin: (username: string, password: string) => Promise<boolean>;
  logoutAdmin: () => void;
  resetToDefaultData: () => void;
  exportDataJSON: () => void;
  importDataJSON: (jsonStr: string) => boolean;
  updateSpotlightPhoto: (key: 'roboticsChampionshipUrl' | 'contingentJatimUrl', url: string) => void;
  updateSpotlightMentors: (key: 'roboticsMentors' | 'contingentMentors', mentors: string[]) => void;
  updateSpotlightMembers: (key: 'roboticsMembers' | 'contingentMembers', members: string[]) => void;
  addSpotlightPhoto: (photo: Omit<SpotlightGalleryPhoto, 'id'>) => void;
  addMultipleSpotlightPhotos: (photos: Array<{ title: string; photoUrl: string; badge?: string; location?: string; description?: string }>) => void;
  updateSpotlightGalleryPhoto: (id: string, updated: Partial<SpotlightGalleryPhoto>) => void;
  deleteSpotlightGalleryPhoto: (id: string) => void;
  resetSpotlightGallery: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const DEFAULT_MESSAGES: ContactMessage[] = [];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [departmentInfo, setDepartmentInfo] = useState(initialDepartmentInfo);
  const [headSpeech, setHeadSpeech] = useState(defaultHeadSpeech);
  const [orgMembers, setOrgMembers] = useState(defaultOrgStructure);
  const [teachers, setTeachers] = useState(initialTeachers);
  const [facilities, setFacilities] = useState(initialFacilities);
  const [projects, setProjects] = useState(initialProjects);
  const [activities, setActivities] = useState(initialActivities);
  const [achievements, setAchievements] = useState(initialAchievements);
  const [alumni, setAlumni] = useState(initialAlumni);
  const [partners, setPartners] = useState(initialPartners);
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [businessUnits, setBusinessUnits] = useState(initialBusinessUnits);
  const [messages, setMessages] = useState<ContactMessage[]>(DEFAULT_MESSAGES);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(Boolean(getAdminToken()));
  const [loaded, setLoaded] = useState(false);

  const sync = (collection: string, data: unknown) => {
    api.saveCollection(collection, data).catch(error => {
      console.error(`[TEI] Gagal menyimpan ${collection}:`, error);
      if (error?.status === 401) {
        clearAdminToken();
        setIsAdminLoggedIn(false);
      }
    });
  };

  useEffect(() => {
    let alive = true;
    api.bootstrap()
      .then(({ collections, messages: remoteMessages }) => {
        if (!alive) return;
        const c = collections || {};
        if (c.departmentInfo) setDepartmentInfo(c.departmentInfo);
        if (c.headSpeech) setHeadSpeech(c.headSpeech);
        if (Array.isArray(c.orgMembers)) setOrgMembers(c.orgMembers);
        if (Array.isArray(c.teachers)) setTeachers(c.teachers);
        if (Array.isArray(c.facilities)) setFacilities(c.facilities);
        if (Array.isArray(c.projects)) setProjects(c.projects);
        if (Array.isArray(c.activities)) setActivities(c.activities);
        if (Array.isArray(c.achievements)) setAchievements(c.achievements);
        if (Array.isArray(c.alumni)) setAlumni(c.alumni);
        if (Array.isArray(c.partners)) setPartners(c.partners);
        if (Array.isArray(c.announcements)) setAnnouncements(c.announcements);
        if (Array.isArray(c.businessUnits)) setBusinessUnits(c.businessUnits);
        if (Array.isArray(remoteMessages)) setMessages(remoteMessages);
      })
      .catch(error => console.error('[TEI] Bootstrap gagal:', error))
      .finally(() => alive && setLoaded(true));
    return () => { alive = false; };
  }, []);

  const updateDepartmentInfo = (info: DepartmentInfo) => { setDepartmentInfo(info); sync('departmentInfo', info); };
  const updateHeroPhoto = (imageUrl: string, title?: string, tagline?: string, subtitle?: string) => {
    setDepartmentInfo(prev => {
      const next = { ...prev, heroImageUrl: imageUrl, ...(title !== undefined ? { heroTitle: title } : {}), ...(tagline !== undefined ? { heroTagline: tagline } : {}), ...(subtitle !== undefined ? { heroSubtitle: subtitle } : {}) };
      sync('departmentInfo', next); return next;
    });
  };
  const updateSpotlightPhoto = (key: 'roboticsChampionshipUrl' | 'contingentJatimUrl', url: string) => {
    setDepartmentInfo(prev => {
      const next = { ...prev, spotlightPhotos: { ...(prev.spotlightPhotos || {}), [key]: url } };
      sync('departmentInfo', next); return next;
    });
  };
  const updateSpotlightMentors = (key: 'roboticsMentors' | 'contingentMentors', mentors: string[]) => {
    setDepartmentInfo(prev => { const next = { ...prev, spotlightPhotos: { ...(prev.spotlightPhotos || {}), [key]: mentors } }; sync('departmentInfo', next); return next; });
  };
  const updateSpotlightMembers = (key: 'roboticsMembers' | 'contingentMembers', members: string[]) => {
    setDepartmentInfo(prev => { const next = { ...prev, spotlightPhotos: { ...(prev.spotlightPhotos || {}), [key]: members } }; sync('departmentInfo', next); return next; });
  };
  const addSpotlightPhoto = (photo: Omit<SpotlightGalleryPhoto, 'id'>) => {
    setDepartmentInfo(prev => {
      const gallery = [...(prev.spotlightPhotos?.gallery || defaultSpotlightGallery), { ...photo, id: `spot-${Date.now()}` }];
      const next = { ...prev, spotlightPhotos: { ...(prev.spotlightPhotos || {}), gallery } }; sync('departmentInfo', next); return next;
    });
  };
  const addMultipleSpotlightPhotos = (photos: Array<{ title: string; photoUrl: string; badge?: string; location?: string; description?: string }>) => {
    setDepartmentInfo(prev => {
      const current = prev.spotlightPhotos?.gallery || defaultSpotlightGallery;
      const added = photos.map((p, i) => ({ id: `spot-${Date.now()}-${i}`, title: p.title, badge: p.badge || 'DOKUMENTASI PRESTASI', location: p.location || 'SMKN 1 Jabon', description: p.description || p.title, photoUrl: p.photoUrl }));
      const next = { ...prev, spotlightPhotos: { ...(prev.spotlightPhotos || {}), gallery: [...current, ...added] } }; sync('departmentInfo', next); return next;
    });
  };
  const updateSpotlightGalleryPhoto = (id: string, updated: Partial<SpotlightGalleryPhoto>) => {
    setDepartmentInfo(prev => {
      const gallery = (prev.spotlightPhotos?.gallery || defaultSpotlightGallery).map(item => item.id === id ? { ...item, ...updated } : item);
      const next = { ...prev, spotlightPhotos: { ...(prev.spotlightPhotos || {}), gallery } }; sync('departmentInfo', next); return next;
    });
  };
  const deleteSpotlightGalleryPhoto = (id: string) => {
    setDepartmentInfo(prev => {
      const gallery = (prev.spotlightPhotos?.gallery || defaultSpotlightGallery).filter(item => item.id !== id);
      const next = { ...prev, spotlightPhotos: { ...(prev.spotlightPhotos || {}), gallery } }; sync('departmentInfo', next); return next;
    });
  };
  const resetSpotlightGallery = () => {
    setDepartmentInfo(prev => { const next = { ...prev, spotlightPhotos: { ...(prev.spotlightPhotos || {}), gallery: defaultSpotlightGallery } }; sync('departmentInfo', next); return next; });
  };

  const updateHeadSpeech = (info: Partial<HeadSpeechInfo>) => { setHeadSpeech(prev => { const next = { ...prev, ...info }; sync('headSpeech', next); return next; }); };
  const resetHeadSpeech = () => { setHeadSpeech(defaultHeadSpeech); sync('headSpeech', defaultHeadSpeech); };
  const addOrgMember = (m: Omit<OrgStructureMember,'id'>) => setOrgMembers(prev => { const next=[{...m,id:`org-${Date.now()}`},...prev]; sync('orgMembers',next); return next; });
  const updateOrgMember = (id:string,m:Partial<OrgStructureMember>) => setOrgMembers(prev => {const next=prev.map(x=>x.id===id?{...x,...m}:x);sync('orgMembers',next);return next;});
  const deleteOrgMember = (id:string) => setOrgMembers(prev => {const next=prev.filter(x=>x.id!==id);sync('orgMembers',next);return next;});
  const resetOrgMembers = () => {setOrgMembers(defaultOrgStructure);sync('orgMembers',defaultOrgStructure);};

  const addTeacher = (x:Omit<Teacher,'id'>) => setTeachers(prev=>{const next=[{...x,id:`g-${Date.now()}`},...prev];sync('teachers',next);return next;});
  const updateTeacher = (id:string,x:Partial<Teacher>) => setTeachers(prev=>{const next=prev.map(a=>a.id===id?{...a,...x}:a);sync('teachers',next);return next;});
  const deleteTeacher = (id:string) => setTeachers(prev=>{const next=prev.filter(a=>a.id!==id);sync('teachers',next);return next;});

  const addFacility = (x:Omit<Facility,'id'>) => setFacilities(prev=>{const next=[{...x,id:`fac-${Date.now()}`},...prev];sync('facilities',next);return next;});
  const updateFacility = (id:string,x:Partial<Facility>) => setFacilities(prev=>{const next=prev.map(a=>a.id===id?{...a,...x}:a);sync('facilities',next);return next;});
  const updateFacilityPhoto = (id:string,imageUrl:string) => updateFacility(id,{imageUrl});
  const deleteFacility = (id:string) => setFacilities(prev=>{const next=prev.filter(a=>a.id!==id);sync('facilities',next);return next;});

  const addProject = (x:Omit<StudentProject,'id'>) => setProjects(prev=>{const next=[{...x,id:`proj-${Date.now()}`},...prev];sync('projects',next);return next;});
  const updateProject = (id:string,x:Partial<StudentProject>) => setProjects(prev=>{const next=prev.map(a=>a.id===id?{...a,...x}:a);sync('projects',next);return next;});
  const deleteProject = (id:string) => setProjects(prev=>{const next=prev.filter(a=>a.id!==id);sync('projects',next);return next;});

  const addActivity = (x:Omit<ActivityGallery,'id'>) => setActivities(prev=>{const next=[{...x,id:`act-${Date.now()}`},...prev];sync('activities',next);return next;});
  const updateActivity = (id:string,x:Partial<ActivityGallery>) => setActivities(prev=>{const next=prev.map(a=>a.id===id?{...a,...x}:a);sync('activities',next);return next;});
  const deleteActivity = (id:string) => setActivities(prev=>{const next=prev.filter(a=>a.id!==id);sync('activities',next);return next;});

  const addAchievement = (x:Omit<Achievement,'id'>) => setAchievements(prev=>{const next=[{...x,id:`ach-${Date.now()}`},...prev];sync('achievements',next);return next;});
  const updateAchievement = (id:string,x:Partial<Achievement>) => setAchievements(prev=>{const next=prev.map(a=>a.id===id?{...a,...x}:a);sync('achievements',next);return next;});
  const updateAchievementPhoto = (id:string,imageUrl:string) => updateAchievement(id,{imageUrl});
  const deleteAchievement = (id:string) => setAchievements(prev=>{const next=prev.filter(a=>a.id!==id);sync('achievements',next);return next;});
  const resetAchievementsToDefault = () => {setAchievements(initialAchievements);sync('achievements',initialAchievements);};

  const addAlumni = (x:Omit<Alumni,'id'>) => setAlumni(prev=>{const next=[{...x,id:`alm-${Date.now()}`},...prev];sync('alumni',next);return next;});
  const updateAlumni = (id:string,x:Partial<Alumni>) => setAlumni(prev=>{const next=prev.map(a=>a.id===id?{...a,...x}:a);sync('alumni',next);return next;});
  const deleteAlumni = (id:string) => setAlumni(prev=>{const next=prev.filter(a=>a.id!==id);sync('alumni',next);return next;});

  const addPartner = (x:Omit<PartnerCompany,'id'>) => setPartners(prev=>{const next=[{...x,id:`prt-${Date.now()}`},...prev];sync('partners',next);return next;});
  const updatePartner = (id:string,x:Partial<PartnerCompany>) => setPartners(prev=>{const next=prev.map(a=>a.id===id?{...a,...x}:a);sync('partners',next);return next;});
  const deletePartner = (id:string) => setPartners(prev=>{const next=prev.filter(a=>a.id!==id);sync('partners',next);return next;});

  const addAnnouncement = (x:Omit<Announcement,'id'>) => setAnnouncements(prev=>{const next=[{...x,id:`ann-${Date.now()}`},...prev];sync('announcements',next);return next;});
  const updateAnnouncement = (id:string,x:Partial<Announcement>) => setAnnouncements(prev=>{const next=prev.map(a=>a.id===id?{...a,...x}:a);sync('announcements',next);return next;});
  const deleteAnnouncement = (id:string) => setAnnouncements(prev=>{const next=prev.filter(a=>a.id!==id);sync('announcements',next);return next;});

  const addBusinessUnit = (x:Omit<BusinessUnit,'id'>) => setBusinessUnits(prev=>{const next=[{...x,id:`w-${Date.now()}`},...prev];sync('businessUnits',next);return next;});
  const updateBusinessUnit = (id:string,x:Partial<BusinessUnit>) => setBusinessUnits(prev=>{const next=prev.map(a=>a.id===id?{...a,...x}:a);sync('businessUnits',next);return next;});
  const deleteBusinessUnit = (id:string) => setBusinessUnits(prev=>{const next=prev.filter(a=>a.id!==id);sync('businessUnits',next);return next;});

  const addMessage = (x:Omit<ContactMessage,'id'|'createdAt'|'status'>) => {
    api.addMessage(x).then(remote => setMessages(prev => [remote as ContactMessage, ...prev])).catch(error => console.error('[TEI] Gagal mengirim pesan:',error));
  };
  const toggleMessageStatus = (id:string) => {
    setMessages(prev => {
      const current=prev.find(m=>m.id===id); if(!current) return prev;
      const status=current.status==='belum_dibaca'?'sudah_dibalas':'belum_dibaca';
      const next=prev.map(m=>m.id===id?{...m,status}:m);
      api.updateMessageStatus(id,status).catch(error=>console.error('[TEI] Gagal update status pesan:',error));
      return next;
    });
  };
  const deleteMessage = (id:string) => {
    setMessages(prev=>prev.filter(m=>m.id!==id));
    api.deleteMessage(id).catch(error=>console.error('[TEI] Gagal hapus pesan:',error));
  };

  const loginAdmin = async (username: string, password: string) => {
    try {
      await api.login(username, password);
      setIsAdminLoggedIn(true);

      // Autentikasi berhasil harus langsung membuat akses admin aktif.
      // Migrasi dan seeding merupakan proses lanjutan dan tidak boleh
      // mengubah hasil login yang sudah terbukti dengan token valid.
      const initializeData = async () => {
        await api.migrateLegacy();
        await api.seed({ departmentInfo, headSpeech, orgMembers, teachers, facilities, projects, activities, achievements, alumni, partners, announcements, businessUnits });
        const boot = await api.bootstrap();
        const c=boot.collections || {};
        if(c.departmentInfo) setDepartmentInfo(c.departmentInfo);
        if(c.headSpeech) setHeadSpeech(c.headSpeech);
        if(Array.isArray(c.orgMembers)) setOrgMembers(c.orgMembers);
        if(Array.isArray(c.teachers)) setTeachers(c.teachers);
        if(Array.isArray(c.facilities)) setFacilities(c.facilities);
        if(Array.isArray(c.projects)) setProjects(c.projects);
        if(Array.isArray(c.activities)) setActivities(c.activities);
        if(Array.isArray(c.achievements)) setAchievements(c.achievements);
        if(Array.isArray(c.alumni)) setAlumni(c.alumni);
        if(Array.isArray(c.partners)) setPartners(c.partners);
        if(Array.isArray(c.announcements)) setAnnouncements(c.announcements);
        if(Array.isArray(c.businessUnits)) setBusinessUnits(c.businessUnits);
      };

      initializeData().catch(error => {
        console.error('[TEI] Inisialisasi data setelah login gagal:', error);
      });
      return true;
    } catch (error) {
      console.error('[TEI] Autentikasi gagal:', error);
      clearAdminToken();
      setIsAdminLoggedIn(false);
      return false;
    }
  };
  const logoutAdmin = () => { clearAdminToken(); setIsAdminLoggedIn(false); };

  const resetToDefaultData = () => {
    if (!isAdminLoggedIn) return;
    setDepartmentInfo(initialDepartmentInfo); sync('departmentInfo',initialDepartmentInfo);
    setHeadSpeech(defaultHeadSpeech); sync('headSpeech',defaultHeadSpeech);
    setOrgMembers(defaultOrgStructure); sync('orgMembers',defaultOrgStructure);
    setTeachers(initialTeachers); sync('teachers',initialTeachers);
    setFacilities(initialFacilities); sync('facilities',initialFacilities);
    setProjects(initialProjects); sync('projects',initialProjects);
    setActivities(initialActivities); sync('activities',initialActivities);
    setAchievements(initialAchievements); sync('achievements',initialAchievements);
    setAlumni(initialAlumni); sync('alumni',initialAlumni);
    setPartners(initialPartners); sync('partners',initialPartners);
    setAnnouncements(initialAnnouncements); sync('announcements',initialAnnouncements);
    setBusinessUnits(initialBusinessUnits); sync('businessUnits',initialBusinessUnits);
  };

  const exportDataJSON = () => {
    const data={departmentInfo,headSpeech,orgMembers,teachers,facilities,projects,activities,achievements,alumni,partners,announcements,businessUnits};
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=`backup_data_tei_smkn1jabon_${new Date().toISOString().slice(0,10)}.json`; a.click(); URL.revokeObjectURL(url);
  };

  const importDataJSON = (jsonStr:string) => {
    if(!isAdminLoggedIn) return false;
    try {
      const p=JSON.parse(jsonStr);
      const map:any={departmentInfo:p.departmentInfo,headSpeech:p.headSpeech,orgMembers:p.orgMembers,teachers:p.teachers,facilities:p.facilities,projects:p.projects,activities:p.activities,achievements:p.achievements,alumni:p.alumni,partners:p.partners,announcements:p.announcements,businessUnits:p.businessUnits};
      for(const [key,value] of Object.entries(map)) if(value!==undefined){sync(key,value); if(key==='departmentInfo')setDepartmentInfo(value as DepartmentInfo); if(key==='headSpeech')setHeadSpeech(value as HeadSpeechInfo); if(key==='orgMembers')setOrgMembers(value as OrgStructureMember[]); if(key==='teachers')setTeachers(value as Teacher[]); if(key==='facilities')setFacilities(value as Facility[]); if(key==='projects')setProjects(value as StudentProject[]); if(key==='activities')setActivities(value as ActivityGallery[]); if(key==='achievements')setAchievements(value as Achievement[]); if(key==='alumni')setAlumni(value as Alumni[]); if(key==='partners')setPartners(value as PartnerCompany[]); if(key==='announcements')setAnnouncements(value as Announcement[]); if(key==='businessUnits')setBusinessUnits(value as BusinessUnit[]);}
      return true;
    } catch { return false; }
  };

  const value = useMemo(() => ({
    departmentInfo,updateDepartmentInfo,updateHeroPhoto,headSpeech,updateHeadSpeech,resetHeadSpeech,
    orgMembers,addOrgMember,updateOrgMember,deleteOrgMember,resetOrgMembers,teachers,addTeacher,updateTeacher,deleteTeacher,
    facilities,addFacility,updateFacility,updateFacilityPhoto,deleteFacility,projects,addProject,updateProject,deleteProject,
    activities,addActivity,updateActivity,deleteActivity,achievements,addAchievement,updateAchievement,updateAchievementPhoto,deleteAchievement,resetAchievementsToDefault,
    alumni,addAlumni,updateAlumni,deleteAlumni,partners,addPartner,updatePartner,deletePartner,announcements,addAnnouncement,updateAnnouncement,deleteAnnouncement,
    businessUnits,addBusinessUnit,updateBusinessUnit,deleteBusinessUnit,messages,addMessage,toggleMessageStatus,deleteMessage,
    isAdminLoggedIn,loginAdmin,logoutAdmin,resetToDefaultData,exportDataJSON,importDataJSON,updateSpotlightPhoto,updateSpotlightMentors,updateSpotlightMembers,
    addSpotlightPhoto,addMultipleSpotlightPhotos,updateSpotlightGalleryPhoto,deleteSpotlightGalleryPhoto,resetSpotlightGallery
  }), [departmentInfo,headSpeech,orgMembers,teachers,facilities,projects,activities,achievements,alumni,partners,announcements,businessUnits,messages,isAdminLoggedIn,loaded]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const context=useContext(DataContext);
  if(!context) throw new Error('useData must be used within a DataProvider');
  return context;
};

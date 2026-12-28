/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DataProvider, useData } from './context/DataContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AdminLoginModal } from './components/AdminLoginModal';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { TeachersPage } from './pages/TeachersPage';
import { GalleryPortfolioPage } from './pages/GalleryPortfolioPage';
import { AchievementsAlumniPage } from './pages/AchievementsAlumniPage';
import { ContactPage } from './pages/ContactPage';
import { BusinessUnitsPage } from './pages/BusinessUnitsPage';
import { AdminPage } from './pages/AdminPage';
import { BellRing, Sparkles, ChevronRight, Lock } from 'lucide-react';

function AppContent() {
  const [activeTab, setActiveTab] = useState<string>('beranda');
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [adminInitialTab, setAdminInitialTab] = useState<'guru' | 'usaha' | 'berita' | 'fasilitas' | 'karya' | 'prestasi' | 'mitra' | 'pesan' | 'pengaturan'>('guru');
  const [adminTargetUnitId, setAdminTargetUnitId] = useState<string | null>(null);
  const [adminTargetAchId, setAdminTargetAchId] = useState<string | null>(null);
  const { announcements, isAdminLoggedIn, logoutAdmin } = useData();

  // Top highlight announcement
  const topAnnouncement = announcements.find(a => a.pinned) || announcements[0];

  const handleAdminLoginSuccess = () => {
    setActiveTab('admin');
  };

  const handleEditUnitAdmin = (unitId?: string) => {
    setAdminInitialTab('usaha');
    setAdminTargetUnitId(unitId || null);
    setActiveTab('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEditAchAdmin = (achId?: string) => {
    setAdminInitialTab('prestasi');
    setAdminTargetAchId(achId || null);
    setActiveTab('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-800 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950">
      
      {/* Top Running Notification Banner */}
      {topAnnouncement && (
        <div className="bg-gradient-to-r from-blue-900 via-indigo-950 to-blue-900 text-white text-xs py-2 px-4 border-b border-blue-800/80">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2 truncate">
              <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] uppercase tracking-wider shrink-0 animate-pulse">
                INFO TEI
              </span>
              <span className="font-semibold text-slate-200 truncate">
                {topAnnouncement.title}
              </span>
            </div>
            <button
              onClick={() => {
                setActiveTab('beranda');
                window.scrollTo({ top: 900, behavior: 'smooth' });
              }}
              className="text-amber-300 hover:text-amber-200 font-bold text-[11px] flex items-center gap-1 shrink-0 transition"
            >
              <span>Baca Info</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {/* Main Header & Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'admin') {
            setAdminTargetUnitId(null);
            setAdminTargetAchId(null);
          }
        }} 
        openAdminModal={() => setIsAdminModalOpen(true)} 
      />

      {/* Main Dynamic View Content */}
      <main className="flex-1">
        {activeTab === 'beranda' && <HomePage setActiveTab={setActiveTab} />}
        {activeTab === 'profil' && <ProfilePage />}
        {activeTab === 'usaha' && (
          <BusinessUnitsPage 
            onEditUnitAdmin={handleEditUnitAdmin} 
          />
        )}
        {activeTab === 'fasilitas' && <FacilitiesPage />}
        {activeTab === 'guru' && <TeachersPage />}
        {activeTab === 'galeri' && <GalleryPortfolioPage />}
        {activeTab === 'prestasi' && (
          <AchievementsAlumniPage 
            onEditAchAdmin={handleEditAchAdmin} 
          />
        )}
        {activeTab === 'kontak' && <ContactPage />}
        {activeTab === 'admin' && (
          isAdminLoggedIn ? (
            <AdminPage 
              onLogout={() => {
                logoutAdmin();
                setActiveTab('beranda');
              }}
              initialTab={adminInitialTab}
              targetEditUnitId={adminTargetUnitId}
              targetEditAchId={adminTargetAchId}
            />
          ) : (
            <div className="max-w-md mx-auto py-24 px-4 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto shadow-sm">
                <Lock className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Akses Terbatas Pengurus</h2>
              <p className="text-xs text-slate-600">
                Silakan masuk menggunakan PIN / kata sandi pengurus jurusan untuk mengedit data.
              </p>
              <button
                onClick={() => setIsAdminModalOpen(true)}
                className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs shadow transition"
              >
                Buka Formulir Login
              </button>
            </div>
          )
        )}
      </main>

      {/* Footer */}
      <Footer 
        setActiveTab={setActiveTab} 
        openAdminModal={() => setIsAdminModalOpen(true)} 
      />

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onSuccess={handleAdminLoginSuccess}
      />

    </div>
  );
}

export default function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}

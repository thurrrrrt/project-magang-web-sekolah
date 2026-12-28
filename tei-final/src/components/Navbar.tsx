import React, { useState } from 'react';
import { SchoolLogo } from './SchoolLogo';
import { useData } from '../context/DataContext';
import { 
  Home, 
  BookOpen, 
  Cpu, 
  Users, 
  FolderKanban, 
  Trophy, 
  PhoneCall, 
  X, 
  LogOut,
  SlidersHorizontal,
  ShoppingBag
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openAdminModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, openAdminModal }) => {
  const { isAdminLoggedIn, logoutAdmin } = useData();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'beranda', label: 'Beranda', icon: Home },
    { id: 'profil', label: 'Profil Jurusan', icon: BookOpen },
    { id: 'usaha', label: 'Wirausaha TEI', icon: ShoppingBag },
    { id: 'fasilitas', label: 'Fasilitas & Lab', icon: Cpu },
    { id: 'guru', label: 'Tenaga Pendidik', icon: Users },
    { id: 'galeri', label: 'Galeri & Portofolio', icon: FolderKanban },
    { id: 'prestasi', label: 'Prestasi & Alumni', icon: Trophy },
    { id: 'kontak', label: 'Kontak', icon: PhoneCall },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#faf9f6] border-b border-[#e7e5e4] shadow-sm">
      {/* Exact Top Navy Dark Accent Stripe (As seen in school reference header) */}
      <div className="h-1.5 w-full bg-[#1b263b]"></div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-22">
          
          {/* Official Brand Logo and Department Title */}
          <button 
            onClick={() => handleNavClick('beranda')}
            className="flex items-center text-left focus:outline-none group py-2"
            id="brand-logo-button"
            aria-label="Beranda Teknik Elektronika Industri SMKN 1 Jabon"
          >
            <SchoolLogo size="lg" subtitleText="TEKNIK ELEKTRONIKA INDUSTRI" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase transition-all ${
                    isActive
                      ? 'bg-[#1b263b] text-white shadow-sm font-bold'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/60'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Admin Portal Button (Only when logged in) */}
            {isAdminLoggedIn && (
              <div className="flex items-center gap-1.5 ml-2 pl-2 border-l border-slate-300">
                <button
                  id="admin-dashboard-btn"
                  onClick={() => handleNavClick('admin')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'admin'
                      ? 'bg-amber-500 text-slate-950 shadow'
                      : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Panel Admin</span>
                </button>
                <button
                  id="admin-logout-btn"
                  onClick={logoutAdmin}
                  title="Keluar Admin"
                  className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </nav>

          {/* Clean Boxed Square Menu Button (Exact match with reference image) */}
          <div className="flex items-center gap-2">
            {/* Quick Admin Indicator on small screens */}
            {isAdminLoggedIn && (
              <button
                onClick={() => handleNavClick('admin')}
                className="xl:hidden px-2.5 py-1.5 rounded bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1 shadow-2xs"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            )}

            {/* Iconic Square Menu Box */}
            <button
              id="menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-md bg-white hover:bg-slate-50 border border-slate-300 shadow-2xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 transition"
              aria-label="Toggle navigation menu"
              title="Menu Navigasi"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-slate-800" />
              ) : (
                <div className="w-5 h-5 flex flex-col justify-center gap-1">
                  <span className="w-full h-0.5 bg-slate-800 rounded-full"></span>
                  <span className="w-full h-0.5 bg-slate-800 rounded-full"></span>
                  <span className="w-full h-0.5 bg-slate-800 rounded-full"></span>
                </div>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Drawer / Dropdown Navigation (Works across all screen sizes for seamless exploration) */}
      {mobileMenuOpen && (
        <div className="bg-white border-t border-slate-200 px-4 sm:px-8 py-5 space-y-2 shadow-xl animate-fadeIn">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-wide uppercase transition text-left ${
                    isActive
                      ? 'bg-[#1b263b] text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 mt-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-slate-500 font-medium">
              Portal Jurusan Teknik Elektronika Industri · SMKN 1 Jabon
            </div>

            {isAdminLoggedIn && (
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => handleNavClick('admin')}
                  className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Kelola Data di Panel Admin</span>
                </button>
                <button
                  onClick={() => {
                    logoutAdmin();
                    setMobileMenuOpen(false);
                  }}
                  className="p-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 text-xs"
                  title="Keluar"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

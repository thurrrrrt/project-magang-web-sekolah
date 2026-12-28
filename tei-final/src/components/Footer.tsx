import React from 'react';
import { SchoolLogo } from './SchoolLogo';
import { FooterPartners } from './FooterPartners';
import { useData } from '../context/DataContext';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Youtube, 
  Award, 
  ExternalLink,
  ShieldCheck,
  Cpu,
  Clock,
  Lock,
  MessageCircle
} from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  openAdminModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, openAdminModal }) => {
  const { departmentInfo, isAdminLoggedIn } = useData();

  const handleNav = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const fullAddress = `${departmentInfo.contact.address}, ${departmentInfo.contact.city}, ${departmentInfo.contact.province} ${departmentInfo.contact.postalCode}`.replace(/\s+/g, ' ').trim();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

  const cleanWaNumber = (departmentInfo.contact.whatsapp || '0812-3456-7890').replace(/\D/g, '').replace(/^0/, '62');
  const waUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent('Halo Admin TEI SMKN 1 Jabon, saya ingin bertanya seputar jurusan Teknik Elektronika Industri.')}`;

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      {/* Top Pre-Footer Partners Preview with Full CRUD */}
      <FooterPartners openAdminModal={openAdminModal} />

      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: School Info */}
          <div className="space-y-4">
            <SchoolLogo size="sm" textColor="text-white" />
            <p className="text-xs leading-relaxed text-slate-400">
              Program Keahlian Teknik Elektronika Industri (TEI) SMK Negeri 1 Jabon menyiapkan teknisi unggul, terampil dalam pemrograman PLC, sistem pneumatik, IoT, serta instrumentasi otomatisasi manufaktur.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-950/80 border border-blue-700/60 text-blue-300 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                Akreditasi A (Unggul)
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-950/60 border border-amber-700/60 text-amber-300 text-xs font-semibold">
                <Award className="w-3.5 h-3.5" />
                SMK Pusat Keunggulan
              </span>
            </div>
          </div>

          {/* Column 2: Navigasi Cepat */}
          <div>
            <h4 className="text-sm font-bold text-white tracking-wider uppercase mb-4 border-l-2 border-amber-400 pl-2">
              Halaman Jurusan
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNav('beranda')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span>› Beranda Utama</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('profil')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span>› Visi, Misi & Struktur Organisasi</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('fasilitas')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span>› Fasilitas Bengkel & Sarana Lab</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('guru')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span>› Profil Tenaga Pendidik (Guru Produktif)</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('galeri')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span>› Galeri Karya Siswa & PKL</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('prestasi')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span>› Prestasi LKS & Rekam Jejak Alumni</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('kontak')} className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span>› Kontak & Pengaduan Jurusan</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Kompetensi Keahlian */}
          <div>
            <h4 className="text-sm font-bold text-white tracking-wider uppercase mb-4 border-l-2 border-cyan-400 pl-2">
              Kompetensi Kejuruan
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>PLC Programming (Siemens & Omron)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>SCADA & HMI Industrial Touchscreen</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>Elektropneumatik & Hidrolik Festo</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>Internet of Things (IoT) & Smart Factory</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>Desain PCB Multi-layer CAD Altium</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>Robotika Industri & Mobile Robot</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Kontak & Media Sosial */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase mb-4 border-l-2 border-emerald-400 pl-2">
              Hubungi Kami
            </h4>

            {/* Alamat -> Klik langsung membuka Google Maps */}
            <a 
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-xs text-slate-300 hover:text-amber-400 transition group cursor-pointer"
              title="Klik untuk membuka lokasi di Google Maps"
            >
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <span className="leading-relaxed group-hover:underline">
                {fullAddress}
              </span>
            </a>

            {/* Telepon / WA -> Klik langsung menuju WhatsApp */}
            <a 
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-xs text-slate-300 hover:text-emerald-400 transition group cursor-pointer"
              title="Klik untuk chat WhatsApp resmi TEI"
            >
              <Phone className="w-4 h-4 text-cyan-400 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="group-hover:underline">
                {departmentInfo.contact.phone} / WA: <strong className="text-emerald-400 font-semibold">{departmentInfo.contact.whatsapp}</strong>
              </span>
            </a>

            {/* Email -> Klik untuk kirim Email */}
            <a 
              href={`mailto:${departmentInfo.contact.email}`}
              className="flex items-center gap-2.5 text-xs text-slate-300 hover:text-cyan-400 transition group cursor-pointer"
              title="Kirim email ke jurusan"
            >
              <Mail className="w-4 h-4 text-emerald-400 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="group-hover:underline">{departmentInfo.contact.email}</span>
            </a>

            {/* Jam Operasional */}
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <Clock className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{departmentInfo.contact.workshopHours}</span>
            </div>

            {/* Social Icons & Direct Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <a 
                href={`https://instagram.com/${departmentInfo.contact.instagram.replace('@','')}`}
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-pink-600 text-slate-300 hover:text-white flex items-center justify-center transition"
                title="Instagram Jurusan"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white flex items-center justify-center transition"
                title="YouTube Jurusan"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a 
                href={waUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 transition shadow"
                title="Chat WhatsApp Sekarang"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <button 
                onClick={() => handleNav('kontak')}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1 transition"
              >
                <span>Kirim Pesan</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright & Admin portal trigger */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500 text-center sm:text-left">
            © {new Date().getFullYear()} Teknik Elektronika Industri — <strong>SMK Negeri 1 Jabon</strong>. Hak Cipta Dilindungi.
          </p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Sidoarjo, Jawa Timur</span>
            <span>·</span>
            {isAdminLoggedIn ? (
              <button 
                onClick={() => handleNav('admin')}
                className="text-amber-400 hover:underline font-semibold flex items-center gap-1"
              >
                <Lock className="w-3 h-3" />
                <span>Dashboard Admin Aktif</span>
              </button>
            ) : (
              <button 
                onClick={openAdminModal}
                className="text-slate-400 hover:text-amber-400 transition flex items-center gap-1"
              >
                <Lock className="w-3 h-3" />
                <span>Login Pengurus Web</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

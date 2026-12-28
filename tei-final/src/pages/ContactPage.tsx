import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { 
  PhoneCall, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Youtube, 
  Clock, 
  Send, 
  CheckCircle2, 
  MessageSquare,
  Building2,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { departmentInfo, addMessage } = useData();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<'Pertanyaan Jurusan' | 'Kerjasama Industri' | 'Info PKL' | 'Legalitas Ijazah' | 'Lainnya'>('Pertanyaan Jurusan');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) return;

    addMessage({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      category,
      message: message.trim()
    });

    setIsSuccess(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-800/80 text-blue-200 text-xs font-semibold">
            <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
            <span>Pusat Informasi & Pelayanan Jurusan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Kontak & Pengurus Jurusan TEI
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Silakan hubungi pengurus program keahlian untuk informasi penerimaan siswa baru, kemitraan DUDIKA, tawaran PKL/magang, atau konsultasi teknologi otomasi.
          </p>
        </div>
      </div>

      {/* Main Grid: Contact Info & Interactive Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Direct Contacts & Socials */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">
              Informasi Kontak Resmi
            </h2>

            <div className="space-y-4 text-xs sm:text-sm">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Panggreh%2C+Kec.+Jabon%2C+Kabupaten+Sidoarjo%2C+Jawa+Timur+61276"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-3 -m-3 rounded-2xl hover:bg-amber-50/70 transition group cursor-pointer"
                title="Buka Lokasi di Google Maps"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-slate-900 group-hover:text-amber-700 transition">Alamat Sekolah & Bengkel</h4>
                    <ExternalLink className="w-3 h-3 text-amber-600 opacity-70 group-hover:opacity-100" />
                  </div>
                  <p className="text-slate-600 mt-0.5 leading-relaxed text-xs">
                    {departmentInfo.contact.address}, {departmentInfo.contact.city}, {departmentInfo.contact.province} {departmentInfo.contact.postalCode}
                  </p>
                  <span className="inline-block mt-1 text-[11px] font-semibold text-amber-600 underline">
                    Buka di Google Maps →
                  </span>
                </div>
              </a>

              <a 
                href={`https://wa.me/${(departmentInfo.contact.whatsapp || '0812-3456-7890').replace(/\D/g, '').replace(/^0/, '62')}?text=${encodeURIComponent('Halo Admin TEI SMKN 1 Jabon, saya ingin bertanya seputar jurusan Teknik Elektronika Industri.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-3 -m-3 rounded-2xl hover:bg-emerald-50/70 transition group cursor-pointer"
                title="Chat WhatsApp Resmi"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-slate-900 group-hover:text-emerald-700 transition">Telepon & WhatsApp Pengurus</h4>
                    <ExternalLink className="w-3 h-3 text-emerald-600 opacity-70 group-hover:opacity-100" />
                  </div>
                  <p className="text-slate-600 mt-0.5 text-xs">Telp: {departmentInfo.contact.phone}</p>
                  <p className="text-emerald-700 font-bold text-xs mt-0.5">
                    WA: {departmentInfo.contact.whatsapp} <span className="font-semibold text-emerald-600 underline ml-1">(Klik Chat WhatsApp →)</span>
                  </p>
                </div>
              </a>

              <a 
                href={`mailto:${departmentInfo.contact.email}`}
                className="flex items-start gap-3 p-3 -m-3 rounded-2xl hover:bg-emerald-50/70 transition group cursor-pointer"
                title="Kirim Email ke Jurusan"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-slate-900 group-hover:text-emerald-700 transition">Email Jurusan</h4>
                    <ExternalLink className="w-3 h-3 text-emerald-600 opacity-70 group-hover:opacity-100" />
                  </div>
                  <p className="text-slate-600 mt-0.5 text-xs">{departmentInfo.contact.email}</p>
                </div>
              </a>

              <div className="flex items-start gap-3 p-3 -m-3 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Jam Operasional Bengkel</h4>
                  <p className="text-slate-600 mt-0.5 text-xs font-semibold text-rose-700">{departmentInfo.contact.workshopHours}</p>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Media Sosial Khusus Jurusan
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <a
                  href={`https://instagram.com/${departmentInfo.contact.instagram.replace('@','')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-pink-50 text-pink-700 border border-pink-200 hover:bg-pink-100 transition font-semibold"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram TEI</span>
                </a>

                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 transition font-semibold"
                >
                  <Youtube className="w-4 h-4" />
                  <span>YouTube Channel</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Notice Badge */}
          <div className="p-6 rounded-3xl bg-blue-900 text-white space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              Layanan Cepat Tanggap
            </span>
            <p className="text-xs text-blue-100 leading-relaxed">
              Pengurus lab merespons surat resmi penawaran magang PKL dan rekrutmen industri dalam 1x24 jam hari kerja.
            </p>
          </div>
        </div>

        {/* Right Column: Contact Message Form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-bold text-blue-800 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                Formulir Komunikasi
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
                Kirim Pesan ke Pengurus Jurusan
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Pesan akan langsung masuk ke database pengurus jurusan dan admin laboratorium.
              </p>
            </div>

            {isSuccess && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Pesan Anda telah berhasil dikirim ke Pengurus Jurusan TEI SMKN 1 Jabon. Kami akan segera menghubungi Anda melalui email / WhatsApp.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nama Lengkap / Instansi <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Ir. Hendra Setiawan"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Kategori Pesan <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none transition"
                  >
                    <option value="Pertanyaan Jurusan">Pertanyaan Informasi Jurusan</option>
                    <option value="Kerjasama Industri">Kerjasama DUDI & Kunjungan</option>
                    <option value="Info PKL">Penawaran Kuota PKL / Magang</option>
                    <option value="Legalitas Ijazah">Verifikasi Alumni / Legalitas</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Alamat Email Aktif <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nomor WhatsApp / HP <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="081234567890"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Isi Pesan / Pertanyaan Detail <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan pesan Anda secara jelas..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none transition"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs flex items-center gap-2 shadow-sm transition"
                >
                  <Send className="w-4 h-4 text-amber-300" />
                  <span>Kirim Pesan Sekarang</span>
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>

      {/* Embedded Location Map & Transportation Guide */}
      <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Lokasi SMK Negeri 1 Jabon</h3>
              <p className="text-xs text-slate-500">Panggreh, Kec. Jabon, Kabupaten Sidoarjo, Jawa Timur 61276</p>
            </div>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Panggreh%2C+Kec.+Jabon%2C+Kabupaten+Sidoarjo%2C+Jawa+Timur+61276"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold transition shadow-sm"
          >
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>Buka di Google Maps</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Map Preview Graphic */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-slate-200 h-64 bg-slate-100 relative">
            <iframe
              title="Peta Lokasi SMKN 1 Jabon Sidoarjo"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15822.428701878342!2d112.7538!3d-7.5855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7e7589d81d2f7%3A0xa19f9f8f4ef0e620!2sSMK%20Negeri%201%20Jabon!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Access Directions */}
          <div className="lg:col-span-4 space-y-3 text-xs text-slate-600 bg-slate-50 p-5 rounded-2xl border border-slate-200">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Petunjuk Rute Akses</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5"></span>
                <span><strong>Dari Arah Porong/Sidoarjo:</strong> Melewati Jl. Raya Porong menuju Jabon ke arah timur ± 10 menit.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5"></span>
                <span><strong>Dari Arah Bangil/Pasuruan:</strong> Melalui jembatan penghubung Jabon - Bangil via Gempol.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5"></span>
                <span>Gedung Bengkel TEI berada di <strong>Gedung B Lantai 1 & Lantai 2</strong>.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

    </div>
  );
};

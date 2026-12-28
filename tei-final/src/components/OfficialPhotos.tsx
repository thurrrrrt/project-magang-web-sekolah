import React from 'react';

interface PhotoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'full';
}

/**
 * Foto Resmi Kepala Jurusan TEI SMKN 1 Jabon (Drs. Bambang Hariyanto, S.T., M.Pd.)
 * Sesuai foto ASN Pemerintah Provinsi Jawa Timur dengan seragam cokelat PNS, peci abu-abu, dan latar merah.
 */
export const KepalaJurusanPhoto: React.FC<PhotoProps> = ({ className = '', size = 'full' }) => {
  return (
    <div className={`relative overflow-hidden select-none bg-[#C41C1C] flex items-center justify-center ${className}`}>
      {/* Red Background Studio Light Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#9B0000] via-[#C41C1C] to-[#E52B2B]"></div>
      
      {/* Detailed Vector Realization of the Official Photo */}
      <svg 
        viewBox="0 0 400 560" 
        className="w-full h-full object-cover relative z-10"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Red Studio Lighting Vignette */}
        <radialGradient id="redStudioGlow" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#E63946" />
          <stop offset="70%" stopColor="#BA181B" />
          <stop offset="100%" stopColor="#660708" />
        </radialGradient>
        <rect width="400" height="560" fill="url(#redStudioGlow)" />

        {/* Brown ASN Khaki Shirt / Shoulders */}
        <g id="asn_uniform">
          {/* Main Torso */}
          <path d="M 60 560 L 60 410 Q 75 320 145 285 L 200 325 L 255 285 Q 325 320 340 410 L 340 560 Z" fill="#C2A277" />
          
          {/* Shirt Shading & Texture */}
          <path d="M 145 285 L 200 330 L 255 285 L 235 270 L 200 290 L 165 270 Z" fill="#A8875B" />
          
          {/* Collar Left */}
          <path d="M 145 285 L 180 340 L 200 330 L 185 270 Z" fill="#D8BC93" stroke="#8E6C40" strokeWidth="2" />
          {/* Collar Right */}
          <path d="M 255 285 L 220 340 L 200 330 L 215 270 Z" fill="#D8BC93" stroke="#8E6C40" strokeWidth="2" />

          {/* Epaulet / Pangkat ASN Gold on Shoulders */}
          {/* Left Epaulet */}
          <path d="M 70 375 L 135 305 L 150 315 L 85 385 Z" fill="#D8BC93" stroke="#9A7B50" strokeWidth="2" />
          <circle cx="140" cy="312" r="4" fill="#D4AF37" />
          <rect x="95" y="340" width="16" height="6" rx="2" fill="#D4AF37" transform="rotate(-40 95 340)" />
          <rect x="105" y="330" width="16" height="6" rx="2" fill="#D4AF37" transform="rotate(-40 105 330)" />

          {/* Right Epaulet */}
          <path d="M 330 375 L 265 305 L 250 315 L 315 385 Z" fill="#D8BC93" stroke="#9A7B50" strokeWidth="2" />
          <circle cx="260" cy="312" r="4" fill="#D4AF37" />
          <rect x="290" y="330" width="16" height="6" rx="2" fill="#D4AF37" transform="rotate(40 290 330)" />
          <rect x="280" y="340" width="16" height="6" rx="2" fill="#D4AF37" transform="rotate(40 280 340)" />

          {/* Front Center Placket / Buttons */}
          <rect x="194" y="330" width="12" height="230" fill="#B39368" />
          {/* Buttons */}
          <circle cx="200" cy="360" r="4.5" fill="#8C6D43" stroke="#D8BC93" strokeWidth="1.5" />
          <circle cx="200" cy="410" r="4.5" fill="#8C6D43" stroke="#D8BC93" strokeWidth="1.5" />
          <circle cx="200" cy="460" r="4.5" fill="#8C6D43" stroke="#D8BC93" strokeWidth="1.5" />
          <circle cx="200" cy="510" r="4.5" fill="#8C6D43" stroke="#D8BC93" strokeWidth="1.5" />

          {/* Left Shirt Pocket */}
          <rect x="95" y="400" width="75" height="70" rx="4" fill="#B9986D" stroke="#8E6C40" strokeWidth="1.5" />
          <path d="M 95 400 L 132 412 L 170 400 L 170 388 L 95 388 Z" fill="#CBB089" stroke="#8E6C40" strokeWidth="1.5" />
          <circle cx="132.5" cy="406" r="3" fill="#8C6D43" />

          {/* Right Shirt Pocket */}
          <rect x="230" y="400" width="75" height="70" rx="4" fill="#B9986D" stroke="#8E6C40" strokeWidth="1.5" />
          <path d="M 230 400 L 267 412 L 305 400 L 305 388 L 230 388 Z" fill="#CBB089" stroke="#8E6C40" strokeWidth="1.5" />
          <circle cx="267.5" cy="406" r="3" fill="#8C6D43" />

          {/* Official ASN ID Card & Lanyard Clip (Jawa Timur Dinas Pendidikan) */}
          <g id="id_card">
            {/* Lanyard Reel Clip */}
            <circle cx="267" cy="380" r="14" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
            <circle cx="267" cy="380" r="8" fill="#F8FAFC" />
            <path d="M 265 376 L 269 376 L 267 384 Z" fill="#0284C7" />
            <rect x="264" y="394" width="6" height="18" fill="#94A3B8" />

            {/* ID Card Holder */}
            <rect x="236" y="410" width="62" height="90" rx="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
            {/* Header Jatim Blue */}
            <rect x="238" y="412" width="58" height="18" rx="3" fill="#0284C7" />
            <circle cx="267" cy="421" r="5" fill="#FACC15" />
            
            {/* Text DINAS PENDIDIKAN JATIM */}
            <text x="267" y="437" textAnchor="middle" fontSize="4.5" fontWeight="bold" fill="#0F172A">
              PROV. JAWA TIMUR
            </text>
            <text x="267" y="443" textAnchor="middle" fontSize="3.8" fill="#475569">
              DINAS PENDIDIKAN
            </text>

            {/* Small Photo on Badge */}
            <rect x="251" y="448" width="32" height="38" rx="2" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1" />
            <circle cx="267" cy="460" r="8" fill="#D4A373" />
            <rect x="256" y="470" width="22" height="16" rx="4" fill="#C2A277" />

            {/* Name label */}
            <rect x="242" y="488" width="50" height="9" rx="2" fill="#F1F5F9" />
            <text x="267" y="494.5" textAnchor="middle" fontSize="4.5" fontWeight="900" fill="#0F172A" letterSpacing="0.5">
              BAMBANG H.
            </text>
          </g>
        </g>

        {/* Head, Neck, Face & Peci */}
        <g id="head_and_face">
          {/* Neck */}
          <path d="M 168 240 L 168 290 Q 200 310 232 290 L 232 240 Z" fill="#D4A373" />
          <path d="M 168 250 Q 200 275 232 250 L 232 265 Q 200 290 168 265 Z" fill="#BD895B" opacity="0.6" />

          {/* Ears */}
          <path d="M 132 170 Q 120 185 132 208 Q 138 215 142 205 Z" fill="#D4A373" stroke="#B87E50" strokeWidth="1" />
          <path d="M 268 170 Q 280 185 268 208 Q 262 215 258 205 Z" fill="#D4A373" stroke="#B87E50" strokeWidth="1" />

          {/* Head & Jaw Oval */}
          <path d="M 140 165 Q 138 230 200 248 Q 262 230 260 165 Q 258 95 200 95 Q 142 95 140 165 Z" fill="#E2B184" />

          {/* Grey Muslim Cap / Peci (Kopiah Rajut Abu-Abu) */}
          <path d="M 136 142 C 136 78 160 55 200 55 C 240 55 264 78 264 142 C 264 145 136 145 136 142 Z" fill="#6B7280" />
          {/* Knitted Pattern Texture on Peci */}
          <path d="M 140 135 Q 200 120 260 135" stroke="#9CA3AF" strokeWidth="2" strokeDasharray="3,3" />
          <path d="M 145 115 Q 200 100 255 115" stroke="#9CA3AF" strokeWidth="2" strokeDasharray="3,3" />
          <path d="M 155 95 Q 200 80 245 95" stroke="#9CA3AF" strokeWidth="2" strokeDasharray="3,3" />
          <path d="M 168 75 Q 200 65 232 75" stroke="#9CA3AF" strokeWidth="2" strokeDasharray="3,3" />
          {/* Peci Lower Rim */}
          <path d="M 135 140 Q 200 148 265 140 L 265 145 Q 200 153 135 145 Z" fill="#4B5563" />

          {/* Hair Sideburns */}
          <path d="M 138 145 L 142 180 L 148 175 L 146 148 Z" fill="#1F2937" />
          <path d="M 262 145 L 258 180 L 252 175 L 254 148 Z" fill="#1F2937" />

          {/* Eyebrows */}
          <path d="M 152 155 Q 170 150 184 158" stroke="#1F2937" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 248 155 Q 230 150 216 158" stroke="#1F2937" strokeWidth="4.5" strokeLinecap="round" />

          {/* Eyes */}
          {/* Left Eye */}
          <ellipse cx="170" cy="172" rx="10" ry="6" fill="#FFFFFF" />
          <circle cx="170" cy="172" r="5" fill="#291F18" />
          <circle cx="168" cy="170" r="1.5" fill="#FFFFFF" />
          <path d="M 158 170 Q 170 162 182 170" stroke="#4A2810" strokeWidth="2" fill="none" />

          {/* Right Eye */}
          <ellipse cx="230" cy="172" rx="10" ry="6" fill="#FFFFFF" />
          <circle cx="230" cy="172" r="5" fill="#291F18" />
          <circle cx="228" cy="170" r="1.5" fill="#FFFFFF" />
          <path d="M 218 170 Q 230 162 242 170" stroke="#4A2810" strokeWidth="2" fill="none" />

          {/* Nose */}
          <path d="M 200 165 L 196 195 Q 200 200 204 195 Z" fill="#D49B6A" />
          <path d="M 191 195 Q 200 203 209 195" stroke="#A86E3C" strokeWidth="2" fill="none" />

          {/* Mustache (Kumis Rapi) */}
          <path d="M 178 208 Q 200 214 222 208 Q 200 218 178 208 Z" fill="#2B241F" opacity="0.85" />

          {/* Smiling Mouth & Teeth */}
          <path d="M 178 214 Q 200 236 222 214 Z" fill="#781D22" />
          <path d="M 182 215 Q 200 223 218 215 L 216 218 Q 200 226 184 218 Z" fill="#FFFFFF" />
          <path d="M 174 213 Q 200 238 226 213" stroke="#B37340" strokeWidth="2" fill="none" />

          {/* Chin & Beard shadow */}
          <path d="M 190 238 Q 200 242 210 238" stroke="#A86E3C" strokeWidth="2" fill="none" />
        </g>
      </svg>

      {/* Official Tag Ribbon */}
      <div className="absolute bottom-2 left-2 right-2 px-2 py-1 rounded bg-slate-950/80 backdrop-blur-sm text-center border border-white/20">
        <span className="text-[10px] sm:text-xs font-bold text-amber-300 uppercase tracking-wider block truncate">
          Kepala Jurusan TEI
        </span>
      </div>
    </div>
  );
};

/**
 * Visual Render of the Robotics Champions in front of Kemendikdasmen Ganesha Statue
 */
export const RoboticsChampionshipPhoto: React.FC<PhotoProps> = ({ className = '' }) => {
  return (
    <div className={`relative overflow-hidden select-none bg-slate-950 flex flex-col items-center justify-between ${className}`}>
      {/* Background with Kemendikdasmen Red-White Banner */}
      <div className="w-full bg-gradient-to-r from-red-700 via-red-600 to-red-800 p-2 text-center text-white border-b-2 border-amber-400 shrink-0">
        <div className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-amber-300">
          KEMENTERIAN PENDIDIKAN DASAR DAN MENENGAH RI
        </div>
        <div className="text-xs sm:text-sm font-extrabold tracking-wider">
          PENDIDIKAN BERMUTU UNTUK SEMUA
        </div>
      </div>

      {/* Center Visual: Ganesha Statue & Team Holding Prize Board */}
      <div className="relative w-full flex-1 flex items-center justify-center p-4 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950">
        {/* Ambient Glow */}
        <div className="absolute w-40 h-40 bg-amber-400/20 rounded-full blur-2xl"></div>

        {/* SVG Recreation of the Photo */}
        <svg viewBox="0 0 500 280" className="w-full h-full max-h-56 z-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Ganesha Statue Silhouette */}
          <g opacity="0.85">
            <path d="M 230 40 Q 250 25 270 40 Q 285 55 280 80 Q 275 110 250 115 Q 225 110 220 80 Q 215 55 230 40 Z" fill="#475569" stroke="#94A3B8" strokeWidth="1.5" />
            {/* Trunk */}
            <path d="M 250 65 Q 250 85 240 95 Q 235 100 245 102 Q 255 100 252 85 Z" fill="#64748B" />
            {/* Crown / Mahkota */}
            <path d="M 238 40 L 250 20 L 262 40 Z" fill="#F59E0B" />
          </g>

          {/* 5 Figures in Green Jackets (4 Students + 1 Mentor) */}
          {/* Figure 1 (Far Left Student) */}
          <circle cx="85" cy="110" r="16" fill="#E2B184" />
          <path d="M 55 185 L 65 130 Q 85 125 105 130 L 115 185 Z" fill="#15803D" />
          <rect x="75" y="132" width="20" height="53" fill="#FFFFFF" />

          {/* Figure 2 (Left-Center Student) */}
          <circle cx="165" cy="100" r="17" fill="#D4A373" />
          <path d="M 130 185 L 140 120 Q 165 115 190 120 L 200 185 Z" fill="#16A34A" />
          <rect x="155" y="122" width="20" height="63" fill="#FFFFFF" />

          {/* Figure 3 (Center Mentor / Pembina) */}
          <circle cx="250" cy="90" r="18" fill="#E2B184" />
          <rect x="236" y="70" width="28" height="12" rx="4" fill="#334155" />
          <path d="M 215 185 L 225 110 Q 250 105 275 110 L 285 185 Z" fill="#047857" />

          {/* Figure 4 (Right-Center Student) */}
          <circle cx="335" cy="100" r="17" fill="#E2B184" />
          <path d="M 300 185 L 310 120 Q 335 115 360 120 L 370 185 Z" fill="#16A34A" />
          <rect x="325" y="122" width="20" height="63" fill="#FFFFFF" />

          {/* Figure 5 (Far Right Student) */}
          <circle cx="415" cy="110" r="16" fill="#D4A373" />
          <path d="M 385 185 L 395 130 Q 415 125 435 130 L 445 185 Z" fill="#15803D" />
          <rect x="405" y="132" width="20" height="53" fill="#FFFFFF" />

          {/* Gold Medals on Ribbons */}
          <g>
            <path d="M 80 128 L 85 150 L 90 128" stroke="#DC2626" strokeWidth="2" />
            <circle cx="85" cy="152" r="6" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />

            <path d="M 160 118 L 165 142 L 170 118" stroke="#DC2626" strokeWidth="2" />
            <circle cx="165" cy="144" r="6" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />

            <path d="M 330 118 L 335 142 L 340 118" stroke="#DC2626" strokeWidth="2" />
            <circle cx="335" cy="144" r="6" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />

            <path d="M 410 128 L 415 150 L 420 128" stroke="#DC2626" strokeWidth="2" />
            <circle cx="415" cy="152" r="6" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />
          </g>

          {/* Big Juara 1 Prize Board Held by Students */}
          <g transform="translate(130, 165)">
            <rect x="0" y="0" width="240" height="85" rx="8" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="4" filter="drop-shadow(0 10px 15px rgba(0,0,0,0.5))" />
            <rect x="4" y="4" width="232" height="20" rx="4" fill="#0F172A" />
            <text x="120" y="18" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="900" letterSpacing="1">
              LKS TINGKAT NASIONAL
            </text>
            <text x="120" y="42" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900">
              JUARA I
            </text>
            <text x="120" y="58" textAnchor="middle" fill="#0284C7" fontSize="10" fontWeight="bold">
              AUTONOMOUS MOBILE ROBOTICS
            </text>
            <text x="120" y="75" textAnchor="middle" fill="#16A34A" fontSize="14" fontWeight="900">
              Rp 5.000.000,-
            </text>
          </g>
        </svg>
      </div>

      {/* Footer Tag */}
      <div className="w-full bg-slate-900/90 py-2 px-4 flex items-center justify-between text-xs border-t border-slate-800 shrink-0">
        <span className="font-bold text-amber-400 flex items-center gap-1.5">
          <span>🏆</span>
          <span>Tim Robotik Javostic SMKN 1 Jabon</span>
        </span>
        <span className="text-[11px] text-slate-400">Jakarta — Kemendikdasmen RI</span>
      </div>
    </div>
  );
};

/**
 * Visual Render of the Send-off (Pelepasan) with Governor Khofifah Indar Parawansa
 */
export const RoboticsContingentPhoto: React.FC<PhotoProps> = ({ className = '' }) => {
  return (
    <div className={`relative overflow-hidden select-none bg-slate-950 flex flex-col items-center justify-between ${className}`}>
      {/* Background with Pelepasan Banner */}
      <div className="w-full bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 p-2 text-center text-white border-b-2 border-emerald-400 shrink-0">
        <div className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-amber-300">
          PEMERINTAH PROVINSI JAWA TIMUR — DINAS PENDIDIKAN
        </div>
        <div className="text-xs sm:text-sm font-extrabold tracking-wider">
          PELEPASAN PESERTA LKS TINGKAT NASIONAL
        </div>
      </div>

      {/* Center Visual: Governor Khofifah in center with students and officials */}
      <div className="relative w-full flex-1 flex items-center justify-center p-4 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950">
        <div className="absolute w-40 h-40 bg-emerald-400/20 rounded-full blur-2xl"></div>

        <svg viewBox="0 0 500 260" className="w-full h-full max-h-56 z-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Backdrop Podium / Stage */}
          <rect x="30" y="20" width="440" height="50" rx="6" fill="#1E293B" stroke="#334155" />
          <text x="250" y="42" textAnchor="middle" fill="#38BDF8" fontSize="12" fontWeight="bold">
            JAWA TIMUR BANGKIT — VOKASI SMK JUARA UMUM
          </text>
          <text x="250" y="58" textAnchor="middle" fill="#E2E8F0" fontSize="9">
            Kontingen Lomba Kompetensi Siswa SMK Tingkat Nasional
          </text>

          {/* Group Figures */}
          {/* Official 1 (Left Dinas) */}
          <circle cx="70" cy="105" r="15" fill="#E2B184" />
          <path d="M 45 180 L 55 125 Q 70 120 85 125 L 95 180 Z" fill="#92400E" />

          {/* Student 1 (Green Jacket) */}
          <circle cx="140" cy="100" r="16" fill="#D4A373" />
          <path d="M 110 180 L 120 120 Q 140 115 160 120 L 170 180 Z" fill="#16A34A" />
          <rect x="132" y="122" width="16" height="58" fill="#FFFFFF" />

          {/* Governor Khofifah (Center VIP Figure with Jilbab Kuning Emas/Batik) */}
          <circle cx="250" cy="85" r="18" fill="#E2B184" />
          {/* Hijab / Jilbab */}
          <path d="M 230 75 Q 250 55 270 75 Q 275 105 268 120 L 232 120 Q 225 105 230 75 Z" fill="#F59E0B" />
          <path d="M 220 180 L 230 115 Q 250 110 270 115 L 280 180 Z" fill="#1E3A8A" />
          <rect x="238" y="118" width="24" height="62" fill="#FBBF24" />

          {/* Student 2 (Green Jacket) */}
          <circle cx="360" cy="100" r="16" fill="#E2B184" />
          <path d="M 330 180 L 340 120 Q 360 115 380 120 L 390 180 Z" fill="#16A34A" />
          <rect x="352" y="122" width="16" height="58" fill="#FFFFFF" />

          {/* Official 2 (Right Dinas) */}
          <circle cx="430" cy="105" r="15" fill="#D4A373" />
          <path d="M 405 180 L 415 125 Q 430 120 445 125 L 455 180 Z" fill="#92400E" />

          {/* Foreground Caption Badge */}
          <g transform="translate(110, 195)">
            <rect x="0" y="0" width="280" height="50" rx="8" fill="#0F172A" stroke="#10B981" strokeWidth="2" />
            <text x="140" y="22" textAnchor="middle" fill="#FBBF24" fontSize="12" fontWeight="bold">
              Foto Bersama Gubernur Jawa Timur
            </text>
            <text x="140" y="40" textAnchor="middle" fill="#E2E8F0" fontSize="10">
              Dra. Hj. Khofifah Indar Parawansa, M.Si. & Tim SMK Jatim
            </text>
          </g>
        </svg>
      </div>

      {/* Footer Tag */}
      <div className="w-full bg-slate-900/90 py-2 px-4 flex items-center justify-between text-xs border-t border-slate-800 shrink-0">
        <span className="font-bold text-emerald-400 flex items-center gap-1.5">
          <span>🤝</span>
          <span>Pelepasan Kontingen Resmi Vokasi Jawa Timur</span>
        </span>
        <span className="text-[11px] text-slate-400">Gedung BPSDM Jatim, Surabaya</span>
      </div>
    </div>
  );
};


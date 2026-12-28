import React, { useState } from 'react';
import { Teacher } from '../types';
import { KepalaJurusanPhoto } from './OfficialPhotos';
import { User } from 'lucide-react';

interface TeacherPhotoProps {
  teacher?: {
    id?: string;
    name?: string;
    title?: string;
    imageUrl?: string;
  } | null;
  imageUrl?: string;
  name?: string;
  title?: string;
  className?: string;
  isHeadOfDepartment?: boolean;
}

export const TeacherPhoto: React.FC<TeacherPhotoProps> = ({
  teacher,
  imageUrl: directImageUrl,
  name: directName,
  title: directTitle,
  className = 'w-full h-full object-cover',
  isHeadOfDepartment: directIsHead
}) => {
  const [hasError, setHasError] = useState(false);

  const teacherName = directName || teacher?.name || 'Guru TEI';
  const teacherTitle = directTitle || teacher?.title || '';
  const currentImageUrl = (directImageUrl !== undefined ? directImageUrl : teacher?.imageUrl)?.trim();

  const isHead = directIsHead !== undefined 
    ? directIsHead 
    : (teacher?.id === 'g-1' || 
       teacherTitle.toLowerCase().includes('kepala program') || 
       teacherTitle.toLowerCase().includes('kepala jurusan') ||
       teacherTitle.toLowerCase().includes('kaprog'));

  // If user explicitly chose "official_asn" or empty string when it's head of department
  const shouldUseOfficialVector = 
    currentImageUrl === 'official_asn' || 
    (!currentImageUrl && isHead) || 
    (hasError && isHead);

  if (shouldUseOfficialVector) {
    return <KepalaJurusanPhoto className={className} />;
  }

  // If we have a custom URL / uploaded data URL and no load error
  if (currentImageUrl && !hasError) {
    return (
      <img
        src={currentImageUrl}
        alt={teacherName}
        onError={() => setHasError(true)}
        className={className}
        referrerPolicy="no-referrer"
        loading="lazy"
      />
    );
  }

  // Fallback for general teachers without image or broken image
  const initials = teacherName
    .replace(/^(Drs\.|Dr\.|Ir\.|H\.|Hj\.)\s+/i, '')
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();

  return (
    <div className={`bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-900 flex flex-col items-center justify-center text-white p-4 select-none ${className}`}>
      <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-1 text-amber-400 font-bold text-lg">
        {initials || <User className="w-6 h-6" />}
      </div>
      <span className="text-[11px] font-bold text-center text-slate-200 line-clamp-1 max-w-[90%]">
        {teacherName}
      </span>
      <span className="text-[9px] text-amber-300/90 line-clamp-1">
        {teacherTitle || 'Guru TEI'}
      </span>
    </div>
  );
};

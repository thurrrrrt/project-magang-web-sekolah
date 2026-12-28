import React from 'react';

interface SchoolLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  textColor?: string;
  variant?: 'full' | 'icon' | 'badge';
  subtitleText?: string;
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  variant = 'full',
  subtitleText = 'TEKNIK ELEKTRONIKA INDUSTRI'
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20'
  };

  const titleSizes = {
    sm: 'text-sm sm:text-base font-bold',
    md: 'text-base sm:text-lg font-bold',
    lg: 'text-lg sm:text-xl font-bold',
    xl: 'text-xl sm:text-2xl font-bold'
  };

  const subtitleSizes = {
    sm: 'text-[9px] sm:text-[10px]',
    md: 'text-[10px] sm:text-[11px]',
    lg: 'text-xs sm:text-sm',
    xl: 'text-sm sm:text-base'
  };

  const logoUrl =
    'https://smkn1jabon.sch.id/wp-content/uploads/2020/12/cropped-LOGO_SMKN_1_JABON_SIDOARJO-removebg-preview.png';
  const fallbackLogoUrl = '/logo-smkn1-jabon.svg';

  return (
    <div className="flex items-center gap-3 select-none">
      {/* Official SMKN 1 JABON Logo */}
      <div
        className={`relative flex items-center justify-center ${iconSizes[size]} shrink-0`}
      >
        <img
          src={logoUrl}
          alt="Logo SMKN 1 Jabon Sidoarjo"
          className="w-full h-full object-contain drop-shadow-sm"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = fallbackLogoUrl;
          }}
        />
      </div>

      {/* Official Typography Header */}
      {variant !== 'icon' && (
        <div className="flex flex-col text-left">
          <span
            className={`${titleSizes[size]} text-slate-900 font-serif tracking-normal leading-tight`}
          >
            SMK Negeri 1 Jabon
          </span>

          {showSubtitle && (
            <span
              className={`${subtitleSizes[size]} text-[#9a6324] font-sans font-bold tracking-[0.14em] uppercase leading-none mt-1`}
            >
              {subtitleText}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

'use client';

interface StarryLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function StarryLogo({
  variant = 'dark',
  showTagline = false,
  size = 'md',
}: StarryLogoProps) {
  const isLight = variant === 'light';
  const titleColor = isLight ? 'text-[#FFF8F1]' : 'text-[#3E1F13]';
  const sizeClass =
    size === 'lg'
      ? 'text-[34px] sm:text-[38px]'
      : size === 'sm'
      ? 'text-[27px] xl:text-[31px]'
      : 'text-[31px] sm:text-[34px]';

  return (
    <span className="inline-flex flex-col items-center leading-none select-none shrink-0">
      {/* Filled Champagne-Gold Royal Crown Mark */}
      <svg
        viewBox="0 0 56 26"
        aria-hidden="true"
        className="w-8 xl:w-9 h-4 mb-0.5 text-[#D2A154]"
        fill="currentColor"
      >
        {/* Crown Body */}
        <path d="M12 20.5L6.5 9.5L16.5 14.2L19.5 6.8L25 13L28 4.2L31 13L36.5 6.8L39.5 14.2L49.5 9.5L44 20.5C35 19.3 21 19.3 12 20.5Z" />
        {/* Curved Base Band */}
        <path d="M12.5 22C21.5 20.9 34.5 20.9 43.5 22L42.8 24C34.2 22.9 21.8 22.9 13.2 24L12.5 22Z" />
        {/* 5 Tip Pearls */}
        <circle cx="6.2" cy="8.2" r="1.6" />
        <circle cx="19.5" cy="5.5" r="1.5" />
        <circle cx="28" cy="2.5" r="1.8" />
        <circle cx="36.5" cy="5.5" r="1.5" />
        <circle cx="49.8" cy="8.2" r="1.6" />
      </svg>

      <span
        className={`font-serif ${sizeClass} font-semibold tracking-[0.06em] ${titleColor} -mt-0.5`}
      >
        starry
      </span>

      {showTagline && (
        <span className="text-[11px] font-normal text-[#F1DFD0]/85 mt-3 tracking-wide">
          Shine Brighter. Always.
        </span>
      )}
    </span>
  );
}

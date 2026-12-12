'use client';

interface AdminBrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function AdminBrandLogo({ variant = 'dark', size = 'md' }: AdminBrandLogoProps) {
  const crownWidth = size === 'lg' ? 40 : size === 'sm' ? 24 : 32;
  const crownHeight = size === 'lg' ? 24 : size === 'sm' ? 15 : 19;
  const textSize =
    size === 'lg'
      ? 'text-[38px] leading-none'
      : size === 'sm'
      ? 'text-[22px] leading-none'
      : 'text-[28px] leading-none';

  return (
    <span className="inline-flex flex-col items-center select-none">
      <svg
        width={crownWidth}
        height={crownHeight}
        viewBox="0 0 36 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mb-0.5"
        aria-hidden="true"
      >
        <path
          d="M4 16L2 6.5L10.5 11.5L18 3.5L25.5 11.5L34 6.5L32 16H4Z"
          fill="#D8B878"
          stroke="#C2994E"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <rect x="4" y="17.5" width="28" height="2" rx="1" fill="#C2994E" />
        <circle cx="2" cy="5" r="1.4" fill="#D8B878" />
        <circle cx="18" cy="2" r="1.6" fill="#D8B878" />
        <circle cx="34" cy="5" r="1.4" fill="#D8B878" />
        <circle cx="10.5" cy="9.5" r="1" fill="#FFF8F1" />
        <circle cx="18" cy="7.5" r="1.1" fill="#FFF8F1" />
        <circle cx="25.5" cy="9.5" r="1" fill="#FFF8F1" />
      </svg>
      <span
        className={`font-serif font-semibold tracking-wide ${textSize} ${
          variant === 'light' ? 'text-[#FFF8F1]' : 'text-[#4A2314]'
        }`}
      >
        starry
      </span>
    </span>
  );
}

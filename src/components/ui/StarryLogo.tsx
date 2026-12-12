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
  const wordmarkColor = isLight ? 'text-[#FFF8F1]' : 'text-[#70451F]';
  const crownSize =
    size === 'lg' ? 'h-9 w-14' : size === 'sm' ? 'h-5 w-8' : 'h-7 w-11';
  const wordmarkSize =
    size === 'lg'
      ? 'text-[60px] sm:text-[66px]'
      : size === 'sm'
      ? 'text-[36px] xl:text-[40px]'
      : 'text-[46px] sm:text-[50px]';

  return (
    <span className="inline-flex shrink-0 select-none flex-col items-center justify-center leading-none">
      <svg
        viewBox="0 0 72 42"
        fill="none"
        aria-hidden="true"
        className={`${crownSize} mb-0.5 text-[#B78343]`}
      >
        <g
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        >
          <path d="M14 30 5 10 23 22 35 5 48 22 67 10 58 30C44 27 28 27 14 30Z" />
          <path d="M14 34C27 30 45 30 58 34" />
          <path d="M23 22 25 29M35 5 35 27M48 22 46 29" />
        </g>
        <g fill="currentColor">
          <circle cx="5" cy="8" r="2" />
          <circle cx="23" cy="20" r="1.7" />
          <circle cx="35" cy="3" r="2.1" />
          <circle cx="48" cy="20" r="1.7" />
          <circle cx="67" cy="8" r="2" />
        </g>
      </svg>

      <span className={`font-script ${wordmarkSize} ${wordmarkColor} -mt-1`}>
        starry
      </span>

      {showTagline && (
        <span className="mt-3 text-[11px] font-normal tracking-wide text-[#F1DFD0]/85">
          Shine Brighter. Always.
        </span>
      )}
    </span>
  );
}

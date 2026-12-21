import Image from 'next/image';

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
  const logoSize =
    size === 'lg' ? 'w-[340px]' : size === 'sm' ? 'w-[76px]' : 'w-[190px]';

  return (
    <span className="inline-flex shrink-0 select-none flex-col items-center justify-center leading-none">
      <Image
        src="/logo.png"
        alt="Starry Jewellery"
        width={1344}
        height={756}
        sizes={size === 'lg' ? '340px' : size === 'sm' ? '76px' : '190px'}
        loading="eager"
        className={`h-auto object-contain ${logoSize}`}
      />

      {showTagline && (
        <span className="mt-3 text-[11px] font-normal tracking-wide text-[#F1DFD0]/85">
          Shine Brighter. Always.
        </span>
      )}
    </span>
  );
}

import React from 'react';
import Link from 'next/link';

type ButtonVariant = 'primary' | 'gold' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
  };

type LinkButtonProps = BaseProps & {
  to: string;
  onClick?: () => void;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#5A2E1B] text-[#FFF8F1] hover:bg-[#3B2117] border border-[#5A2E1B] hover:border-[#3B2117]',
  gold:
    'bg-[#D8B878] text-[#3B2117] hover:bg-[#5A2E1B] hover:text-[#FFF8F1] border border-[#D8B878] hover:border-[#5A2E1B] font-semibold',
  secondary:
    'bg-[#F1DFD0] text-[#3B2117] hover:bg-[#E7CEB8] border border-[#E2CDB8]',
  outline:
    'bg-[#FFFFFF]/85 text-[#3B2117] border border-[#5A2E1B]/25 hover:border-[#5A2E1B] hover:bg-[#F1DFD0]/60',
  ghost:
    'bg-transparent text-[#3B2117] hover:bg-[#F1DFD0]/60 border border-transparent',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-sm',
};

export function Button(props: ButtonProps | LinkButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    className = '',
    children,
  } = props;

  const base =
    'inline-flex items-center justify-center gap-2 rounded-[2px] font-medium tracking-[0.03em] transition-all duration-200 ease-luxury hover:-translate-y-[1px] active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706] disabled:opacity-50 disabled:cursor-not-allowed';
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link href={props.to} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}

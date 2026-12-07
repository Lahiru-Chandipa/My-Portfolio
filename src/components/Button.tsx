import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-azure text-canvas font-semibold shadow-lg shadow-cobalt/25 hover:bg-ice hover:shadow-cobalt/35',
  secondary: 'bg-card text-frost border border-cobalt/50 hover:border-azure hover:bg-cobalt/35 font-medium',
  ghost: 'text-ice hover:text-frost hover:bg-card font-medium',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-4 py-2 text-xs gap-2 rounded-lg',
  md: 'min-h-11 px-5 py-2.5 text-sm gap-2 rounded-xl',
  lg: 'min-h-12 px-7 py-3 text-sm sm:text-base gap-2.5 rounded-xl',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}: ButtonProps) {
  const classes = `group inline-flex items-center justify-center whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out [@media(hover:hover)]:hover:-translate-y-0.5 active:scale-[0.97] disabled:opacity-60 disabled:pointer-events-none cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ('href' in props && props.href !== undefined) {
    return (
      <a href={props.href} className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={(props as ButtonHTMLAttributes<HTMLButtonElement>).type ?? 'button'}
      className={classes}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}

import type { ReactNode } from 'react';

interface SectionShellProps {
  id: string;
  children: ReactNode;
  surface?: 'default' | 'tinted';
  bordered?: boolean;
  className?: string;
}

export function SectionShell({
  id,
  children,
  surface = 'default',
  bordered = true,
  className = '',
}: SectionShellProps) {
  const surfaceClass = surface === 'tinted' ? 'bg-panel/60' : '';
  const borderClass = bordered ? 'border-b border-slate-700/60' : '';

  return (
    <section id={id} className={`${borderClass} ${surfaceClass} py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

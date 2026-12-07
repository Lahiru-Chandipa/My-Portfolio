import type { ReactNode } from 'react';

interface SectionShellProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function SectionShell({ id, children, className = '' }: SectionShellProps) {
  return (
    <section
      id={id}
      className={`relative z-20 py-16 md:py-24 lg:py-32 ${className}`}
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

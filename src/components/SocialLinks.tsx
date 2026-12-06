import { Github, Linkedin, Mail, type LucideIcon } from 'lucide-react';
import { personalInfo, type SocialLink } from '../data/personalInfo';

export const SOCIAL_ICONS: Record<SocialLink['id'], LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
};

interface SocialIconLinksProps {
  variant?: 'circle' | 'square';
  includeEmail?: boolean;
  className?: string;
}

const variantClasses: Record<NonNullable<SocialIconLinksProps['variant']>, string> = {
  circle:
    'h-11 w-11 rounded-full border-slate-600 bg-card text-slate-100 hover:bg-sky-400/15',
  square:
    'h-11 w-11 rounded-lg border-slate-700 bg-card text-slate-100',
};

export function SocialIconLinks({
  variant = 'circle',
  includeEmail = true,
  className = '',
}: SocialIconLinksProps) {
  const baseClasses = `inline-flex items-center justify-center border transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-sky-400 hover:text-sky-400 ${variantClasses[variant]}`;

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {personalInfo.socials.map(({ id, label, url }) => {
        const Icon = SOCIAL_ICONS[id];
        return (
          <a
            key={id}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={baseClasses}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </a>
        );
      })}

      {includeEmail && (
        <a
          href={`mailto:${personalInfo.contact.email}`}
          aria-label="Send email"
          className={baseClasses}
        >
          <Mail className="h-5 w-5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

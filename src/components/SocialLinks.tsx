import type { SVGProps } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { personalInfo, type SocialLink } from '../data/personalInfo';
import { useFinePointer } from '../hooks/useFinePointer';
import { useSvgId } from '../hooks/useSvgId';
import {
  DURATION,
  EASE_OUT_CUBIC,
  staggerContainerVariants,
  staggerItemVariants,
} from '../utils/motion';

type IconComponent = (props: SVGProps<SVGSVGElement>) => React.JSX.Element;

export function GitHubSolidIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 1C5.923 1 1 5.923 1 12c0 4.867 3.149 8.979 7.521 10.436.55.096.756-.233.756-.522 0-.262-.013-1.128-.013-2.049-2.764.509-3.479-.674-3.699-1.292-.124-.317-.66-1.293-1.127-1.554-.385-.207-.936-.715-.014-.729.866-.014 1.485.797 1.691 1.128.99 1.663 2.571 1.196 3.204.907.096-.715.385-1.196.701-1.471-2.448-.275-5.005-1.224-5.005-5.432 0-1.196.426-2.186 1.128-2.956-.111-.275-.496-1.402.11-2.915 0 0 .921-.288 3.024 1.128a10.193 10.193 0 0 1 2.75-.371c.936 0 1.871.123 2.75.371 2.104-1.43 3.025-1.128 3.025-1.128.605 1.513.221 2.64.111 2.915.701.77 1.127 1.747 1.127 2.956 0 4.222-2.571 5.157-5.019 5.432.399.344.743 1.004.743 2.035 0 1.471-.014 2.654-.014 3.025 0 .289.206.632.756.522C19.851 20.979 23 16.854 23 12c0-6.077-4.922-11-11-11Z" />
    </svg>
  );
}

export function LinkedInSolidIcon(props: SVGProps<SVGSVGElement>) {
  const maskId = useSvgId();
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <defs>
        <mask id={maskId}>
          <rect width="24" height="24" fill="white" />
          <circle cx="7" cy="7" r="1.65" fill="black" />
          <rect x="5.55" y="10" width="2.9" height="8.8" rx="0.4" fill="black" />
          <path
            d="M10.4 10h2.75v1.22c.46-.75 1.38-1.47 2.75-1.47 2.4 0 3.45 1.53 3.45 4.2v4.85h-2.9v-4.35c0-1.25-.4-2.1-1.55-2.1-1.08 0-1.6.75-1.6 2.1v4.35h-2.9V10Z"
            fill="black"
          />
        </mask>
      </defs>
      <rect
        x="1.5"
        y="1.5"
        width="21"
        height="21"
        rx="4.5"
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}

export function EmailSolidIcon(props: SVGProps<SVGSVGElement>) {
  const maskId = useSvgId();
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <defs>
        <mask id={maskId}>
          <rect width="24" height="24" fill="white" />
          <rect
            x="5.5"
            y="7.4"
            width="13"
            height="9.2"
            rx="1.6"
            fill="none"
            stroke="black"
            strokeWidth="1.75"
          />
          <path
            d="M6.2 8.2 12 12.6l5.8-4.4"
            fill="none"
            stroke="black"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="11" fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  );
}

export const SOCIAL_ICONS: Record<SocialLink['id'], IconComponent> = {
  github: GitHubSolidIcon,
  linkedin: LinkedInSolidIcon,
};

interface SocialIconLinksProps {
  variant?: 'circle' | 'square';
  includeEmail?: boolean;
  stagger?: boolean;
  staggerDelay?: number;
  className?: string;
}

const iconSizeClasses: Record<NonNullable<SocialIconLinksProps['variant']>, string> = {
  circle: 'h-10 w-10',
  square: 'h-9 w-9',
};

export function SocialIconLinks({
  variant = 'circle',
  includeEmail = true,
  stagger = false,
  staggerDelay = 0,
  className = '',
}: SocialIconLinksProps) {
  const prefersReducedMotion = useReducedMotion();
  const finePointer = useFinePointer();

  const shouldStagger = stagger && !prefersReducedMotion;
  const linkClasses =
    'inline-flex items-center justify-center rounded-full text-white transition-colors duration-200 hover:text-azure focus-visible:outline-2 focus-visible:outline-azure';

  const interactionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: finePointer ? { y: -2, scale: 1.07 } : undefined,
        whileTap: { scale: 0.94 },
        transition: { duration: DURATION.button, ease: EASE_OUT_CUBIC },
      };

  const items = [
    ...personalInfo.socials.map(({ id, label, url }) => {
      const Icon = SOCIAL_ICONS[id];
      return {
        key: id,
        href: url,
        label,
        external: true,
        icon: <Icon className={iconSizeClasses[variant]} />,
      };
    }),
    ...(includeEmail
      ? [
          {
            key: 'email',
            href: `mailto:${personalInfo.contact.email}`,
            label: 'Send email',
            external: false,
            icon: <EmailSolidIcon className={iconSizeClasses[variant]} />,
          },
        ]
      : []),
  ];

  return (
    <motion.div
      {...(shouldStagger
        ? {
            variants: staggerContainerVariants,
            initial: 'hidden',
            animate: 'visible',
            transition: { delayChildren: staggerDelay, staggerChildren: DURATION.stagger },
          }
        : {})}
      className={`flex flex-wrap items-center gap-3.5 ${className}`}
    >
      {items.map(({ key, href, label, external, icon }) => (
        <motion.a
          key={key}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={label}
          variants={shouldStagger ? staggerItemVariants : undefined}
          {...interactionProps}
          className={linkClasses}
        >
          {icon}
        </motion.a>
      ))}
    </motion.div>
  );
}

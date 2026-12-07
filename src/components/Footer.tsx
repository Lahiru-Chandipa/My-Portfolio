import { NAV_ITEMS } from '../data/navigation';
import { personalInfo } from '../data/personalInfo';
import { LogoMark } from './Logo';
import { SocialIconLinks } from './SocialLinks';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-20 bg-canvas/90 backdrop-blur-xl">
      <div className="mx-auto max-w-[1160px] px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-9 w-9" />
              <span className="text-base font-semibold text-frost">
                {personalInfo.name}
              </span>
            </div>
            <p className="mt-3 text-sm text-ice">{personalInfo.title}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-azure">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-2.5">
              {NAV_ITEMS.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="w-fit text-sm font-medium text-ice transition-all duration-200 hover:translate-x-1 hover:text-frost"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-azure">
              Connect
            </h3>
            <SocialIconLinks variant="square" className="mt-4" />
            <a
              href={`mailto:${personalInfo.contact.email}`}
              className="mt-4 inline-block text-sm font-medium text-ice transition-colors hover:text-frost"
            >
              {personalInfo.contact.email}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-cobalt/35 pt-6 text-xs text-ice sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-ice/80">
            Design &amp; Developed by {personalInfo.shortName}
          </p>
        </div>
      </div>
    </footer>
  );
}

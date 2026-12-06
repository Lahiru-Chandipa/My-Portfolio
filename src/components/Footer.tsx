import { NAV_ITEMS } from '../data/navigation';
import { personalInfo } from '../data/personalInfo';
import { SocialIconLinks } from './SocialLinks';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-700/60 bg-panel/75">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-600 bg-card font-mono text-sm font-bold text-sky-400">
                {personalInfo.monogram}
              </span>
              <span className="text-base font-semibold text-slate-100">
                {personalInfo.name}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-300">{personalInfo.title}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-2.5">
              {NAV_ITEMS.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="w-fit text-sm font-medium text-slate-200 transition-all duration-150 hover:translate-x-1 hover:text-sky-400"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              Connect
            </h3>
            <SocialIconLinks variant="square" className="mt-4" />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-slate-700/60 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-slate-400">
            Built with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

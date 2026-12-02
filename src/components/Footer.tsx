import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { navItems } from './Navbar';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-panel/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-700 bg-card font-mono text-xs font-bold text-sky-400">
                {personalInfo.monogram}
              </span>
              <span className="text-sm font-semibold text-slate-100">
                {personalInfo.name}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              {personalInfo.title}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-sky-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {personalInfo.socials.map((social) => {
              const Icon = social.id === 'github' ? Github : Linkedin;
              if (!social.url) {
                return (
                  <a
                    key={social.id}
                    href="#contact"
                    title={`${social.label} placeholder — configure in personalInfo.ts`}
                    aria-label={`${social.label} (configure in Contact section)`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-dashed border-slate-800 text-slate-500 transition-colors hover:border-slate-700 hover:text-slate-100"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              }
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-card text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-100"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}

            <a
              href={`mailto:${personalInfo.contact.email}`}
              aria-label="Send email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-card text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-100"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-card px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-100 cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs">
            Built with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

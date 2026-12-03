import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { navItems } from './Navbar';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-panel/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Section 1: Identity */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-700 bg-card font-mono text-sm font-bold text-sky-400">
                {personalInfo.monogram}
              </span>
              <span className="text-base font-semibold text-slate-100">
                {personalInfo.name}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-400">
              {personalInfo.title}
            </p>
          </div>

          {/* Section 2: Quick Links (Vertical) */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-2.5">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="w-fit text-sm font-medium text-slate-300 transition-colors hover:text-sky-400"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Section 3: Connect (GitHub, LinkedIn, Email) */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              Connect
            </h3>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {personalInfo.socials.map((social) => {
                const Icon = social.id === 'github' ? Github : Linkedin;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-card text-slate-200 transition-colors hover:border-sky-400 hover:text-sky-400"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                );
              })}

              <a
                href={`mailto:${personalInfo.contact.email}`}
                aria-label="Send email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-card text-slate-200 transition-colors hover:border-sky-400 hover:text-sky-400"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-slate-800/80 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-slate-500">
            Built with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

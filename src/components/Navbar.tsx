import { useEffect, useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/navigation';
import { personalInfo } from '../data/personalInfo';
import { EASE_OUT_CUBIC, fadeDownVariants, staggerContainerVariants } from '../utils/motion';
import { LogoMark } from './Logo';
import { refreshHomeFromLogo } from './Preloader';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 20);
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    refreshHomeFromLogo();
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-cobalt/35 bg-canvas/90 backdrop-blur-xl shadow-lg shadow-canvas/40'
          : 'bg-canvas/40 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1160px] items-center justify-between px-5 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={handleLogoClick}
          aria-label={`${personalInfo.name}, refresh and go to top`}
          className="flex items-center gap-2.5 transition-transform duration-250 hover:scale-105"
        >
          <LogoMark className="h-10 w-10 shrink-0" />
          <span className="text-lg font-bold tracking-tight text-frost">
            Lahiru
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-[15px] font-bold transition-colors duration-250 ${
                  isActive
                    ? 'text-azure'
                    : 'text-frost hover:text-azure after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-azure/70 after:transition-transform after:duration-250 hover:after:scale-x-100'
                }`}
              >
                {label}
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'navbar-active-underline'}
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-azure"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cobalt/50 bg-card text-frost transition-[border-color,color,transform] duration-200 hover:border-azure hover:text-azure active:scale-95 lg:hidden cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: EASE_OUT_CUBIC }}
            className="overflow-hidden border-b border-cobalt/35 bg-surface/95 backdrop-blur-xl lg:hidden"
          >
            <motion.nav
              aria-label="Mobile navigation"
              variants={prefersReducedMotion ? undefined : staggerContainerVariants}
              initial={prefersReducedMotion ? false : 'hidden'}
              animate={prefersReducedMotion ? undefined : 'visible'}
              className="mx-auto flex max-w-[1160px] flex-col gap-1 px-5 py-4 sm:px-6"
            >
              {NAV_ITEMS.map(({ id, label }) => {
                const isActive = activeSection === id;
                return (
                  <motion.a
                    key={id}
                    href={`#${id}`}
                    variants={prefersReducedMotion ? undefined : fadeDownVariants}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`rounded-xl px-4 py-2.5 text-base font-bold transition-colors duration-200 active:scale-[0.98] ${
                      isActive
                        ? 'bg-cobalt/30 text-azure'
                        : 'text-frost hover:bg-card hover:text-azure'
                    }`}
                  >
                    {label}
                  </motion.a>
                );
              })}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

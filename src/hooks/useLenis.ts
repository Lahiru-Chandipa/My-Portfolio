import { useEffect } from 'react';
import Lenis from 'lenis';

let activeLenis: Lenis | null = null;
const SCROLL_DURATION_SEC = 0.48;

/** Scrolls smoothly to a numeric offset or selector, delegating to Lenis when active. */
export function smoothScrollTo(target: number | string | HTMLElement, offset = 0) {
  if (activeLenis) {
    activeLenis.scrollTo(target, { offset, duration: SCROLL_DURATION_SEC });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
    return;
  }

  const element = typeof target === 'string' ? document.querySelector(target) : target;
  element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function useLenis(disabled = false) {
  useEffect(() => {
    if (disabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // Keep native wheel/trackpad scrolling instant while gliding anchor jumps smoothly.
    // Offset defaults to 0 because `html { scroll-padding-top: 5.5rem }` is applied by Lenis automatically.
    const lenis = new Lenis({
      smoothWheel: false,
      duration: SCROLL_DURATION_SEC,
    });
    activeLenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = anchor?.getAttribute('href');
      if (!hash || hash === '#') return;

      const section = document.querySelector<HTMLElement>(hash);
      if (!section) return;

      event.preventDefault();
      lenis.scrollTo(section, { duration: SCROLL_DURATION_SEC });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      if (activeLenis === lenis) activeLenis = null;
    };
  }, [disabled]);
}

import { useEffect, useState } from 'react';

const ACTIVE_TOP_THRESHOLD_PX = 160;
const BOTTOM_THRESHOLD_PX = 40;
const NAV_LOCK_MS = 600;

export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? 'home');

  useEffect(() => {
    if (sectionIds.length === 0) return;

    let rafId = 0;
    let lockedUntil = 0;

    const resolveActiveSection = () => {
      rafId = 0;
      if (performance.now() < lockedUntil) return;

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - BOTTOM_THRESHOLD_PX;

      if (isAtBottom) {
        const lastMounted = [...sectionIds].reverse().find((id) => document.getElementById(id));
        if (lastMounted) {
          setActiveId(lastMounted);
          return;
        }
      }

      const current = sectionIds.reduce((matched, id) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= ACTIVE_TOP_THRESHOLD_PX ? id : matched;
      }, sectionIds[0]);

      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = requestAnimationFrame(resolveActiveSection);
    };

    const handleAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const targetId = anchor?.getAttribute('href')?.slice(1);
      if (!targetId || !sectionIds.includes(targetId)) return;

      // Immediately activate the clicked section so the underline moves directly instead of stepping through intermediate sections.
      lockedUntil = performance.now() + NAV_LOCK_MS;
      setActiveId(targetId);
    };

    const clearLock = () => {
      lockedUntil = 0;
    };

    resolveActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('wheel', clearLock, { passive: true });
    window.addEventListener('touchstart', clearLock, { passive: true });
    document.addEventListener('click', handleAnchorClick);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('wheel', clearLock);
      window.removeEventListener('touchstart', clearLock);
      document.removeEventListener('click', handleAnchorClick);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [sectionIds]);

  return activeId;
}

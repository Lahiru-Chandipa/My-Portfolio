import { useEffect, useState } from 'react';

const SCROLL_OFFSET_PX = 140;
const BOTTOM_THRESHOLD_PX = 40;

export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? 'home');

  useEffect(() => {
    if (sectionIds.length === 0) return;

    let rafId = 0;

    const resolveActiveSection = () => {
      rafId = 0;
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

      const scrollCursor = window.scrollY + SCROLL_OFFSET_PX;
      const current = sectionIds.reduce((matched, id) => {
        const el = document.getElementById(id);
        return el && el.offsetTop <= scrollCursor ? id : matched;
      }, sectionIds[0]);

      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = requestAnimationFrame(resolveActiveSection);
    };

    resolveActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [sectionIds]);

  return activeId;
}

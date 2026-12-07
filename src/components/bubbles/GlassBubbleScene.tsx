import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { BubblePhysics } from './BubblePhysics';
import { BubbleRenderer } from './BubbleRenderer';

interface DeviceTier {
  count: number;
  maxDpr: number;
  highQuality: boolean;
}

function getDeviceTier(width: number): DeviceTier {
  if (width < 640) return { count: 130, maxDpr: 1.5, highQuality: false };
  if (width < 1024) return { count: 240, maxDpr: 1.5, highQuality: true };
  return { count: 420, maxDpr: 2, highQuality: true };
}

export function GlassBubbleScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let tier = getDeviceTier(window.innerWidth);
    let renderer: BubbleRenderer | null = null;
    let physics: BubblePhysics | null = null;
    let rafId = 0;
    let isContextLost = false;

    // Smooth pointer & camera state (no React state updates per frame)
    let pointerActive = false;
    let targetNdcX = 0.22;
    let targetNdcY = 0.14;
    let smoothNdcX = 0.22;
    let smoothNdcY = 0.14;
    let smoothCursorInfluence = 0;
    let smoothCamX = 0;
    let smoothCamY = 0;
    let lastTimeMs = performance.now();

    const syncBounds = () => {
      if (!renderer || !physics) return;
      const dpr = Math.min(window.devicePixelRatio || 1, tier.maxDpr);
      renderer.resize(window.innerWidth, window.innerHeight, dpr);
      const { halfX, halfY } = renderer.getWorldHalfExtents();
      physics.setBounds(halfX * 1.12, halfY * 1.12, 4.6);
    };

    const initialize = () => {
      renderer?.dispose();
      tier = getDeviceTier(window.innerWidth);
      renderer = BubbleRenderer.create(canvas, tier.count);
      if (!renderer) return false;

      const dpr = Math.min(window.devicePixelRatio || 1, tier.maxDpr);
      renderer.resize(window.innerWidth, window.innerHeight, dpr);
      const { halfX, halfY } = renderer.getWorldHalfExtents();

      physics = new BubblePhysics({
        count: tier.count,
        boundsX: halfX * 1.12,
        boundsY: halfY * 1.12,
        boundsZ: 4.6,
      });

      // Warm up collisions & schooling so the opening frame has natural spacing
      for (let i = 0; i < 28; i++) {
        physics.step(0.016, i * 0.016, 0, 0, 0, 0);
      }

      return true;
    };

    const renderStaticFrame = () => {
      if (!renderer || !physics || isContextLost) return;
      const light = renderer.ndcToWorld(0.24, 0.16, 0.4, 0, 0);
      renderer.render(physics, 0, 0, light.x, light.y, light.z, 1.0, tier.highQuality);
    };

    const loop = (nowMs: number) => {
      rafId = requestAnimationFrame(loop);
      if (document.hidden || isContextLost || !renderer || !physics) {
        lastTimeMs = nowMs;
        return;
      }

      const dt = Math.min(0.04, Math.max(0.001, (nowMs - lastTimeMs) * 0.001));
      lastTimeMs = nowMs;
      const t = nowMs * 0.001;

      // Smoothly interpolate light toward pointer, or glide crisply when idle
      const idleNdcX = 0.22 + Math.sin(t * 0.46) * 0.42;
      const idleNdcY = 0.08 + Math.cos(t * 0.38) * 0.32;
      const goalX = pointerActive ? targetNdcX : idleNdcX;
      const goalY = pointerActive ? targetNdcY : idleNdcY;

      const followRate = pointerActive ? 0.12 : 0.045;
      smoothNdcX += (goalX - smoothNdcX) * followRate;
      smoothNdcY += (goalY - smoothNdcY) * followRate;
      smoothCursorInfluence += ((pointerActive ? 1 : 0.52) - smoothCursorInfluence) * 0.08;

      // Subtle camera parallax tied to cursor & gentle scroll depth
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollNorm = window.scrollY / maxScroll;
      const goalCamX = smoothNdcX * 0.42;
      const goalCamY = smoothNdcY * 0.28 - (scrollNorm - 0.5) * 0.55;
      smoothCamX += (goalCamX - smoothCamX) * 0.04;
      smoothCamY += (goalCamY - smoothCamY) * 0.04;

      const lightZ = 0.45 + Math.sin(t * 0.32) * 0.65;
      const light = renderer.ndcToWorld(smoothNdcX, smoothNdcY, lightZ, smoothCamX, smoothCamY);

      physics.step(dt, t, light.x, light.y, light.z, smoothCursorInfluence);
      renderer.render(
        physics,
        smoothCamX,
        smoothCamY,
        light.x,
        light.y,
        light.z,
        1.0,
        tier.highQuality
      );
    };

    const updatePointer = (clientX: number, clientY: number) => {
      targetNdcX = (clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      targetNdcY = -((clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      pointerActive = true;
    };

    const handleMouseMove = (event: MouseEvent) => {
      updatePointer(event.clientX, event.clientY);
    };

    const handleMouseLeave = () => {
      pointerActive = false;
    };

    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) updatePointer(touch.clientX, touch.clientY);
    };

    const handleTouchEnd = () => {
      pointerActive = false;
    };

    const handleResize = () => {
      const nextTier = getDeviceTier(window.innerWidth);
      if (nextTier.count !== tier.count) {
        initialize();
      } else {
        syncBounds();
      }
      if (prefersReducedMotion) renderStaticFrame();
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      isContextLost = true;
    };

    const handleContextRestored = () => {
      isContextLost = false;
      initialize();
      if (prefersReducedMotion) renderStaticFrame();
    };

    if (!initialize()) return;

    if (prefersReducedMotion) {
      renderStaticFrame();
    } else {
      lastTimeMs = performance.now();
      rafId = requestAnimationFrame(loop);
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);
      window.addEventListener('touchstart', handleTouchMove, { passive: true });
      window.addEventListener('touchmove', handleTouchMove, { passive: true });
      window.addEventListener('touchend', handleTouchEnd, { passive: true });
    }

    window.addEventListener('resize', handleResize, { passive: true });
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouchMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      renderer?.dispose();
    };
  }, [prefersReducedMotion]);

  return <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />;
}

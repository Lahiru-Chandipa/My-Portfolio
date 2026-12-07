import { GlassBubbleScene } from './bubbles/GlassBubbleScene';

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-canvas"
    >
      <GlassBubbleScene />
    </div>
  );
}

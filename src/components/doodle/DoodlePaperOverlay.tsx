/**
 * Single lightweight, pointer-events-none paper grain texture overlay.
 * Uses a static SVG turbulence filter without JavaScript animation loops.
 */
export function DoodlePaperOverlay() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none select-none opacity-[0.03]"
    >
      <svg
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        focusable="false"
      >
        <filter id="studio-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#studio-paper-grain)" />
      </svg>
    </div>
  );
}

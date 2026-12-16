'use client'

/**
 * Pure CSS + SVG animated silk background.
 * Two slowly counter-drifting radial gradients + grain overlay.
 * Honors prefers-reduced-motion via globals.css media query.
 * No WebGL / three / ogl dependency. RSC-safe when imported via next/dynamic.
 */
export default function Silk() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden hidden md:block [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)] motion-reduce:hidden"
    >
      {/* Base gradient — paper-warm fade */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#f3efe5_0%,#fafaf7_60%)]" />

      {/* Drifting silk ribbon 1 — brass tint */}
      <div
        className="absolute -inset-[20%] opacity-60 will-change-transform"
        style={{
          // Soft edges come from the gradient itself: no filter blur or blend mode, so the
          // drift is a pure transform the GPU moves without repainting (smooth scrolling).
          background:
            'radial-gradient(ellipse 45% 35% at 62% 40%, rgba(138,110,63,0.13) 0%, rgba(138,110,63,0.06) 45%, transparent 75%)',
          animation: 'silkDrift 24s ease-in-out infinite alternate',
        }}
      />

      {/* Drifting silk ribbon 2 */}
      <div
        className="absolute -inset-[20%] opacity-50 will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse 40% 30% at 30% 65%, rgba(184,152,104,0.12) 0%, rgba(106,85,48,0.05) 50%, transparent 78%)',
          animation: 'silkDrift2 34s ease-in-out infinite alternate',
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#fafaf7_85%)]" />

      {/* Film grain */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.035]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="silkNoise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#silkNoise)" />
      </svg>

      <style jsx>{`
        @keyframes silkDrift {
          0% {
            transform: translate3d(-6%, -4%, 0) rotate(0deg) scale(1);
          }
          100% {
            transform: translate3d(6%, 4%, 0) rotate(12deg) scale(1.1);
          }
        }
        @keyframes silkDrift2 {
          0% {
            transform: translate3d(4%, 6%, 0) rotate(0deg) scale(1.05);
          }
          100% {
            transform: translate3d(-4%, -6%, 0) rotate(-10deg) scale(1.15);
          }
        }
      `}</style>
    </div>
  )
}

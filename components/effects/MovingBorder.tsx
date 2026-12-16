'use client'

import Link from 'next/link'
import { type ReactNode } from 'react'
import clsx from 'clsx'

type Props = {
  href: string
  children: ReactNode
  className?: string
  variant?: 'primary' | 'ghost' | 'glow'
}

/**
 * Button-shaped CTA with a gold highlight tracing its perimeter.
 * Uses CSS conic-gradient with @property animation — no JS loop.
 */
export default function MovingBorder({
  href,
  children,
  className,
  variant = 'primary',
}: Props) {
  return (
    <Link
      href={href}
      className={clsx(
        'group relative inline-flex items-center justify-center rounded-full p-[2px] transition-transform duration-300 hover:-translate-y-0.5',
        className
      )}
    >
      {variant === 'glow' && (
        <>
          {/* Soft steady halo all the way round, breathing */}
          <span
            aria-hidden
            className="absolute -inset-[3px] rounded-full motion-safe:animate-[glowBreath_2.8s_ease-in-out_infinite]"
            style={{ boxShadow: '0 0 22px 4px rgba(226,106,50,0.45), 0 0 48px 10px rgba(184,152,104,0.35)' }}
          />
          {/* (A blurred spinning sweep used to sit here: it repainted every frame and made scrolling lag.) */}
        </>
      )}
      <span
        aria-hidden
        className="absolute inset-0 rounded-full opacity-90 transition-opacity group-hover:opacity-100"
        style={{
          background:
            variant === 'glow'
              ? 'conic-gradient(from var(--border-angle), #b89868 0deg, #e26a32 60deg, #f0a15a 110deg, #b89868 180deg, #b89868 360deg)'
              : variant === 'primary'
              ? 'conic-gradient(from var(--border-angle), transparent 0deg, #8a6e3f 35deg, #e26a32 80deg, transparent 140deg, transparent 360deg)'
              : 'conic-gradient(from var(--border-angle), transparent 0deg, #8a6e3f 40deg, #b89868 80deg, transparent 140deg, transparent 360deg)',
          animation: variant === 'glow' ? 'borderRotate 3.2s linear infinite' : 'borderRotate 4s linear infinite',
        }}
      />
      <span
        className={clsx(
          'relative z-10 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold transition-colors min-h-[44px]',
          variant === 'primary'
            ? 'bg-[#c9571f] text-[#1a1a1a] group-hover:bg-[#e26a32]'
            : variant === 'glow'
              ? 'bg-[#ffffff] text-[#1a1a1a] group-hover:bg-[#fafaf7]'
              : 'bg-[#ffffff] text-[#1a1a1a] border border-[#c0bcb4] group-hover:bg-[#f3efe5]'
        )}
        style={{ fontFamily: 'var(--font-inter-tight)' }}
      >
        {children}
      </span>

      <style jsx>{`
        @property --border-angle {
          syntax: '<angle>';
          inherits: false;
          initial-value: 0deg;
        }
        @keyframes glowBreath {
          0%, 100% { opacity: 0.65; }
          50% { opacity: 1; }
        }
        @keyframes borderRotate {
          to {
            --border-angle: 360deg;
          }
        }
      `}</style>
    </Link>
  )
}

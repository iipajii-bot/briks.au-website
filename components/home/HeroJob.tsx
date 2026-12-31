'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useCalmMotion } from '@/components/motion/useCalmMotion'

/**
 * Hero picture: a real broken window from an Adelaide rental, with one example job moving
 * along beside it. The ticks run once on load, then stand. Reduced motion: all shown at once.
 */
const STEPS = ['Glazier booked', 'Tenant knows the time', 'On your Friday report'] as const

export default function HeroJob() {
  const calm = useCalmMotion()
  const [done, setDone] = useState(0)
  useEffect(() => {
    const timers = STEPS.map((_, i) => setTimeout(() => setDone((n) => Math.max(n, i + 1)), 1300 + i * 900))
    return () => timers.forEach(clearTimeout)
  }, [])
  const shown = calm ? STEPS.length : done

  return (
    <div className="relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[#d9a760] sm:aspect-[5/4] lg:aspect-auto lg:h-[min(660px,calc(100svh-160px))] lg:min-h-[520px]">
        <Image
          src="/jobs/window.jpg"
          alt="A smashed kitchen window in a brick rental, late sun coming through the gap"
          fill
          priority
          sizes="(min-width: 1024px) 560px, 100vw"
          className="home-settle object-cover object-[60%_70%]"
        />
      </div>
      <figure
        aria-label="Example of one repair moving through Briks"
        className="absolute bottom-4 left-4 right-4 m-0 rounded-sm bg-white p-5 shadow-[0_24px_50px_-24px_rgba(26,26,26,0.55)] sm:right-auto sm:w-[320px] lg:-left-12 lg:bottom-10"
      >
        <div className="flex items-center justify-between gap-3 text-[13px] text-[#5a5650]">
          <span>Tenant, by text</span>
          <span>Example</span>
        </div>
        <p className="mt-1.5 text-[17px] font-medium leading-snug text-[#1a1a1a]">Kitchen window&rsquo;s smashed. Can someone come?</p>
        <ul className="m-0 mt-4 list-none space-y-2.5 border-t border-[#e2ddd3] p-0 pt-4">
          {STEPS.map((s, i) => {
            const on = i < shown
            return (
              <li key={s} className="flex items-center gap-3 text-[15px] text-[#1a1a1a]">
                <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-[3px] transition-colors duration-300 ${on ? 'bg-[#8a6e3f]' : 'bg-[#ebe4d4]'}`}>
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <motion.path
                      d="M2 6.4 4.8 9 10 3"
                      stroke="#fff"
                      strokeWidth="1.8"
                      initial={false}
                      animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                      transition={{ duration: calm ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </svg>
                </span>
                {s}
              </li>
            )
          })}
        </ul>
      </figure>
    </div>
  )
}

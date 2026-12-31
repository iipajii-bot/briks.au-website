'use client'

import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useCalmMotion } from '@/components/motion/useCalmMotion'
import { useEffect, useRef, useState } from 'react'

/**
 * A property manager's week: a pile of repair messages without Briks, one Friday report with it.
 * Flips once by itself when scrolled into view; the visitor can toggle it. Example only.
 */
const PILE = [
  { who: 'Tenant', what: 'Kitchen tap still dripping, any update?', when: 'Mon 8:12am' },
  { who: 'Plumber', what: 'Can’t get in, nobody home. Rebook?', when: 'Mon 2:40pm' },
  { who: 'Tenant', what: 'Missed call', when: 'Tue 9:05am' },
  { who: 'Owner', what: 'Has the gutter been done yet?', when: 'Tue 11:30am' },
  { who: 'Electrician', what: 'Running late, there after 3', when: 'Wed 1:15pm' },
  { who: 'Tenant', what: 'Smoke alarm beeping again', when: 'Wed 9:48pm' },
  { who: 'Roofer', what: 'Invoice attached, photos to follow', when: 'Thu 4:02pm' },
]
const ease = [0.16, 1, 0.3, 1] as const

export default function InboxCollapse() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-160px' })
  const reduced = useCalmMotion()
  const [withBriks, setWithBriks] = useState(false)
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    if (!inView || touched || reduced) return
    const t = setTimeout(() => setWithBriks(true), 2200)
    return () => clearTimeout(t)
  }, [inView, touched, reduced])

  const pick = (v: boolean) => {
    setTouched(true)
    setWithBriks(v)
  }

  return (
    <div ref={ref} className="w-full">
      <div role="group" aria-label="Compare a week" className="inline-flex rounded-md border border-[#c0bcb4] bg-white p-1">
        {[
          [false, 'Without Briks'],
          [true, 'With Briks'],
        ].map(([v, label]) => (
          <button
            key={String(label)}
            type="button"
            aria-pressed={withBriks === v}
            onClick={() => pick(v as boolean)}
            className={`font-heading relative min-h-[44px] rounded-sm px-4 text-[14px] font-semibold transition-colors ${
              withBriks === v ? 'text-[#fafaf7]' : 'text-[#1a1a1a] hover:text-[#6a5530]'
            }`}
          >
            {withBriks === v && (
              <motion.span layoutId="inbox-pill" className="absolute inset-0 rounded-sm bg-[#1a1a1a]" transition={{ duration: reduced ? 0 : 0.35, ease }} />
            )}
            <span className="relative">{label as string}</span>
          </button>
        ))}
      </div>

      <div className="relative mt-6 min-h-[430px]">
        <AnimatePresence mode="wait" initial={false}>
          {!withBriks ? (
            <motion.ul
              key="pile"
              className="m-0 list-none space-y-2 p-0"
              exit={reduced ? undefined : { opacity: 0, y: 30, scale: 0.96, transition: { duration: 0.35, ease } }}
            >
              {PILE.map((m, i) => (
                <motion.li
                  key={m.when}
                  initial={reduced ? false : { opacity: 0, x: i % 2 ? 16 : -16 }}
                  animate={inView || reduced ? { opacity: 1, x: 0 } : undefined}
                  transition={{ duration: 0.4, ease, delay: reduced ? 0 : i * 0.08 }}
                  className="flex items-center justify-between gap-4 rounded-md border border-[#e2ddd3] bg-white px-4 py-3"
                  style={{ rotate: reduced ? 0 : (i % 3) - 1 + 'deg' }}
                >
                  <span className="min-w-0">
                    <span className="font-heading block text-[13px] font-semibold text-[#1a1a1a]">{m.who}</span>
                    <span className="block truncate text-[14px] text-[#3a3735]">{m.what}</span>
                  </span>
                  <span className="shrink-0 text-[12px] text-[#5a5650]">{m.when}</span>
                </motion.li>
              ))}
            </motion.ul>
          ) : (
            <motion.div
              key="report"
              initial={reduced ? false : { opacity: 0, y: -20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease }}
              className="rounded-lg border border-[#c0bcb4] bg-white shadow-[0_24px_60px_-36px_rgba(26,26,26,0.45)]"
            >
              <div className="border-b border-[#e2ddd3] px-5 py-4">
                <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a6e3f]">One email · Friday 4pm</p>
                <p className="font-display mt-1 text-[24px] font-bold text-[#1a1a1a]">Your Friday report</p>
              </div>
              <dl className="m-0 grid grid-cols-3 border-b border-[#e2ddd3] text-center">
                {[
                  ['7', 'messages handled'],
                  ['4', 'jobs done'],
                  ['1', 'needs you'],
                ].map(([n, l]) => (
                  <div key={l} className="px-2 py-4 [&:not(:last-child)]:border-r [&:not(:last-child)]:border-[#e2ddd3]">
                    <dt className="sr-only">{l}</dt>
                    <dd className="m-0">
                      <span className="font-ticker block text-[28px] leading-none text-[#1a1a1a]">{n}</span>
                      <span className="font-heading mt-1 block text-[11px] uppercase tracking-[0.12em] text-[#5a5650]">{l}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="m-0 px-5 py-4 text-[15px] leading-relaxed text-[#3a3735]">
                Every tenant call, trade and update from the week, handled. You read one email and approve the one
                job over your limit.
              </p>
              <p className="m-0 border-t border-[#e2ddd3] bg-[#fafaf7] px-5 py-3 text-[12.5px] text-[#5a5650]">Example week. Suburbs and jobs are illustrative.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

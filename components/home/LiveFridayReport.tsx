'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

/**
 * The homepage hero's example Friday report, alive: rows drop in, a booked job
 * flips to Done, the counters move, and new requests ping in at the top.
 * Clearly labelled "Example". Suburbs only, no addresses, names or prices.
 * Reduced motion: the finished state, no animation.
 */
type Tone = 'done' | 'booked' | 'you'
type Row = { job: string; suburb: string; trade: string; when: string; tone: Tone }

const ROWS: Row[] = [
  { job: 'Hot water not working', suburb: 'Paralowie', trade: 'Plumber', when: 'Tue', tone: 'done' },
  { job: 'Gutter overflowing at the back', suburb: 'Modbury', trade: 'Roof plumber', when: 'Wed', tone: 'done' },
  { job: 'Bedroom door sticking', suburb: 'Elizabeth Park', trade: 'Carpenter', when: 'Thu', tone: 'done' },
  { job: 'Rangehood not extracting', suburb: 'Golden Grove', trade: 'Electrician', when: 'Mon 9am', tone: 'booked' },
  { job: 'Shower screen leaking', suburb: 'Salisbury', trade: 'Glazier', when: 'Over limit', tone: 'you' },
]
const INCOMING = [
  { job: 'Leaking tap', suburb: 'Mawson Lakes' },
  { job: 'Smoke alarm beeping', suburb: 'Ingle Farm' },
  { job: 'Back door won’t lock', suburb: 'Munno Para' },
  { job: 'Blocked kitchen sink', suburb: 'Para Hills' },
]
const LABEL: Record<Tone, string> = { done: 'Done', booked: 'Booked', you: 'Quote to you' }
const TONE: Record<Tone, string> = {
  done: 'bg-[#e7efe9] text-[#2f5a40]',
  booked: 'bg-[#f3efe5] text-[#6a5530]',
  you: 'bg-[#1a1a1a] text-[#fafaf7]',
}
const ease = [0.16, 1, 0.3, 1] as const

export default function LiveFridayReport() {
  const reduced = useReducedMotion()
  const [flipped, setFlipped] = useState(false)
  const [ping, setPing] = useState(-1)

  useEffect(() => {
    if (reduced) return
    const flip = setTimeout(() => setFlipped(true), 3200)
    let n = 0
    const first = setTimeout(() => setPing(0), 5200)
    const loop = setInterval(() => { n += 1; setPing(n % INCOMING.length) }, 6500)
    return () => { clearTimeout(flip); clearTimeout(first); clearInterval(loop) }
  }, [reduced])

  const rows = ROWS.map((r) => (r.tone === 'booked' && (flipped || reduced) ? { ...r, tone: 'done' as Tone, when: 'Fri' } : r))
  const done = rows.filter((r) => r.tone === 'done').length

  return (
    <figure
      aria-label="Example of the weekly Friday report an agency receives"
      className="relative m-0 w-full rounded-lg border border-[#c0bcb4] bg-white shadow-[0_24px_60px_-36px_rgba(26,26,26,0.45)]"
    >
      {/* Incoming request toast */}
      <div className="pointer-events-none absolute -top-5 left-4 right-4 z-10 flex justify-end sm:left-auto sm:right-5">
        <AnimatePresence mode="wait">
          {ping >= 0 && (
            <motion.div
              key={ping}
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45, ease }}
              className="font-heading flex items-center gap-2 rounded-md bg-[#1a1a1a] px-3 py-2 text-[12.5px] text-[#fafaf7] shadow-[0_14px_30px_-14px_rgba(26,26,26,0.6)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b89868] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b89868]" />
              </span>
              New request · {INCOMING[ping].job} · {INCOMING[ping].suburb}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-start justify-between gap-4 border-b border-[#e2ddd3] px-5 py-4 sm:px-6">
        <div>
          <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a6e3f]">Friday report</p>
          <p className="font-heading mt-1 text-[15px] font-semibold text-[#1a1a1a]">Week ending Friday 20 November</p>
        </div>
        <span className="font-heading shrink-0 rounded-sm border border-[#c0bcb4] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5a5650]">
          Example
        </span>
      </div>
      <dl className="grid grid-cols-3 border-b border-[#e2ddd3] text-center">
        {([['5', 'requests'], [String(done), 'done'], ['1', 'needs you']] as const).map(([n, l]) => (
          <div key={l} className="px-3 py-3 [&:not(:last-child)]:border-r [&:not(:last-child)]:border-[#e2ddd3]">
            <dt className="sr-only">{l}</dt>
            <dd className="m-0">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={n}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.4, ease }}
                  className="font-ticker block text-[26px] leading-none text-[#1a1a1a]"
                >
                  {n}
                </motion.span>
              </AnimatePresence>
              <span className="font-heading mt-1 block text-[11px] uppercase tracking-[0.14em] text-[#5a5650]">{l}</span>
            </dd>
          </div>
        ))}
      </dl>
      <ul className="m-0 list-none divide-y divide-[#e2ddd3] p-0">
        {rows.map((r, i) => (
          <motion.li
            key={r.job}
            initial={reduced ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease, delay: reduced ? 0 : 0.5 + i * 0.18 }}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-0.5 px-5 py-3 sm:px-6"
          >
            <span className="min-w-0 truncate text-[14px] font-medium text-[#1a1a1a]">{r.job}</span>
            <span className="relative row-span-2 self-center">
              {r.tone === 'you' && !reduced && (
                <span aria-hidden className="absolute -inset-1 animate-pulse rounded-sm ring-2 ring-[#b89868]/60" />
              )}
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={r.tone}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.35, ease }}
                  className={`font-heading relative inline-block rounded-sm px-2 py-1 text-[11px] font-semibold ${TONE[r.tone]}`}
                >
                  {LABEL[r.tone]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="min-w-0 truncate text-[12.5px] text-[#5a5650]">
              {r.suburb} · {r.trade} · {r.when}
            </span>
          </motion.li>
        ))}
      </ul>
      <figcaption className="border-t border-[#e2ddd3] bg-[#fafaf7] px-5 py-3 text-[12.5px] leading-relaxed text-[#5a5650] sm:px-6">
        Every finished job comes with before and after photos and an invoice for the work, through your agency.
      </figcaption>
    </figure>
  )
}

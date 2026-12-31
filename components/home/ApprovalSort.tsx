'use client'

import { motion } from 'framer-motion'
import { useId, useState } from 'react'
import { useCalmMotion } from '@/components/motion/useCalmMotion'

/**
 * Drag the approval limit and each example job moves to the side it belongs on.
 * Amounts are typical 2026 Briks invoice amounts inc GST (docs/trust-pack/price-sources.md),
 * shown as an illustration only.
 */
const JOBS = [
  { job: 'Garage remote', price: 165 },
  { job: 'Leaking tap', price: 220 },
  { job: 'Gutters cleaned', price: 275 },
  { job: 'Blocked sink', price: 301 },
  { job: 'Front door lock', price: 331 },
  { job: 'Water leak found', price: 428 },
  { job: 'Roof tiles', price: 660 },
  { job: 'Split system', price: 1540 },
]
const MIN = 200
const MAX = 1000
const fmt = (n: number) => `$${n.toLocaleString('en-AU')}`

export default function ApprovalSort() {
  const [limit, setLimit] = useState(500)
  const calm = useCalmMotion()
  const id = useId()
  const pct = ((limit - MIN) / (MAX - MIN)) * 100
  const sides = [
    { key: 'ahead', title: 'Goes ahead', jobs: JOBS.filter((j) => j.price <= limit), box: 'bg-white', chip: 'bg-[#e7efe9] text-[#24472f]' },
    { key: 'quote', title: 'Quoted to you first', jobs: JOBS.filter((j) => j.price > limit), box: 'bg-[#1a1a1a] text-[#fafaf7]', chip: 'bg-[#fafaf7] text-[#1a1a1a]' },
  ]

  return (
    <div className="mt-10 md:mt-12">
      <div className="grid items-end gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-10">
        <div>
          <label htmlFor={id} className="text-[16px] text-[#3a3735]">
            Your approval limit
          </label>
          <output htmlFor={id} aria-live="polite" className="font-ticker block min-w-[3.2em] text-[clamp(40px,5vw,70px)] leading-[0.95] text-[#1a1a1a]">
            {fmt(limit)}
          </output>
        </div>
        <div className="sm:pb-3">
          <input
            id={id}
            type="range"
            min={MIN}
            max={MAX}
            step={50}
            value={limit}
            aria-valuetext={fmt(limit)}
            onChange={(e) => setLimit(Number(e.target.value))}
            className="briks-limit w-full"
            style={{ ['--pct' as string]: `${pct}%` }}
          />
          <div aria-hidden="true" className="mt-1 flex justify-between text-[15px] text-[#3a3735]">
            <span>{fmt(MIN)}</span>
            <span>{fmt(MAX)}</span>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-[3px] md:grid-cols-2">
        {sides.map((s) => (
          <div key={s.key} className={`min-h-[148px] md:min-h-[232px] p-5 sm:p-7 ${s.box}`}>
            <h3 className="font-display flex items-baseline justify-between gap-4 text-[22px] font-bold leading-tight md:text-[24px]">
              {s.title}
              <span className="font-ticker text-[24px]">{s.jobs.length}</span>
            </h3>
            <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0">
              {s.jobs.map((j) => (
                <motion.li
                  key={j.job}
                  layoutId={calm ? undefined : `limit-${j.job}`}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`rounded-[3px] px-3 py-2 text-[15px] font-medium ${s.chip}`}
                >
                  {j.job} <span className="tabular-nums opacity-80">{fmt(j.price)}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-4 max-w-[46rem] text-[15px] leading-relaxed text-[#3a3735]">
        Demonstration only. These jobs and amounts show how a limit works; they are not a price list or a quote. Every job is
        priced on its own.
      </p>
      <style>{`
        .briks-limit { -webkit-appearance: none; appearance: none; height: 44px; background: transparent; cursor: grab; }
        .briks-limit:active { cursor: grabbing; }
        .briks-limit::-webkit-slider-runnable-track { height: 6px; background: linear-gradient(to right, #8a6e3f var(--pct), #cfc6b3 var(--pct)); }
        .briks-limit::-moz-range-track { height: 6px; background: #cfc6b3; }
        .briks-limit::-moz-range-progress { height: 6px; background: #8a6e3f; }
        .briks-limit::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 40px; margin-top: -17px; border-radius: 4px; background: #1a1a1a; border: 0; transition: background-color .15s; }
        .briks-limit::-moz-range-thumb { width: 22px; height: 40px; border-radius: 4px; background: #1a1a1a; border: 0; }
        .briks-limit:hover::-webkit-slider-thumb { background: #6a5530; }
      `}</style>
    </div>
  )
}

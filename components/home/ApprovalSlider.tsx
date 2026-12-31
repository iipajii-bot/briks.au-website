'use client'

import { motion } from 'framer-motion'
import { useCalmMotion } from '@/components/motion/useCalmMotion'
import { useId, useState } from 'react'

/**
 * Drag your approval limit and watch which example jobs go ahead and which come to you
 * as a quote first. Prices are typical amounts from real Briks invoices in 2026, inc GST
 * (docs/trust-pack/price-sources.md), shown as examples only.
 */
const JOBS = [
  { job: 'Garage remote replaced', price: 165 },
  { job: 'Leaking tap repaired', price: 220 },
  { job: 'Gutters cleaned', price: 275 },
  { job: 'Blocked kitchen sink cleared', price: 301 },
  { job: 'Front door lock replaced', price: 331 },
  { job: 'Water leak found and repaired', price: 428 },
  { job: 'Roof tiles replaced', price: 660 },
  { job: 'Split system installed', price: 1540 },
]
const ease = [0.16, 1, 0.3, 1] as const
const fmt = (n: number) => `$${n.toLocaleString('en-AU')}`

export default function ApprovalSlider() {
  const [limit, setLimit] = useState(500)
  const reduced = useCalmMotion()
  const id = useId()
  const ahead = JOBS.filter((j) => j.price <= limit).length
  const pct = ((limit - 200) / (1000 - 200)) * 100

  return (
    <div className="rounded-lg border border-[#c0bcb4] bg-white p-5 shadow-[0_24px_60px_-36px_rgba(26,26,26,0.45)] sm:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-heading text-[13px] font-semibold uppercase tracking-[0.14em] text-[#5a5650]">
          Your approval limit
        </label>
        <span className="font-display text-[34px] font-bold leading-none text-[#1a1a1a]" aria-live="polite">
          {fmt(limit)}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={200}
        max={1000}
        step={50}
        value={limit}
        onChange={(e) => setLimit(Number(e.target.value))}
        className="briks-range mt-4 w-full"
        style={{ ['--pct' as string]: `${pct}%` }}
      />
      <div className="mt-1 flex justify-between text-[12px] text-[#5a5650]">
        <span>$200</span>
        <span>$1,000</span>
      </div>

      <p className="font-heading mt-5 text-[14px] font-semibold text-[#1a1a1a]">
        {ahead} go ahead · {JOBS.length - ahead} quoted to you first
      </p>
      <ul className="m-0 mt-3 list-none divide-y divide-[#e2ddd3] p-0">
        {JOBS.map((j) => {
          const ok = j.price <= limit
          return (
            <li key={j.job} className="flex items-center justify-between gap-3 py-2.5">
              <span className="min-w-0">
                <span className="block truncate text-[14.5px] font-medium text-[#1a1a1a]">{j.job}</span>
                <span className="block text-[12.5px] text-[#5a5650]">about {fmt(j.price)}</span>
              </span>
              <motion.span
                key={ok ? 'ok' : 'quote'}
                initial={reduced ? false : { opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease }}
                className={`font-heading shrink-0 rounded-sm px-2 py-1 text-[11px] font-semibold ${
                  ok ? 'bg-[#e7efe9] text-[#2f5a40]' : 'bg-[#1a1a1a] text-[#fafaf7]'
                }`}
              >
                {ok ? 'Goes ahead' : 'Quote to you'}
              </motion.span>
            </li>
          )
        })}
      </ul>
      <p className="mt-4 rounded-sm border border-[#e2ddd3] bg-[#fafaf7] px-3 py-2 text-[12.5px] leading-relaxed text-[#5a5650]">
        <strong className="font-semibold text-[#1a1a1a]">Demonstration only.</strong> These jobs and amounts are an
        illustration of how an approval limit works, not a price list or a quote. Every job is priced on its own and
        quoted to you before work starts.
      </p>
      <style>{`
        .briks-range { -webkit-appearance: none; appearance: none; height: 28px; background: transparent; cursor: pointer; }
        .briks-range::-webkit-slider-runnable-track { height: 6px; border-radius: 9999px; background: linear-gradient(to right, #8a6e3f var(--pct), #e2ddd3 var(--pct)); }
        .briks-range::-moz-range-track { height: 6px; border-radius: 9999px; background: #e2ddd3; }
        .briks-range::-moz-range-progress { height: 6px; border-radius: 9999px; background: #8a6e3f; }
        .briks-range::-webkit-slider-thumb { -webkit-appearance: none; width: 26px; height: 26px; margin-top: -10px; border-radius: 9999px; background: #fff; border: 2px solid #1a1a1a; box-shadow: 0 4px 12px -4px rgba(26,26,26,.5); }
        .briks-range::-moz-range-thumb { width: 22px; height: 22px; border-radius: 9999px; background: #fff; border: 2px solid #1a1a1a; }
        .briks-range:focus-visible { outline: 2px solid #8a6e3f; outline-offset: 4px; }
      `}</style>
    </div>
  )
}

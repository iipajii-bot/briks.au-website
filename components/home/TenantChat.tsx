'use client'

import { motion, useInView } from 'framer-motion'
import { useCalmMotion } from '@/components/motion/useCalmMotion'
import { useRef } from 'react'

/**
 * A tenant reports a repair by text and Briks handles it. Messages appear one by one when
 * scrolled into view. Example only: no names, no address.
 */
const MSGS: { from: 'tenant' | 'briks'; text: string; time: string }[] = [
  { from: 'tenant', text: 'Hi, the kitchen tap won’t stop dripping. It’s getting worse.', time: '8:12am' },
  { from: 'briks', text: 'Thanks for letting us know. Is water pooling anywhere, or just the drip?', time: '8:14am' },
  { from: 'tenant', text: 'Just the drip. Photo attached.', time: '8:15am' },
  { from: 'briks', text: 'Got it. A licensed plumber can come Thursday between 10 and 12. Does that work?', time: '8:31am' },
  { from: 'tenant', text: 'Perfect, I’ll be home.', time: '8:33am' },
]
const ease = [0.16, 1, 0.3, 1] as const

export default function TenantChat() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })
  const reduced = useCalmMotion()
  const show = inView || reduced

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[380px]">
      <div className="rounded-[28px] border border-[#c0bcb4] bg-[#1a1a1a] p-2 shadow-[0_30px_70px_-40px_rgba(26,26,26,0.6)]">
        <div className="overflow-hidden rounded-[22px] bg-[#fafaf7]">
          <div className="flex items-center justify-between border-b border-[#e2ddd3] px-4 py-3">
            <div>
              <p className="font-heading text-[14px] font-semibold text-[#1a1a1a]">Briks Maintenance Line</p>
              <p className="text-[12px] text-[#5a5650]">Text message</p>
            </div>
            <span className="font-heading rounded-sm border border-[#c0bcb4] px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#5a5650]">
              Example
            </span>
          </div>
          <ul className="m-0 flex min-h-[360px] list-none flex-col gap-2.5 p-4">
            {MSGS.map((m, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={show ? { opacity: 1, y: 0, scale: 1 } : undefined}
                transition={{ duration: reduced ? 0 : 0.5, ease, delay: reduced ? 0 : 0.3 + i * 0.75 }}
                className={m.from === 'tenant' ? 'self-start' : 'self-end'}
              >
                <p
                  className={`m-0 max-w-[260px] rounded-2xl px-3.5 py-2.5 text-[14px] leading-snug ${
                    m.from === 'tenant'
                      ? 'rounded-bl-sm bg-white text-[#1a1a1a] ring-1 ring-[#e2ddd3]'
                      : 'rounded-br-sm bg-[#1a1a1a] text-[#fafaf7]'
                  }`}
                >
                  {m.text}
                </p>
                <p className={`m-0 mt-1 text-[11px] text-[#5a5650] ${m.from === 'tenant' ? '' : 'text-right'}`}>
                  {m.from === 'tenant' ? 'Tenant' : 'Briks'} · {m.time}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={show ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: reduced ? 0 : 0.6, ease, delay: reduced ? 0 : 0.3 + MSGS.length * 0.75 }}
        className="font-heading absolute right-2 bottom-10 flex items-center gap-2 rounded-md bg-[#8a6e3f] px-3 py-2 text-[12.5px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(26,26,26,0.6)] sm:-right-10"
      >
        <span aria-hidden className="h-2 w-2 rounded-full bg-white" /> Booked · Plumber · Thu 10 to 12
      </motion.div>
    </div>
  )
}

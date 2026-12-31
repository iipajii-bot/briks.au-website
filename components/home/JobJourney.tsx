'use client'

import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useCalmMotion } from '@/components/motion/useCalmMotion'
import { useEffect, useRef, useState } from 'react'

/**
 * "How it works" as one job travelling through the five steps. Desktop: the job card sticks
 * beside the steps and changes as each step scrolls into the middle of the screen.
 * Phones: no sticking, each step carries its own small card. Example only.
 */
type Step = { title: string; body: string }
const ease = [0.16, 1, 0.3, 1] as const
const STAGES = ['Reported', 'Triaged', 'Booked', 'Checked', 'Reported Friday']

function CardBody({ i }: { i: number }) {
  if (i === 0)
    return (
      <div>
        <p className="font-heading text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a6e3f]">New request · by text · 8:12am</p>
        <p className="font-display mt-2 text-[26px] font-bold leading-tight text-[#1a1a1a]">Kitchen tap dripping</p>
        <p className="mt-1 text-[14px] text-[#5a5650]">Para Hills · photo attached</p>
        <div className="mt-5 rounded-md border border-[#e2ddd3] bg-[#fafaf7] p-3 text-[14px] leading-snug text-[#3a3735]">
          “The kitchen tap won’t stop dripping. It’s getting worse.”
        </div>
      </div>
    )
  if (i === 1)
    return (
      <div>
        <p className="font-heading text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a6e3f]">How urgent is it?</p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {['Emergency', 'Urgent', 'Routine'].map((u) => (
            <span
              key={u}
              className={`font-heading rounded-sm px-2 py-2.5 text-center text-[13px] font-semibold ${
                u === 'Routine' ? 'bg-[#1a1a1a] text-[#fafaf7]' : 'border border-[#e2ddd3] text-[#8a857c]'
              }`}
            >
              {u}
            </span>
          ))}
        </div>
        <p className="mt-4 text-[14px] leading-relaxed text-[#3a3735]">No water pooling, no risk to the property. Booked in order, under your approval limit.</p>
      </div>
    )
  if (i === 2)
    return (
      <div>
        <p className="font-heading text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a6e3f]">Booked</p>
        <dl className="m-0 mt-3 divide-y divide-[#e2ddd3] text-[14px]">
          {[
            ['Trade', 'Licensed plumber'],
            ['When', 'Thursday, 10am to 12pm'],
            ['Access', 'Tenant home, confirmed by text'],
            ['Property manager', 'Updated, nothing to do'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#5a5650]">{k}</dt>
              <dd className="m-0 text-right font-medium text-[#1a1a1a]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    )
  if (i === 3)
    return (
      <div>
        <p className="font-heading text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a6e3f]">Checked before it closes</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {['Before', 'After'].map((b) => (
            <div key={b} className="flex aspect-[4/3] items-end rounded-sm bg-[repeating-linear-gradient(135deg,#efeae0_0_8px,#f6f2ea_8px_16px)] p-2">
              <span className="font-heading rounded-sm bg-white px-1.5 py-0.5 text-[11px] font-semibold text-[#1a1a1a]">{b} photo</span>
            </div>
          ))}
        </div>
        <ul className="m-0 mt-3 list-none space-y-1.5 p-0 text-[14px] text-[#1a1a1a]">
          {['Photos match the job', 'Invoice matches the work', 'Tenant confirms it’s fixed'].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span aria-hidden className="grid h-4 w-4 place-items-center rounded-sm bg-[#2f5a40] text-[10px] text-white">✓</span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    )
  return (
    <div>
      <p className="font-heading text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a6e3f]">Friday report</p>
      <div className="mt-3 flex items-center justify-between gap-4 rounded-md border border-[#e2ddd3] p-3">
        <div className="min-w-0">
          <p className="truncate text-[15px] font-medium text-[#1a1a1a]">Kitchen tap dripping</p>
          <p className="text-[13px] text-[#5a5650]">Para Hills · Plumber · Thu</p>
        </div>
        <span className="font-heading shrink-0 rounded-sm bg-[#e7efe9] px-2 py-1 text-[11px] font-semibold text-[#2f5a40]">Done</span>
      </div>
      <p className="mt-4 text-[14px] leading-relaxed text-[#3a3735]">One email on Friday with every job that week, the photos and anything waiting on you.</p>
    </div>
  )
}

function JobCard({ active, reduced }: { active: number; reduced: boolean }) {
  return (
    <div className="rounded-lg border border-[#c0bcb4] bg-white shadow-[0_24px_60px_-36px_rgba(26,26,26,0.45)]">
      <div className="flex items-center justify-between border-b border-[#e2ddd3] px-5 py-3">
        <span className="font-heading text-[13px] font-semibold text-[#1a1a1a]">Job BRK-1052</span>
        <span className="font-heading rounded-sm border border-[#c0bcb4] px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#5a5650]">Example</span>
      </div>
      <ol aria-label="Job progress" className="m-0 flex list-none gap-1 px-5 pt-4 p-0">
        {STAGES.map((s, i) => (
          <li key={s} className="flex-1">
            <span className="block h-1 overflow-hidden rounded-full bg-[#ebe6dc]">
              <motion.span
                className="block h-full bg-[#8a6e3f]"
                initial={false}
                animate={{ width: i <= active ? '100%' : '0%' }}
                transition={{ duration: reduced ? 0 : 0.5, ease }}
              />
            </span>
            <span className={`font-heading mt-1.5 hidden text-[10.5px] font-semibold uppercase tracking-[0.08em] lg:block ${i <= active ? 'text-[#1a1a1a]' : 'text-[#8a857c]'}`}>
              {s}
            </span>
          </li>
        ))}
      </ol>
      <div className="relative min-h-[260px] px-5 py-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
          >
            <CardBody i={active} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function StepItem({ step, i, onEnter, active }: { step: Step; i: number; onEnter: (i: number) => void; active: boolean }) {
  const ref = useRef<HTMLLIElement>(null)
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' })
  useEffect(() => {
    if (inView) onEnter(i)
  }, [inView, i, onEnter])
  return (
    <li ref={ref} className="border-t-2 border-[#1a1a1a] py-6 md:flex md:min-h-[46vh] md:flex-col md:justify-center md:border-t md:border-[#c9c2b4] md:py-10">
      <span className={`font-ticker text-[15px] transition-colors ${active ? 'text-[#8a6e3f]' : 'text-[#8a857c]'}`}>{String(i + 1).padStart(2, '0')}</span>
      <h3 className={`font-display mt-2 text-[24px] font-bold leading-tight transition-colors md:text-[32px] ${active ? 'text-[#1a1a1a]' : 'text-[#1a1a1a] md:text-[#7a746a]'}`}>
        {step.title}
      </h3>
      <p className={`mt-3 max-w-[30rem] text-[16px] leading-relaxed transition-colors ${active ? 'text-[#3a3735]' : 'text-[#3a3735] md:text-[#7a746a]'}`}>{step.body}</p>
      <div className="mt-5 md:hidden">
        <div className="rounded-lg border border-[#c0bcb4] bg-white p-4">
          <CardBody i={i} />
        </div>
      </div>
    </li>
  )
}

export default function JobJourney({ steps }: { steps: readonly Step[] }) {
  const [active, setActive] = useState(0)
  const reduced = useCalmMotion()
  return (
    <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-12">
      <ol className="m-0 list-none p-0 md:col-span-6">
        {steps.map((s, i) => (
          <StepItem key={s.title} step={s} i={i} onEnter={setActive} active={active === i} />
        ))}
      </ol>
      <div className="hidden md:col-span-6 md:block">
        <div className="sticky top-[calc(50vh-190px)]">
          <JobCard active={active} reduced={reduced} />
        </div>
      </div>
    </div>
  )
}

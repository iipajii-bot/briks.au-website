import Image from 'next/image'
import type { ReactNode } from 'react'

/**
 * How it works, as one job read left to right. Each step shows the thing it produces.
 * Example content only: no address, name, price or response time.
 */
type Step = { title: string; body: string }

const panel = 'flex h-[168px] flex-col justify-center bg-white p-4'

const PROOF: ReactNode[] = [
  <div key="0" className={panel}>
    <p className="self-start rounded-[10px] rounded-bl-[2px] bg-[#f3efe5] px-3 py-2 text-[15px] leading-snug text-[#1a1a1a]">Kitchen tap won&rsquo;t stop dripping</p>
    <p className="mt-2 self-end rounded-[10px] rounded-br-[2px] bg-[#1a1a1a] px-3 py-2 text-[15px] leading-snug text-[#fafaf7]">Got it. Is water pooling?</p>
  </div>,
  <div key="1" className={`${panel} gap-1.5`}>
    {['Emergency', 'Urgent', 'Routine'].map((u) => (
      <span key={u} className={`font-heading px-3 py-1.5 text-[14px] font-semibold ${u === 'Routine' ? 'bg-[#1a1a1a] text-[#fafaf7]' : 'bg-[#f3efe5] text-[#5a5650]'}`}>
        {u}
      </span>
    ))}
  </div>,
  <div key="2" className={panel}>
    <p className="font-display text-[24px] font-bold leading-none text-[#1a1a1a]">Thursday</p>
    <p className="mt-1.5 text-[15px] text-[#1a1a1a]">10am to 12pm, plumber</p>
    <p className="mt-3 border-t border-[#e2ddd3] pt-3 text-[14px] text-[#5a5650]">Tenant home, confirmed by text</p>
  </div>,
  <div key="3" className="relative h-[168px] overflow-hidden bg-[#ebe4d4]">
    <Image src="/stock/maintenance.jpg" alt="A hand tightening a tap under a basin with a wrench" fill sizes="(min-width: 1024px) 220px, 90vw" className="object-cover object-[80%_40%]" />
  </div>,
  <div key="4" className={panel}>
    <p className="text-[14px] text-[#5a5650]">Friday report</p>
    <p className="mt-1 text-[16px] font-medium leading-snug text-[#1a1a1a]">Kitchen tap dripping</p>
    <span className="font-heading mt-3 self-start bg-[#e7efe9] px-2.5 py-1 text-[14px] font-semibold text-[#2f5a40]">Done, photos attached</span>
  </div>,
]

export default function JobDocket({ steps }: { steps: readonly Step[] }) {
  return (
    <ol className="m-0 mt-12 grid list-none gap-10 p-0 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
      {steps.map((s, i) => (
        <li key={s.title} className="group relative">
          <div className="border border-[#d8d0bf] lg:border-r-0 lg:group-last:border-r">{PROOF[i]}</div>
          <div className="lg:pr-6">
            <div aria-hidden="true" className="relative mt-6 hidden h-3 lg:-mr-6 lg:block">
              <span className="absolute left-0 right-0 top-[5px] h-[2px] bg-[#8a6e3f] group-last:right-auto group-last:w-3" />
              <span className="absolute left-0 top-0 h-3 w-3 bg-[#8a6e3f]" />
            </div>
            <p aria-hidden="true" className="font-ticker m-0 mt-5 text-[18px] leading-none text-[#6a5530] lg:hidden">{i + 1}</p>
            <h3 className="font-display mt-2 lg:mt-5 text-[21px] font-bold leading-[1.15] text-[#1a1a1a]">
              {s.title}
            </h3>
            <p className="mt-2 text-[16px] leading-[1.55] text-[#3a3735]">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

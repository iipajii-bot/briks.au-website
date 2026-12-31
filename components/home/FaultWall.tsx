'use client'

import Image from 'next/image'
import { useState } from 'react'
import { FAULTS } from './homeContent'

/**
 * The page's one memorable part: nine real faults from one rental, numbered like a condition
 * report. Point at (or tap, or tab to) a photo or a line and its partner lights up.
 */
export default function FaultWall() {
  const [on, setOn] = useState(0)
  return (
    <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-12">
      <div className="grid grid-cols-3 gap-[3px] lg:col-span-7">
        {FAULTS.map((f, i) => {
          const active = i === on
          return (
            <button
              key={f.img}
              type="button"
              aria-pressed={active}
              aria-label={`${i + 1}. ${f.fault}. We would book: ${f.trade}`}
              onMouseEnter={() => setOn(i)}
              onFocus={() => setOn(i)}
              onClick={() => setOn(i)}
              className="group relative aspect-square cursor-pointer overflow-hidden bg-[#ebe4d4] focus-visible:z-10"
            >
              <Image
                src={f.img}
                alt={f.alt}
                fill
                sizes="(min-width: 1024px) 220px, 33vw"
                className={`object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${active ? 'scale-[1.05]' : ''}`}
              />
              <span aria-hidden="true" className={`absolute inset-0 transition-shadow duration-200 ${active ? 'shadow-[inset_0_0_0_4px_#8a6e3f]' : ''}`} />
              <span
                aria-hidden="true"
                className={`font-ticker absolute left-0 top-0 grid h-8 w-8 place-items-center text-[16px] transition-colors duration-200 ${active ? 'bg-[#8a6e3f] text-white' : 'bg-white text-[#1a1a1a]'}`}
              >
                {i + 1}
              </span>
            </button>
          )
        })}
      </div>
      {/* Phones and tablets: one line that follows the photo you tap, instead of nine rows of scrolling */}
      <div className="-mt-3 bg-[#f3efe5] p-5 lg:hidden" aria-live="polite">
        <p className="font-display m-0 text-[24px] font-bold leading-tight text-[#1a1a1a]">{FAULTS[on].fault}</p>
        <p className="m-0 mt-2 flex items-baseline justify-between gap-4 text-[16px] text-[#3a3735]">
          <span>
            We&rsquo;d book: <span className="font-semibold text-[#6a5530]">{FAULTS[on].trade}</span>
          </span>
          <span className="shrink-0 text-[15px] text-[#5a5650]">Tap a photo</span>
        </p>
      </div>
      <ol className="m-0 hidden list-none flex-col justify-between p-0 lg:col-span-5 lg:flex">
        {FAULTS.map((f, i) => {
          const active = i === on
          return (
            <li
              key={f.img}
              onMouseEnter={() => setOn(i)}
              className={`grid flex-1 grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-3 border-b px-3 py-3 transition-colors duration-200 ${active ? 'border-[#8a6e3f] bg-[#f3efe5]' : 'border-[#e2ddd3]'}`}
            >
              <span className={`font-ticker text-[18px] ${active ? 'text-[#6a5530]' : 'text-[#5a5650]'}`}>{i + 1}</span>
              <span className="text-[16px] leading-snug text-[#1a1a1a]">{f.fault}</span>
              <span className={`font-heading text-right text-[14px] font-semibold transition-colors duration-200 ${active ? 'text-[#6a5530]' : 'text-[#5a5650]'}`}>{f.trade}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

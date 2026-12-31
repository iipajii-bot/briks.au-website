'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { useCalmMotion } from '@/components/motion/useCalmMotion'
import { CHASING } from './homeContent'

/**
 * The chasing nobody quotes for. As the band scrolls through, each line is crossed off.
 * The lines are plain text; reduced motion shows them uncrossed.
 */
function Line({ text, i, progress, calm }: { text: string; i: number; progress: MotionValue<number>; calm: boolean }) {
  const start = 0.32 + i * 0.09
  const size = useTransform(progress, [start, start + 0.08], ['0% 3px', '100% 3px'])
  const color = useTransform(progress, [start, start + 0.08], ['#fafaf7', '#d9c7a6'])
  return (
    <li className="py-1.5">
      <motion.span
        style={calm ? undefined : { backgroundSize: size, color }}
        className="bg-[linear-gradient(#d9c7a6,#d9c7a6)] bg-[length:0%_3px] bg-[position:0_56%] bg-no-repeat text-[#fafaf7] [-webkit-box-decoration-break:slice]"
      >
        {text}
      </motion.span>
    </li>
  )
}

export default function ChasingBand() {
  const ref = useRef<HTMLElement>(null)
  const calm = useCalmMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return (
    <section ref={ref} aria-labelledby="problem-h" className="bg-[#6a5530] text-[#fafaf7]">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8 md:py-32">
        <h2 id="problem-h" className="m-0 max-w-[34rem] font-heading text-[24px] font-semibold leading-snug md:text-[28px]">
          Booking the tradie is the easy part. This is the part we take off you:
        </h2>
        <ul className="font-display m-0 mt-8 list-none p-0 text-[clamp(28px,4.7vw,60px)] font-bold leading-[1.12]">
          {CHASING.map((t, i) => (
            <Line key={t} text={t} i={i} progress={scrollYProgress} calm={calm} />
          ))}
        </ul>
        <p className="mt-10 max-w-[38rem] text-[18px] leading-[1.7] text-white md:ml-auto">
          We don&rsquo;t count a repair as done when someone is booked. It&rsquo;s done when it&rsquo;s fixed, the tenant
          knows, and the photos are with you.
        </p>
      </div>
    </section>
  )
}

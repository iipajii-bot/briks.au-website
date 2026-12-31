'use client'

import SplitText from '@/components/motion/SplitText'
import WordRotator from '@/components/motion/WordRotator'

const ROTATING = ['headache.', 'chasing.', 'phone tag.', 'follow-ups.', 'paperwork.']

/**
 * Homepage H1: "Tenants call us. We save you the [headache. / chasing. / …]"
 * The full sentence is always in the DOM for search engines and screen readers;
 * the animated version is decorative.
 */
export default function HeroHeadline({ id, className }: { id: string; className: string }) {
  return (
    <h1 id={id} className={className}>
      <span className="sr-only">Tenants call us. We save you the headache.</span>
      <span aria-hidden="true">
        <SplitText as="span" text="Tenants call us." delay={0.05} className="block" />
        <span className="block">
          <SplitText as="span" text="We save you the" delay={0.35} />{' '}
          <span className="inline-block text-[#8a6e3f]">
            <WordRotator words={ROTATING} intervalMs={2200} startDelayMs={700} />
          </span>
        </span>
      </span>
    </h1>
  )
}

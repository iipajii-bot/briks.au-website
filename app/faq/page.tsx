import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import PageHero from '@/components/sections/PageHero'
import ImageBanner from '@/components/sections/ImageBanner'
import FAQAccordion from '@/components/sections/FAQAccordion'
import MovingBorder from '@/components/effects/MovingBorder'
import { FAQ_GENERAL, FAQ_PROPERTY_MANAGERS, FAQ_LANDLORDS, FAQ_HOMEOWNERS, FAQ_TRADES } from '@/lib/faqs'
import { SITE } from '@/lib/constants'
import { IMAGES } from '@/lib/images'

export const metadata: Metadata = {
  title: 'FAQ: Rental Maintenance Coordination in Adelaide | Briks',
  description:
    'Answers for Adelaide property managers, agencies and landlords on how Briks coordinates rental repairs, approval limits, tenant access and the Friday report.',
  alternates: { canonical: '/faq' },
}

/** One FAQ page (18 Dec 2026): the old /faq/* sub-pages redirect to these anchors. */
const sections = [
  { id: 'property-managers', label: 'Property managers and agencies', items: FAQ_PROPERTY_MANAGERS },
  { id: 'landlords', label: 'Self-managing landlords', items: FAQ_LANDLORDS },
  { id: 'homeowners', label: 'Homeowners', items: FAQ_HOMEOWNERS },
  { id: 'trades', label: 'Tradies joining Briks', items: FAQ_TRADES },
]

const faqPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [...FAQ_GENERAL, ...sections.flatMap((x) => x.items)].map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${SITE.url}/faq` },
  ],
}

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }}
      />

      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Questions{' '}
            <span className="text-[#8a6e3f]">people ask first.</span>
          </>
        }
        subtitle={
          <>
            The questions property managers, landlords and homeowners ask
            before sending Briks their first job, all on one page.
          </>
        }
      />

      <section className="relative pt-4 pb-10 md:pb-14 bg-[#ffffff]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ImageBanner
            src={IMAGES.faq}
            alt="Notebook and pen — questions answered"
            aspect="banner"
          />
        </div>
      </section>

      {/* General Q&A */}
      <section className="relative py-20 md:py-28 bg-[#fafaf7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion items={FAQ_GENERAL} />
        </div>
      </section>

      {/* Audience sections */}
      <nav aria-label="FAQ sections" className="bg-[#ffffff] border-t border-[#e2ddd3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap gap-2">
          {sections.map((x) => (
            <a key={x.id} href={`#${x.id}`} className="inline-flex min-h-[44px] items-center border border-[#d9d3c7] bg-[#fafaf7] px-4 text-[15px] text-[#1a1a1a] hover:border-[#1a1a1a]">
              {x.label}
            </a>
          ))}
        </div>
      </nav>
      {sections.map((x, i) => (
        <section key={x.id} id={x.id} aria-labelledby={`${x.id}-h`} className={`relative py-16 md:py-20 scroll-mt-24 ${i % 2 ? 'bg-[#fafaf7]' : 'bg-[#ffffff]'}`}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id={`${x.id}-h`} className="font-display text-3xl md:text-4xl leading-[1.05] tracking-[-0.02em] text-[#1a1a1a] mb-8" style={{ fontWeight: 700 }}>
              {x.label}
            </h2>
            <FAQAccordion items={x.items} />
          </div>
        </section>
      ))}

      {/* Closer */}
      <section className="relative py-24 md:py-28 bg-[#fafaf7]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="font-display text-3xl md:text-4xl text-[#1a1a1a] mb-5 tracking-[-0.02em]"
            style={{ fontWeight: 700 }}
          >
            Question not here?
          </h2>
          <p className="text-[#3a3735] text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Email{' '}
            <a
              href={`mailto:${SITE.email}`}
              className="text-[#8a6e3f] hover:text-[#b89868] underline underline-offset-4"
            >
              {SITE.email}
            </a>{' '}
            or book a 15-minute call. If three people ask the same question, we add it to this page.
          </p>
          <MovingBorder href="/contact">
            Talk to us
            <ArrowRight size={16} aria-hidden />
          </MovingBorder>
        </div>
      </section>
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageHero from '@/components/sections/PageHero'
import TestimonialsGrid from '@/components/sections/TestimonialsGrid'
import FooterCTA from '@/components/sections/FooterCTA'
const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/place/Briks+Building+Services/data=!4m7!3m6!1s0x67af86ca848dc0bd:0xac202540af493e3a!8m2!3d-35.000767!4d138.6111598!16s%2Fg%2F11zh0_22tr!19sChIJvcCNhMqGr2cROj5Jr0AlIKw'
import { SITE } from '@/lib/constants'

export const metadata: Metadata = {
  title: { absolute: 'Reviews | Briks Building Services Adelaide' },
  description:
    'What Adelaide homeowners, landlords, property managers and business owners say about working with Briks Building Services.',
  alternates: { canonical: '/reviews' },
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Reviews', item: `${SITE.url}/reviews` },
  ],
}

// Review + aggregateRating schema — first-party testimonials marked up against
// the LocalBusiness node defined on the homepage.
const reviewSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE.url}/#localbusiness`,
  name: SITE.name,
  url: SITE.url,
  // No aggregateRating / review markup: self-serving reviews (see lib/testimonials.ts).
}

export default function ReviewsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(reviewSchema).replace(/</g, '\\u003c'),
        }}
      />

      <PageHero
        eyebrow="Customer reviews"
        title={
          <>
            What Adelaide says{' '}
            <span className="text-[#8a6e3f]">about working with Briks.</span>
          </>
        }
        subtitle={
          <>
            Homeowners, landlords, property managers and business owners — every
            review below is from a real Briks job, published with the customer’s
            permission.
          </>
        }
      />

      <TestimonialsGrid eyebrow="Google reviews" title={<>Every word, unedited.</>} />

      {/* Always link the live Google profile: the source of every review shown here. */}
      <section className="py-12 bg-[#fafaf7] border-t border-[#e2ddd3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-md border border-[#1a1a1a] px-5 min-h-[44px] text-sm font-semibold text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white transition-colors"
          >
            Read all our reviews on Google <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* Cross-link to how we work */}
      <section className="relative py-16 md:py-20 bg-[#ffffff] border-t border-[#e2ddd3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="eyebrow mb-4">
            See how a job runs
          </p>
          <h2
            className="text-[#1a1a1a] text-3xl md:text-4xl tracking-[-0.02em] leading-[1.1] mb-8"
            style={{ fontFamily: 'var(--font-bricolage)', fontWeight: 600 }}
          >
            From first call to final invoice.
          </h2>
          <Link
            href="/how-it-works"
            className="group inline-flex items-center gap-2 text-sm text-[#1a1a1a] hover:text-[#8a6e3f] transition-colors"
            style={{ fontFamily: 'var(--font-inter-tight)', fontWeight: 600 }}
          >
            How it works
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </section>

      <FooterCTA />
    </>
  )
}

// Customer reviews shown on the site. Real Google reviews only; never invent or edit one.
// No review schema markup: Google treats a business marking up its own reviews as
// self-serving, so these render as page content only.

export type Testimonial = {
  id: string
  pullQuote: string // 1-sentence headline pulled from the body
  body: string // full testimonial
  author: string // first name + last initial
  role: string // 'Property Manager', 'Restaurant Owner', etc.
  suburb?: string
  audience: 'homeowners' | 'landlords' | 'property-managers' | 'businesses' | 'renovations'
  publishedAt: string // ISO date
  rating: number // 1-5
  /** Our own one-line description of what the review is about (never presented as the reviewer's words). Shown when `body` is empty. */
  summary?: string
  /** Where the full review lives (the Google profile). */
  sourceUrl?: string
}

// Real Google reviews only (owner, 16 Dec 2026). Source: the Briks Google Business Profile
// (https://www.google.com/maps/place/Briks+Building+Services). First name only.
// Text is word for word from Google (pasted by the owner 17 Dec 2026), typos included:
// never edit a reviewer's words.
const GOOGLE_PROFILE = 'https://www.google.com/maps/place/Briks+Building+Services/data=!4m7!3m6!1s0x67af86ca848dc0bd:0xac202540af493e3a!8m2!3d-35.000767!4d138.6111598!16s%2Fg%2F11zh0_22tr!19sChIJvcCNhMqGr2cROj5Jr0AlIKw'

const GOOGLE_REVIEWS: Testimonial[] = [
  {
    id: 'khushi-google',
    pullQuote: 'We receive regular updates and a clear report every Friday, so we always know what\'s happening with each job.',
    body: "Briks has been fantastic to work with. They look after maintenance across our entire rent roll at Harcourts Para Hills, and their team is always prompt, reliable and easy to deal with. We receive regular updates and a clear report every Friday, so we always know what's happening with each job. It takes a lot of pressure off our property management team and saves us valuable time. Couldn't recommend Briks and their team highly enough.",
    author: 'Khushi',
    role: 'Harcourts Para Hills, Google review',
    audience: 'property-managers',
    publishedAt: '2026-12-16',
    rating: 5,
    sourceUrl: GOOGLE_PROFILE,
  },
  {
    id: 'rakibul-google',
    pullQuote: 'Tenants contaced Briks directly as they handle all the maintenance requests for that property.',
    body: 'Briks was amazing. Had a water leak plumbing issue in the bahtroom at my rental property in lightsview. Tenants contaced Briks directly as they handle all the maintenance requests for that property. They reported to me about the issue with a very resonable quote to get it all sorted ASAP. Couldnt reccomend these guys enough to other landlords.',
    author: 'Rakibul',
    role: 'Landlord, Google review',
    suburb: 'Lightsview',
    audience: 'landlords',
    publishedAt: '2026-12-03',
    rating: 5,
    sourceUrl: GOOGLE_PROFILE,
  },
  {
    id: 'sayek-google',
    pullQuote: 'They made the whole process very easy for me to handle all my maintenance at my rental properties.',
    body: 'Briks did an amazing job. As a home owner they made the whole process very easy for me to handle all my maintenance at my rental properties. Havent had any issues and all my tenants are happy with the prompt service and response for any of their maintenance requests in adelaide.',
    author: 'Sayek',
    role: 'Rental property owner, Google review',
    audience: 'landlords',
    publishedAt: '2026-12-03',
    rating: 5,
    sourceUrl: GOOGLE_PROFILE,
  },
]

export const TESTIMONIALS: Testimonial[] = GOOGLE_REVIEWS.filter((t) => t.body.trim().length > 0 || !!t.summary?.trim())

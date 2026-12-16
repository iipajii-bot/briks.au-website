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
// Paste each reviewer's text into `body` and a short line from it into `pullQuote`, word for
// word from Google. Until then, an entry shows our own `summary` (clearly not a quote) and a
// link to the full review on Google.
const GOOGLE_PROFILE = 'https://www.google.com/maps/place/Briks+Building+Services/data=!4m7!3m6!1s0x67af86ca848dc0bd:0xac202540af493e3a!8m2!3d-35.000767!4d138.6111598!16s%2Fg%2F11zh0_22tr!19sChIJvcCNhMqGr2cROj5Jr0AlIKw'

const GOOGLE_REVIEWS: Testimonial[] = [
  {
    id: 'rakibul-google',
    pullQuote: '',
    body: '',
    author: 'Rakibul',
    role: 'Landlord, Google review',
    suburb: 'Lightsview',
    audience: 'landlords',
    publishedAt: '2026-12-09',
    rating: 5,
    summary: 'Landlord with a rental in Lightsview. Reviewed Briks after a bathroom plumbing leak: the tenants reported it straight to Briks, and a quote came through to approve.',
    sourceUrl: GOOGLE_PROFILE,
  },
  {
    id: 'sayek-google',
    pullQuote: '',
    body: '',
    author: 'Sayek',
    role: 'Rental property owner, Google review',
    audience: 'landlords',
    publishedAt: '2026-12-09',
    rating: 5,
    summary: 'Owns rental properties in Adelaide. Reviewed Briks for looking after the maintenance across those rentals and for how quickly tenants get a response.',
    sourceUrl: GOOGLE_PROFILE,
  },
  // Third Google review (5 stars): add the reviewer's first name and text here if it has text.
]

export const TESTIMONIALS: Testimonial[] = GOOGLE_REVIEWS.filter((t) => t.body.trim().length > 0 || !!t.summary?.trim())

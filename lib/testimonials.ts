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
}

// Real Google reviews only (owner, 16 Dec 2026). Source: the Briks Google Business Profile
// (https://www.google.com/maps/place/Briks+Building+Services). First name only.
// Paste each reviewer's text into `body` and a short line from it into `pullQuote`, word for
// word from Google. Entries with an empty body are hidden, so nothing shows until it is pasted.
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
  },
  // Third Google review (5 stars): add the reviewer's first name and text here if it has text.
]

export const TESTIMONIALS: Testimonial[] = GOOGLE_REVIEWS.filter((t) => t.body.trim().length > 0)

/**
 * Homepage copy that is also used in structured data (FAQPage, HowTo-style steps).
 * Keep every claim here true and checkable: no 24/7, no response guarantees,
 * no licence claim for Briks itself, no prices or fees.
 */

export const STEPS = [
  {
    title: 'The tenant reports it',
    body: 'Tenants call, text or email one Briks number, so repair calls stop landing on your property managers.',
  },
  {
    title: 'We work out how urgent it is',
    body: 'Emergency, urgent or routine. Emergencies get a make-safe first; routine jobs are booked in order.',
  },
  {
    title: 'We book the trade and the access',
    body: 'The right trade for the job, a time that suits the tenant, and updates to the tenant along the way.',
  },
  {
    title: 'We check the work',
    body: 'We review the trade\u2019s photos and invoice against the job before it is closed.',
  },
  {
    title: 'You get the Friday report',
    body: 'Every job that week in one email: what broke, who fixed it, photos, and anything waiting on your approval.',
  },
] as const

export const CHANGES = [
  'Every repair call from a tenant.',
  'Booking trades, chasing them and passing on updates.',
  'The messages that fill up the week.',
] as const

export const STAYS = [
  'Your owners and your relationship with them.',
  'Your approval limit. Anything over it is quoted to you first.',
  'Your preferred trades, if you have them. They work through us.',
] as const

export const APPROVALS = [
  { q: 'Routine repairs', a: 'Under the limit you set, they go ahead and appear on the Friday report with photos.' },
  { q: 'Bigger jobs', a: 'We email you the quote with photos, then call you the same day.' },
  { q: 'Your written approval', a: 'Work starts only once you approve the quote by email. No approval, no work.' },
  { q: 'Your owners', a: 'Stay with you. We never contact them without your written permission.' },
] as const

export const FAQS = [
  {
    q: 'What is an outsourced maintenance desk for a real estate agency?',
    a: 'It is a service that takes tenant repair requests off property managers. Tenants contact the desk directly. The desk works out how urgent each job is, books the right trade, arranges access, keeps the tenant and property manager updated and checks the finished work. The agency keeps its owners and its approval limits.',
  },
  {
    q: 'Who approves the work?',
    a: 'You do. Routine repairs under the approval limit you set go ahead straight away and appear on your Friday report. For anything bigger we email you the quote with photos and call you the same day; nothing starts until you approve it in writing.',
  },
  {
    q: 'What happens when a repair is over our approval limit?',
    a: 'We send you a quote first. Nothing goes ahead until you or the owner approve it. Jobs under your limit go ahead and appear on the Friday report.',
  },
  {
    q: 'Can we keep using our own trades?',
    a: 'Yes. Your preferred trades can come on board and work through Briks, so you still get one point of contact and the same report.',
  },
  {
    q: 'Who does the repair work?',
    a: 'Independent tradespeople: plumbers, electricians, gas fitters, carpenters, roof plumbers, painters, glaziers and others, licensed in South Australia where the work needs it. The trade does the repair; Briks books it, arranges access, keeps everyone updated and reviews the finished job.',
  },
  {
    q: 'What is not included?',
    a: 'Renovations, structural work and building projects are outside the maintenance desk. In a life-threatening emergency, tenants should call 000 first.',
  },
  {
    q: 'What if a tenant still calls the office?',
    a: 'Your team passes them the Briks number or forwards the message to us. Nothing needs to be entered twice, and the job appears on the Friday report.',
  },
  {
    q: 'Which areas do you cover?',
    a: 'The Adelaide metropolitan area.',
  },
  {
    q: 'What are your hours? Are you open on weekends and public holidays?',
    a: 'Briks is open 7 days, 8am to 6pm Adelaide time, public holidays included, with no Christmas close-down. Outside those hours tenants follow the make-safe steps on our help page, call 000 if anyone is in danger and leave a message, and we call back from 8am.',
  },
  {
    q: 'Is Briks a builder or a coordinator?',
    a: 'A coordinator. Briks takes the tenant call, books the trade, arranges access, keeps everyone updated and checks the finished work. The repair itself is done by independent trades, licensed in South Australia where the work needs it.',
  },
  {
    q: 'Do you work with self-managing landlords and homeowners too?',
    a: 'Yes. Self-managing landlords use the same service: the tenant calls Briks and the landlord approves the price before work starts. Homeowners can book private jobs with a written quote first.',
  },
  {
    q: 'How do we start?',
    a: 'With one job. Send us your next repair, or give one tenant our number, and tell us your approval limit. We arrange it, you approve as normal, and you judge us on how it went. If it works, send the next one. No contract and nothing to install.',
  },
] as const

/** The part nobody quotes for. Homepage problem section. */
export const CHASING = [
  'The tenant wasn\u2019t home, so access has to be booked again.',
  'The tradie has gone quiet.',
  'The owner wants to know if it\u2019s done yet.',
  'The invoice came. The photos didn\u2019t.',
] as const

/** The doubts that came up most when we tested the pitch. Answer first, plainly, no fees or margins. */
export const OBJECTIONS = [
  {
    q: 'We already use Tapi, or something like it.',
    a: 'Keep it. Add us as a tradie and send the job the way you do now. The software sends the reminders. We ring the tenant and the tradie when nobody answers them.',
  },
  {
    q: 'We have our own tradies.',
    a: 'Keep them too. We book your preferred trades, chase them and collect the photos. You still get one point of contact and one report.',
  },
  {
    q: 'I\u2019ve never heard of you.',
    a: 'Fair. Read our Google reviews, then ask for our insurance certificate and a sample Friday report before you send anything. Start with one job, not your whole rent roll.',
  },
  {
    q: 'What if the price is too high?',
    a: 'Say no. Anything over your limit comes to you as a written quote first, and nothing starts until you approve it. There is no contract holding you to us.',
  },
  {
    q: 'I don\u2019t have time to set up another system.',
    a: 'There isn\u2019t one. Nothing to install and no login to remember. Send the job by email or phone and tell us your approval limit.',
  },
] as const

/**
 * Real faults from one Adelaide rental, photographed on one walk-through (20 Nov 2026, 65 photos).
 * `trade` is who we would book, not a claim about who did the work. No address or tenant details.
 */
export const FAULTS = [
  { img: '/jobs/power-point.jpg', fault: 'Power point hanging off the wall', trade: 'Electrician', alt: 'A white double power point hanging by its wires from a hole in the wall' },
  { img: '/jobs/bath-taps.jpg', fault: 'Bath taps with no handles', trade: 'Plumber', alt: 'Three bare tap spindles above a white bath' },
  { img: '/jobs/oven.jpg', fault: 'Oven door that needs a proper clean', trade: 'Cleaner', alt: 'A hand holding open an oven door with baked-on brown grease on the glass' },
  { img: '/jobs/vanity.jpg', fault: 'Vanity doors hanging crooked', trade: 'Carpenter', alt: 'A bathroom vanity with both cupboard doors hanging crooked' },
  { img: '/jobs/garage-panel.jpg', fault: 'Garage door panel on the ground', trade: 'Garage door tech', alt: 'A cream metal garage door panel lying on a concrete driveway' },
  { img: '/jobs/cooktop.jpg', fault: 'Cooktop scratched all over', trade: 'Appliance tech', alt: 'A finger pointing at scratches on a black glass cooktop' },
  { img: '/jobs/ceiling-hatch.jpg', fault: 'Ceiling hatch with no cover', trade: 'Handyman', alt: 'An open square hatch in a white ceiling with the roof space showing' },
  { img: '/jobs/wall-patch.jpg', fault: 'Wall patched and never painted', trade: 'Painter', alt: 'A grey unpainted patch on a white wall under an air conditioner' },
  { img: '/jobs/drawers.jpg', fault: 'Kitchen drawers with no handles', trade: 'Carpenter', alt: 'Three white kitchen drawers with empty screw holes where the handles were' },
] as const

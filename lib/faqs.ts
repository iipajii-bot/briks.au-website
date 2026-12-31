// FAQ source-of-truth — keyed by audience. Pages pull subsets.

export type QA = { q: string; a: string }

export const FAQ_GENERAL: QA[] = [
  {
    q: 'What does Briks do?',
    a: 'Briks coordinates rental repairs and maintenance in Adelaide. Tenants report repairs to one Briks number, Briks books the right independent licensed trade, arranges access and keeps the tenant updated, and the property manager gets one report every Friday. Briks does not do the trade work itself.',
  },
  {
    q: 'Who is Briks for?',
    a: 'Property managers and real estate agencies first, plus self-managing landlords. Homeowners can also send Briks a list of small repairs, with a written quote before any work starts.',
  },
  {
    q: 'How fast can you come out?',
    a: 'Briks does not promise response or completion times. Agencies and landlords set an approval limit: jobs under it go ahead, anything over it comes to them as a written quote first. Tenants can call 7 days, 8am to 6pm, public holidays included. If anyone is in danger call 000. Briks can organise the repair once it is safe.',
  },
  {
    q: 'Where do you work?',
    a: 'Metropolitan Adelaide and the Adelaide Hills, with most rental work in the northern and north-eastern suburbs. See the service areas page for suburb detail.',
  },
  {
    q: 'Is there a contract or subscription?',
    a: 'No. There is no lock-in and no software change. Agencies keep their owners, their approval rules and can keep preferred trades. Send us one job and judge us on that.',
  },
]

export const FAQ_HOMEOWNERS: QA[] = [
  {
    q: 'Do I get a quote before any work?',
    a: 'Yes. Homeowners and businesses get a written quote before work starts. Bring us a list of small jobs and Briks can organise them in one visit.',
  },
  {
    q: 'How do I get a quote?',
    a: 'Phone, online form, or email. Two sentences is enough: what is broken, the address, and when it became a problem. We come back quickly with a written price.',
  },
  {
    q: 'What jobs can homeowners send Briks?',
    a: 'The repairs that pile up: leaking taps, sticking doors, gutters, power points, patching and painting, broken fixtures. Briks books the right independent licensed trade and you get a written quote before any work starts.',
  },
  {
    q: 'Can I be home for the work?',
    a: 'Yes, or not. We work whichever way suits: you home, you out, key handover, lockbox. Photos before and after either way.',
  },
  {
    q: 'How do I pay?',
    a: 'Single tax invoice once the job is finished. Direct deposit, card, or EFT. Payment terms for quoted jobs are set out on the quote.',
  },
]

export const FAQ_LANDLORDS: QA[] = [
  {
    q: 'I manage my own rental. Does Briks work for me?',
    a: 'Yes. Adelaide landlords who self-manage can use Briks to coordinate repairs and maintenance: your tenant calls Briks, not you, and anything over your approval limit comes to you as a quote first.',
  },
  {
    q: 'Can you provide compliance certs?',
    a: 'Yes. Every electrical job comes with a Certificate of Compliance, every gas job with a gasfitting cert, every waterproofing job with a waterproofing cert. Smoke alarm and RCD testing on request.',
  },
  {
    q: 'What about end-of-lease make-ready?',
    a: 'Full service: cleaning, carpet steam, painting, repairs, garden cleanup, lock re-key and bond inspection prep, coordinated as one job with one invoice.',
  },
  {
    q: 'Can you handle after-hours tenant emergencies?',
    a: 'No. Briks does not offer after-hours or emergency dispatch. If anyone is in danger call 000. For a burst pipe, turn the water off at the meter if safe. Briks can organise the repair once it is safe. Finished jobs get before and after photos and one invoice from Briks.',
  },
  {
    q: 'Are tradies licensed and insured?',
    a: 'The trades Briks arranges are independent and licensed in South Australia where the work needs it. Briks is not a licensed builder, plumber, electrician or gas fitter. Ask each trade about their own insurance.',
  },
]

export const FAQ_PROPERTY_MANAGERS: QA[] = [
  {
    q: 'Do we have to change our property management software?',
    a: 'No. You add Briks as a supplier in PropertyMe, PropertyTree, Reapit PM or whatever you use. Work orders reach us by email and our invoices are paid from trust like any contractor.',
  },
  {
    q: 'Do we deal with owners, or do you?',
    a: 'You do. We invoice your agency and never contact owners without your written permission.',
  },
  {
    q: 'Can our existing trusted trades still be used?',
    a: 'Yes. Tell us your preferred trades and they can keep working through Briks. Otherwise we book an independent trade licensed in South Australia for the work.',
  },
  {
    q: 'Who approves the work?',
    a: 'You set an approval limit. Jobs under it go ahead and appear on your Friday report. Anything over it is quoted to you first, and nothing starts until you or the owner approve it.',
  },
  {
    q: 'How do we explain this to owners?',
    a: 'Your agency has appointed one maintenance supplier. Each job comes with before and after photos and one invoice, and anything over your approval limit was approved by you in writing before it started.',
  },
  {
    q: 'How do we start?',
    a: 'With one job. Send us your next repair, or give one tenant our number, and tell us your approval limit. We arrange it, you approve as normal, and you judge us on how it went. If it works, send the next one. No contract and nothing to install.',
  },
  {
    q: 'What if we want to stop?',
    a: 'There is no lock-in. Tell us, and we hand back any open jobs with their notes and photos.',
  },
]

export const FAQ_BUSINESSES: QA[] = [
  {
    q: 'Do you work outside trading hours?',
    a: 'No. We do not offer after hours or overnight cover. Tenants can still call or text after 6pm, urgent jobs are booked first thing, and Briks can organise the repair once it is safe.',
  },
  {
    q: 'Can you handle commercial fit-outs?',
    a: 'Yes — shopfronts, cafés, offices, retail. Project-managed with the same flow as residential renovations. From $25k. Larger commercial builds quoted on scope.',
  },
  {
    q: 'Do you handle strata maintenance?',
    a: 'Yes. We invoice the strata committee, body corporate, or strata manager directly. Documentation suitable for committee minutes and AGM reporting included.',
  },
  {
    q: 'What about compliance: test-and-tag, RCD, smoke alarms?',
    a: 'All handled. Annual compliance schedules can be set up and tracked, with reminders sent before each due date. Certificates filed digitally.',
  },
  {
    q: 'Can I get a recurring maintenance schedule?',
    a: 'Yes. Quarterly or annual preventative maintenance schedules tailored to the premises. HVAC servicing, fire safety, hot water, gutter cleaning, all coordinated.',
  },
]

export const FAQ_TRADES: QA[] = [
  {
    q: 'How do tradies join Briks?',
    a: 'Apply via the Trade Partners page. Trades must be licensed in South Australia where the work needs it. Briks coordinates rental repairs and maintenance.',
  },
  {
    q: 'What does Briks pay tradies?',
    a: 'Your normal hourly or job rate. We do not squeeze your rate.',
  },
  {
    q: 'How do you allocate jobs?',
    a: 'Quotes are compared on price, availability and quality. Before and after photos are provided for each finished job.',
  },
  {
    q: 'Is there exclusivity?',
    a: 'No. You keep all your other clients. Briks is one channel among your existing book.',
  },
  {
    q: 'What gets a tradie removed from the network?',
    a: 'Trades must be licensed in South Australia where the work needs it.',
  },
]

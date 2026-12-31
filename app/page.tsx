import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import ApprovalSort from '@/components/home/ApprovalSort'
import ChasingBand from '@/components/home/ChasingBand'
import FaultWall from '@/components/home/FaultWall'
import HeroJob from '@/components/home/HeroJob'
import JobDocket from '@/components/home/JobDocket'
import LiveFridayReport from '@/components/home/LiveFridayReport'
import { APPROVALS, CHANGES, FAQS, OBJECTIONS, STAYS, STEPS } from '@/components/home/homeContent'
import { SITE, sitePhone, sitePhoneHref, whatsappHref } from '@/lib/constants'
import { TESTIMONIALS } from '@/lib/testimonials'

/*
 * Homepage (rebuilt Jan 2027 around real job photos).
 * One idea a section, no layout used twice in a row, one button style, one pair of page edges.
 * Photos in /public/jobs are real: one rental walk-through (Nov 2026) and one finished job (Dec 2026).
 * Every claim must stay true: no 24/7, no response guarantees, no licence claim for Briks itself.
 */

const UPDATED = '2027-01-01'
const UPDATED_LABEL = '1 January 2027'

export const metadata: Metadata = {
  title: { absolute: 'Briks Building Services | Adelaide Property Maintenance Coordination' },
  description:
    'We handle the tenant and the trades, send you one price to approve, and report every Friday. Repair coordination for real estate agencies.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Briks Building Services | Adelaide Property Maintenance Coordination',
    description:
      'We handle the tenant and the trades, send you one price to approve, and report every Friday. Repair coordination for real estate agencies.',
    url: SITE.url,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      legalName: SITE.legalName,
      url: SITE.url,
      logo: { '@type': 'ImageObject', url: `${SITE.url}/logo.png`, width: 512, height: 512 },
      email: SITE.email,
      telephone: SITE.phone ? `+61${SITE.phone.replace(/^0/, '')}` : undefined,
      taxID: `ABN ${SITE.abn}`,
      description:
        'Adelaide property maintenance coordinator. Runs the Briks Maintenance Line, an outsourced maintenance desk for real estate agencies, and coordinates licensed trades for landlords and homeowners.',
      areaServed: { '@type': 'City', name: 'Adelaide' },
      founder: { '@type': 'Person', name: SITE.founderName, jobTitle: 'Founder' },
      sameAs: [SITE.social.google, SITE.social.linkedin, SITE.social.facebook, SITE.social.instagram].filter(Boolean),
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE.url}/#localbusiness`,
      name: 'Briks Maintenance Line',
      parentOrganization: { '@id': `${SITE.url}/#organization` },
      url: SITE.url,
      image: `${SITE.url}/og.png`,
      telephone: SITE.phone ? `+61${SITE.phone.replace(/^0/, '')}` : undefined,
      email: SITE.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: SITE.addressLocality,
        addressRegion: SITE.addressRegion,
        addressCountry: SITE.addressCountry,
      },
      areaServed: { '@type': 'City', name: 'Adelaide' },
      // Open 7 days 8am to 6pm, public holidays included (owner, 16 Dec 2026). Not 24/7.
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '18:00',
      },
      hasMap: SITE.social.google,
    },
    {
      '@type': 'Service',
      '@id': `${SITE.url}/#maintenance-line`,
      name: 'Outsourced maintenance desk for real estate agencies',
      serviceType: 'Property maintenance coordination',
      provider: { '@id': `${SITE.url}/#organization` },
      areaServed: { '@type': 'City', name: 'Adelaide' },
      audience: { '@type': 'BusinessAudience', audienceType: 'Real estate agencies and property managers' },
      description:
        'Tenants report repairs to one Briks number. Briks triages urgency, books the right trade, arranges access, updates the tenant and property manager, checks the work and sends a weekly report with photos. Routine jobs under the agency approval limit go ahead; bigger jobs are quoted to the property manager and start only after written approval.',
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE.url}/#faq`,
      mainEntity: [...OBJECTIONS, ...FAQS].map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE.url}/#webpage`,
      url: SITE.url,
      name: 'Outsourced property maintenance for Adelaide real estate agencies',
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: { '@id': `${SITE.url}/#maintenance-line` },
      dateModified: UPDATED,
      inLanguage: 'en-AU',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { '@id': `${SITE.url}/#organization` },
      inLanguage: 'en-AU',
    },
  ],
}

const wrap = 'mx-auto w-full max-w-[1200px] px-5 sm:px-8'
const h2 = 'font-display m-0 text-[clamp(34px,4.6vw,60px)] font-bold leading-[1.02] text-[#1a1a1a] [text-wrap:balance]'
const lead = 'text-[18px] leading-[1.65] text-[#3a3735]'
const btnBase =
  'group/btn font-heading inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm px-7 text-[16px] font-semibold transition-[background-color,border-color,transform] duration-150 hover:-translate-y-px active:translate-y-px'
const btnPrimary = `${btnBase} bg-[#1a1a1a] text-[#fafaf7] hover:bg-[#6a5530]`
const btnSecondary = `${btnBase} border border-[#a39b8b] text-[#1a1a1a] hover:border-[#1a1a1a]`
const link =
  'font-medium text-[#1a1a1a] underline decoration-[#a39b8b] decoration-1 underline-offset-[5px] transition-colors duration-150 hover:decoration-[#1a1a1a]'

function Arrow() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-150 group-hover/btn:translate-x-[3px]">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  )
}

const review = (id: string) => TESTIMONIALS.find((t) => t.id === id)

export default function HomePage() {
  const phone = sitePhone()
  const phoneHref = sitePhoneHref()
  const khushi = review('khushi-google')
  const others = [review('rakibul-google'), review('sayek-google')].filter((t) => t !== undefined)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      {/* HERO */}
      <section aria-labelledby="hero-h" className="bg-[#fafaf7]">
        <div className={`${wrap} grid items-center gap-10 pb-14 pt-28 lg:min-h-[100svh] lg:grid-cols-12 lg:gap-12 lg:pb-10 lg:pt-[104px]`}>
          <div className="min-w-0 lg:col-span-6 lg:pr-4">
            <p className="home-enter m-0 text-[17px] font-medium text-[#6a5530]">Repair coordination for real estate agencies</p>
            <h1 id="hero-h" className="font-display m-0 mt-4 text-[clamp(42px,5.2vw,76px)] font-bold leading-[0.95] text-[#1a1a1a]">
              <span className="home-rise"><span>Tenants call us.</span></span>{' '}
              <span className="home-rise home-rise--2"><span>We save you</span></span>{' '}
              <span className="home-rise home-rise--3"><span>the chasing.</span></span>
            </h1>
            <div className="home-enter home-enter--slow">
              <p className={`${lead} m-0 mt-7 max-w-[33rem]`}>
                One Briks number for every tenant repair, 7 days, 8am to 6pm. We book the tradie, sort the access and keep
                everyone updated. You approve anything over your limit and get one report every Friday.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/for-agencies#enquiry" className={btnPrimary}>
                  Send us one job <Arrow />
                </Link>
                <a href="#how" className={btnSecondary}>
                  See how a job runs
                </a>
              </div>
              <p className="m-0 mt-7 text-[16px] text-[#5a5650]">
                Not an agency? See{' '}
                <Link href="/for-landlords" className={link}>landlord repairs</Link>{' '}
                or{' '}
                <Link href="/for-homeowners" className={link}>home repairs</Link>.
              </p>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <HeroJob />
          </div>
        </div>
      </section>

      {/* THE FAULT WALL: real photos, one rental */}
      <section aria-labelledby="wall-h" className="bg-white">
        <div className={`${wrap} py-20 md:py-28`}>
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
            <h2 id="wall-h" className={`${h2} lg:col-span-7 lg:text-[54px]`}>
              Nine repairs in one rental, and eight trades to book.
            </h2>
            <p className={`${lead} m-0 lg:col-span-5`}>
              These are from one real walk-through in Adelaide. For you that&rsquo;s eight people to find, book and chase. For
              your tenant and your team, it&rsquo;s one number.
            </p>
          </div>
          <FaultWall />
        </div>
      </section>

      <ChasingBand />

      {/* HOW IT WORKS */}
      <section id="how" aria-labelledby="how-h" className="scroll-mt-20 bg-[#f3efe5]">
        <div className={`${wrap} py-20 md:py-28`}>
          <h2 id="how-h" className={`${h2} max-w-[18ch]`}>
            One dripping tap, from the first text to Friday.
          </h2>
          <JobDocket steps={STEPS} />
        </div>
      </section>

      {/* ONE REAL JOB: facts from the ops record and invoice. No address, agency, tradie or price. */}
      <section aria-labelledby="story-h" className="bg-[#1a1a1a] text-[#fafaf7]">
        <div className="grid lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-[3px] lg:grid-cols-1 lg:grid-rows-2 xl:grid-cols-2 xl:grid-rows-1">
            {[
              { src: '/jobs/dishwasher-pulled-out.jpg', tag: 'Before', alt: 'The broken dishwasher pulled out of the kitchen bench, its insulation showing' },
              { src: '/jobs/dishwasher-fitted.jpg', tag: 'After', alt: 'A stainless steel dishwasher fitted under the bench of the same kitchen' },
            ].map((p) => (
              <div key={p.tag} className="relative aspect-[4/5] overflow-hidden lg:aspect-auto lg:min-h-[340px] xl:min-h-[640px]">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1280px) 25vw, 50vw" className="object-cover" />
                <span className="font-heading absolute bottom-0 left-0 bg-[#fafaf7] px-4 py-2 text-[15px] font-semibold text-[#1a1a1a]">{p.tag}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:max-w-[600px] lg:py-24 lg:pl-16 lg:pr-8">
            <h2 id="story-h" className="font-display m-0 text-[clamp(34px,4.2vw,56px)] font-bold leading-[1.02] [text-wrap:balance]">
              A brand new dishwasher was the easy answer.
            </h2>
            <div className="mt-7 flex flex-col gap-5 text-[18px] leading-[1.7] text-[#e7e1d3]">
              <p className="m-0">
                December 2026, a rental in Parafield Gardens. The pump had gone. The agency and the owner asked if there was
                a more affordable option than buying new.
              </p>
              <p className="m-0">
                We suggested a working second-hand one, same brand as the old one. We sent the job out two minutes after
                we logged it, and it was finished that day.
              </p>
              <p className="m-0 font-medium text-[#fafaf7]">Fix the problem the property has, not the biggest one we could sell.</p>
            </div>
          </div>
        </div>
      </section>

      {/* THE REPORT, and who decides what */}
      <section aria-labelledby="control-h" className="bg-white">
        <div className={`${wrap} grid items-start gap-12 py-20 md:py-28 lg:grid-cols-12`}>
          <div className="min-w-0 lg:col-span-6">
            <h2 id="control-h" className={h2}>The whole week in one Friday report.</h2>
            <p className={`${lead} m-0 mt-6 max-w-[33rem]`}>
              One email with every job: what broke, who fixed it, the photos, and the few things that need you.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {[
                { title: 'Off your desk', items: CHANGES },
                { title: 'Still yours', items: STAYS },
              ].map((col) => (
                <div key={col.title}>
                  <h3 className="font-display m-0 text-[22px] font-bold text-[#1a1a1a]">{col.title}</h3>
                  <ul className="m-0 mt-3 list-none space-y-3 p-0 text-[16px] leading-[1.55] text-[#3a3735]">
                    {col.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="min-w-0 pt-10 lg:col-span-6 lg:pl-6 lg:pt-12">
            <LiveFridayReport />
          </div>
        </div>
      </section>

      {/* APPROVALS */}
      <section aria-labelledby="approvals-h" className="bg-[#ebe4d4]">
        <div className={`${wrap} py-20 md:py-28`}>
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
            <h2 id="approvals-h" className={`${h2} lg:col-span-7`}>Small jobs move. Big jobs wait for your yes.</h2>
            <p className={`${lead} m-0 lg:col-span-5`}>Set your limit once. Drag it and watch which jobs would come to you first.</p>
          </div>
          <ApprovalSort />
          <dl className="m-0 mt-12 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {APPROVALS.map((a) => (
              <div key={a.q}>
                <dt className="font-heading text-[17px] font-semibold text-[#1a1a1a]">{a.q}</dt>
                <dd className="m-0 mt-1.5 text-[16px] leading-[1.55] text-[#3a3735]">{a.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* REVIEWS: word for word from lib/testimonials.ts, typos included */}
      {khushi ? (
        <section id="reviews" aria-labelledby="reviews-h" className="scroll-mt-20 bg-white">
          <div className={`${wrap} py-20 md:py-28`}>
            <h2 id="reviews-h" className="font-heading m-0 text-[24px] font-semibold text-[#6a5530] md:text-[28px]">Google reviews, word for word</h2>
            <figure className="m-0 mt-6">
              <blockquote className="font-display m-0 text-[clamp(25px,3.1vw,42px)] font-semibold leading-[1.2] text-[#1a1a1a] [text-wrap:pretty]">
                {khushi.body}
              </blockquote>
              <figcaption className="mt-6 text-[17px] text-[#5a5650]">
                <span className="font-semibold text-[#1a1a1a]">{khushi.author}</span>, {khushi.role}
              </figcaption>
            </figure>
            <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-14">
              {others.map((t) => (
                <figure key={t.id} className="m-0">
                  <blockquote className="m-0 text-[17px] leading-[1.65] text-[#3a3735]">{t.body}</blockquote>
                  <figcaption className="mt-4 text-[16px] text-[#5a5650]">
                    <span className="font-semibold text-[#1a1a1a]">{t.author}</span>, {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>
            <a href={khushi.sourceUrl} target="_blank" rel="noopener noreferrer" className={`${link} mt-10 inline-flex min-h-[44px] items-center text-[17px]`}>
              Check them on Google
            </a>
          </div>
        </section>
      ) : null}

      {/* DOUBTS: the heading takes the first cell, the five answers fill the rest */}
      <section aria-labelledby="doubts-h" className="bg-[#f3efe5]">
        <div className={`${wrap} grid gap-x-14 gap-y-12 py-20 md:grid-cols-2 md:py-28 lg:grid-cols-3`}>
          <h2 id="doubts-h" className={h2}>Five fair doubts about using Briks</h2>
          {OBJECTIONS.map((o) => (
            <div key={o.q}>
              <h3 className="font-display m-0 text-[24px] font-bold leading-[1.15] text-[#1a1a1a]">&ldquo;{o.q}&rdquo;</h3>
              <p className="m-0 mt-3 text-[16px] leading-[1.65] text-[#3a3735]">{o.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OTHER AUDIENCES */}
      <section aria-labelledby="others-h" className="bg-white">
        <div className={`${wrap} py-20 md:py-28`}>
          <h2 id="others-h" className={`${h2} max-w-[25ch]`}>For landlords, property managers and homeowners.</h2>
          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <Link href="/for-landlords" className="group/btn block lg:col-span-7">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-sm lg:aspect-[3/2]">
                <Image src="/stock/about-hero.jpg" alt="A bluestone Adelaide villa with an iron lace verandah" fill sizes="(min-width: 1024px) 660px, 100vw" className="object-cover transition-transform duration-500 group-hover/btn:scale-[1.025]" />
              </span>
              <span className="font-display mt-5 block text-[28px] font-bold leading-tight text-[#1a1a1a] md:text-[30px] [&_svg]:ml-1 [&_svg]:inline-block">Self-managing landlords <Arrow /></span>
              <span className="mt-2 block max-w-[34rem] text-[17px] leading-[1.6] text-[#3a3735]">
                Keep managing it yourself. Your tenants report repairs straight to us, and you approve anything over your limit.
              </span>
            </Link>
            <div className="grid content-between gap-8 lg:col-span-5">
              {[
                { href: '/for-property-managers', who: 'Property managers', img: '/stock/faq.jpg', alt: 'A manila folder and a pen on a desk beside a mug of coffee', line: 'Work out your own numbers and get a ready email to take to your principal.' },
                { href: '/for-homeowners', who: 'Homeowners', img: '/stock/plumbing.jpg', alt: 'A brass pipe trap under a basin being tightened with a wrench', line: 'A leak, a sticking door, new floors. Get a written quote before any work starts.' },
              ].map((a) => (
                <Link key={a.href} href={a.href} className="group/btn grid grid-cols-[116px_minmax(0,1fr)] items-center gap-5 sm:grid-cols-[230px_minmax(0,1fr)] sm:gap-6 lg:grid-cols-[150px_minmax(0,1fr)] xl:grid-cols-[230px_minmax(0,1fr)]">
                  <span className="relative block aspect-square overflow-hidden rounded-sm">
                    <Image src={a.img} alt={a.alt} fill sizes="(min-width: 640px) 360px, 180px" className="object-cover transition-transform duration-500 group-hover/btn:scale-[1.025]" />
                  </span>
                  <span>
                    <span className="font-display block text-[24px] font-bold leading-tight text-[#1a1a1a] [&_svg]:ml-1 [&_svg]:inline-block">{a.who} <Arrow /></span>
                    <span className="mt-2 block text-[16px] leading-[1.6] text-[#3a3735]">{a.line}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ: native details, FAQPage schema above */}
      <section aria-labelledby="faq-h" className="bg-[#fafaf7]">
        <div className={`${wrap} grid gap-8 py-20 md:py-24 lg:grid-cols-12`}>
          <div className="self-start lg:sticky lg:top-28 lg:col-span-4">
            <h2 id="faq-h" className="font-display m-0 text-[clamp(30px,3.4vw,42px)] font-bold leading-[1.05] text-[#1a1a1a]">Questions principals ask</h2>
            <p className="m-0 mt-4 text-[15px] text-[#3a3735]">
              Updated <time dateTime={UPDATED}>{UPDATED_LABEL}</time>
            </p>
          </div>
          <div className="lg:col-span-8">
            {FAQS.map((f) => (
              <details key={f.q} className="group border-b border-[#d8d0bf] first:border-t">
                <summary className="font-heading flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-[18px] font-semibold text-[#1a1a1a] transition-colors duration-150 hover:text-[#6a5530] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-[24px] font-normal text-[#6a5530] transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <p className="m-0 max-w-[42rem] pb-6 text-[17px] leading-[1.65] text-[#3a3735]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSE: the stuck latch asks the question */}
      <section aria-labelledby="close-h" className="bg-[#ebe4d4]">
        <div className="grid lg:grid-cols-2">
          <div className="relative order-1 aspect-[5/4] lg:order-2 lg:aspect-auto lg:min-h-[720px]">
            <Image src="/jobs/latch.jpg" alt="A hand on a loose door knob, the latch worn out and the timber split around it" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_45%]" />
          </div>
          <div className="order-2 flex items-center lg:order-1 lg:justify-end">
            <div className="w-full px-5 py-16 sm:px-8 lg:max-w-[600px] lg:py-24 lg:pr-14">
              <h2 id="close-h" className={h2}>Which job has been stuck the longest?</h2>
              <p className={`${lead} m-0 mt-6`}>
                Send us just that one, and judge us on it. If we don&rsquo;t make it easier, you&rsquo;ve lost nothing. No
                contract, nothing to install.
              </p>
              <ol className="m-0 mt-8 list-none space-y-3 p-0">
                {[
                  ['First', 'You send the job and tell us your approval limit.'],
                  ['Then', 'We ring the tenant, book the trade and keep you posted.'],
                  ['Friday', 'It\u2019s on your report, with photos.'],
                  ['If it worked', 'Send the next one, or give your tenants the Briks number. We write the email.'],
                ].map(([d, t]) => (
                  <li key={d} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 text-[17px] leading-[1.5]">
                    <span className="font-semibold text-[#6a5530]">{d}</span>
                    <span className="text-[#1a1a1a]">{t}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="/for-agencies#enquiry" className={btnPrimary}>Send us one job <Arrow /></Link>
                {phone ? <a href={phoneHref} className={btnSecondary}>Call {phone}</a> : null}
              </div>
              <p className="m-0 mt-6 text-[16px] leading-relaxed text-[#3a3735]">
                7 days, 8am to 6pm, public holidays included. Or{' '}
                <a href={whatsappHref("Hi Briks, I'd like to send you a job. Quick details:")} target="_blank" rel="noopener noreferrer" className={link}>
                  message us on WhatsApp
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

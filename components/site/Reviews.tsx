import Link from 'next/link'
import { TESTIMONIALS } from '@/lib/testimonials'
import { cls } from './ui'

/**
 * Real Google reviews, word for word (typos included). The first id is shown large.
 * Text always comes from lib/testimonials.ts: never retype or trim a review here.
 */
export default function Reviews({
  id,
  ids,
  title,
  className = '',
}: {
  id: string
  ids: ReadonlyArray<string>
  title: string
  className?: string
}) {
  const picked = ids.map((x) => TESTIMONIALS.find((t) => t.id === x)).filter((t) => t !== undefined)
  if (picked.length === 0) return null
  const [lead, ...rest] = picked

  return (
    <section aria-labelledby={id} className={className}>
      <div className={`${cls.wrap} ${cls.section}`}>
        <p className={cls.eyebrow}>Google reviews</p>
        <h2 id={id} className={`${cls.h2} mt-4 max-w-[44rem]`}>
          {title}
        </h2>
        <div className={`mt-10 grid gap-10 ${rest.length ? 'lg:grid-cols-12 lg:gap-14' : ''}`}>
          <figure className={`m-0 ${rest.length ? 'lg:col-span-7' : 'max-w-[52rem]'}`}>
            <blockquote className="m-0 text-[20px] leading-[1.6] text-[#1a1a1a] md:text-[22px]">{lead.body}</blockquote>
            <figcaption className="mt-6 text-[15px] text-[#5a5650]">
              <span className="font-heading font-semibold text-[#1a1a1a]">{lead.author}</span>, {lead.role}
              <span className="sr-only">, {lead.rating} out of 5 stars</span>
            </figcaption>
          </figure>
          {rest.length ? (
            <div className="lg:col-span-5">
              {rest.map((t) => (
                <figure key={t.id} className="m-0 border-t border-[#c0bcb4] py-6 first:pt-6 last:pb-0">
                  <blockquote className="m-0 text-[16px] leading-relaxed text-[#3a3735]">{t.body}</blockquote>
                  <figcaption className="mt-3 text-[14px] text-[#5a5650]">
                    <span className="font-heading font-semibold text-[#1a1a1a]">{t.author}</span>, {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : null}
        </div>
        <p className="mt-8 text-[15px]">
          <Link href="/reviews" className={`${cls.textLink} inline-flex min-h-[44px] items-center`}>
            See every review and check them on Google
          </Link>
        </p>
      </div>
    </section>
  )
}

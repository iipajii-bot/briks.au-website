'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, MessageCircle, Phone } from 'lucide-react'
import { whatsappHref, sitePhoneHref, sitePhone } from '@/lib/constants'

/**
 * Mobile-only sticky quote bar.
 * Shows after the user scrolls past 480px (past the hero on most pages).
 * Hidden on desktop (WhatsAppFAB serves the always-on slot there).
 *
 * Two slots:
 *   - Primary: "Send us one job" on agency pages, "Get a quote" → /contact elsewhere
 *   - Secondary: WhatsApp icon-only
 */
/** Pages for agencies ask for one job; everywhere else asks for a quote. */
const AGENCY_PAGES = ['/for-agencies', '/for-property-managers', '/how-it-works', '/areas']
const ENQUIRY: Record<string, string> = { '/for-property-managers': '/for-property-managers#enquiry' }

export default function StickyQuoteBar() {
  const path = usePathname()
  const forAgencies = path === '/' || AGENCY_PAGES.some((p) => path === p || path.startsWith(`${p}/`))
  const href = forAgencies ? (ENQUIRY[path] ?? '/for-agencies#enquiry') : '/contact'
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const form = document.getElementById('enquiry')?.getBoundingClientRect()
      const onForm = !!form && form.top < window.innerHeight * 0.8 && form.bottom > 0
      setShow(window.scrollY > 480 && !onForm)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      aria-hidden={!show}
      className={`md:hidden fixed inset-x-3 bottom-3 z-40 transition-all duration-300 ${
        show
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-6 opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex items-stretch gap-2 bg-[#1a1a1a] rounded-md shadow-[0_8px_32px_rgba(26,26,26,0.25)] overflow-hidden">
        <Link
          href={href}
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3.5 text-white text-sm"
          style={{ fontFamily: 'var(--font-inter-tight)', fontWeight: 600 }}
        >
          {forAgencies ? 'Send us one job' : 'Get a quote'}
          <ArrowRight size={14} aria-hidden />
        </Link>
        {sitePhone() && (
          <a
            href={sitePhoneHref()}
            aria-label={`Call Briks on ${sitePhone()}`}
            className="flex items-center justify-center w-12 border-l border-white/15 text-white"
          >
            <Phone size={18} aria-hidden />
          </a>
        )}
        <a
          href={whatsappHref(
            "Hi Briks — I'd like a quote on a job in Adelaide. Quick details:"
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message Briks on WhatsApp"
          className="flex items-center justify-center w-12 bg-[#8a6e3f] text-white"
        >
          <MessageCircle size={18} aria-hidden />
        </a>
      </div>
    </div>
  )
}

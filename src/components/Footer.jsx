import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import { isValidLink, scrollToId } from '../utils/helpers'
import { SocialIcon } from './icons'

export default function Footer() {
  const { personal, socialLinks, footer } = portfolioData
  const [showTop, setShowTop] = useState(false)
  const year = new Date().getFullYear()

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <footer className="border-t border-line pb-10 pt-12">
      <div className="section-shell">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-2xl font-bold text-ink">{personal.name}</p>
            <p className="mt-2 max-w-md text-sm text-ink-muted">{footer.tagline}</p>
            {footer.note && <p className="mt-1 text-xs text-ink-muted">{footer.note}</p>}
          </div>

          <ul className="flex flex-wrap gap-2">
            {socialLinks.map((link) => {
              const valid = isValidLink(link.url)
              return (
                <li key={link.name}>
                  {valid ? (
                    <a
                      href={link.url}
                      target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                      rel={link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      className="btn-secondary text-xs"
                      aria-label={link.name}
                    >
                      <SocialIcon name={link.icon} className="h-3.5 w-3.5" />
                      {link.name}
                    </a>
                  ) : (
                    <span className="btn-secondary text-xs opacity-70">{link.name}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-xs text-ink-muted">
          <p>
            © {year} {personal.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => scrollToId('#home')}
            className={`btn-ghost text-xs ${showTop ? 'opacity-100' : 'opacity-60'}`}
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}

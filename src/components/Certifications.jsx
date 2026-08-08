import { ExternalLink, BadgeCheck } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import { isValidLink } from '../utils/helpers'
import SectionReveal from './SectionReveal'

export default function Certifications() {
  const { certifications } = portfolioData

  return (
    <section id="certifications" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionReveal>
          <p className="section-kicker">Certifications</p>
          <h2 className="section-title">Credentials</h2>
          <p className="section-lead">
            Add unlimited certifications in the data file — each one renders as a clean credential card.
          </p>
        </SectionReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <SectionReveal key={cert.id || cert.name} delay={index * 0.04}>
              <article className="flex h-full flex-col border border-line bg-surface-elevated p-5 transition hover:border-accent">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent">
                    <BadgeCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">{cert.name}</h3>
                    <p className="mt-1 text-sm text-ink-muted">{cert.issuer}</p>
                  </div>
                </div>

                {cert.image && (
                  <img
                    src={cert.image}
                    alt={`${cert.name} certificate`}
                    className="mt-4 aspect-[16/10] w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                )}

                <dl className="mt-4 space-y-1.5 text-sm text-ink-muted">
                  {cert.date && (
                    <div className="flex justify-between gap-3">
                      <dt>Date</dt>
                      <dd className="text-ink">{cert.date}</dd>
                    </div>
                  )}
                  {cert.credentialId && (
                    <div className="flex justify-between gap-3">
                      <dt>Credential ID</dt>
                      <dd className="truncate text-ink">{cert.credentialId}</dd>
                    </div>
                  )}
                </dl>

                {isValidLink(cert.link) && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary mt-5 w-fit text-xs"
                  >
                    View certificate
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

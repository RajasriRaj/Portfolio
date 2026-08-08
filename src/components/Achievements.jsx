import { Award, ExternalLink } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import { isValidLink } from '../utils/helpers'
import SectionReveal from './SectionReveal'

export default function Achievements() {
  const { achievements } = portfolioData

  return (
    <section id="achievements" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionReveal>
          <p className="section-kicker">Achievements</p>
          <h2 className="section-title">Recognition & milestones</h2>
          <p className="section-lead">
            Awards, hackathons, fellowships, leadership, and other moments worth documenting.
          </p>
        </SectionReveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {achievements.map((item, index) => (
            <SectionReveal key={item.id || item.title} delay={index * 0.04}>
              <article className="flex h-full flex-col border border-line bg-surface-elevated p-5 transition hover:border-accent sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent">
                    <Award className="h-5 w-5" />
                  </span>
                  <div>
                    {item.category && (
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                        {item.category}
                      </p>
                    )}
                    <h3 className="mt-1 font-display text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm text-ink-muted">
                      {item.organization}
                      {item.date ? ` · ${item.date}` : ''}
                    </p>
                  </div>
                </div>

                {item.image && (
                  <img
                    src={item.image}
                    alt={`${item.title} certificate or media`}
                    className="mt-4 aspect-[16/9] w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                )}

                {item.description && (
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                )}

                {isValidLink(item.link) && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost mt-4 w-fit px-0"
                  >
                    View details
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

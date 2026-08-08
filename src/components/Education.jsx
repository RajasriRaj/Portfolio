import { portfolioData } from '../data/portfolioData'
import SectionReveal from './SectionReveal'

export default function Education() {
  const { education } = portfolioData

  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionReveal>
          <p className="section-kicker">Education</p>
          <h2 className="section-title">Academic foundation</h2>
          <p className="section-lead">
            Degrees, coursework, and academic milestones — editable from your centralized data file.
          </p>
        </SectionReveal>

        <ol className="relative mt-12 space-y-8 border-l border-line pl-6 sm:pl-8">
          {education.map((entry, index) => (
            <SectionReveal key={entry.id || entry.degree} delay={index * 0.05}>
              <li className="relative">
                <span
                  className="absolute -left-[1.9rem] top-2 h-3 w-3 rounded-full border-2 border-accent bg-surface sm:-left-[2.4rem]"
                  aria-hidden="true"
                />
                <article className="border border-line bg-surface-elevated p-5 sm:p-6 transition hover:border-accent">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">{entry.degree}</h3>
                      <p className="mt-1 text-accent">{entry.institution}</p>
                      {entry.location && (
                        <p className="mt-1 text-sm text-ink-muted">{entry.location}</p>
                      )}
                    </div>
                    <div className="text-sm text-ink-muted">
                      <p>
                        {entry.startYear} — {entry.endYear}
                      </p>
                      {entry.grade && <p className="mt-0.5 font-medium text-ink">{entry.grade}</p>}
                    </div>
                  </div>

                  {entry.description && (
                    <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {entry.description}
                    </p>
                  )}

                  {entry.coursework?.length > 0 && (
                    <div className="mt-4">
                      <h4 className="text-sm font-semibold text-ink">Relevant coursework</h4>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {entry.coursework.map((course) => (
                          <li
                            key={course}
                            className="rounded-md border border-line px-2.5 py-1 text-xs text-ink-muted"
                          >
                            {course}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {entry.achievements?.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-sm text-ink-muted">
                      {entry.achievements.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            </SectionReveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

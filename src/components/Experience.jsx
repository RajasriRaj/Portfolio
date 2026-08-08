import { portfolioData } from '../data/portfolioData'
import SectionReveal from './SectionReveal'

export default function Experience() {
  const { experience } = portfolioData

  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionReveal>
          <p className="section-kicker">Experience</p>
          <h2 className="section-title">Where I&apos;ve contributed</h2>
          <p className="section-lead">
            A concise timeline of roles, ownership, and outcomes. Add another job as a new object in the data file.
          </p>
        </SectionReveal>

        <ol className="relative mt-12 space-y-8 border-l border-line pl-6 sm:pl-8">
          {experience.map((job, index) => (
            <SectionReveal key={job.id || `${job.company}-${index}`} delay={index * 0.05}>
              <li className="relative">
                <span
                  className="absolute -left-[1.9rem] top-2 h-3 w-3 rounded-full border-2 border-accent bg-surface sm:-left-[2.4rem]"
                  aria-hidden="true"
                />
                <article className="border border-line bg-surface-elevated p-5 sm:p-6 transition duration-300 hover:border-accent">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">{job.role}</h3>
                      <p className="mt-1 text-accent">{job.company}</p>
                    </div>
                    <div className="text-sm text-ink-muted">
                      <p>
                        {job.startDate} — {job.endDate}
                      </p>
                      {job.location && <p className="mt-0.5">{job.location}</p>}
                    </div>
                  </div>

                  {job.description && (
                    <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {job.description}
                    </p>
                  )}

                  {job.responsibilities?.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                      {job.responsibilities.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {job.achievements?.length > 0 && (
                    <div className="mt-4">
                      <h4 className="text-sm font-semibold text-ink">Highlights</h4>
                      <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
                        {job.achievements.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {job.technologies?.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {job.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent"
                        >
                          {tech}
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

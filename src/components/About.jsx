import { portfolioData } from '../data/portfolioData'
import SectionReveal from './SectionReveal'
import { StatIcon } from './icons'

export default function About() {
  const { personal, stats } = portfolioData

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionReveal>
          <p className="section-kicker">About</p>
          <h2 className="section-title">A builder focused on clarity and craft</h2>
          <p className="section-lead">{personal.tagline}</p>
        </SectionReveal>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <SectionReveal>
            <div className="overflow-hidden border border-line bg-surface-elevated">
              <img
                src={personal.profileImage}
                alt={`Portrait placeholder for ${personal.name}`}
                className="aspect-[5/6] w-full object-cover transition duration-500 hover:scale-[1.02]"
                onError={(e) => {
                  e.currentTarget.src = '/profile-placeholder.svg'
                }}
              />
            </div>
          </SectionReveal>

          <SectionReveal delay={0.08}>
            <div className="space-y-6 text-base leading-relaxed text-ink-muted">
              <p className="text-ink">{personal.bio}</p>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">Career interests</h3>
                <p className="mt-2">{personal.careerInterests}</p>
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">Current focus</h3>
                <p className="mt-2">{personal.currentFocus}</p>
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">Future goals</h3>
                <p className="mt-2">{personal.futureGoals}</p>
              </div>
            </div>
          </SectionReveal>
        </div>

        <SectionReveal className="mt-12">
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="border border-line bg-surface-elevated p-5 transition duration-300 hover:border-accent"
              >
                <dt className="flex items-center gap-2 text-sm text-ink-muted">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-accent-soft text-accent">
                    <StatIcon name={stat.icon} className="h-4 w-4" />
                  </span>
                  {stat.label}
                </dt>
                <dd className="mt-3 font-display text-3xl font-bold text-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </SectionReveal>
      </div>
    </section>
  )
}

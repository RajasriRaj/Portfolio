import { motion } from 'framer-motion'
import { portfolioData } from '../data/portfolioData'
import { orderedGroups } from '../utils/helpers'
import SectionReveal from './SectionReveal'
import { CategoryIcon } from './icons'

export default function Skills() {
  const { skills, skillCategoryOrder } = portfolioData
  const groups = orderedGroups(skills, 'category', skillCategoryOrder || [])

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionReveal>
          <p className="section-kicker">Skills</p>
          <h2 className="section-title">Tools I use to ship</h2>
          <p className="section-lead">
            Skills are driven by data — add a new entry in <code className="text-accent">portfolioData.js</code> and it appears here automatically.
          </p>
        </SectionReveal>

        <div className="mt-12 space-y-10">
          {groups.map((group, groupIndex) => (
            <SectionReveal key={group.name} delay={groupIndex * 0.04}>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-accent-soft text-accent">
                  <CategoryIcon category={group.name} />
                </span>
                <h3 className="font-display text-xl font-semibold text-ink">{group.name}</h3>
              </div>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((skill) => (
                  <motion.li
                    key={`${group.name}-${skill.name}`}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-between gap-3 border border-line bg-surface-elevated px-4 py-3 transition hover:border-accent"
                  >
                    <span className="font-medium text-ink">{skill.name}</span>
                    {skill.level && (
                      <span className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                        {skill.level}
                      </span>
                    )}
                  </motion.li>
                ))}
              </ul>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

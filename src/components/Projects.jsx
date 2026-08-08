import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import { portfolioData } from '../data/portfolioData'
import SectionReveal from './SectionReveal'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

export default function Projects() {
  const { projects, projectCategories } = portfolioData
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [activeProject, setActiveProject] = useState(null)

  const categories = useMemo(() => {
    if (projectCategories?.length) return ['All', ...projectCategories]
    const fromData = [...new Set(projects.map((p) => p.category).filter(Boolean))]
    return ['All', ...fromData]
  }, [projectCategories, projects])

  const featured = projects.filter((p) => p.featured)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter((project) => {
      const matchesCategory = category === 'All' || project.category === category
      if (!matchesCategory) return false
      if (!q) return true
      const haystack = [
        project.title,
        project.shortDescription,
        project.detailedDescription,
        project.description,
        ...(project.technologies || []),
        project.category,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [projects, category, query])

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionReveal>
          <p className="section-kicker">Projects</p>
          <h2 className="section-title">Selected work</h2>
          <p className="section-lead">
            Featured builds first, then the full catalog with category filters and search — all powered by your data file.
          </p>
        </SectionReveal>

        {featured.length > 0 && (
          <SectionReveal className="mt-12">
            <h3 className="font-display text-xl font-semibold text-ink">Featured</h3>
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {featured.map((project) => (
                <ProjectCard
                  key={project.id || project.title}
                  project={project}
                  onOpen={setActiveProject}
                />
              ))}
            </div>
          </SectionReveal>
        )}

        <SectionReveal className="mt-14">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <h3 className="font-display text-xl font-semibold text-ink">All projects</h3>
            <label className="relative block w-full max-w-md">
              <span className="sr-only">Search projects</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, stack, or keyword"
                className="w-full rounded-md border border-line bg-surface-elevated py-2.5 pl-10 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
              />
            </label>
          </div>

          <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
            {categories.map((cat) => {
              const active = category === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-accent bg-accent text-white dark:text-ink'
                      : 'border-line bg-surface-elevated text-ink-muted hover:border-accent hover:text-accent'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="popLayout">
            <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((project) => (
                <ProjectCard
                  key={project.id || project.title}
                  project={project}
                  onOpen={setActiveProject}
                />
              ))}
            </div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <p className="mt-8 text-sm text-ink-muted">
              No projects match your filters. Try another category or clear the search.
            </p>
          )}
        </SectionReveal>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}

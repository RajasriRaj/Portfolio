import { motion } from 'framer-motion'
import { ExternalLink, Play } from 'lucide-react'
import { Github } from './icons'
import { isValidLink } from '../utils/helpers'

export default function ProjectCard({ project, onOpen }) {
  return (
    <motion.article
      layout
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group flex h-full flex-col overflow-hidden border border-line bg-surface-elevated transition duration-300 hover:border-accent"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative block overflow-hidden text-left"
        aria-label={`View details for ${project.title}`}
      >
        <img
          src={project.image || '/projects/project-placeholder.svg'}
          alt={`${project.title} preview`}
          className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          onError={(e) => {
            e.currentTarget.src = '/projects/project-placeholder.svg'
          }}
        />
        {project.featured && (
          <span className="absolute left-3 top-3 bg-accent px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-white dark:text-ink">
            Featured
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold text-ink">{project.title}</h3>
          {project.category && (
            <span className="shrink-0 text-xs font-medium uppercase tracking-wide text-ink-muted">
              {project.category}
            </span>
          )}
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
          {project.shortDescription || project.description}
        </p>

        {project.technologies?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-accent-soft px-2 py-1 text-[11px] font-medium text-accent"
              >
                {tech}
              </li>
            ))}
            {project.technologies.length > 4 && (
              <li className="text-[11px] text-ink-muted">+{project.technologies.length - 4}</li>
            )}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" onClick={() => onOpen(project)} className="btn-primary text-xs">
            View Details
          </button>

          {isValidLink(project.github) && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}

          {isValidLink(project.demo) && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          )}

          {isValidLink(project.video) && (
            <a
              href={project.video}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-xs"
            >
              <Play className="h-3.5 w-3.5" />
              Demo Video
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

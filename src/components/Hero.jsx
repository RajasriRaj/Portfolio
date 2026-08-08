import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, Download, FolderKanban, Mail } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import { SocialIcon } from './icons'
import { isValidLink, scrollToId } from '../utils/helpers'

export default function Hero() {
  const { personal, socialLinks } = portfolioData
  const reduceMotion = useReducedMotion()

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.1 },
    },
  }

  const item = {
    hidden: { opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section id="home" className="relative isolate overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
      <div className="section-shell relative">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.p variants={item} className="section-kicker">
            Software Engineer Portfolio
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl"
          >
            {personal.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-3xl text-lg font-medium text-accent sm:text-xl"
          >
            {personal.title}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {personal.shortIntro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('#projects')
              }}
              className="btn-primary"
            >
              <FolderKanban className="h-4 w-4" />
              View Projects
            </a>

            {isValidLink(personal.resume) ? (
              <a href={personal.resume} className="btn-secondary" download>
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            ) : (
              <a href="#resume" className="btn-secondary" onClick={(e) => {
                e.preventDefault()
                scrollToId('#resume')
              }}>
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            )}

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('#contact')
              }}
              className="btn-secondary"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
            {socialLinks.map((link) => {
              const valid = isValidLink(link.url)
              const Comp = valid ? 'a' : 'span'
              const props = valid
                ? {
                    href: link.url,
                    target: link.url.startsWith('mailto:') ? undefined : '_blank',
                    rel: link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer',
                  }
                : { title: 'Update this link in portfolioData.js' }

              return (
                <Comp
                  key={link.name}
                  {...props}
                  className={`inline-flex items-center gap-2 rounded-md border border-line bg-surface-elevated px-3 py-2 text-sm text-ink-muted transition ${
                    valid ? 'hover:border-accent hover:text-accent' : 'opacity-70'
                  }`}
                  aria-label={link.name}
                >
                  <SocialIcon name={link.icon} className="h-4 w-4" />
                  {link.name}
                </Comp>
              )
            })}
          </motion.div>

          <motion.div
            variants={item}
            className="mt-14 hidden items-center gap-2 text-sm text-ink-muted sm:flex"
          >
            <ArrowDownRight className="h-4 w-4 text-accent" />
            Scroll to explore
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

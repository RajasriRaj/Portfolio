import { Download, FileText } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import { isValidLink } from '../utils/helpers'
import SectionReveal from './SectionReveal'

export default function Resume() {
  const { personal } = portfolioData
  const hasResume = isValidLink(personal.resume)

  return (
    <section id="resume" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionReveal>
          <div className="border border-line bg-surface-elevated px-6 py-10 sm:px-10 sm:py-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="section-kicker">Resume</p>
                <h2 className="section-title">Prefer the full PDF?</h2>
                <p className="section-lead">
                  Download a concise resume. Replace the file at the path configured in{' '}
                  <code className="text-accent">portfolioData.js</code> anytime — no UI changes needed.
                </p>
              </div>

              <div className="flex flex-col items-start gap-3">
                {hasResume ? (
                  <a href={personal.resume} download className="btn-primary">
                    <Download className="h-4 w-4" />
                    Download Resume
                  </a>
                ) : (
                  <div className="rounded-md border border-dashed border-line px-4 py-3 text-sm text-ink-muted">
                    <p className="flex items-center gap-2 font-medium text-ink">
                      <FileText className="h-4 w-4 text-accent" />
                      Resume path not set yet
                    </p>
                    <p className="mt-1">
                      Place your PDF in <code>public/resume/</code> and set{' '}
                      <code>personal.resume</code> to that path.
                    </p>
                  </div>
                )}
                <p className="text-xs text-ink-muted">Current path: {personal.resume}</p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}

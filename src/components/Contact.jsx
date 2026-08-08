import { useState } from 'react'
import { Mail, MapPin, Send } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import { isValidLink } from '../utils/helpers'
import { SocialIcon } from './icons'
import SectionReveal from './SectionReveal'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Name is required.'
  if (!form.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (!form.subject.trim()) errors.subject = 'Subject is required.'
  if (!form.message.trim()) {
    errors.message = 'Message is required.'
  } else if (form.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }
  return errors
}

export default function Contact() {
  const { personal, socialLinks, contact } = portfolioData
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setStatus('error')
      setStatusMessage('Please fix the highlighted fields.')
      return
    }

    setStatus('loading')
    setStatusMessage('')

    const endpoint = contact.formEndpoint

    try {
      if (isValidLink(endpoint)) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!response.ok) throw new Error('Request failed')
        setStatus('success')
        setStatusMessage('Message sent. Thank you!')
        setForm(initialForm)
        return
      }

      if (contact.mailtoFallback && personal.email && !personal.email.startsWith('[')) {
        const mailto = `mailto:${personal.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(
          `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
        )}`
        window.location.href = mailto
        setStatus('success')
        setStatusMessage('Opening your email client…')
        return
      }

      setStatus('success')
      setStatusMessage(
        'Form validated successfully. Connect a form endpoint in portfolioData.js to enable delivery.',
      )
      setForm(initialForm)
    } catch {
      setStatus('error')
      setStatusMessage('Something went wrong. Please try again or email directly.')
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionReveal>
          <p className="section-kicker">Contact</p>
          <h2 className="section-title">{contact.heading}</h2>
          <p className="section-lead">{contact.subheading}</p>
        </SectionReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <SectionReveal>
            <div className="space-y-5 border border-line bg-surface-elevated p-6">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-accent-soft text-accent">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-ink">Email</h3>
                  {isValidLink(`mailto:${personal.email}`) && !personal.email.startsWith('[') ? (
                    <a href={`mailto:${personal.email}`} className="mt-1 block text-sm text-accent hover:underline">
                      {personal.email}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-ink-muted">{personal.email}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-accent-soft text-accent">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-ink">Location</h3>
                  <p className="mt-1 text-sm text-ink-muted">{personal.location}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-ink">Elsewhere</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {socialLinks.map((link) => {
                    const valid = isValidLink(link.url)
                    return valid ? (
                      <li key={link.name}>
                        <a
                          href={link.url}
                          target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                          rel={link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                          className="btn-secondary text-xs"
                        >
                          <SocialIcon name={link.icon} className="h-3.5 w-3.5" />
                          {link.name}
                        </a>
                      </li>
                    ) : (
                      <li key={link.name}>
                        <span className="btn-secondary cursor-default text-xs opacity-70" title="Update in portfolioData.js">
                          <SocialIcon name={link.icon} className="h-3.5 w-3.5" />
                          {link.name}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.06}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="border border-line bg-surface-elevated p-6 sm:p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  error={errors.name}
                  autoComplete="name"
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  error={errors.email}
                  autoComplete="email"
                />
              </div>

              <div className="mt-4">
                <Field
                  label="Subject"
                  name="subject"
                  value={form.subject}
                  onChange={onChange}
                  error={errors.subject}
                />
              </div>

              <div className="mt-4">
                <label htmlFor="message" className="text-sm font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={onChange}
                  className={`mt-1.5 w-full rounded-md border bg-surface px-3 py-2.5 text-sm text-ink ${
                    errors.message ? 'border-red-500' : 'border-line focus:border-accent'
                  }`}
                />
                {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
              </div>

              <button type="submit" className="btn-primary mt-5" disabled={status === 'loading'}>
                <Send className="h-4 w-4" />
                {status === 'loading' ? 'Sending…' : 'Send message'}
              </button>

              {statusMessage && (
                <p
                  className={`mt-3 text-sm ${
                    status === 'error' ? 'text-red-500' : 'text-accent'
                  }`}
                  role="status"
                >
                  {statusMessage}
                </p>
              )}
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, value, onChange, error, type = 'text', autoComplete }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        className={`mt-1.5 w-full rounded-md border bg-surface px-3 py-2.5 text-sm text-ink ${
          error ? 'border-red-500' : 'border-line focus:border-accent'
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}

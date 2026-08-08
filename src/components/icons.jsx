import {
  Mail,
  Globe,
  ExternalLink,
  Code2,
  Braces,
  Server,
  Brain,
  Box,
  Wrench,
  Clock,
  FolderKanban,
  Trophy,
  Award,
  FileText,
  MapPin,
  GitBranch,
} from 'lucide-react'

function GitHubIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.586 2 12.253c0 4.537 2.865 8.382 6.839 9.738.5.094.683-.223.683-.494 0-.244-.01-1.052-.014-1.91-2.782.62-3.369-1.208-3.369-1.208-.455-1.184-1.11-1.5-1.11-1.5-.908-.638.069-.625.069-.625 1.004.072 1.532 1.057 1.532 1.057.892 1.57 2.341 1.116 2.91.853.091-.664.35-1.116.636-1.372-2.22-.26-4.555-1.14-4.555-5.077 0-1.122.39-2.04 1.029-2.76-.103-.26-.447-1.304.098-2.72 0 0 .84-.275 2.75 1.053A9.3 9.3 0 0 1 12 6.84a9.3 9.3 0 0 1 2.504.346c1.909-1.328 2.748-1.053 2.748-1.053.547 1.416.203 2.46.1 2.72.64.72 1.028 1.638 1.028 2.76 0 3.947-2.338 4.814-4.566 5.068.359.318.679.944.679 1.904 0 1.374-.012 2.481-.012 2.818 0 .273.18.593.688.492C19.138 20.63 22 16.787 22 12.253 22 6.586 17.523 2 12 2Z" />
    </svg>
  )
}

function LinkedInIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 4a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94ZM20.44 20h-3.37v-5.6c0-1.34-.02-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95V20h-3.37V8.5h3.24v1.57h.05c.45-.85 1.55-1.75 3.2-1.75 3.42 0 4.05 2.25 4.05 5.18V20Z" />
    </svg>
  )
}

function XIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.66 3H20.5l-6.78 7.75L21.5 21h-5.3l-4.15-5.42L7.1 21H4.25l7.25-8.28L2.75 3h5.44l3.75 4.97L17.66 3Zm-1.86 16.2h1.47L8.3 4.7H6.72l9.08 14.5Z" />
    </svg>
  )
}

const socialMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: Mail,
  mail: Mail,
  twitter: XIcon,
  x: XIcon,
  website: Globe,
  globe: Globe,
}

const categoryMap = {
  'Programming Languages': Code2,
  Frontend: Braces,
  Backend: Server,
  'AI / ML': Brain,
  'AI / GenAI': Brain,
  '3D / XR': Box,
  'Tools / Platforms': Wrench,
  'Software Development': Braces,
  'Laboratory & Hardware': Wrench,
}

const statMap = {
  clock: Clock,
  folder: FolderKanban,
  code: Code2,
  trophy: Trophy,
}

export function SocialIcon({ name, className = 'h-5 w-5' }) {
  const Icon = socialMap[String(name || '').toLowerCase()] || ExternalLink
  return <Icon className={className} aria-hidden="true" />
}

export function CategoryIcon({ category, className = 'h-5 w-5' }) {
  const Icon = categoryMap[category] || Wrench
  return <Icon className={className} aria-hidden="true" />
}

export function StatIcon({ name, className = 'h-5 w-5' }) {
  const Icon = statMap[name] || Award
  return <Icon className={className} aria-hidden="true" />
}

export { Award, FileText, MapPin, ExternalLink, Mail, GitBranch, GitHubIcon as Github }

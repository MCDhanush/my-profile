import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { socials } from '../data/resume.js'

const ICONS = { github: FaGithub, linkedin: FaLinkedin, email: FaEnvelope }

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`flex items-center gap-5 ${className}`}>
      {socials.map((s) => {
        const Icon = ICONS[s.icon]
        return (
          <a
            key={s.name}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            aria-label={s.name}
            className="text-slate hover:text-teal hover:-translate-y-0.5 transition"
          >
            <Icon className="h-5 w-5" />
          </a>
        )
      })}
    </div>
  )
}

import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { projects } from '../data/resume.js'

export default function Projects() {
  return (
    <section id="projects" className="py-16 scroll-mt-16">
      <h2 className="flex items-center gap-4 text-2xl font-bold text-slate-lightest mb-10">
        <span className="font-mono text-teal text-lg">03.</span> Things I've Built
        <span className="h-px flex-1 bg-navy-lightest" />
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="rounded-lg bg-navy-light p-6 flex flex-col"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-lightest">{p.name}</h3>
              <div className="flex gap-3 text-slate-light">
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noreferrer" aria-label="Live demo" className="hover:text-teal transition">
                    <FiExternalLink className="h-4 w-4" />
                  </a>
                )}
                {p.githubUrl && (
                  <a href={p.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-teal transition">
                    <FiGithub className="h-4 w-4" />
                  </a>
                )}
                {p.githubClientUrl && (
                  <a href={p.githubClientUrl} target="_blank" rel="noreferrer" aria-label="GitHub (client)" title="GitHub (client)" className="hover:text-teal transition">
                    <FiGithub className="h-4 w-4" />
                  </a>
                )}
                {p.githubServerUrl && (
                  <a href={p.githubServerUrl} target="_blank" rel="noreferrer" aria-label="GitHub (server)" title="GitHub (server)" className="hover:text-teal transition">
                    <FiGithub className="h-4 w-4 opacity-60" />
                  </a>
                )}
              </div>
            </div>
            <p className="mt-3 text-sm text-slate leading-relaxed flex-1">{p.description}</p>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-slate">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

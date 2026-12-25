import { motion } from 'framer-motion'
import { profile } from '../data/resume.js'

export default function Hero() {
  return (
    <section className="min-h-[70vh] flex flex-col justify-center">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-mono text-teal text-sm mb-4"
      >
        Hi, my name is
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl sm:text-6xl font-bold text-slate-lightest"
      >
        {profile.name}.
      </motion.h1>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-2 text-3xl sm:text-5xl font-bold text-slate"
      >
        I build agentic AI systems and web apps.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-6 max-w-xl text-slate leading-relaxed"
      >
        {profile.summary}
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-8 flex flex-wrap gap-4"
      >
        <a
          href="#projects"
          className="rounded border border-teal px-6 py-3 font-mono text-sm text-teal hover:bg-teal/10 transition"
        >
          View My Work
        </a>
        <a
          href={profile.resumeUrl}
          download
          className="rounded border border-slate-lightest/20 px-6 py-3 font-mono text-sm text-slate-light hover:border-teal hover:text-teal transition"
        >
          Download Resume
        </a>
      </motion.div>
    </section>
  )
}

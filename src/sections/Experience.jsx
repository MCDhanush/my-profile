import { motion } from 'framer-motion'
import { experience } from '../data/resume.js'

export default function Experience() {
  return (
    <section id="experience" className="py-16 scroll-mt-16">
      <h2 className="flex items-center gap-4 text-2xl font-bold text-slate-lightest mb-10">
        <span className="font-mono text-teal text-lg">02.</span> Where I've Worked
        <span className="h-px flex-1 bg-navy-lightest" />
      </h2>
      <div className="space-y-10">
        {experience.map((job, i) => (
          <motion.div
            key={job.company}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="rounded-lg p-6 -mx-6 hover:bg-navy-light transition-colors"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-slate-lightest">
                {job.title} <span className="text-teal">@ {job.company}</span>
              </h3>
              <span className="font-mono text-xs text-slate shrink-0">{job.range}</span>
            </div>
            <ul className="mt-4 space-y-2">
              {job.points.map((p, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-slate leading-relaxed">
                  <span className="text-teal shrink-0">▹</span>
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

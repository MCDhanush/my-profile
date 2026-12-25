import { motion } from 'framer-motion'
import { skillGroups } from '../data/resume.js'
import SkillIcon from '../components/SkillIcon.jsx'

export default function Skills() {
  return (
    <section id="skills" className="py-16 scroll-mt-16">
      <h2 className="flex items-center gap-4 text-2xl font-bold text-slate-lightest mb-10">
        <span className="font-mono text-teal text-lg">04.</span> Skills
        <span className="h-px flex-1 bg-navy-lightest" />
      </h2>
      <div className="space-y-8">
        {skillGroups.map((group, gi) => (
          <div key={group.label}>
            <h3 className="font-mono text-sm text-slate uppercase tracking-widest mb-4">
              {group.label}
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {group.skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.3, delay: (gi * 0.05) + (i * 0.02) }}
                  whileHover={{ y: -3 }}
                  className="flex flex-col items-center gap-2 rounded-lg bg-navy-light py-4 px-2 text-center"
                >
                  <SkillIcon icon={skill.icon} className="h-7 w-7 text-teal" />
                  <span className="text-xs text-slate-light">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

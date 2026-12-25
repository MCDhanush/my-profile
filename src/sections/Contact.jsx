import { motion } from 'framer-motion'
import { profile } from '../data/resume.js'
import SocialLinks from '../components/SocialLinks.jsx'

export default function Contact() {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5 }}
      className="py-24 text-center scroll-mt-16"
    >
      <p className="font-mono text-teal text-sm mb-4">05. What's Next?</p>
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-lightest">Get In Touch</h2>
      <p className="mt-4 max-w-md mx-auto text-slate leading-relaxed">
        I'm open to new opportunities and interesting conversations about frontend
        engineering and agentic AI. My inbox is always open.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-8 inline-block rounded border border-teal px-8 py-4 font-mono text-sm text-teal hover:bg-teal/10 transition"
      >
        Say Hello
      </a>
      <SocialLinks className="mt-10 justify-center" />
    </motion.section>
  )
}

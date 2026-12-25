import { motion } from 'framer-motion'

const highlights = [
  'React.js, TypeScript & Next.js for scalable frontends',
  'Node.js, Go & Express for REST APIs and microservices',
  'Agentic AI workflows: AI agent nodes, agent memory, MCP, RAG',
  'Pair-programming with AI assistants to ship faster, without cutting quality',
]

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5 }}
      className="py-16 scroll-mt-16"
    >
      <h2 className="flex items-center gap-4 text-2xl font-bold text-slate-lightest mb-6">
        <span className="font-mono text-teal text-lg">01.</span> About Me
        <span className="h-px flex-1 bg-navy-lightest" />
      </h2>
      <p className="text-slate leading-relaxed max-w-2xl">
        Software Engineer with 3 years of full-stack experience, including 2 years in a
        high-growth startup (Autonom8) and current work within an MNC (Uniphore, following
        the acquisition). I specialize in React.js, TypeScript, Node.js, Go, and MongoDB —
        building scalable web applications and REST APIs. Lately I've been deep in agentic
        AI: AI agent nodes, agent memory, MCP integrations, and dynamic RAG, working
        alongside AI coding assistants daily to ship features faster.
      </p>
      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 max-w-2xl">
        {highlights.map((h) => (
          <li key={h} className="flex items-start gap-2 text-slate text-sm">
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal shrink-0" />
            {h}
          </li>
        ))}
      </ul>
    </motion.section>
  )
}

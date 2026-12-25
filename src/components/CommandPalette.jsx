import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { skillGroups, projects, navLinks } from '../data/resume.js'
import { posts } from '../lib/posts.js'

function buildIndex() {
  const items = []
  navLinks.forEach((l) => items.push({ type: 'Section', label: l.label, action: { kind: 'hash', value: `/#${l.id}` } }))
  items.push({ type: 'Page', label: 'Blog', action: { kind: 'nav', value: '/blog' } })
  items.push({ type: 'Page', label: 'Playground', action: { kind: 'nav', value: '/playground' } })
  projects.forEach((p) => items.push({ type: 'Project', label: p.name, action: { kind: 'nav', value: '/#projects' } }))
  skillGroups.forEach((g) =>
    g.skills.forEach((s) => items.push({ type: 'Skill', label: s.name, action: { kind: 'nav', value: '/#skills' } }))
  )
  posts.forEach((p) => items.push({ type: 'Blog Post', label: p.title, action: { kind: 'nav', value: `/blog/${p.slug}` } }))
  return items
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const index = useMemo(buildIndex, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return index.slice(0, 8)
    return index.filter((i) => i.label.toLowerCase().includes(q)).slice(0, 8)
  }, [query, index])

  useEffect(() => {
    function handleKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  function handleSelect(item) {
    setOpen(false)
    setQuery('')
    if (item.action.value.startsWith('/#')) {
      navigate('/')
      setTimeout(() => {
        document.getElementById(item.action.value.slice(2))?.scrollIntoView({ behavior: 'smooth' })
      }, 50)
    } else {
      navigate(item.action.value)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-navy/80 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-lg bg-navy-light border border-navy-lightest shadow-2xl overflow-hidden"
          >
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills, projects, blog posts..."
              className="w-full bg-transparent px-5 py-4 text-slate-lightest placeholder:text-slate outline-none border-b border-navy-lightest"
            />
            <ul className="max-h-80 overflow-y-auto">
              {results.length === 0 && (
                <li className="px-5 py-4 text-sm text-slate">No results.</li>
              )}
              {results.map((item, i) => (
                <li key={`${item.type}-${item.label}-${i}`}>
                  <button
                    onClick={() => handleSelect(item)}
                    className="w-full flex items-center justify-between px-5 py-3 text-left hover:bg-navy transition-colors"
                  >
                    <span className="text-sm text-slate-lightest">{item.label}</span>
                    <span className="font-mono text-[10px] text-slate uppercase tracking-widest">
                      {item.type}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="px-5 py-2 border-t border-navy-lightest text-[10px] font-mono text-slate flex items-center justify-between">
              <span>↵ to select</span>
              <span>esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

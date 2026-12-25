import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiSearch } from 'react-icons/fi'
import PageNav from '../components/PageNav.jsx'
import Footer from '../components/Footer.jsx'
import { posts, getAllTags } from '../lib/posts.js'

export default function Blog() {
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState(null)
  const tags = useMemo(() => getAllTags(), [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter((p) => {
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      const matchesTag = !activeTag || p.tags.includes(activeTag)
      return matchesQuery && matchesTag
    })
  }, [query, activeTag])

  return (
    <div className="relative z-10 min-h-screen">
      <PageNav />
      <main className="max-w-3xl mx-auto px-6 sm:px-12 py-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-lightest">Blog</h1>
        <p className="mt-3 text-slate">
          Notes on agentic AI, React/TypeScript, and shipping with AI pair programmers.
        </p>

        <div className="mt-8 relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate h-4 w-4" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts..."
            className="w-full rounded-lg bg-navy-light border border-navy-lightest pl-11 pr-4 py-3 text-slate-lightest placeholder:text-slate focus:outline-none focus:border-teal transition"
          />
        </div>

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTag(null)}
              className={`font-mono text-xs px-3 py-1.5 rounded-full border transition ${
                !activeTag
                  ? 'border-teal text-teal'
                  : 'border-navy-lightest text-slate hover:border-slate'
              }`}
            >
              All
            </button>
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`font-mono text-xs px-3 py-1.5 rounded-full border transition ${
                  activeTag === tag
                    ? 'border-teal text-teal'
                    : 'border-navy-lightest text-slate hover:border-slate'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        <div className="mt-10 space-y-6">
          {filtered.length === 0 && (
            <p className="text-slate text-sm">No posts match your search.</p>
          )}
          {filtered.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Link
                to={`/blog/${post.slug}`}
                className="block rounded-lg bg-navy-light p-6 hover:-translate-y-0.5 transition-transform"
              >
                <p className="font-mono text-xs text-slate">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
                <h2 className="mt-2 text-lg font-semibold text-slate-lightest link-underline">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-slate leading-relaxed">{post.excerpt}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {post.tags.map((t) => (
                    <span key={t} className="font-mono text-xs text-teal">
                      #{t}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}

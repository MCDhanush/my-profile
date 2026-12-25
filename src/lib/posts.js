// Minimal frontmatter parser (avoids Node Buffer-dependent libs like gray-matter in the browser)
function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) return { data: {}, content: raw }

  const [, fm, content] = match
  const data = {}
  fm.split('\n').forEach((line) => {
    const idx = line.indexOf(':')
    if (idx === -1) return
    const key = line.slice(0, idx).trim()
    let value = line.slice(idx + 1).trim()

    if (value.startsWith('[') && value.endsWith(']')) {
      data[key] = value
        .slice(1, -1)
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean)
    } else {
      data[key] = value.replace(/^["']|["']$/g, '')
    }
  })

  return { data, content: content.trim() }
}

function slugify(filename) {
  return filename.replace(/^.*\//, '').replace(/\.md$/, '')
}

const files = import.meta.glob('../content/blog/*.md', { query: '?raw', import: 'default', eager: true })

export const posts = Object.entries(files)
  .map(([path, raw]) => {
    const { data, content } = parseFrontmatter(raw)
    return {
      slug: slugify(path),
      title: data.title || slugify(path),
      date: data.date || '',
      tags: data.tags || [],
      excerpt: data.excerpt || '',
      content,
    }
  })
  .sort((a, b) => new Date(b.date) - new Date(a.date))

export function getPostBySlug(slug) {
  return posts.find((p) => p.slug === slug)
}

export function getAllTags() {
  const set = new Set()
  posts.forEach((p) => p.tags.forEach((t) => set.add(t)))
  return Array.from(set).sort()
}

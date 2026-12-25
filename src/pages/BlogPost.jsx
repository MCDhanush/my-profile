import { Link, useParams, Navigate } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { FiArrowLeft } from 'react-icons/fi'
import PageNav from '../components/PageNav.jsx'
import Footer from '../components/Footer.jsx'
import { getPostBySlug } from '../lib/posts.js'

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) return <Navigate to="/blog" replace />

  return (
    <div className="relative z-10 min-h-screen">
      <PageNav />
      <main className="max-w-3xl mx-auto px-6 sm:px-12 py-10">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-mono text-teal hover:underline"
        >
          <FiArrowLeft className="h-4 w-4" /> Back to blog
        </Link>

        <p className="mt-6 font-mono text-xs text-slate">
          {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-lightest">
          {post.title}
        </h1>
        <div className="mt-2 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span key={t} className="font-mono text-xs text-teal">
              #{t}
            </span>
          ))}
        </div>

        <article className="prose prose-invert prose-teal mt-10 max-w-none prose-headings:text-slate-lightest prose-p:text-slate prose-li:text-slate prose-strong:text-slate-lightest prose-a:text-teal">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </article>
      </main>
      <Footer />
    </div>
  )
}

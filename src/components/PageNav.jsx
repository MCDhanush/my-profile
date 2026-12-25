import { Link } from 'react-router-dom'
import { profile } from '../data/resume.js'

export default function PageNav() {
  return (
    <nav className="flex items-center justify-between px-6 sm:px-12 py-6 max-w-5xl mx-auto">
      <Link to="/" className="font-mono text-teal text-lg font-semibold">
        {profile.name.split(' ')[0]}.dev
      </Link>
      <div className="flex gap-6 text-sm font-mono">
        <Link to="/" className="text-slate hover:text-teal transition-colors">
          Home
        </Link>
        <Link to="/blog" className="text-slate hover:text-teal transition-colors">
          Blog
        </Link>
        <Link to="/playground" className="text-slate hover:text-teal transition-colors">
          Playground
        </Link>
      </div>
    </nav>
  )
}

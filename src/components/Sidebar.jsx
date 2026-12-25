import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { profile, navLinks } from '../data/resume.js'
import SocialLinks from './SocialLinks.jsx'

export default function Sidebar() {
  const [active, setActive] = useState(navLinks[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    )
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className="lg:sticky lg:top-0 lg:h-screen lg:w-[40%] flex flex-col justify-between py-16 lg:py-24 px-6 sm:px-12 lg:pl-24 lg:pr-16">
      <div>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-lightest tracking-tight">
          {profile.name}
        </h1>
        <h2 className="mt-3 text-lg sm:text-xl font-medium text-slate-light">
          {profile.role}
        </h2>
        <p className="mt-4 max-w-xs text-slate leading-relaxed">{profile.tagline}</p>

        <nav className="mt-8 flex gap-3 lg:hidden" aria-label="Explore">
          <Link
            to="/blog"
            className="inline-flex min-h-11 items-center rounded-md border border-navy-lightest px-4 font-mono text-sm text-slate-light transition-colors hover:border-teal hover:text-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal"
          >
            Blog
          </Link>
          <Link
            to="/playground"
            className="inline-flex min-h-11 items-center rounded-md border border-navy-lightest px-4 font-mono text-sm text-slate-light transition-colors hover:border-teal hover:text-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal"
          >
            Playground
          </Link>
        </nav>

        <nav className="mt-16 hidden lg:block" aria-label="In-page">
          <ul className="space-y-5">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`group flex items-center gap-3 text-xs font-mono uppercase tracking-widest transition-colors ${
                    active === link.id ? 'text-teal' : 'text-slate hover:text-slate-lightest'
                  }`}
                >
                  <span
                    className={`h-px transition-all ${
                      active === link.id ? 'w-16 bg-teal' : 'w-8 bg-slate group-hover:w-16 group-hover:bg-slate-lightest'
                    }`}
                  />
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                to="/blog"
                className="group flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-slate hover:text-slate-lightest transition-colors"
              >
                <span className="h-px w-8 bg-slate group-hover:w-16 group-hover:bg-slate-lightest transition-all" />
                Blog
              </Link>
            </li>
            <li>
              <Link
                to="/playground"
                className="group flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-slate hover:text-slate-lightest transition-colors"
              >
                <span className="h-px w-8 bg-slate group-hover:w-16 group-hover:bg-slate-lightest transition-all" />
                Playground
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <SocialLinks className="mt-10 lg:mt-0" />
    </header>
  )
}

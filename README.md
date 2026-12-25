# Dhanush M C — Portfolio

Personal portfolio site built with Vite + React + Tailwind CSS. Dark navy/teal theme
inspired by brittanychiang.com, with a searchable blog and a playground page added on top.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Structure

- `src/data/resume.js` — all resume content (experience, projects, skills, socials). Edit this to update site content.
- `src/content/blog/*.md` — blog posts, each with frontmatter (`title`, `date`, `tags`, `excerpt`).
- `src/pages/` — route-level pages (Home, Blog, BlogPost, Playground).
- `src/sections/` — home page sections (Hero, About, Experience, Projects, Skills, Contact).

## Adding a blog post

Add a new `.md` file to `src/content/blog/` with frontmatter:

```md
---
title: Your Post Title
date: 2026-03-01
tags: [tag1, tag2]
excerpt: One-line summary shown in the blog list.
---

Post content in markdown.
```

It will automatically appear in `/blog`, searchable by title/excerpt/tags.

## Resume PDF

Place your resume PDF at `public/resume.pdf` so the "Download Resume" button works.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. Framework preset: Vite. Build command: `npm run build`. Output dir: `dist`.
4. `vercel.json` is already configured for client-side routing (SPA rewrites).

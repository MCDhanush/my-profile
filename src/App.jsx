import { Routes, Route } from 'react-router-dom'
import SpotlightCursor from './components/SpotlightCursor.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import CommandPalette from './components/CommandPalette.jsx'
import EasterEgg from './components/EasterEgg.jsx'
import Home from './pages/Home.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import Playground from './pages/Playground.jsx'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <SpotlightCursor />
      <CommandPalette />
      <EasterEgg />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/playground" element={<Playground />} />
      </Routes>
    </>
  )
}

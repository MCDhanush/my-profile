import Sidebar from '../components/Sidebar.jsx'
import Footer from '../components/Footer.jsx'
import Hero from '../sections/Hero.jsx'
import About from '../sections/About.jsx'
import Experience from '../sections/Experience.jsx'
import Projects from '../sections/Projects.jsx'
import Skills from '../sections/Skills.jsx'
import Contact from '../sections/Contact.jsx'

export default function Home() {
  return (
    <div className="relative z-10 mx-auto max-w-7xl lg:flex">
      <Sidebar />
      <main className="flex-1 px-6 sm:px-12 lg:pr-24 lg:pl-0">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}

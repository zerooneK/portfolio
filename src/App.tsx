import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import SkillsMarquee from './components/sections/SkillsMarquee'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'
import Footer from './components/sections/Footer'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative">
        <Navbar />
        <main>
          <Hero />
          <SkillsMarquee />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App

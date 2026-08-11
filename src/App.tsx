import { lazy, Suspense, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import SkillsMarquee from './components/sections/SkillsMarquee'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'
import Footer from './components/sections/Footer'

// SplashCursor is a heavy WebGL fluid-simulation component — load it lazily.
const SplashCursor = lazy(() => import('./components/react-bits/SplashCursor'))

function App() {
  const [canSplash, setCanSplash] = useState(false)

  // The fluid cursor is GPU-heavy — only render it on fine-pointer (desktop) devices.
  useEffect(() => {
    setCanSplash(window.matchMedia('(pointer: fine)').matches)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative">
        {canSplash && (
          <Suspense fallback={null}>
            <SplashCursor />
          </Suspense>
        )}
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

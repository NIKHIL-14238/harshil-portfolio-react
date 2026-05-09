import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import Cursor   from './components/Cursor'
import Intro    from './components/Intro'
import Navbar   from './components/Navbar'
import Hero     from './components/Hero'
import About    from './components/About'
import {
  Skills, Experience, Projects, Leadership,
  Achievements, QuoteInterlude, Social, Contact, Footer,
} from './components/Sections'

export default function App() {
  const [showIntro, setShowIntro]   = useState(true)
  const [introMounting, setIntroMounting] = useState(true)

  // Tab-switch easter egg
  useEffect(() => {
    const original = 'Harshil Srivastav — Founder · Builder · Performer'
    document.title = original
    const handler = () => {
      document.title = document.hidden
        ? 'Come back. The stage is still warm.'
        : original
    }
    document.addEventListener('visibilitychange', handler)
    return () => document.removeEventListener('visibilitychange', handler)
  }, [])

  // Konami code easter egg
  useEffect(() => {
    const code = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']
    let idx = 0
    const handler = (e) => {
      if (e.key === code[idx]) {
        idx++
        if (idx === code.length) {
          idx = 0
          const toast = document.createElement('div')
          toast.style.cssText = `
            position:fixed; bottom:3rem; left:50%; transform:translateX(-50%);
            background:#201D18; border:1px solid rgba(204,34,0,0.4);
            padding:1rem 2rem; font-family:'Playfair Display',serif; font-style:italic;
            font-size:1rem; color:#D4A847; z-index:9000;
            animation:none; opacity:0; transition:opacity .4s;
            white-space:nowrap;
          `
          toast.textContent = '"Unlocked: the part where he just wings it perfectly." — Someone, probably'
          document.body.appendChild(toast)
          requestAnimationFrame(() => { toast.style.opacity = '1' })
          setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 500) }, 5000)
        }
      } else { idx = 0 }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const handleIntroDone = useCallback(() => {
    setIntroMounting(false)
    setTimeout(() => setShowIntro(false), 1500)
  }, [])

  return (
    <>
      {/* Cursor — always on top */}
      <Cursor />

      {/* Film grain — always present */}
      <div className="grain" />

      {/* ── INTRO ── */}
      <AnimatePresence>
        {introMounting && (
          <Intro onDone={handleIntroDone} />
        )}
      </AnimatePresence>

      {/* ── MAIN SITE ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showIntro ? 0 : 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      >
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Leadership />
        <Achievements />
        <QuoteInterlude />
        <Social />
        <Contact />
        <Footer />
      </motion.div>
    </>
  )
}

import { useState, useEffect, useCallback } from 'react'
import CustomCursor from './components/CustomCursor'
import Grain from './components/Grain'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'  
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

export const mousePos = { x: 0, y: 0 }

function App() {
  const [scrollY, setScrollY] = useState(0)
  const isTouch = useCallback(() => 'ontouchstart' in window, [])

  useEffect(() => {
    const hs = () => setScrollY(window.scrollY)
    const hm = e => { mousePos.x = e.clientX; mousePos.y = e.clientY }
    window.addEventListener('scroll', hs, { passive: true })
    window.addEventListener('mousemove', hm)
    return () => { window.removeEventListener('scroll', hs); window.removeEventListener('mousemove', hm) }
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('section-visible'); e.target.classList.remove('section-hidden') } }), { threshold: .05, rootMargin: '0px 0px -30px 0px' })
    const cobs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }), { threshold: .1 })
    setTimeout(() => {
      document.querySelectorAll('.section-hidden').forEach(el => obs.observe(el))
      document.querySelectorAll('.char-reveal').forEach(el => cobs.observe(el))
    }, 200)
    return () => { obs.disconnect(); cobs.disconnect() }
  }, [])

  return (
    <div className="min-h-screen overflow-hidden" style={{ background: 'var(--bg)' }}>
      {!isTouch() && <CustomCursor />}
      <Grain />
      <Navbar scrollY={scrollY} />
      <Hero scrollY={scrollY} />
      <Marquee />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </div>
  )
}
export default App
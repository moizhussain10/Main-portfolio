import { useState, useEffect, useCallback } from 'react'
import CustomCursor from './Components/CustomCursor'
import Grain from './Components/Grain'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Marquee from './Components/Marquee'
import About from './Components/About'  
import Skills from './Components/Skills'
import Projects from './Components/Projects'
import Experience from './Components/Experience'
import Contact from './Components/Contact'
import Footer from './Components/Footer'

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
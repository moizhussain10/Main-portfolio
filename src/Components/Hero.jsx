import { useState, useEffect, useRef } from 'react'
import { Mail, MapPin, Sparkles, ChevronRight } from 'lucide-react'

function CharReveal({ text, className, delay = 0 }) {
  const ref = useRef()
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) ref.current.querySelectorAll('.char-reveal').forEach((c, i) => { c.style.transitionDelay = `${delay + i * 0.04}s`; c.classList.add('visible') })
    }, { threshold: .1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [delay])
  return (
    <span ref={ref} className={className} style={{ display: 'inline-block' }}>
      {text.split('').map((c, i) => <span key={i} className="char-reveal" style={{ display: 'inline-block' }}>{c === ' ' ? '\u00A0' : c}</span>)}
    </span>
  )
}

export default function Hero({ scrollY }) {
  const opacity = Math.max(0, 1 - scrollY / 800)
  const ty = scrollY * 0.3
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const h = e => setOffset({ x: (e.clientX / window.innerWidth - .5) * 2, y: (e.clientY / window.innerHeight - .5) * 2 })
    window.addEventListener('mousemove', h); return () => window.removeEventListener('mousemove', h)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ opacity, transform: `translateY(${ty}px)` }}>
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[150px] animate-float" style={{ background: 'var(--accent-10)', transform: `translate(${offset.x * 40}px,${offset.y * 30}px)` }} />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full blur-[120px] animate-float2" style={{ background: 'var(--accent-06)', transform: `translate(${offset.x * -30}px,${offset.y * -20}px)` }} />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] animate-spin-slow opacity-[0.04]">
        <div className="w-full h-full rounded-full border" style={{ borderColor: 'var(--accent)' }} />
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[550px] md:h-[550px] animate-spin-slow opacity-[0.06]" style={{ animationDirection: 'reverse', animationDuration: '18s' }}>
        <div className="w-full h-full rounded-full border border-dashed" style={{ borderColor: 'var(--accent-40)' }} />
      </div>

      <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'linear-gradient(var(--accent) 1px,transparent 1px),linear-gradient(90deg,var(--accent) 1px,transparent 1px)', backgroundSize: '80px 80px' }} />
      {[...Array(8)].map((_, i) => <div key={i} className="absolute w-1 h-1 rounded-full animate-float" style={{ top: `${10+i*12}%`, left: `${5+i*12}%`, animationDelay: `${i}s`, animationDuration: `${3+i*.5}s`, background: 'var(--accent-40)' }} />)}

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 md:pt-48 md:pb-32 text-center">
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full backdrop-blur border mb-10 animate-fade-down" style={{ background: 'var(--subtle)', borderColor: 'var(--border)' }}>
          <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: 'var(--accent)' }} /><span className="relative inline-flex rounded-full h-2 w-2" style={{ background: 'var(--accent)' }} /></span>
          <span className="text-xs font-medium tracking-wider uppercase" style={{ color: 'var(--text-40)' }}>Available for work</span>
        </div>

        <h1 className="text-[2.5rem] sm:text-5xl md:text-7xl lg:text-[5.5rem] xl:text-[7rem] font-bold tracking-tight leading-[0.95] mb-6">
          <span className="block text-lg md:text-2xl font-medium mb-2 animate-fade-down delay-200" style={{ color: 'var(--text-25)', opacity: 0, animationFillMode: 'forwards' }}>Hi, I'm</span>
          <CharReveal text="Moiz Hussain" delay={0.3} className="font-bold" />
        </h1>

        <div className="flex justify-center my-8 animate-fade-up delay-800" style={{ opacity: 0, animationFillMode: 'forwards' }}>
          <div className="h-[1px] w-32" style={{ background: `linear-gradient(to right,transparent,var(--accent-40),transparent)`, animation: 'line-grow 1s ease-out 1s forwards', transform: 'scaleX(0)', transformOrigin: 'center' }} />
        </div>

        <div className="flex items-center justify-center gap-3 mb-8 animate-fade-up delay-1000" style={{ opacity: 0, animationFillMode: 'forwards' }}>
          <Sparkles className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          <p className="text-base sm:text-lg md:text-xl font-light tracking-wide" style={{ color: 'var(--text-25)' }}>
            MERN Stack <span className="font-semibold" style={{ color: 'var(--accent)' }}>Developer</span>
          </p>
          <Sparkles className="w-4 h-4" style={{ color: 'var(--accent)' }} />
        </div>

        <p className="max-w-xl mx-auto text-sm md:text-base leading-relaxed mb-10 animate-fade-up delay-1200" style={{ color: 'var(--text-25)', opacity: 0, animationFillMode: 'forwards' }}>
          I build scalable, user-friendly web applications with clean, maintainable & production-ready code.
        </p>

        <div className="flex items-center justify-center gap-2 mb-10 animate-fade-up delay-1200" style={{ opacity: 0, animationFillMode: 'forwards' }}>
          <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--accent-40)' }} />
          <span className="text-xs tracking-wider" style={{ color: 'var(--text-15)' }}>KARACHI, PAKISTAN</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 animate-fade-up delay-1500" style={{ opacity: 0, animationFillMode: 'forwards' }}>
          <a href="#projects" data-cursor className="btn-magnetic group relative px-8 py-4 text-sm font-bold rounded-full overflow-hidden uppercase tracking-wider" style={{ background: 'var(--accent)', color: '#000' }}>
            <span className="relative z-10 flex items-center gap-2">View Work <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </a>
          <a href="#contact" data-cursor className="btn-magnetic px-8 py-4 text-sm font-medium rounded-full uppercase tracking-wider flex items-center gap-2 transition-all duration-500" style={{ border: '1px solid var(--border-10)', color: 'var(--text-40)' }}>
            <Mail className="w-4 h-4" /> Contact
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-fade-up delay-2000" style={{ opacity: 0, animationFillMode: 'forwards' }}>
        <span className="text-[9px] uppercase tracking-[0.4em]" style={{ color: 'var(--text-10)' }}>Scroll</span>
        <div className="w-5 h-8 rounded-full flex items-start justify-center p-1" style={{ border: '1px solid var(--border-10)' }}>
          <div className="w-1 h-1.5 rounded-full animate-bounce" style={{ background: 'var(--accent)' }} />
        </div>
      </div>
    </section>
  )
}
import { useState, useEffect } from 'react'
import { Menu, X, Terminal, Sun, Moon } from 'lucide-react'

export default function Navbar({ scrollY }) {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const scrolled = scrollY > 80

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  const links = [
    { name: 'Home', href: '#home' }, { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' }, { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' }, { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'py-3' : 'py-5'}`}>
      <div className={`mx-4 md:mx-6 rounded-2xl transition-all duration-700 ${scrolled ? 'backdrop-blur-2xl border shadow-2xl' : 'bg-transparent border-transparent'}`}
        style={{ background: scrolled ? 'var(--glass)' : 'transparent', borderColor: 'var(--border)', boxShadow: scrolled ? '0 25px 50px -12px rgba(0,0,0,0.25)' : 'none' }}>

        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group" data-cursor>
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 rounded-lg bg-[var(--accent)] group-hover:animate-pulse transition-all" />
              <div className="relative w-9 h-9 rounded-lg bg-[var(--accent)] flex items-center justify-center">
                <Terminal className="w-4 h-4 text-black" />
              </div>
            </div>
            <span className="text-base font-bold tracking-tight font-mono" style={{ color: 'var(--text)' }}>
              moiz<span style={{ color: 'var(--accent)' }}>.dev</span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {links.map(l => (
              <a key={l.name} href={l.href} data-cursor
                className="px-4 py-2 text-[12px] font-medium rounded-lg hover:bg-[var(--subtle)] relative group tracking-wide uppercase transition-all duration-300"
                style={{ color: 'var(--text-40)' }}
                onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-40)'}>
                {l.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] rounded-full transition-all duration-300 group-hover:w-5" style={{ background: 'var(--accent)' }} />
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-2">
            {/* THEME TOGGLE */}
            <button onClick={toggle} data-cursor
              className="relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 hover:scale-110 border"
              style={{ background: 'var(--subtle)', borderColor: 'var(--border)', color: 'var(--accent)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.color = '#000' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--subtle)'; e.currentTarget.style.color = 'var(--accent)' }}
              aria-label="Toggle theme">
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a href="#contact" data-cursor
              className="btn-magnetic relative px-6 py-2.5 text-[12px] font-bold rounded-full overflow-hidden group uppercase tracking-wider"
              style={{ background: 'var(--accent)', color: '#000' }}>
              <span className="relative z-10">Hire Me</span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button onClick={toggle} className="w-10 h-10 rounded-xl flex items-center justify-center border"
              style={{ background: 'var(--subtle)', borderColor: 'var(--border)', color: 'var(--accent)' }}>
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => setOpen(!open)} className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-[var(--subtle)] transition-colors"
              style={{ color: 'var(--text-40)' }}>
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className={`lg:hidden absolute top-full left-4 right-4 mt-2 rounded-2xl backdrop-blur-2xl border shadow-2xl transition-all duration-500 overflow-hidden ${open ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}
        style={{ background: 'var(--glass)', borderColor: 'var(--border)' }}>
        <div className="px-6 py-4 flex flex-col gap-1">
          {links.map(l => (
            <a key={l.name} href={l.href} onClick={() => setOpen(false)}
              className="px-4 py-3 text-sm font-medium rounded-xl uppercase tracking-wider transition-all"
              style={{ color: 'var(--text-40)' }}>
              {l.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
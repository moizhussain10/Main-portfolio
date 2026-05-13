import { Terminal, Heart, ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right,transparent,var(--accent-20),transparent)' }} />
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8 relative z-10">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <a href="#home" className="flex items-center gap-2.5 mb-4" data-cursor>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--accent)' }}><Terminal className="w-3.5 h-3.5 text-black" /></div>
              <span className="text-base font-bold font-mono" style={{ color: 'var(--text)' }}>moiz<span style={{ color: 'var(--accent)' }}>.dev</span></span>
            </a>
            <p className="text-xs leading-relaxed max-w-xs" style={{ color: 'var(--text-15)' }}>MERN Stack Developer crafting scalable web apps with clean, production-ready code.</p>
          </div>
          <div>
            <h4 className="text-[9px] font-bold uppercase tracking-[0.2em] mb-4" style={{ color: 'var(--text-20)' }}>Links</h4>
            <div className="grid grid-cols-2 gap-1.5">
              {['About','Skills','Projects','Experience','Contact'].map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} className="text-xs py-0.5 transition-colors" style={{ color: 'var(--text-15)' }}>{l}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-[9px] font-bold uppercase tracking-[0.2em] mb-4" style={{ color: 'var(--text-20)' }}>Contact</h4>
            <div className="space-y-1.5 text-xs" style={{ color: 'var(--text-15)' }}>
              <p>moizh6000@gmail.com</p><p>+92 314 2971 773</p><p>Karachi, Pakistan</p>
            </div>
          </div>
        </div>
        <div className="w-full h-px mb-6" style={{ background: 'var(--border)' }} />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[10px] flex items-center gap-1" style={{ color: 'var(--text-10)' }}>
            © {new Date().getFullYear()} Moiz Hussain · Built with <Heart className="w-2.5 h-2.5" style={{ color: 'var(--accent)' }} /> React + Vite + Tailwind
          </p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} data-cursor className="w-8 h-8 rounded-lg border flex items-center justify-center transition-all duration-500" style={{ background: 'var(--subtle)', borderColor: 'var(--border)', color: 'var(--text-15)' }}>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
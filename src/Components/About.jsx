import { useState, useRef } from 'react'
import { Code2, Briefcase, GraduationCap, Rocket } from 'lucide-react'

function useTilt() {
  const ref = useRef()
  const [style, setStyle] = useState({})
  const mv = e => { const el = ref.current; if (!el) return; const r = el.getBoundingClientRect(); const x = (e.clientX-r.left)/r.width, y = (e.clientY-r.top)/r.height; setStyle({ transform: `perspective(1000px) rotateX(${(y-.5)*-15}deg) rotateY(${(x-.5)*15}deg) scale3d(1.02,1.02,1.02)`, transition: 'transform .1s ease-out' }) }
  const lv = () => setStyle({ transform: 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)', transition: 'transform .6s ease-out' })
  return { ref, style, handleMove: mv, handleLeave: lv }
}

const highlights = [
  { icon: <Code2 className="w-4 h-4" />, title: 'MERN Stack', desc: 'Full-stack dev' },
  { icon: <Briefcase className="w-4 h-4" />, title: 'Software Dev', desc: 'Penta Prime' },
  { icon: <GraduationCap className="w-4 h-4" />, title: 'ADC Student', desc: 'Commerce degree' },
  { icon: <Rocket className="w-4 h-4" />, title: 'Fast Learner', desc: 'Always growing' },
]

export default function About() {
  const tilt = useTilt()
  return (
    <section id="about" className="py-28 md:py-40 px-6 relative overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full blur-[150px]" style={{ background: 'var(--accent-06)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20 section-hidden">
          <span className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] mb-4" style={{ color: 'var(--accent-60)' }}>
            <span className="w-8 h-px" style={{ background: 'var(--accent-20)' }} /> About Me <span className="w-8 h-px" style={{ background: 'var(--accent-20)' }} />
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight" style={{ color: 'var(--text)' }}>Who <span className="neon-text">am I</span></h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="section-hidden">
            <div ref={tilt.ref} onMouseMove={tilt.handleMove} onMouseLeave={tilt.handleLeave} style={tilt.style} className="card-3d relative max-w-md mx-auto">
              <div className="absolute -inset-1 rounded-[2rem] animate-morph blur-sm" style={{ background: `linear-gradient(135deg,var(--accent-20),transparent,var(--accent-10))` }} />
              <div className="relative rounded-[2rem] p-10 border overflow-hidden" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px,var(--accent) 1px,transparent 0)', backgroundSize: '20px 20px' }} />
                <div className="relative text-center py-6">
                  <div className="relative w-32 h-32 mx-auto mb-8">
                    <div className="absolute inset-0 rounded-full animate-glow-pulse" />
                    <div className="relative w-32 h-32 rounded-full flex items-center justify-center border" style={{ background: `linear-gradient(135deg,var(--accent-20),transparent)`, borderColor: 'var(--accent-10)' }}>
                      <span className="text-4xl font-black font-mono" style={{ color: 'var(--accent)' }}>MH</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-1" style={{ color: 'var(--text)' }}>Moiz Hussain</h3>
                  <p className="font-mono text-xs mb-8 tracking-wider" style={{ color: 'var(--accent-60)' }}>FULL STACK DEVELOPER</p>
                  <div className="flex justify-center gap-8">
                    {[['5+','Projects'],['15+','Tech'],['1+','Years']].map(([n,l]) => (
                      <div key={l} className="text-center">
                        <p className="text-2xl font-bold font-mono" style={{ color: 'var(--text)' }}>{n}</p>
                        <p className="text-[9px] uppercase tracking-[0.2em] mt-0.5" style={{ color: 'var(--text-15)' }}>{l}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="section-hidden">
            <div className="space-y-5 leading-relaxed mb-10 text-[15px]" style={{ color: 'var(--text-40)' }}>
              <p>I'm <span className="font-medium" style={{ color: 'var(--text)' }}>Moiz Hussain</span> — a MERN Stack Developer trained at Saylani Mass IT Training, currently leveling up at Aptech with advanced software engineering.</p>
              <p>I specialize in building scalable, user-friendly platforms using <span style={{ color: 'var(--accent-60)' }}>MongoDB, Express.js, React, and Node.js</span>. My work involves creating efficient web applications and automation workflows.</p>
              <p>I take pride in writing clean, maintainable, production-ready code. Looking for a challenging environment to grow as a professional developer.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <div key={i} data-cursor className="group p-5 rounded-2xl border transition-all duration-500 card-shine" style={{ background: 'var(--subtle)', borderColor: 'var(--border)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-all duration-500 group-hover:scale-110" style={{ background: 'var(--accent-06)', color: 'var(--accent-40)' }}>{item.icon}</div>
                  <p className="text-sm font-bold" style={{ color: 'var(--text-60)' }}>{item.title}</p>
                  <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-25)' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
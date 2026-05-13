import { useState, useEffect, useRef } from 'react'

const categories = [
  { name: 'Frontend', icon: '🎨', skills: [{ name: 'React.js', level: 90 },{ name: 'JavaScript', level: 85 },{ name: 'HTML5', level: 95 },{ name: 'CSS3/Sass', level: 90 },{ name: 'Tailwind', level: 88 },{ name: 'Bootstrap', level: 85 }] },
  { name: 'Backend', icon: '⚙️', skills: [{ name: 'Node.js', level: 80 },{ name: 'Express.js', level: 82 },{ name: 'MongoDB', level: 78 },{ name: 'REST APIs', level: 85 },{ name: 'Firebase', level: 70 }] },
  { name: 'Tools', icon: '🛠️', skills: [{ name: 'Git/GitHub', level: 85 },{ name: 'Vite', level: 80 },{ name: 'VS Code', level: 90 },{ name: 'Vercel', level: 85 },{ name: 'Cloudinary', level: 65 }] },
  { name: 'Learning', icon: '🚀', skills: [{ name: 'Python', level: 30 },{ name: 'AI/NLP', level: 20 },{ name: 'Flutter', level: 15 },{ name: '.NET Core', level: 10 },{ name: 'Azure', level: 10 }] },
]

function CircleProgress({ level, size = 70 }) {
  const ref = useRef()
  const [vis, setVis] = useState(false)
  const r = (size - 8) / 2, circ = 2 * Math.PI * r
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: .3 }); if (ref.current) o.observe(ref.current); return () => o.disconnect() }, [])
  return (
    <div ref={ref} className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size/2} cy={size/2} r={r} fill="none" strokeWidth="3" style={{ stroke: 'var(--subtle-2)' }} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={circ - (circ * level) / 100}
          style={{ transition: 'stroke-dashoffset 1.5s ease-out', transitionDelay: vis ? '.3s' : '0s' }} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[10px] font-bold font-mono" style={{ color: 'var(--text-60)' }}>{level}%</span>
      </div>
    </div>
  )
}

export default function Skills() {
  const [active, setActive] = useState(0)
  return (
    <section id="skills" className="py-28 md:py-40 px-6 relative overflow-hidden" style={{ background: 'var(--bg-alt)' }}>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[150px]" style={{ background: 'var(--accent-06)' }} />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 section-hidden">
          <span className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] mb-4" style={{ color: 'var(--accent-60)' }}>
            <span className="w-8 h-px" style={{ background: 'var(--accent-20)' }} /> Tech Stack <span className="w-8 h-px" style={{ background: 'var(--accent-20)' }} />
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight" style={{ color: 'var(--text)' }}>My <span className="neon-text">Skills</span></h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-14 section-hidden">
          {categories.map((c, i) => (
            <button key={c.name} onClick={() => setActive(i)} data-cursor
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-500 ${active === i ? '' : 'border'}`}
              style={active === i ? { background: 'var(--accent)', color: '#000', boxShadow: '0 10px 30px var(--accent-20)' } : { background: 'var(--subtle)', color: 'var(--text-40)', borderColor: 'var(--border)' }}>
              <span className="mr-1.5">{c.icon}</span>{c.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 section-hidden">
          {categories[active].skills.map(s => (
            <div key={s.name} className="flex flex-col items-center gap-3 p-5 rounded-2xl border transition-all duration-500 group" style={{ background: 'var(--subtle)', borderColor: 'var(--border)' }}>
              <div className="group-hover:scale-110 transition-transform duration-500"><CircleProgress level={s.level} /></div>
              <p className="text-xs font-semibold text-center transition-colors" style={{ color: 'var(--text-40)' }}>{s.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
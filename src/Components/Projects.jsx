import { useRef, useState } from 'react'
import { ExternalLink, Folder, ArrowUpRight } from 'lucide-react'

function Card({ p, big }) {
  const ref = useRef(null)
  const [s, setS] = useState({})
  const mv = e => { const el = ref.current; if (!el) return; const r = el.getBoundingClientRect(); const x = (e.clientX-r.left)/r.width, y = (e.clientY-r.top)/r.height; setS({ transform: `perspective(800px) rotateX(${(y-.5)*-12}deg) rotateY(${(x-.5)*12}deg) scale3d(1.01,1.01,1.01)`, transition: 'transform .1s ease-out' }) }
  const lv = () => setS({ transform: 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)', transition: 'transform .6s ease-out' })

  if (big) return (
    <div ref={ref} onMouseMove={mv} onMouseLeave={lv} style={s} className="card-3d group rounded-[1.5rem] border overflow-hidden transition-all duration-500 card-shine" style={{ ...s, background: 'var(--card)', borderColor: 'var(--border)' }}>
      <div className="grid md:grid-cols-5">
        <div className={`md:col-span-2 h-48 md:h-auto bg-gradient-to-br ${p.color} relative flex items-center justify-center`}>
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px,var(--accent) 1px,transparent 0)', backgroundSize: '16px 16px' }} />
          <Folder className="w-10 h-10 opacity-20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700" style={{ color: 'var(--text)' }} />
          <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/30 backdrop-blur border border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[8px] font-bold text-white/60 uppercase">Live</span>
          </div>
        </div>
        <div className="md:col-span-3 p-8 flex flex-col justify-center">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3 className="text-xl md:text-2xl font-bold transition-colors" style={{ color: 'var(--text)' }}>{p.title}</h3>
            <a href={p.link} target="_blank" rel="noreferrer" data-cursor className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500" style={{ background: 'var(--accent-06)', color: 'var(--accent-40)' }}>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
          <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-25)' }}>{p.desc}</p>
          <div className="flex flex-wrap gap-1.5">{p.tech.map(t => <span key={t} className="tag">{t}</span>)}</div>
        </div>
      </div>
    </div>
  )

  return (
    <div ref={ref} onMouseMove={mv} onMouseLeave={lv} style={{ ...s, background: 'var(--card)', borderColor: 'var(--border)' }} className="card-3d group rounded-2xl border overflow-hidden transition-all duration-500 card-shine">
      <div className={`h-36 bg-gradient-to-br ${p.color} relative flex items-center justify-center`}>
        <Folder className="w-7 h-7 opacity-15 group-hover:scale-110 transition-transform" style={{ color: 'var(--text)' }} />
        <a href={p.link} target="_blank" rel="noreferrer" data-cursor className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/30 backdrop-blur flex items-center justify-center transition-all" style={{ color: 'var(--text-25)' }}>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
      <div className="p-5">
        <h3 className="text-base font-bold mb-1.5 transition-colors" style={{ color: 'var(--text)' }}>{p.title}</h3>
        <p className="text-xs leading-relaxed mb-4 line-clamp-2" style={{ color: 'var(--text-20)' }}>{p.desc}</p>
        <div className="flex flex-wrap gap-1">{p.tech.map(t => <span key={t} className="tag text-[9px]">{t}</span>)}</div>
      </div>
    </div>
  )
}

const projects = [
  { title: 'Generative AI App', desc: 'AI-integrated hackathon app — tagline generation, startup names, web code generation & live preview.', tech: ['React+Vite','Express','MongoDB','AI'], link: 'https://minihackathon-delta.vercel.app/', featured: true, color: 'from-[#c8ff00]/15 via-emerald-500/10 to-cyan-500/10' },
  { title: 'Todo App', desc: 'Responsive, high-performance Todo with secure backend, real-time updates & clean architecture.', tech: ['React','Vite','Express','MongoDB'], link: 'https://react-todo-frontend-liart.vercel.app/', featured: true, color: 'from-purple-500/15 via-indigo-500/10 to-blue-500/10' },
  { title: 'Air-for-Share', desc: 'Real-time P2P text & media sharing with Cloudinary integration for optimized delivery.', tech: ['React','Cloudinary','Firebase','Tailwind'], link: 'https://react-air-for-share.vercel.app', featured: false, color: 'from-pink-500/15 to-rose-500/10' },
  { title: 'Expense Manager', desc: 'Financial tracker with categorized transactions, automated balance calculations & dashboard.', tech: ['React','Context API','LocalStorage'], link: 'https://react-expance-management.vercel.app', featured: false, color: 'from-amber-500/15 to-orange-500/10' },
  { title: 'Quiz App', desc: 'Dynamic quiz with real-time scoring, categorized questions & instant feedback.', tech: ['React','Hooks','CSS3','Vercel'], link: 'https://react-quiz-app-wheat-ten.vercel.app/', featured: false, color: 'from-teal-500/15 to-emerald-500/10' },
]

export default function Projects() {
  const [showAll, setShowAll] = useState(false)
  const d = showAll ? projects : projects.slice(0, 3)
  return (
    <section id="projects" className="py-28 md:py-40 px-6 relative overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="absolute top-40 right-0 w-[400px] h-[400px] rounded-full blur-[150px]" style={{ background: 'var(--accent-06)' }} />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20 section-hidden">
          <span className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] mb-4" style={{ color: 'var(--accent-60)' }}>
            <span className="w-8 h-px" style={{ background: 'var(--accent-20)' }} /> Portfolio <span className="w-8 h-px" style={{ background: 'var(--accent-20)' }} />
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight" style={{ color: 'var(--text)' }}>Featured <span className="neon-text">Projects</span></h2>
        </div>
        <div className="space-y-6 mb-6 section-hidden">{d.filter(p => p.featured).map(p => <Card key={p.title} p={p} big />)}</div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12 section-hidden">{d.filter(p => !p.featured).map(p => <Card key={p.title} p={p} big={false} />)}</div>
        {projects.length > 3 && (
          <div className="text-center section-hidden">
            <button onClick={() => setShowAll(!showAll)} data-cursor className="btn-magnetic group px-8 py-3.5 border text-xs font-bold rounded-full uppercase tracking-wider transition-all duration-500" style={{ borderColor: 'var(--border-10)', color: 'var(--text-40)' }}>
              {showAll ? 'Less' : 'All Projects'} <ArrowUpRight className="inline w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
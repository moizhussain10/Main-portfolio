import { Building2, Calendar, CheckCircle2, GraduationCap, Sparkles } from 'lucide-react'

export default function Experience() {
  return (
    <section id="experience" className="py-28 md:py-40 px-6 relative overflow-hidden" style={{ background: 'var(--bg-alt)' }}>
      <div className="absolute top-20 left-20 w-[500px] h-[500px] rounded-full blur-[150px]" style={{ background: 'var(--accent-06)' }} />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20 section-hidden">
          <span className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] mb-4" style={{ color: 'var(--accent-60)' }}>
            <span className="w-8 h-px" style={{ background: 'var(--accent-20)' }} /> Journey <span className="w-8 h-px" style={{ background: 'var(--accent-20)' }} />
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight" style={{ color: 'var(--text)' }}>Experience & <span className="neon-text">Training</span></h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="section-hidden">
            <div className="flex items-center gap-2.5 mb-8"><Building2 className="w-4 h-4" style={{ color: 'var(--accent)' }} /><h3 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--text)' }}>Work Experience</h3></div>
            <div className="glass-dark rounded-3xl p-8 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'var(--accent-06)' }} />
              <div className="relative">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
                  <div>
                    <h4 className="text-lg font-bold transition-colors" style={{ color: 'var(--text)' }}>MERN Stack Developer Intern</h4>
                    <p className="font-mono text-xs mt-1" style={{ color: 'var(--accent-60)' }}>Penta Prime</p>
                  </div>
                  <span className="flex items-center gap-1.5 text-[10px] px-3 py-1.5 rounded-full border font-mono" style={{ color: 'var(--text-25)', background: 'var(--subtle)', borderColor: 'var(--border)' }}>
                    <Calendar className="w-3 h-3" /> Dec 2025 – Feb 2026
                  </span>
                </div>
                <ul className="space-y-3">
                  {['Responsive web interfaces with React.js & Tailwind/Bootstrap','Efficient state management & hooks for complex data flow','RESTful APIs integration with frontend components','Server-side logic with Node.js, Express & MongoDB','Git/GitHub for version control & collaboration','Loading speed optimization & cross-browser compatibility'].map((p,i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-25)' }}>
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--accent-40)' }} />{p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="section-hidden">
            <div className="flex items-center gap-2.5 mb-8"><GraduationCap className="w-4 h-4" style={{ color: 'var(--accent)' }} /><h3 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--text)' }}>Certifications</h3></div>
            <div className="space-y-5">
              {[
                { title: 'MERN Stack Development', org: 'Saylani Mass IT Training', desc: 'HTML5, CSS3, JS (ES6+), React, Node.js, Express, MongoDB', emoji: '🎓' },
                { title: 'ACCP Career Program', org: 'Aptech Computer Education', desc: 'Full-Stack MERN, AI & Python, Flutter, .NET Core, Azure', emoji: '🚀', ongoing: true },
              ].map(c => (
                <div key={c.title} className="glass-dark rounded-2xl p-7 transition-all duration-500 group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-all" style={{ background: 'var(--accent-06)' }}>{c.emoji}</div>
                    <div>
                      <h4 className="text-base font-bold transition-colors" style={{ color: 'var(--text)' }}>{c.title}</h4>
                      <p className="font-mono text-xs mb-1" style={{ color: 'var(--accent-60)' }}>{c.org}</p>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--text-20)' }}>{c.desc}</p>
                      {c.ongoing && (
                        <span className="inline-flex items-center gap-2 mt-2.5 text-[10px] px-2.5 py-1 rounded-full border font-mono" style={{ color: 'var(--accent-60)', background: 'var(--accent-06)', borderColor: 'var(--accent-10)' }}>
                          <span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute h-full w-full rounded-full opacity-75" style={{ background: 'var(--accent)' }} /><span className="relative rounded-full h-1.5 w-1.5" style={{ background: 'var(--accent)' }} /></span>ENROLLED
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="glass-dark rounded-2xl p-6 mt-5">
              <div className="flex items-center gap-2 mb-4"><Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-40)' }} /><span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-25)' }}>Coming Next</span></div>
              <div className="flex flex-wrap gap-1.5">
                {['Python','NLP','Deep Learning','Flutter','.NET Core','SQL Server','Azure','DevOps'].map(t => (
                  <span key={t} className="px-2.5 py-1 text-[9px] font-bold rounded-md border transition-all" style={{ background: 'var(--subtle)', color: 'var(--text-15)', borderColor: 'var(--border)' }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
import { useState, useEffect, useRef } from 'react'
import { Briefcase, FolderOpen, Code2, Award } from 'lucide-react'

const stats = [
  { icon: <Briefcase className="w-6 h-6" />, value: 1, suffix: '+', label: 'Years Experience', desc: 'Professional work' },
  { icon: <FolderOpen className="w-6 h-6" />, value: 5, suffix: '+', label: 'Projects Built', desc: 'Live & deployed' },
  { icon: <Code2 className="w-6 h-6" />, value: 15, suffix: '+', label: 'Technologies', desc: 'Frontend & Backend' },
  { icon: <Award className="w-6 h-6" />, value: 2, suffix: '', label: 'Certifications', desc: 'Professional training' },
]

function Counter({ end, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    let start = 0
    const duration = 2000
    const step = end / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= end) { setCount(end); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [started, end])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function Stats() {
  return (
    <section className="py-20 px-6 relative -mt-16 z-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 section-hidden">
          {stats.map((stat, i) => (
            <div key={i}
              className="relative group bg-white rounded-3xl p-6 md:p-8 border border-stone-100 hover-lift card-shine text-center">
              <div className="absolute top-0 right-0 w-20 h-20 bg-brand/5 rounded-bl-3xl rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-brand/10 to-brand/5 flex items-center justify-center text-brand mb-4 group-hover:from-brand group-hover:to-brand-hover group-hover:text-white transition-all duration-500 group-hover:scale-110">
                {stat.icon}
              </div>
              <p className="text-3xl md:text-4xl font-bold text-text-main mb-1">
                <Counter end={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-sm font-semibold text-text-main">{stat.label}</p>
              <p className="text-xs text-text-3 mt-0.5">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
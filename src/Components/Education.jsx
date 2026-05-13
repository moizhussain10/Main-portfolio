import { GraduationCap, MapPin, Calendar, ArrowUpRight } from 'lucide-react'

const education = [
  {
    degree: 'ACCP Career Program (Advanced Diploma)',
    institution: 'Aptech Computer Education',
    period: 'Present – Ongoing',
    location: 'Karachi',
    status: 'Module 1',
    details: ['Full-Stack MERN: ReactJS, Node.js, Express.js, MongoDB', 'AI & Python: NLP, Deep Learning, Neural Networks', 'Mobile: Flutter & Dart', 'Enterprise: .NET Core MVC, SQL Server, Azure'],
  },
  {
    degree: 'Associate Degree in Commerce (ADC)',
    institution: 'University',
    period: 'In Progress',
    location: 'Karachi',
    status: 'In Progress',
    details: ['Commerce & business fundamentals', 'Financial accounting and management'],
  },
  {
    degree: 'Intermediate',
    institution: 'CMS Govt College',
    period: 'Completed',
    location: 'Karachi',
    status: 'Completed',
    details: ['Pre-university education completed successfully'],
  },
]

export default function Education() {
  return (
    <section id="education" className="py-28 md:py-36 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand/5 rounded-full blur-[150px]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-20 section-hidden">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand mb-4">
            <span className="w-8 h-px bg-brand" />
            Background
            <span className="w-8 h-px bg-brand" />
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight text-text-main">
            My <span className="font-display gradient-text-static">Education</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand via-brand/30 to-transparent md:-translate-x-0.5" />

          <div className="space-y-12">
            {education.map((edu, i) => (
              <div key={i} className={`relative flex flex-col md:flex-row gap-6 md:gap-12 section-hidden ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 top-8 -translate-x-1/2 z-10">
                  <div className="w-4 h-4 rounded-full bg-brand ring-4 ring-light" />
                </div>

                {/* Card */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="group bg-white rounded-3xl border border-stone-100 p-8 hover-lift card-shine relative overflow-hidden">
                    <div className={`absolute top-0 ${i % 2 === 0 ? 'right-0' : 'left-0'} w-20 h-20 bg-brand/5 ${i % 2 === 0 ? 'rounded-bl-3xl' : 'rounded-br-3xl'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                    <div className="relative">
                      <div className="flex items-center gap-2 mb-4">
                        <GraduationCap className="w-4 h-4 text-brand" />
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                          edu.status === 'Module 1' || edu.status === 'In Progress'
                            ? 'bg-brand/10 text-brand-dark border border-brand/20'
                            : 'bg-stone-100 text-text-3'
                        }`}>
                          {edu.status}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-text-main group-hover:text-brand transition-colors duration-300 mb-1">{edu.degree}</h3>
                      <p className="text-brand font-semibold text-sm mb-3">{edu.institution}</p>

                      <div className="flex flex-wrap gap-3 text-xs text-text-3 mb-5">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{edu.period}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{edu.location}</span>
                      </div>

                      <ul className="space-y-2">
                        {edu.details.map((d, j) => (
                          <li key={j} className="text-sm text-text-sub flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 shrink-0" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
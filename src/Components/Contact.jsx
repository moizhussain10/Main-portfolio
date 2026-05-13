import { Mail, Phone, MapPin, Send, Globe, ArrowUpRight, Copy, Check } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const hc = e => setForm({ ...form, [e.target.name]: e.target.value })
  const hs = e => { e.preventDefault(); setSent(true); setForm({ name: '', email: '', subject: '', message: '' }); setTimeout(() => setSent(false), 4000) }
  const ce = () => { navigator.clipboard.writeText('moizh6000@gmail.com'); setCopied(true); setTimeout(() => setCopied(false), 2000) }

  const info = [
    { icon: <Mail className="w-4 h-4" />, label: 'Email', value: 'moizh6000@gmail.com', href: 'mailto:moizh6000@gmail.com', action: ce, actionIcon: copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" /> },
    { icon: <Phone className="w-4 h-4" />, label: 'Phone', value: '+92 314 2971 773', href: 'tel:+923142971773' },
    { icon: <MapPin className="w-4 h-4" />, label: 'Location', value: 'Karachi, Pakistan', href: '#' },
  ]

  const inputCls = "w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all"
  const inputStyle = { background: 'var(--subtle)', borderColor: 'var(--border)', color: 'var(--text)' }

  return (
    <section id="contact" className="py-28 md:py-40 px-6 relative overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-[150px]" style={{ background: 'var(--accent-06)' }} />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20 section-hidden">
          <span className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] mb-4" style={{ color: 'var(--accent-60)' }}>
            <span className="w-8 h-px" style={{ background: 'var(--accent-20)' }} /> Let's Talk <span className="w-8 h-px" style={{ background: 'var(--accent-20)' }} />
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight" style={{ color: 'var(--text)' }}>Get In <span className="neon-text">Touch</span></h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          <div className="lg:col-span-2 section-hidden">
            <div className="space-y-3 mb-10">
              {info.map(i => (
                <a key={i.label} href={i.href} onClick={i.action ? (e) => { e.preventDefault(); i.action() } : undefined} data-cursor
                  className="group flex items-center gap-4 p-4 rounded-2xl border transition-all duration-500" style={{ background: 'var(--subtle)', borderColor: 'var(--border)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: 'var(--accent-06)', color: 'var(--accent-40)' }}>{i.icon}</div>
                  <div className="flex-1">
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--text-20)' }}>{i.label}</p>
                    <p className="text-sm font-semibold" style={{ color: 'var(--text-60)' }}>{i.value}</p>
                  </div>
                  {i.actionIcon ? <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'var(--subtle)', color: 'var(--text-20)' }}>{i.actionIcon}</div>
                    : <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all" style={{ color: 'var(--accent-40)' }} />}
                </a>
              ))}
            </div>
            <div className="p-5 rounded-2xl border" style={{ background: 'var(--accent-03)', borderColor: 'var(--accent-10)' }}>
              <p className="text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-25)' }}>Social</p>
              <div className="flex gap-2">
                {[{ icon: <Globe className="w-3.5 h-3.5" />, l: 'GitHub' }, { icon: <Globe className="w-3.5 h-3.5" />, l: 'LinkedIn' }].map(s => (
                  <a key={s.l} href="#" data-cursor aria-label={s.l} className="w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-500 hover:scale-110" style={{ background: 'var(--subtle)', borderColor: 'var(--border)', color: 'var(--text-20)' }}>{s.icon}</a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 section-hidden">
            <form onSubmit={hs} className="rounded-3xl border p-8 md:p-10 relative overflow-hidden" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
              <div className="absolute top-0 right-0 w-40 h-40 rounded-bl-full" style={{ background: 'var(--accent-02)' }} />
              <div className="relative">
                <h3 className="text-lg font-bold mb-6" style={{ color: 'var(--text)' }}>Send a message</h3>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  {[{ n: 'name', p: 'Your name' }, { n: 'email', p: 'Email', t: 'email' }].map(f => (
                    <div key={f.n}>
                      <label className="block text-[9px] font-bold uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--text-25)' }}>{f.n}</label>
                      <input type={f.t || 'text'} name={f.n} value={form[f.n]} onChange={hc} required placeholder={f.p} className={inputCls} style={inputStyle} />
                    </div>
                  ))}
                </div>
                <div className="mb-4">
                  <label className="block text-[9px] font-bold uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--text-25)' }}>Subject</label>
                  <input type="text" name="subject" value={form.subject} onChange={hc} required placeholder="What's this about?" className={inputCls} style={inputStyle} />
                </div>
                <div className="mb-8">
                  <label className="block text-[9px] font-bold uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--text-25)' }}>Message</label>
                  <textarea name="message" value={form.message} onChange={hc} required rows={5} placeholder="Tell me about your project..." className={`${inputCls} resize-none`} style={inputStyle} />
                </div>
                <button type="submit" data-cursor className="btn-magnetic group relative w-full sm:w-auto px-10 py-4 text-xs font-bold rounded-full overflow-hidden uppercase tracking-wider" style={{ background: 'var(--accent)', color: '#000' }}>
                  <span className="relative z-10 flex items-center justify-center gap-2">{sent ? <>✓ Sent!</> : <><Send className="w-3.5 h-3.5" /> Send Message</>}</span>
                  {!sent && <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
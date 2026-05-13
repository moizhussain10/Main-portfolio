const items = ['REACT','•','NODE.JS','•','MONGODB','•','EXPRESS','•','TAILWIND','•','JAVASCRIPT','•','MERN STACK','•','GIT','•','VITE','•','FIREBASE','•','REACT','•','NODE.JS','•','MONGODB','•','EXPRESS','•','TAILWIND','•','JAVASCRIPT','•','MERN STACK','•','GIT','•','VITE','•','FIREBASE','•']

export default function Marquee() {
  return (
    <div className="relative py-6 overflow-hidden" style={{ background: 'var(--bg-alt)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10" style={{ background: `linear-gradient(to right,var(--bg-alt),transparent)` }} />
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10" style={{ background: `linear-gradient(to left,var(--bg-alt),transparent)` }} />
      <div className="animate-marquee whitespace-nowrap flex items-center">
        {items.map((item, i) => (
          <span key={i} className="mx-3 text-sm font-bold tracking-widest uppercase transition-colors duration-500" style={{ color: item === '•' ? 'var(--accent-20)' : 'var(--text-10)' }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
import { useState, useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef()
  const ringRef = useRef()
  const [hovering, setHovering] = useState(false)
  const pos = useRef({ x: -100, y: -100 })
  const ringPos = useRef({ x: -100, y: -100 })
  const trails = useRef(Array.from({ length: 8 }, () => ({ x: -100, y: -100 })))
  const trailRefs = useRef([])

  useEffect(() => {
    const move = (e) => { pos.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  useEffect(() => {
    const over = (e) => { if (e.target.closest('a,button,[data-cursor]')) setHovering(true) }
    const out = (e) => { if (e.target.closest('a,button,[data-cursor]')) setHovering(false) }
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    return () => { document.removeEventListener('mouseover', over); document.removeEventListener('mouseout', out) }
  }, [])

  useEffect(() => {
    let id
    const animate = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 3}px, ${pos.current.y - 3}px)`
      }
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.15
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.15
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x - (hovering ? 30 : 20)}px, ${ringPos.current.y - (hovering ? 30 : 20)}px)`
      }
      trails.current.forEach((t, i) => {
        const target = i === 0 ? pos.current : trails.current[i - 1]
        const speed = 0.25 - i * 0.02
        t.x += (target.x - t.x) * speed
        t.y += (target.y - t.y) * speed
        if (trailRefs.current[i]) {
          trailRefs.current[i].style.transform = `translate(${t.x - 2}px, ${t.y - 2}px)`
          trailRefs.current[i].style.opacity = 1 - i * 0.12
        }
      })
      id = requestAnimationFrame(animate)
    }
    animate()
    return () => cancelAnimationFrame(id)
  }, [hovering])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className={`cursor-ring ${hovering ? 'hovering' : ''}`} />
      {trails.current.map((_, i) => (
        <div key={i} ref={el => trailRefs.current[i] = el} className="cursor-trail" style={{ opacity: 0 }} />
      ))}
    </>
  )
}
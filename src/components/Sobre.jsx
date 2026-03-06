import { useEffect, useRef, useState } from 'react'
import './Sobre.css'

const CARDS = [
  { icon: '👩‍💻', title: 'Desenvolvedora', body: 'Apaixonada por criar experiências digitais. React, JavaScript, C# e muito CSS bem escrito.' },
  { icon: '🎯', title: 'Qualidade em 1º lugar', body: 'Código limpo e interface bonita caminham juntos. Cada pixel e cada função têm propósito.' },
  { icon: '🚀', title: 'Sempre Evoluindo', body: 'Cada projeto é uma nova missão. Aprendo, erro, melhoro — é assim que o crescimento acontece.' },
]

function useReveal() {
  const [vis, setVis] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.12 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, vis]
}

export default function Sobre() {
  const [ref, vis] = useReveal()
  return (
    <section id="sobre" className="sobre" ref={ref}>
      <div className={`reveal ${vis ? 'revealed' : ''}`}>
        <p className="label">sobre mim</p>
        <h2 className="section-title">Quem é<br />Lorrana?</h2>
        <div className="sobre__grid">
          {CARDS.map((c, i) => (
            <div key={i} className="sobre__card" style={{ transitionDelay: `${i * 0.13}s` }}>
              <div className="sobre__icon">{c.icon}</div>
              <h3 className="sobre__card-title">{c.title}</h3>
              <p className="sobre__card-body">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

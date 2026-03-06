import { useEffect, useRef, useState } from 'react'
import './Habilidades.css'

const SKILLS = [
  { name:'HTML5',       pct:92, color:'#e34c26', icon:'🧡' },
  { name:'CSS3',        pct:88, color:'#264de4', icon:'💙' },
  { name:'JavaScript',  pct:80, color:'#f7df1e', icon:'💛' },
  { name:'React',       pct:82, color:'#61dafb', icon:'🩵' },
  { name:'Bootstrap',   pct:85, color:'#7952b3', icon:'💜' },
  { name:'C#',          pct:74, color:'#b55aff', icon:'🔮' },
]

export default function Habilidades() {
  const [vis, setVis] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.12 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="habilidades" className="hab" ref={ref}>
      <div className={`reveal ${vis ? 'revealed' : ''}`}>
        <p className="label">tecnologias</p>
        <h2 className="section-title">Minhas<br />Habilidades</h2>
        <div className="hab__grid">
          {SKILLS.map((s,i) => (
            <div key={i} className="hab__card" style={{ transitionDelay: `${i*0.1}s` }}>
              <div className="hab__head">
                <span className="hab__icon">{s.icon}</span>
                <span className="hab__name">{s.name}</span>
                <span className="hab__pct" style={{ color: s.color }}>{s.pct}%</span>
              </div>
              <div className="hab__track">
                <div className="hab__fill" style={{
                  width: vis ? `${s.pct}%` : '0%',
                  background: `linear-gradient(90deg, ${s.color}80, ${s.color})`,
                  transitionDelay: `${i*0.1+0.3}s`,
                }}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

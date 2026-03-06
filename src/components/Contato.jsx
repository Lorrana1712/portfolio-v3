import { useEffect, useRef, useState } from 'react'
import './Contato.css'

const LINKS = [
  { icon:'📧', label:'E-mail',   value:'lorrana@email.com',        href:'lorrana.b.santos@aluno.senai.br' },
  { icon:'🐙', label:'GitHub',   value:'github.com/lorrana',       href:'https://github.com/Lorrana1712' },
  { icon:'💼', label:'LinkedIn', value:'linkedin.com/in/lorrana',  href:'https://www.linkedin.com/in/lorrana-barboza-santos-374822348/' },
]

export default function Contato() {
  const [vis, setVis] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.12 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="contato" className="ctt" ref={ref}>
      <div className={`reveal ${vis ? 'revealed' : ''}`} style={{ textAlign:'center' }}>
        <p className="label" style={{ justifyContent:'center' }}>vamos conversar</p>
        <h2 className="section-title">Entre em<br />Contato</h2>
        <p className="ctt__sub">
          Aberta a projetos, oportunidades e colaborações.<br />
          Manda uma mensagem — prometo responder! 🙂
        </p>
        <div className="ctt__cards">
          {LINKS.map((l,i) => (
            <a key={i} href={l.href} className="ctt__card" target="_blank" rel="noreferrer">
              <span className="ctt__card-icon">{l.icon}</span>
              <div>
                <div className="ctt__card-label">{l.label}</div>
                <div className="ctt__card-value">{l.value}</div>
              </div>
              <span className="ctt__arrow">→</span>
            </a>
          ))}
        </div>
        <a href="mailto:lorrana@email.com" className="ctt__cta">
          Agendar uma Conversa ✨
        </a>
      </div>
    </section>
  )
}

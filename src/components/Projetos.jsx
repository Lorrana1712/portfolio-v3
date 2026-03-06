import { useEffect, useRef, useState } from 'react'
import './Projetos.css'

const PROJECTS = [
  {
    num: '01', color: '#b55aff',
    title: 'Sistema Escolar C#',
    desc: 'Projeto escolar desenvolvido em C# com orientação a objetos, lógica estruturada e interface funcional. Meu primeiro grande projeto back-end.',
    tags: ['C#', '.NET', 'POO'],
  },
  {
    num: '02', color: '#61dafb',
    title: 'Aplicativo React',
    desc: 'App web moderna com React. Componentização, hooks, estado global e design responsivo — tudo pensado para a melhor experiência do usuário.',
    tags: ['React', 'JavaScript', 'CSS'],
  },
  {
    num: '03', color: '#e8633a',
    title: 'Landing Page',
    desc: 'Página responsiva com HTML, CSS e Bootstrap. Design moderno, carregamento rápido e experiência premium em qualquer dispositivo.',
    tags: ['HTML', 'CSS', 'Bootstrap'],
  },
]

export default function Projetos() {
  const [vis, setVis] = useState(false)
  const ref = useRef()
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="projetos" className="proj" ref={ref}>
      <div className={`reveal ${vis ? 'revealed' : ''}`}>
        <p className="label">portfólio</p>
        <h2 className="section-title">Projetos</h2>
        <div className="proj__grid">
          {PROJECTS.map((p, i) => (
            <div key={i} className="proj__card" style={{ transitionDelay: `${i*0.13}s` }}>
              <div className="proj__stripe" style={{ background: p.color }} />
              <div className="proj__num">{p.num}</div>
              <h3 className="proj__title">{p.title}</h3>
              <p className="proj__desc">{p.desc}</p>
              <div className="proj__tags">
                {p.tags.map((t,j) => (
                  <span key={j} className="proj__tag" style={{ '--c': p.color }}>{t}</span>
                ))}
              </div>
              <button className="proj__link" style={{ color: p.color }}>
                Ver projeto <span>→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import photo from '../assets/lorrana.png'
import './Hero.css'

const TAGS = ['Web App','React','UI Design','C#','JavaScript','Bootstrap','CSS','Wireframing']

export default function Hero() {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="hero">

      {/* Ambient background layers */}
      <div className="hero__ambient" />
      <div className="hero__grid-lines" aria-hidden />

      {/* Giant watermark text */}
      <div className="hero__watermark" aria-hidden>LORRANA</div>
      <div className="hero__watermark hero__watermark--sub" aria-hidden>STEEL</div>

      {/* Main content row */}
      <div className="hero__row">

        {/* LEFT — text */}
        <div className="hero__left">
          <p className="hero__eyebrow">Desenvolvedora Web & UI</p>
          <p className="hero__copy">
            Crio interfaces limpas, modernas e experiências que transformam necessidades do usuário em crescimento real.
          </p>
          <div className="hero__actions">
            <button className="hero__btn-primary" onClick={() => go('contato')}>
              Book a free call
            </button>
            <button className="hero__btn-ghost" onClick={() => go('projetos')}>
              Ver projetos ↓
            </button>
          </div>

          {/* Stats row */}
          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-num">3+</span>
              <span className="hero__stat-label">Projetos</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num">6</span>
              <span className="hero__stat-label">Tecnologias</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num">100%</span>
              <span className="hero__stat-label">Dedicação</span>
            </div>
          </div>
        </div>

        {/* CENTER — photo */}
        <div className="hero__photo-col">
          <div className="hero__photo-frame">
            <div className="hero__photo-glow" />
            <div className="hero__photo-ring" />
            <img src={photo} alt="Lorrana" className="hero__photo" />
            {/* Floating badge */}
            <div className="hero__badge hero__badge--tl">
              <span>⚛️</span> React Dev
            </div>
            <div className="hero__badge hero__badge--br">
              <span>💜</span> C# Dev
            </div>
          </div>
        </div>

        {/* RIGHT — decorative */}
        <div className="hero__right" aria-hidden>
          <div className="hero__right-line" />
          <span className="hero__right-text">DISPONÍVEL PARA PROJETOS</span>
          <div className="hero__right-dot" />
        </div>

      </div>

      {/* Scrolling skill bar */}
      <div className="hero__bar" aria-hidden>
        <div className="hero__bar-track">
          {[...TAGS,...TAGS,...TAGS].map((t,i) => (
            <span key={i} className="hero__bar-item">
              <span className="hero__bar-dot"/>
              {t}
            </span>
          ))}
        </div>
      </div>

    </section>
  )
}

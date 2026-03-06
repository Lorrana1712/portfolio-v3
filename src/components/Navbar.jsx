import { useState, useEffect } from 'react'
import './Navbar.css'

const LINKS = ['Home','Sobre','Habilidades','Projetos','Contato']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const [active, setActive]     = useState('home')

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setActive(id.toLowerCase())
    setOpen(false)
  }

  return (
    <>
      <nav className={`nav ${scrolled ? 'nav--solid' : ''}`}>
        <div className="nav__logo" onClick={() => go('home')}>
          LORRANA<span>.DEV</span>
        </div>

        <ul className="nav__list">
          {LINKS.map(l => (
            <li key={l}>
              <button
                className={`nav__link ${active === l.toLowerCase() ? 'active' : ''}`}
                onClick={() => go(l)}
              >{l}</button>
            </li>
          ))}
        </ul>

        <button className="nav__cta" onClick={() => go('Contato')}>
          Get in Touch
        </button>

        <button className="nav__hamburger" onClick={() => setOpen(v => !v)} aria-label="menu">
          <span className={open ? 'x' : ''} /><span className={open ? 'x' : ''} />
        </button>
      </nav>

      <div className={`nav__drawer ${open ? 'open' : ''}`}>
        {LINKS.map(l => (
          <button key={l} className="nav__drawer-link" onClick={() => go(l)}>{l}</button>
        ))}
      </div>
    </>
  )
}

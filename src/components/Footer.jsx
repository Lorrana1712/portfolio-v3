import './Footer.css'
export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__logo">LORRANA<em>.DEV</em></span>
      <span className="footer__copy">© 2025 — Feita com 🩵 e muito código</span>
      <button className="footer__top" onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}>
        ↑ Topo
      </button>
    </footer>
  )
}

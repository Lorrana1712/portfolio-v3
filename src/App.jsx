import './global.css'
import Navbar      from './components/Navbar'
import Hero        from './components/Hero'
import Sobre       from './components/Sobre'
import Habilidades from './components/Habilidades'
import Projetos    from './components/Projetos'
import Contato     from './components/Contato'
import Footer      from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Sobre />
      <Habilidades />
      <Projetos />
      <Contato />
      <Footer />
    </>
  )
}

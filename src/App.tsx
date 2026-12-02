import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Header from './components/Header'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Abertura from './components/Abertura'
import Projects from './components/Projects'
import Letreiro from './components/Letreiro'
import Services from './components/Services'
import About from './components/About'
import Contato from './components/Contato'
import Social from './components/Social'
import Cursor from './components/Cursor'
import TrocaModo from './components/TrocaModo'
import { perfil } from './data'
import { BASICO, ScrollTrigger, Suave, useMovimento } from './movimento'

export default function App() {
  const { t, i18n } = useTranslation()
  useMovimento()

  // outro idioma muda a altura dos textos: os gatilhos do scroll precisam se recalcular
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [i18n.language])

  return (
    <>
      <Abertura />
      <Header />
      <Cursor />
      <div id="suave">
        <div id="suave-conteudo">
          <Suave />
          <main id="topo">
            <Hero />
            {!BASICO && <Manifesto />}
            <Projects />
            <Letreiro />
            <Services />
            <About />
            <Contato />
          </main>
          <footer className="rodape">
            <p>{t('rodape', { ano: new Date().getFullYear(), nome: perfil.nome })}</p>
            <TrocaModo compacto />
            <Social pequeno />
          </footer>
        </div>
      </div>
    </>
  )
}

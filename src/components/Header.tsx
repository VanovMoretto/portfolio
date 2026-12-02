import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import ThemeSwitch from './ThemeSwitch'
import LanguageSwitch from './LanguageSwitch'
import TrocaModo from './TrocaModo'
import s from './Header.module.css'

export default function Header() {
  const { t } = useTranslation()
  const topo = useRef<HTMLDivElement>(null)

  // o conteúdo começa logo abaixo do topo fixo
  useEffect(() => {
    const el = topo.current!
    const medir = () => document.documentElement.style.setProperty('--topo', `${el.offsetHeight}px`)
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={topo} className={s.fixo} data-topo>
      <header className={s.topo}>
        <div className={s.barra}>
          <ThemeSwitch />
          <a className={s.marca} href="#topo">
            Vanov Moretto
          </a>
          <nav className={s.nav} aria-label={t('nav.rotulo')}>
            <a href="#projetos">{t('nav.projetos')}</a>
            <a href="#servicos">{t('nav.servicos')}</a>
            <a href="#sobre">{t('nav.sobre')}</a>
          </nav>
          <TrocaModo topo />
          <LanguageSwitch />
          <a className={`botao botao-acao ${s.pedir}`} href="#contato" data-magnetico="0.3">
            {t('nav.contato')}
          </a>
        </div>
        <span className={s.progresso} data-progresso aria-hidden="true" />
      </header>
    </div>
  )
}

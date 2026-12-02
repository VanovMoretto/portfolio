import { useRef, type ReactElement } from 'react'
import { useTranslation } from 'react-i18next'
import { linkWhatsApp, perfil } from '../data'
import { Email, Github, Linkedin, WhatsApp } from './Social'
import { gsap, MOVIMENTO, useGSAP } from '../movimento'
import Seta from './Seta'
import Titulo from './Titulo'
import s from './Contato.module.css'

type Canal = { nome: string; valor: string; href: string; icone: ReactElement; fora: boolean }

export default function Contato() {
  const { t } = useTranslation()
  const email = t('contato.endereco')
  const raiz = useRef<HTMLElement>(null)

  // o convite cresce enquanto a seção sobe
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOVIMENTO, () => {
        gsap.from('[data-convite]', {
          scale: 0.72, yPercent: 30, transformOrigin: '0% 100%', ease: 'none',
          scrollTrigger: { trigger: raiz.current, start: 'top bottom', end: 'top 30%', scrub: true },
        })
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  const canais: Canal[] = [
    {
      nome: 'E-mail',
      valor: email,
      href: `mailto:${email}?subject=${encodeURIComponent(t('contato.assunto'))}`,
      icone: <Email />,
      fora: false,
    },
    { nome: 'LinkedIn', valor: 'in/vanovmoretto', href: perfil.linkedin, icone: <Linkedin />, fora: true },
    { nome: 'GitHub', valor: 'VanovMoretto', href: perfil.github, icone: <Github />, fora: true },
    {
      nome: 'WhatsApp',
      valor: t('contato.whatsappValor'),
      href: linkWhatsApp(t('contato.whatsappMensagem')),
      icone: <WhatsApp />,
      fora: true,
    },
  ]

  return (
    <section id="contato" className={s.faixa} ref={raiz}>
      <div className={`secao ${s.grade}`}>
        <div className={s.chamada}>
          <div data-convite>
            <Titulo className={`titulo ${s.convite}`} texto={t('contato.titulo')} />
          </div>
          <p className="lead" data-revela="subir">
            {t('contato.lead')}
          </p>
          {perfil.curriculo && (
            <a
              className={`botao botao-acao ${s.cv}`}
              href={perfil.curriculo}
              download
              data-magnetico="0.25"
              data-revela="subir"
              data-atraso="0.12"
            >
              {t('contato.curriculo')} <Seta />
            </a>
          )}
        </div>

        <ul className={s.canais} data-revela="grupo">
          {canais.map((c) => (
            <li key={c.nome}>
              <a href={c.href} target={c.fora ? '_blank' : undefined} rel="noreferrer">
                <span className={s.icone}>{c.icone}</span>
                <span className={s.texto}>
                  <strong>{c.nome}</strong>
                  <span>{c.valor}</span>
                </span>
                <span className={s.seta}>
                  <Seta fora={c.fora} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

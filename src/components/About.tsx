import { useRef, useState, type CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import Titulo from './Titulo'
import { back, front, perfil, sistemas, type Tech } from '../data'
import { BASICO, gsap, MOVIMENTO, useGSAP } from '../movimento'
import s from './About.module.css'

type AnelProps = {
  itens: Tech[]
  raio: number
  dur: number
  inverso?: boolean
  tracejado?: boolean
  onAtivo: (t: Tech | null) => void
}

function Anel({ itens, raio, dur, inverso, tracejado, onAtivo }: AnelProps) {
  const estilo = {
    '--r': `${raio}px`,
    '--dur': `${dur}s`,
    '--dir': inverso ? 'reverse' : 'normal',
    '--idir': inverso ? 'normal' : 'reverse',
  } as CSSProperties

  return (
    <div className={`${s.anel} ${tracejado ? s.tracejado : ''}`} style={estilo}>
      {itens.map((t, i) => (
        <span key={t.nome} className={s.pos} style={{ '--a': `${(360 / itens.length) * i}deg`, '--c': t.cor } as CSSProperties}>
          <span
            className={s.chip}
            tabIndex={0}
            onMouseEnter={() => onAtivo(t)}
            onMouseLeave={() => onAtivo(null)}
            onFocus={() => onAtivo(t)}
            onBlur={() => onAtivo(null)}
          >
            {t.nome}
          </span>
        </span>
      ))}
    </div>
  )
}

function Orbita() {
  const { t } = useTranslation()
  const [ativo, setAtivo] = useState<Tech | null>(null)
  const usos = t('stack', { returnObjects: true }) as Record<string, string[]>

  return (
    <div className={s.cena}>
      <div className={s.orbita} aria-label={t('sobre.orbita')}>
        <div className={s.nucleo} style={{ '--c': ativo?.cor ?? 'transparent' } as CSSProperties} aria-live="polite">
          <strong>{ativo ? ativo.nome : t('sobre.nucleo')}</strong>
          <small>{ativo ? (usos[ativo.nome] ?? []).join(', ') : t('sobre.dica')}</small>
        </div>
        <Anel itens={front} raio={142} dur={64} onAtivo={setAtivo} />
        <Anel itens={back} raio={232} dur={84} inverso tracejado onAtivo={setAtivo} />
      </div>
      <p className={s.legenda}>
        <i className={s.ponto} /> {t('sobre.legendaFront')}
        <i className={`${s.ponto} ${s.pontoBack}`} /> {t('sobre.legendaBack')}
      </p>
      {/* os sistemas de gestão não cabem nos anéis: ficam numa linha abaixo */}
      <p className={s.sistemasLinha}>
        <strong>{t('sobre.legendaSistemas')}:</strong> {sistemas.map((x) => x.nome).join(' · ')}
      </p>
    </div>
  )
}

// texto escuro sobre cores claras e branco sobre cores escuras (contraste da linha cheia)
function textoSobre(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const luz = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return luz > 0.2 ? '#0f1012' : '#ffffff'
}

/* Modo ousado: a stack como uma lista grande, uma linha por tecnologia, com onde ela foi usada.
   No hover a linha se enche com a cor da tecnologia. */
function StackLista() {
  const { t, i18n } = useTranslation()
  const raiz = useRef<HTMLDivElement>(null)
  const usos = t('stack', { returnObjects: true }) as Record<string, string[]>
  const grupos = [
    { titulo: t('sobre.legendaFront'), itens: front },
    { titulo: t('sobre.legendaBack'), itens: back },
    { titulo: t('sobre.legendaSistemas'), itens: sistemas },
  ]

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOVIMENTO, () => {
        gsap.utils.toArray<HTMLElement>('[data-grupo-stack]').forEach((g) => {
          gsap.from(g.querySelectorAll('[data-linha-stack]'), {
            clipPath: 'inset(0% 100% 0% 0%)', x: -40, duration: 1.2, ease: 'expo.out', stagger: 0.07,
            clearProps: 'clipPath',
            scrollTrigger: { trigger: g, start: 'top 82%', once: true },
          })
        })
      })
      return () => mm.revert()
    },
    { scope: raiz, dependencies: [i18n.language], revertOnUpdate: true },
  )

  return (
    <div ref={raiz} className={s.lista} aria-label={t('sobre.orbita')}>
      {grupos.map((g) => (
        <div key={g.titulo} className={s.grupoStack} data-grupo-stack>
          <h4 className={s.grupoTitulo}>{g.titulo}</h4>
          <ul>
            {g.itens.map((tech) => {
              const lista = usos[tech.nome] ?? []
              return (
                <li key={tech.nome} className={s.linhaStack} style={{ '--c': tech.cor, '--sobre-c': textoSobre(tech.cor) } as CSSProperties} data-linha-stack>
                  <span className={s.nomeTech}>{tech.nome}</span>
                  <span className={s.usos}>{lista.join(' · ')}</span>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default function About() {
  const { t } = useTranslation()
  return (
    <section id="sobre" className="secao">
      <div className={s.topo}>
        <div className={s.retrato} data-revela="cortina">
          {perfil.foto ? (
            <img src={perfil.foto} alt={t('sobre.foto')} width={800} height={800} loading="lazy" />
          ) : (
            <span className={s.monograma} aria-hidden="true">
              VM
            </span>
          )}
        </div>
        <div>
          <Titulo className="titulo" texto={t('sobre.titulo')} />
          <p className="lead" data-revela="subir">
            {t('sobre.lead')}
          </p>
          <dl className={s.itens} data-revela="grupo">
            {t('sobre.itens', { returnObjects: true }).map((x, i) => (
              // key pelo índice: o texto muda com o idioma
              <div key={i}>
                <dt>{x.t}</dt>
                <dd>{x.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className={s.ferramentas}>
        <h3 data-revela="subir">{t('sobre.stackTitulo')}</h3>
        <div data-revela={BASICO ? 'subir' : undefined} data-atraso="0.15">
          {BASICO ? <Orbita /> : <StackLista />}
        </div>
      </div>
    </section>
  )
}

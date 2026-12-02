import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import Titulo from './Titulo'
import { perfil } from '../data'
import { EASE, gsap, MOUSE, MOVIMENTO, useGSAP } from '../movimento'
import Seta from './Seta'
import s from './Hero.module.css'

export default function Hero() {
  const { t } = useTranslation()
  const raiz = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ movimento: MOVIMENTO, mouse: MOUSE }, (ctx) => {
        const { movimento, mouse } = ctx.conditions as Record<string, boolean>
        if (!movimento) return

        // abertura: o título sobe palavra por palavra, depois o resto e as telas
        const tl = gsap.timeline({ defaults: { ease: EASE }, delay: 0.15 })
        tl.from('.palavra > span', { yPercent: 120, rotate: 6, duration: 1.4, stagger: 0.065 })
          .from('[data-i="sobe"]', { y: 40, autoAlpha: 0, duration: 1.2, stagger: 0.1 }, 0.6)
          .from('[data-i="campo"]', { clipPath: 'inset(12% 8% 12% 8% round 40px)', autoAlpha: 0, duration: 1.6, ease: 'expo.inOut' }, 0.1)
          .from('[data-i="desktop"]', { xPercent: 22, rotationY: -28, autoAlpha: 0, duration: 1.8 }, 0.45)
          .from('[data-i="celular"]', { yPercent: 55, rotation: -10, autoAlpha: 0, duration: 1.7 }, 0.7)
          .from('[data-i="prova"] > li', { y: 30, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, 1)

        // saída: ao rolar, o texto sobe mais rápido e as telas afundam no campo
        const saida = { trigger: raiz.current, start: 'top top', end: 'bottom top', scrub: true }
        gsap.to('[data-i="texto"]', { yPercent: -16, ease: 'none', scrollTrigger: saida })
        gsap.to('[data-i="palco"]', { yPercent: 10, scale: 0.94, ease: 'none', scrollTrigger: saida })

        // o mouse inclina as telas, como se a vitrine tivesse profundidade
        if (mouse) {
          const rx = gsap.quickTo('[data-i="palco"]', 'rotationX', { duration: 0.9, ease: 'power3' })
          const ry = gsap.quickTo('[data-i="palco"]', 'rotationY', { duration: 0.9, ease: 'power3' })
          const cx = gsap.quickTo('[data-i="celular"]', 'x', { duration: 1.1, ease: 'power3' })
          const cy = gsap.quickTo('[data-i="celular"]', 'y', { duration: 1.1, ease: 'power3' })
          const mover = (e: PointerEvent) => {
            const px = e.clientX / innerWidth - 0.5
            const py = e.clientY / innerHeight - 0.5
            rx(py * -9)
            ry(px * 13)
            cx(px * -26)
            cy(py * -20)
          }
          const el = raiz.current!
          el.addEventListener('pointermove', mover)
          return () => el.removeEventListener('pointermove', mover)
        }
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  return (
    <div ref={raiz} data-intro>
      <section className={s.hero}>
        <div className={s.texto} data-i="texto">
          <Titulo como="h1" className={s.titulo} texto={t('hero.titulo')} />
          <p className={s.intro} data-i="sobe">
            {t('hero.intro')}
          </p>

          <p className={s.disponivel} data-i="sobe">
            <span className={s.pulso} aria-hidden="true" />
            <strong>{t('hero.disponivel')}</strong>
            <span>{t('hero.modelo')}</span>
          </p>

          <div className={s.acoes} data-i="sobe">
            <a className="botao botao-acao" href="#contato" data-magnetico="0.25">
              {t('hero.contato')} <Seta />
            </a>
            {perfil.curriculo && (
              <a className="botao botao-linha" href={perfil.curriculo} download>
                {t('hero.curriculo')}
              </a>
            )}
            <a className={s.ver} href="#projetos">
              {t('hero.verProjetos')}
            </a>
          </div>
        </div>

        <figure className={s.vitrine} data-i="campo">
          <div className={s.palco} data-i="palco">
            <div className={s.desktop} data-i="desktop">
              <img src="projetos/ligno/desktop.webp" alt="" width={1600} height={1000} fetchPriority="high" />
            </div>
            <div className={s.celular} data-i="celular">
              <img src="projetos/diretorio-caxias/app-inicio.webp" alt="" width={780} height={1688} />
            </div>
          </div>
          <figcaption data-i="sobe">{t('hero.vitrine')}</figcaption>
        </figure>
      </section>

      <ul className={s.prova} data-i="prova">
        {t('hero.prova', { returnObjects: true }).map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ul>
    </div>
  )
}

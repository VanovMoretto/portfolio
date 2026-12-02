import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { gsap, MOVIMENTO, ScrollTrigger, useGSAP } from '../movimento'
import s from './Letreiro.module.css'

/* Faixa de palavras grandes que corre sozinha e acelera (ou volta) com a velocidade do scroll. */
export default function Letreiro() {
  const { t, i18n } = useTranslation()
  const raiz = useRef<HTMLDivElement>(null)
  const itens = t('letreiro', { returnObjects: true })

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOVIMENTO, () => {
        const linhas = gsap.utils.toArray<HTMLElement>('[data-linha]')
        const giros = linhas.map((l, i) =>
          gsap.fromTo(l, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 38, ease: 'none', repeat: -1 }),
        )
        let direcao = 1
        ScrollTrigger.create({
          trigger: raiz.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            direcao = self.direction
            const v = gsap.utils.clamp(1, 7, Math.abs(self.getVelocity()) / 220)
            giros.forEach((g) => {
              gsap.killTweensOf(g, 'timeScale')
              g.timeScale(v * direcao)
              gsap.to(g, { timeScale: direcao, duration: 1.2, ease: 'power2.out' })
            })
          },
        })
        // a faixa inteira entra inclinada e endireita
        gsap.fromTo(raiz.current, { rotate: -4 }, {
          rotate: 0, ease: 'none', scrollTrigger: { trigger: raiz.current, start: 'top bottom', end: 'center center', scrub: true },
        })
      })
      return () => mm.revert()
    },
    { scope: raiz, dependencies: [i18n.language], revertOnUpdate: true },
  )

  // duas cópias de cada linha para a volta não ter emenda
  const linha = (inverso: boolean) => (
    <div className={s.linha} data-linha>
      {[0, 1].map((copia) => (
        <ul key={copia} aria-hidden={copia === 1 || undefined}>
          {(inverso ? [...itens].reverse() : itens).map((x, i) => (
            <li key={i} className={i % 2 ? s.contorno : undefined}>
              {x}
            </li>
          ))}
        </ul>
      ))}
    </div>
  )

  return (
    <div ref={raiz} className={s.letreiro} role="presentation">
      {linha(false)}
      {linha(true)}
    </div>
  )
}

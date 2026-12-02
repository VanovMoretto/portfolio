import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { alturaTopo, gsap, LARGO, MOVIMENTO, useGSAP } from '../movimento'
import s from './Manifesto.module.css'

/* Uma frase grande que acende palavra por palavra enquanto se rola.
   No texto, *assim* marca as palavras em destaque. */
export default function Manifesto() {
  const { t, i18n } = useTranslation()
  const raiz = useRef<HTMLElement>(null)
  const texto = t('manifesto')

  const palavras: { p: string; forte: boolean }[] = []
  texto.split(/(\*[^*]+\*)/).forEach((trecho) => {
    const forte = trecho.startsWith('*')
    trecho
      .replace(/\*/g, '')
      .split(' ')
      .filter(Boolean)
      .forEach((p) => palavras.push({ p, forte }))
  })

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ movimento: MOVIMENTO, largo: LARGO }, (ctx) => {
        const { movimento, largo } = ctx.conditions as Record<string, boolean>
        if (!movimento) return
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: largo
            ? { trigger: raiz.current, start: () => `top ${alturaTopo()}px`, end: '+=140%', pin: true, scrub: 0.5, invalidateOnRefresh: true }
            : { trigger: raiz.current, start: 'top 75%', end: 'bottom 45%', scrub: 0.5 },
        })
        tl.from('[data-p]', { opacity: 0.12, stagger: 0.1, duration: 0.4 })
          .from('[data-assina]', { autoAlpha: 0, y: 24, duration: 0.6 })
      })
      return () => mm.revert()
    },
    { scope: raiz, dependencies: [i18n.language], revertOnUpdate: true },
  )

  return (
    <section ref={raiz} className={s.manifesto} aria-label={texto.replace(/\*/g, '')}>
      <div className={s.miolo}>
        <p className={s.frase} aria-hidden="true">
          {palavras.map(({ p, forte }, i) => (
            <span key={`${texto}-${i}`} data-p className={forte ? s.forte : undefined}>
              {p}{' '}
            </span>
          ))}
        </p>
        <p className={s.assina} data-assina aria-hidden="true">
          Vanov Moretto
        </p>
      </div>
    </section>
  )
}

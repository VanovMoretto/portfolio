import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { BASICO, gsap, MOUSE, MOVIMENTO, useGSAP } from '../movimento'
import s from './Cursor.module.css'

/* Anel que segue o mouse. Cresce sobre links e vira um "Ver" sobre as capturas.
   O cursor do sistema continua lá: o anel é só um acompanhante. */
export default function Cursor() {
  const { t } = useTranslation()
  const anel = useRef<HTMLDivElement>(null)
  const rotulo = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(`${MOVIMENTO} and ${MOUSE}`, () => {
      const el = anel.current!
      gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0 })
      const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' })
      const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' })

      let estado = ''
      const mover = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return
        x(e.clientX)
        y(e.clientY)
        const alvo = e.target as Element
        const comRotulo = alvo.closest<HTMLElement>('[data-cursor]')
        const novo = comRotulo ? 'ver' : alvo.closest('a, button, [role="button"], [tabindex="0"], input, textarea') ? 'link' : ''
        const texto = comRotulo ? (comRotulo.dataset.cursor === 'ver' ? t('projetos.ver') : comRotulo.dataset.cursor!) : ''
        if (novo !== estado || (novo === 'ver' && rotulo.current!.textContent !== texto)) {
          estado = novo
          el.dataset.estado = novo
          rotulo.current!.textContent = texto
          // modo básico: anel contornado que cresce pouco; modo ousado: ponto que inverte as cores
          const escala = BASICO ? { ver: 2.6, link: 1.7 } : { ver: 6, link: 3.4 }
          gsap.to(el, { scale: novo === 'ver' ? escala.ver : novo === 'link' ? escala.link : 1, duration: 0.55, ease: 'power3' })
        }
      }
      const entrar = () => gsap.to(el, { autoAlpha: 1, duration: 0.3 })
      const sair = () => gsap.to(el, { autoAlpha: 0, duration: 0.3 })
      addEventListener('pointermove', mover)
      document.documentElement.addEventListener('pointerenter', entrar)
      document.documentElement.addEventListener('pointerleave', sair)
      addEventListener('pointermove', entrar, { once: true })
      return () => {
        removeEventListener('pointermove', mover)
        removeEventListener('pointermove', entrar)
        document.documentElement.removeEventListener('pointerenter', entrar)
        document.documentElement.removeEventListener('pointerleave', sair)
      }
    })
    return () => mm.revert()
  })

  return (
    <div ref={anel} className={s.anel} aria-hidden="true">
      <span ref={rotulo} />
    </div>
  )
}

import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ABERTURA, gsap, ScrollTrigger, useGSAP } from '../movimento'
import s from './Abertura.module.css'

/* Tela de abertura: contador de 0 a 100 e o nome, depois uma cortina sobe e revela o topo.
   Só na primeira visita da sessão e só para quem aceita movimento. */
export default function Abertura() {
  const { t } = useTranslation()
  const raiz = useRef<HTMLDivElement>(null)
  const [ativa, setAtiva] = useState(ABERTURA)

  useGSAP(
    () => {
      if (!ativa) return
      const html = document.documentElement
      html.style.overflow = 'hidden'
      history.scrollRestoration = 'manual'
      scrollTo(0, 0)

      const n = { v: 0 }
      const numero = raiz.current!.querySelector<HTMLElement>('[data-numero]')!
      const terminar = () => {
        html.style.overflow = ''
        html.dataset.aberto = '1'
        dispatchEvent(new Event('abertura'))
      }

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('[data-letra]', { yPercent: 110, duration: 1, stagger: 0.035 })
        .from('[data-papel]', { y: 20, autoAlpha: 0, duration: 0.8 }, 0.25)
        .to(n, {
          v: 100, duration: 1.7, ease: 'power3.inOut',
          onUpdate: () => { numero.textContent = String(Math.round(n.v)).padStart(3, '0') },
        }, 0.1)
        .fromTo('[data-carga]', { scaleX: 0 }, { scaleX: 1, duration: 1.7, ease: 'power3.inOut' }, 0.1)
        .to('[data-sai]', { yPercent: -120, duration: 0.7, ease: 'power3.in', stagger: 0.04 }, '+=0.15')
        .to(raiz.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, '-=0.25')
        // o topo começa enquanto a cortina ainda sobe
        .call(terminar, undefined, '-=0.75')
        .call(() => {
          setAtiva(false)
          ScrollTrigger.refresh()
        })
      return () => {
        html.style.overflow = ''
      }
    },
    { scope: raiz, dependencies: [ativa] },
  )

  if (!ativa) return null
  const nome = 'Vanov Moretto'
  return (
    <div ref={raiz} className={s.abertura} aria-hidden="true">
      <div className={s.topo}>
        <p className={s.nome} data-sai>
          {[...nome].map((c, i) => (
            <span key={i} className={s.mascara}>
              <span data-letra>{c === ' ' ? ' ' : c}</span>
            </span>
          ))}
        </p>
        <p className={s.papel} data-papel>
          <span data-sai>{t('abertura.papel')}</span>
        </p>
      </div>
      <div className={s.base}>
        <span className={s.numero} data-sai>
          <span data-numero>000</span>
        </span>
        <span className={s.carga} data-carga />
      </div>
    </div>
  )
}

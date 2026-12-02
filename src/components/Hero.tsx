import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import Titulo from './Titulo'
import { perfil } from '../data'
import { BASICO, EASE, gsap, MOUSE, MOVIMENTO, quandoAberto, useGSAP } from '../movimento'
import Seta from './Seta'
import TrocaModo from './TrocaModo'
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

        // entrada: as letras giram em 3D de trás da máscara, depois o resto e as telas.
        // Espera a cortina da abertura subir (quando ela existe).
        const tl = gsap.timeline({ defaults: { ease: EASE }, paused: true })
        if (BASICO) tl.from('.palavra > span', { yPercent: 120, rotate: 6, duration: 1.4, stagger: 0.065 })
        else
          tl.from('.letra', {
            yPercent: 115, rotationX: -100, transformPerspective: 900, transformOrigin: '50% 100% -30px',
            duration: 1.5, stagger: 0.018,
          })
        tl
          .from('[data-i="sobe"]', { y: 40, autoAlpha: 0, duration: 1.2, stagger: 0.1 }, 0.6)
          .from('[data-i="campo"]', { clipPath: 'inset(12% 8% 12% 8% round 40px)', autoAlpha: 0, duration: 1.6, ease: 'expo.inOut' }, 0.1)
          .from('[data-i="desktop"]', { xPercent: 22, rotationY: -28, autoAlpha: 0, duration: 1.8 }, 0.45)
          .from('[data-i="celular"]', { yPercent: 55, rotation: -10, autoAlpha: 0, duration: 1.7 }, 0.7)
          .from('[data-i="prova"] > li', { y: 30, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, 1)
        if (!BASICO) tl.from('[data-i="luz"]', { autoAlpha: 0, scale: 0.4, duration: 2.2 }, 0.2)
        quandoAberto(() => tl.play())

        // saída: ao rolar, o texto sobe mais rápido e as telas afundam no campo
        const saida = { trigger: raiz.current, start: 'top top', end: 'bottom top', scrub: true }
        gsap.to(
          '[data-i="texto"]',
          BASICO
            ? { yPercent: -16, ease: 'none', scrollTrigger: saida }
            : { yPercent: -18, autoAlpha: 0.25, filter: 'blur(5px)', ease: 'none', scrollTrigger: saida },
        )
        gsap.to('[data-i="palco"]', { yPercent: 10, scale: 0.94, ease: 'none', scrollTrigger: saida })

        // o mouse inclina as telas, como se a vitrine tivesse profundidade
        if (mouse) {
          const rx = gsap.quickTo('[data-i="palco"]', 'rotationX', { duration: 0.9, ease: 'power3' })
          const ry = gsap.quickTo('[data-i="palco"]', 'rotationY', { duration: 0.9, ease: 'power3' })
          // a luz atrás do título só existe no modo ousado
          // a luz é posicionada dentro da seção (que é centralizada), então a conta usa a seção
          const luz = raiz.current!.querySelector<HTMLElement>('[data-i="luz"]')
          const secao = () => (luz?.parentElement ?? raiz.current!).getBoundingClientRect()
          const caixa = secao()
          if (luz) gsap.set(luz, { x: caixa.width * 0.62, y: caixa.height * 0.42 })
          const lx = luz ? gsap.quickTo(luz, 'x', { duration: 0.7, ease: 'power3' }) : () => {}
          const ly = luz ? gsap.quickTo(luz, 'y', { duration: 0.7, ease: 'power3' }) : () => {}
          const cx = gsap.quickTo('[data-i="celular"]', 'x', { duration: 1.1, ease: 'power3' })
          const cy = gsap.quickTo('[data-i="celular"]', 'y', { duration: 1.1, ease: 'power3' })
          const mover = (e: PointerEvent) => {
            const px = e.clientX / innerWidth - 0.5
            const py = e.clientY / innerHeight - 0.5
            rx(py * -9)
            ry(px * 13)
            cx(px * -26)
            cy(py * -20)
            const r = secao()
            lx(e.clientX - r.left)
            ly(e.clientY - r.top)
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
        {!BASICO && <div className={s.luz} data-i="luz" aria-hidden="true" />}
        <div className={s.texto} data-i="texto">
          <Titulo como="h1" className={s.titulo} texto={t('hero.titulo')} letras={!BASICO} />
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

          {/* a outra versão do portfólio: a direta para quem tem pressa, a completa para quem quer ver mais */}
          <div data-i="sobe">
            <TrocaModo />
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

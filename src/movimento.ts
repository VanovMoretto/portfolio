import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother)

export { gsap, ScrollTrigger, useGSAP }

/* Quem prefere menos movimento, ou não tem JS, vê tudo parado e no lugar:
   as animações partem do estado final e só existem dentro destas condições. */
export const MOVIMENTO = '(prefers-reduced-motion: no-preference)'
export const MOUSE = '(hover: hover) and (pointer: fine)'
export const LARGO = '(min-width: 1000px)'

export const EASE = 'expo.out'

/* Modo do portfólio. Sem parâmetro: a versão ousada (abertura, manifesto, Ligno em cenas...).
   ?modo=basic: a versão mais direta, para quem quer achar a informação rápido. */
export const BASICO = (() => {
  try {
    return new URLSearchParams(location.search).get('modo') === 'basic'
  } catch {
    return false
  }
})()
if (BASICO) document.documentElement.dataset.modo = 'basic'

/* A abertura (contador + cortina) roda uma vez por visita, só para quem aceita movimento. */
function decideAbertura() {
  try {
    if (BASICO || !matchMedia(MOVIMENTO).matches || sessionStorage.getItem('abertura')) return false
    sessionStorage.setItem('abertura', '1')
    return true
  } catch {
    return false
  }
}
export const ABERTURA = decideAbertura()

/** O topo da página espera a cortina subir para começar a própria entrada. */
export function quandoAberto(fn: () => void) {
  if (!ABERTURA || document.documentElement.dataset.aberto) return fn()
  addEventListener('abertura', fn, { once: true })
}

/** Altura do topo fixo (faixa + barra), usada nos âncoras e nos cartões presos. */
export const alturaTopo = () => document.querySelector<HTMLElement>('[data-topo]')?.offsetHeight ?? 0

/** Rola até uma seção, com ou sem o scroll suave. */
export function irPara(destino: string | Element) {
  const alvo = typeof destino === 'string' ? document.querySelector(destino) : destino
  if (!alvo) return
  const suave = ScrollSmoother.get()
  if (suave) {
    suave.scrollTo(alvo, true, `top ${alturaTopo()}px`)
  } else {
    const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches
    const y = alvo.getBoundingClientRect().top + scrollY - alturaTopo()
    scrollTo({ top: y, behavior: reduzir ? 'auto' : 'smooth' })
  }
}

/**
 * Scroll suave. Fica num componente que é o primeiro filho do conteúdo, para nascer
 * antes de todos os ScrollTriggers da página. Só com mouse: no toque fica o scroll nativo.
 */
export function Suave() {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(`${MOVIMENTO} and ${MOUSE}`, () => {
      ScrollSmoother.create({ wrapper: '#suave', content: '#suave-conteudo', smooth: 1.15, effects: true })
    })
    return () => mm.revert()
  })
  return null
}

/** Âncoras, barra de leitura e as entradas de toda a página. Fica no App. */
export function useMovimento() {
  useGSAP(() => {
    // âncoras internas: passam pelo scroll suave e descontam o topo fixo
    const clique = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return
      const id = a.getAttribute('href')!
      if (id === '#') return
      const alvo = id === '#topo' ? document.body : document.querySelector(id)
      if (!alvo) return
      e.preventDefault()
      if (id === '#topo') {
        const suave = ScrollSmoother.get()
        if (suave) suave.scrollTo(0, true)
        else scrollTo({ top: 0, behavior: 'smooth' })
      } else irPara(alvo)
      history.replaceState(null, '', id)
    }
    document.addEventListener('click', clique)

    const mm = gsap.matchMedia()

    mm.add({ movimento: MOVIMENTO, mouse: MOUSE }, (ctx) => {
      const { movimento, mouse } = ctx.conditions as Record<string, boolean>
      if (!movimento) return

      const limpar: (() => void)[] = []

      // barra de progresso de leitura no topo
      gsap.fromTo(
        '[data-progresso]',
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } },
      )

      const ao = (el: Element, inicio = 'top 86%') => ({ trigger: el, start: inicio, once: true })

      // títulos: palavras sobem de trás da máscara, com um leve giro
      gsap.utils.toArray<HTMLElement>('[data-revela="titulo"]').forEach((el) => {
        if (el.closest('[data-intro]')) return
        gsap.from(
          el.querySelectorAll('.palavra > span'),
          BASICO
            ? { yPercent: 118, rotate: 5, duration: 1.15, ease: EASE, stagger: 0.055, scrollTrigger: ao(el) }
            : {
                yPercent: 120, rotationX: -80, transformPerspective: 700, transformOrigin: '50% 100%',
                duration: 1.3, ease: EASE, stagger: 0.06, scrollTrigger: ao(el),
              },
        )
      })

      // blocos: sobem e aparecem
      gsap.utils.toArray<HTMLElement>('[data-revela="subir"]').forEach((el) => {
        if (el.closest('[data-intro]')) return
        gsap.from(el, { y: 56, autoAlpha: 0, duration: 1.2, ease: EASE, delay: Number(el.dataset.atraso ?? 0), scrollTrigger: ao(el) })
      })

      // grupos: os filhos entram em sequência
      gsap.utils.toArray<HTMLElement>('[data-revela="grupo"]').forEach((el) => {
        if (el.closest('[data-intro]')) return
        gsap.from(el.children, { y: 44, autoAlpha: 0, duration: 1.1, ease: EASE, stagger: 0.09, scrollTrigger: ao(el, 'top 88%') })
      })

      // imagens e cartões: abrem de baixo para cima e a imagem assenta do zoom
      gsap.utils.toArray<HTMLElement>('[data-revela="cortina"]').forEach((el) => {
        const raio = getComputedStyle(el).borderTopLeftRadius || '16px'
        const tl = gsap.timeline({ scrollTrigger: ao(el, 'top 90%') })
        tl.fromTo(
          el,
          { clipPath: `inset(100% 0% 0% 0% round ${raio})` },
          { clipPath: `inset(0% 0% 0% 0% round ${raio})`, duration: 1.5, ease: 'expo.inOut', clearProps: 'clipPath' },
        )
        const img = el.querySelector(':scope > img, :scope > a > img')
        if (img) tl.from(img, { scale: 1.3, duration: 2, ease: EASE }, 0.1)
      })

      // linhas que se desenham (lista de serviços)
      gsap.utils.toArray<HTMLElement>('[data-linhas]').forEach((el) => {
        gsap.from(el.children, {
          '--traco': 0, duration: 1.6, ease: 'expo.inOut', stagger: 0.12, scrollTrigger: ao(el, 'top 85%'),
        })
      })

      // profundidade: o elemento corre um pouco mais devagar ou mais rápido que a página
      gsap.utils.toArray<HTMLElement>('[data-paralaxe]').forEach((el) => {
        const p = Number(el.dataset.paralaxe)
        gsap.fromTo(
          el,
          { yPercent: p },
          { yPercent: -p, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
      })

      // inclinação pela velocidade do scroll: as capturas "arrastam" quando a página corre
      const inclinaveis = BASICO ? [] : gsap.utils.toArray<HTMLElement>('[data-inclina]')
      if (inclinaveis.length) {
        const aplicar = inclinaveis.map((el) => gsap.quickSetter(el, 'skewY', 'deg'))
        const atual = { v: 0 }
        const solta = () => aplicar.forEach((f) => f(atual.v))
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            const v = gsap.utils.clamp(-6, 6, self.getVelocity() / -320)
            if (Math.abs(v) > Math.abs(atual.v)) {
              atual.v = v
              gsap.to(atual, { v: 0, duration: 0.9, ease: 'power3', overwrite: true, onUpdate: solta })
            }
          },
        })
      }

      // números que contam até o valor
      gsap.utils.toArray<HTMLElement>('[data-contar]').forEach((el) => {
        const fim = Number(el.dataset.contar)
        const n = { v: 0 }
        gsap.to(n, {
          v: fim, duration: 2.2, ease: 'power3.out', scrollTrigger: ao(el, 'top 92%'),
          onUpdate: () => { el.textContent = Math.round(n.v).toLocaleString(document.documentElement.lang) },
        })
      })

      // magnéticos: o elemento puxa um pouco na direção do mouse
      if (mouse) {
        gsap.utils.toArray<HTMLElement>('[data-magnetico]').forEach((el) => {
          const forca = Number(el.dataset.magnetico || 0.35)
          const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
          const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })
          const mover = (e: PointerEvent) => {
            const r = el.getBoundingClientRect()
            x((e.clientX - (r.left + r.width / 2)) * forca)
            y((e.clientY - (r.top + r.height / 2)) * forca)
          }
          const soltar = () => { x(0); y(0) }
          el.addEventListener('pointermove', mover)
          el.addEventListener('pointerleave', soltar)
          limpar.push(() => {
            el.removeEventListener('pointermove', mover)
            el.removeEventListener('pointerleave', soltar)
          })
        })
      }

      // imagens e fontes mudam as alturas: recalcula quando tudo carregar
      const recalcular = () => ScrollTrigger.refresh()
      document.fonts?.ready.then(recalcular)
      addEventListener('load', recalcular, { once: true })
      limpar.push(() => removeEventListener('load', recalcular))
      return () => limpar.forEach((f) => f())
    })

    return () => {
      document.removeEventListener('click', clique)
      mm.revert()
    }
  })
}

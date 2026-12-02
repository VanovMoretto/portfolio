import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import Titulo from './Titulo'
import { diretorio, ligno, outrosProjetos, projetos, type Projeto } from '../data'
import { alturaTopo, BASICO, gsap, LARGO, MOVIMENTO, ScrollTrigger, useGSAP } from '../movimento'
import Seta from './Seta'
import s from './Projects.module.css'

function Ligno() {
  const { t } = useTranslation()
  const numeros = t('projetos.ligno.numeros', { returnObjects: true })
  const passos = t('projetos.ligno.passos', { returnObjects: true })
  const historia = useRef<HTMLDivElement>(null)

  // a história do orçamento em cenas: a seção fica presa, os passos acendem e as telas trocam no celular
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(`${MOVIMENTO} and ${LARGO}`, () => {
        const el = historia.current!
        el.classList.add(s.viva)
        const telas = gsap.utils.toArray<HTMLElement>('[data-tela]')
        const itens = gsap.utils.toArray<HTMLElement>('[data-passo]')
        gsap.set(telas.slice(1), { yPercent: 104 })
        gsap.set(itens.slice(1), { opacity: 0.3 })

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut', duration: 1 },
          scrollTrigger: {
            trigger: el,
            start: () => `top ${alturaTopo() + 32}px`,
            end: () => `+=${(telas.length - 1) * 85}%`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        tl.fromTo('[data-fio]', { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: telas.length - 1 }, 0)
        telas.slice(1).forEach((tela, i) => {
          tl.to(tela, { yPercent: 0 }, i)
            .to(telas[i], { scale: 0.88, opacity: 0.35 }, i)
            .to(itens[i], { opacity: 0.3 }, i)
            .to(itens[i + 1], { opacity: 1 }, i)
            .to('[data-celular]', { rotationY: i % 2 ? -10 : 10, rotationZ: i % 2 ? 2 : -2 }, i)
        })
        tl.to('[data-celular]', { rotationY: 0, rotationZ: 0, duration: 0.5 })
        return () => el.classList.remove(s.viva)
      })
      return () => mm.revert()
    },
    { scope: historia },
  )

  return (
    <article className={`${s.caso} ${s.ligno}`} data-revela="cortina">
      <div className={s.casoTopo}>
        <div className={s.casoTexto} data-revela="grupo">
          <span className="status" data-s={ligno.status}>
            {t(`projetos.status.${ligno.status}`)}
          </span>
          <Titulo como="h3" className={s.casoNome} texto={t('projetos.ligno.nome')} />
          <p className={s.casoGancho}>{t('projetos.ligno.gancho')}</p>
        </div>
        <div className={s.casoTexto} data-revela="grupo">
          <p>{t('projetos.ligno.resumo')}</p>
          <p>{t('projetos.ligno.comoFunciona')}</p>
        </div>
      </div>

      <div ref={historia} className={s.historia}>
        <div className={s.passosCaixa}>
          <span className={s.trilho} aria-hidden="true">
            <span data-fio />
          </span>
          <ol className={s.passos}>
            {passos.map((p, i) => (
              <li key={i} data-passo>
                <h4>{p.t}</h4>
                <p>{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className={s.palcoLigno}>
          <div className={s.celularLigno} data-celular role="img" aria-label={t('projetos.ligno.telas')}>
            {ligno.telas.map((src) => (
              <img key={src} src={src} alt="" width={780} height={1688} loading="lazy" data-tela />
            ))}
          </div>
          <p className={s.ficticio}>{t('projetos.ligno.ficticio')}</p>
        </div>
      </div>

      <dl className={s.numeros} data-revela="grupo">
        {numeros.map((d, i) => (
          <div key={i}>
            <dt data-contar={ligno.numeros[i]}>{ligno.numeros[i]}</dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>
      <div className={s.rodapeCaso} data-revela="subir">
        <ul className="tags">
          {ligno.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <Privado />
      </div>
    </article>
  )
}

// modo básico: o Ligno num quadro só, com a imagem composta (computador + celulares)
function LignoBasico() {
  const { t } = useTranslation()
  const numeros = t('projetos.ligno.numeros', { returnObjects: true })

  return (
    <article className={`${s.caso} ${s.ligno}`} data-revela="cortina">
      <div className={s.casoTopo}>
        <div className={s.casoTexto} data-revela="grupo">
          <span className="status" data-s={ligno.status}>
            {t(`projetos.status.${ligno.status}`)}
          </span>
          <Titulo como="h3" className={s.casoNome} texto={t('projetos.ligno.nome')} />
          <p className={s.casoGancho}>{t('projetos.ligno.gancho')}</p>
          <p>{t('projetos.ligno.resumo')}</p>
          <p>{t('projetos.ligno.comoFunciona')}</p>
        </div>
        <figure className={s.lignoTela}>
          <img src={ligno.imagem} alt={t('projetos.ligno.telas')} width={1600} height={1000} loading="lazy" data-paralaxe="6" />
          <figcaption>{t('projetos.ligno.ficticio')}</figcaption>
        </figure>
      </div>

      <dl className={s.numeros} data-revela="grupo">
        {numeros.map((d, i) => (
          <div key={i}>
            <dt data-contar={ligno.numeros[i]}>{ligno.numeros[i]}</dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>
      <div className={s.rodapeCaso} data-revela="subir">
        <ul className="tags">
          {ligno.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <Privado />
      </div>
    </article>
  )
}

function Diretorio() {
  const { t } = useTranslation()
  const unidades = t('projetos.diretorio.unidades', { returnObjects: true })
  const secoes = t('projetos.diretorio.secoes', { returnObjects: true })

  return (
    <article className={s.caso} data-revela="cortina">
      <div className={s.casoTopo}>
        <div className={s.casoTexto} data-revela="grupo">
          <Titulo como="h3" className={s.casoNome} texto={t('projetos.diretorio.nome')} />
          <p className={s.casoGancho}>{t('projetos.diretorio.gancho')}</p>
        </div>
        <div className={s.casoTexto} data-revela="grupo">
          <p>{t('projetos.diretorio.resumo')}</p>
          <p>{t('projetos.diretorio.comoFunciona')}</p>
        </div>
      </div>

      {/* uma tela de cada hotel: o mesmo código, quatro identidades */}
      <div className={s.telas} role="group" aria-label={t('projetos.diretorio.telas')}>
        {diretorio.telas.map((src, i) => (
          <figure key={src} data-paralaxe={3 + (i % 2) * 6}>
            <img src={src} alt="" width={780} height={1688} loading="lazy" />
            <figcaption>
              <strong>{unidades[i]?.nome}</strong> {secoes[i]}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className={s.casoBase} data-revela="grupo">
        <div>
          <h4>{t('projetos.diretorio.unidadesTitulo')}</h4>
          <ul className={s.unidades}>
            {unidades.map((u, i) => (
              <li key={u.nome}>
                <span>
                  <strong>{u.nome}</strong>
                  <small>{u.detalhe}</small>
                </span>
                <span className="status" data-s={diretorio.unidades[i]}>
                  {t(`projetos.status.${diretorio.unidades[i]}`)}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>{t('projetos.diretorio.entregasTitulo')}</h4>
          <ul className={s.entregas}>
            {t('projetos.diretorio.entregas', { returnObjects: true }).map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
          <ul className="tags">
            {diretorio.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <div className={s.privadoCaso}>
            <Privado />
          </div>
        </div>
        <div className={s.concierge}>
          <h4>{t('projetos.diretorio.concierge.nome')}</h4>
          <span className="status" data-s={diretorio.concierge.status}>
            {t(`projetos.status.${diretorio.concierge.status}`)}
          </span>
          <p>{t('projetos.diretorio.concierge.resumo')}</p>
          <div className={s.links}>
            <a href={diretorio.concierge.demo} target="_blank" rel="noreferrer">
              {t('projetos.verOnline')} <Seta fora />
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

// projetos sem repositório público: um selo explica que o código é privado
export function Privado() {
  const { t } = useTranslation()
  return (
    <span className={s.privado}>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <rect x="3" y="7" width="10" height="7" rx="1.6" />
        <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
      </svg>
      {t('projetos.privado')}
    </span>
  )
}

function Links({ p }: { p: Projeto }) {
  const { t } = useTranslation()
  return (
    <div className={s.links}>
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noreferrer">
          {t('projetos.verOnline')} <Seta fora />
        </a>
      )}
      {p.repo ? (
        <a href={p.repo} target="_blank" rel="noreferrer">
          {t('projetos.codigo')} <Seta fora />
        </a>
      ) : (
        <Privado />
      )}
    </div>
  )
}

// a captura vira link para a demo, com o selo "Ver online" e o cursor "Ver"
function Imagem({
  p,
  nome,
  largura,
  altura,
  miniatura = false,
}: {
  p: Projeto
  nome: string
  largura: number
  altura: number
  miniatura?: boolean
}) {
  const { t } = useTranslation()
  const img = <img src={p.imagem} alt={t('projetos.captura', { nome })} width={largura} height={altura} loading="lazy" />
  if (!p.demo) return img
  return (
    <a
      className={miniatura ? s.miniatura : undefined}
      href={p.demo}
      target="_blank"
      rel="noreferrer"
      aria-label={`${t('projetos.verOnline')}: ${nome}`}
      data-cursor="ver"
    >
      {img}
      <span className={s.selo} aria-hidden="true">
        {t('projetos.verOnline')} <Seta fora />
      </span>
    </a>
  )
}

function Cartao({ p }: { p: Projeto }) {
  const { t } = useTranslation()
  const nome = t(`projetos.itens.${p.id}.nome`)
  return (
    <article className={s.cartao} data-cartao>
      <div className={s.cartaoCorpo} data-corpo>
        <div className={s.quadro}>
          <Imagem p={p} nome={nome} largura={1280} altura={800} />
        </div>
        <div className={s.cartaoTexto}>
          <span className="status" data-s={p.status}>
            {t(`projetos.status.${p.status}`)}
          </span>
          <h3>{nome}</h3>
          <p className={s.gancho}>{t(`projetos.itens.${p.id}.gancho`)}</p>
          <p>{t(`projetos.itens.${p.id}.resumo`)}</p>
          <ul className="tags">
            {p.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <Links p={p} />
        </div>
        <div className={s.veu} data-veu aria-hidden="true" />
      </div>
    </article>
  )
}

export default function Projects() {
  const { t } = useTranslation()
  const pilha = useRef<HTMLDivElement>(null)

  // os cartões ficam presos no topo e o próximo sobe por cima; o de trás encolhe e escurece
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(`${MOVIMENTO} and ${LARGO}`, () => {
        const cartoes = gsap.utils.toArray<HTMLElement>('[data-cartao]')
        const passo = 22
        const topo = (i: number) => alturaTopo() + 28 + i * passo
        // só prende o cartão que cabe inteiro na tela; os outros rolam normalmente
        const cabe = () => cartoes.every((c, i) => c.offsetHeight <= innerHeight - topo(i) - 16)
        const ultimo = cartoes[cartoes.length - 1]

        cartoes.forEach((c, i) => {
          if (i === cartoes.length - 1) return
          ScrollTrigger.create({
            trigger: c,
            start: () => `top ${topo(i)}px`,
            endTrigger: ultimo,
            end: () => (cabe() ? `top ${topo(cartoes.length - 1)}px` : `top ${topo(i)}px`),
            pin: true,
            pinSpacing: false,
            invalidateOnRefresh: true,
          })
          const cobrir = {
            trigger: cartoes[i + 1],
            start: 'top bottom',
            end: () => `top ${topo(i + 1)}px`,
            scrub: true,
            invalidateOnRefresh: true,
          }
          gsap.to(c.querySelector('[data-corpo]'), { scale: 0.9, ease: 'none', scrollTrigger: cobrir })
          gsap.to(c.querySelector('[data-veu]'), { opacity: 0.6, ease: 'none', scrollTrigger: cobrir })
        })

        // cada cartão entra subindo e girando um pouco
        cartoes.forEach((c) => {
          gsap.from(c.querySelector('[data-corpo]'), {
            yPercent: 14,
            rotationX: -12,
            transformPerspective: 1400,
            transformOrigin: '50% 100%',
            duration: 1.3,
            ease: 'expo.out',
            scrollTrigger: { trigger: c, start: 'top 92%', once: true },
          })
        })
      })
      return () => mm.revert()
    },
    { scope: pilha },
  )

  return (
    <section id="projetos" className="secao">
      <Titulo className="titulo" texto={t('projetos.titulo')} />
      <p className="lead" data-revela="subir">
        {t('projetos.lead')}
      </p>

      {BASICO ? <LignoBasico /> : <Ligno />}
      <Diretorio />

      <div className={s.pilha} ref={pilha}>
        {projetos.map((p) => (
          <Cartao key={p.id} p={p} />
        ))}
      </div>

      {outrosProjetos.length > 0 && (
        <>
          <h3 className={s.outrosTitulo} data-revela="subir">
            {t('projetos.outros')}
          </h3>
          <div className={s.outros} data-revela="grupo">
            {outrosProjetos.map((p) => {
              const nome = t(`projetos.itens.${p.id}.nome`)
              return (
                <article key={p.id} className={s.outro}>
                  <Imagem p={p} nome={nome} largura={800} altura={500} miniatura />
                  <div>
                    <span className="status" data-s={p.status}>
                      {t(`projetos.status.${p.status}`)}
                    </span>
                    <h4>{nome}</h4>
                    <p className={s.gancho}>{t(`projetos.itens.${p.id}.gancho`)}</p>
                    <p>{t(`projetos.itens.${p.id}.resumo`)}</p>
                    <Links p={p} />
                  </div>
                </article>
              )
            })}
          </div>
        </>
      )}
    </section>
  )
}

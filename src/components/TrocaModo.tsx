import { useTranslation } from 'react-i18next'
import { BASICO } from '../movimento'
import Seta from './Seta'
import s from './TrocaModo.module.css'

/* Link para a outra versão do portfólio: da ousada para a direta (?modo=basic) e de volta.
   Fica no topo, logo abaixo das ações, e no rodapé. */
export default function TrocaModo({ compacto = false, topo = false }: { compacto?: boolean; topo?: boolean }) {
  const { t } = useTranslation()
  const href = BASICO ? '/' : '/?modo=basic'
  const curto = t(BASICO ? 'modo.paraOusado.curto' : 'modo.paraBasico.curto')
  const icone = BASICO ? (
    // brilho: a versão completa, com animações
    <svg viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 1.5c.4 3.9 2.2 5.8 6.1 6.2-3.9.5-5.7 2.3-6.1 6.2-.4-3.9-2.2-5.7-6.1-6.2C7.8 7.3 9.6 5.4 10 1.5Z" />
      <path d="M16 12.5c.2 1.6.9 2.4 2.5 2.6-1.6.2-2.3.9-2.5 2.5-.2-1.6-1-2.3-2.5-2.5 1.5-.2 2.3-1 2.5-2.6Z" />
    </svg>
  ) : (
    // raio: a versão direta, mais rápida de ler
    <svg viewBox="0 0 20 20" fill="currentColor">
      <path d="M11.3 1.5 3.8 11.2h5l-1.1 7.3 7.5-9.7h-5l1.1-7.3Z" />
    </svg>
  )

  // no topo fixo: sempre à vista, só o ícone e um rótulo curto
  if (topo)
    return (
      <a className={s.topo} href={href} title={curto} aria-label={curto} data-modo-alvo={BASICO ? 'ousado' : 'basic'}>
        <span className={s.icone} aria-hidden="true">
          {icone}
        </span>
        <span className={s.rotuloTopo}>{curto}</span>
      </a>
    )

  return (
    <a className={`${s.troca} ${compacto ? s.compacto : ''}`} href={href} data-modo-alvo={BASICO ? 'ousado' : 'basic'}>
      <span className={s.icone} aria-hidden="true">
        {icone}
      </span>
      <span>
        {t(BASICO ? 'modo.paraOusado.pergunta' : 'modo.paraBasico.pergunta')}{' '}
        <strong>{t(BASICO ? 'modo.paraOusado.acao' : 'modo.paraBasico.acao')}</strong>
      </span>
      <Seta />
    </a>
  )
}

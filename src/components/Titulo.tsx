import { Fragment, type CSSProperties, type ElementType } from 'react'

type Props = { texto: string; como?: ElementType; className?: string; id?: string; letras?: boolean }

// título que entra palavra por palavra (ou letra por letra), subindo de trás de uma máscara
export default function Titulo({ texto, como: Tag = 'h2', className, id, letras = false }: Props) {
  const palavras = texto.split(' ')
  return (
    <Tag className={className} id={id} data-revela="titulo" aria-label={letras ? texto : undefined}>
      {palavras.map((p, i) => (
        // a chave inclui o texto: no outro idioma as palavras nascem de novo, já visíveis
        <Fragment key={`${texto}-${i}`}>
          {i > 0 && ' '}
          <span className="palavra" aria-hidden={letras || undefined}>
            {letras ? (
              <span className="letras">
                {[...p].map((c, j) => (
                  <span key={j} className="letra">
                    {c}
                  </span>
                ))}
              </span>
            ) : (
              <span style={{ '--i': i } as CSSProperties}>{p}</span>
            )}
          </span>
        </Fragment>
      ))}
    </Tag>
  )
}

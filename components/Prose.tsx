import { Fragment } from 'react'
import { type Block, parseInline } from '@/lib/md'

// Renders an article's blocks. No hooks, so it works on the article page (server)
// and inside the terminal (client).

export function Inline({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((x, i) => {
        switch (x.t) {
          case 'b':
            return <strong key={i}>{x.text}</strong>
          case 'i':
            return <em key={i}>{x.text}</em>
          case 'code':
            return <code key={i}>{x.text}</code>
          case 'link':
            return (
              <a key={i} href={x.href} target='_blank' rel='noopener noreferrer'>
                {x.text}
              </a>
            )
          default:
            return <Fragment key={i}>{x.text}</Fragment>
        }
      })}
    </>
  )
}

export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className='prose'>
      {blocks.map((b, i) => {
        switch (b.t) {
          case 'h2':
            return (
              <h2 key={i} id={b.id}>
                <span className='hash' aria-hidden>
                  ##{' '}
                </span>
                <Inline text={b.text} />
              </h2>
            )
          case 'h3':
            return (
              <h3 key={i} id={b.id}>
                <Inline text={b.text} />
              </h3>
            )
          case 'p':
            return (
              <p key={i}>
                <Inline text={b.text} />
              </p>
            )
          case 'quote':
            return (
              <blockquote key={i}>
                <Inline text={b.text} />
              </blockquote>
            )
          case 'ul':
          case 'ol': {
            const List = b.t
            return (
              <List key={i}>
                {b.items.map((item, j) => (
                  <li key={j}>
                    <Inline text={item} />
                  </li>
                ))}
              </List>
            )
          }
          case 'figure':
            return (
              <figure key={i}>
                <pre aria-label={b.caption || 'illustration'}>{b.art}</pre>
                {b.caption && (
                  <figcaption>
                    <Inline text={b.caption} />
                  </figcaption>
                )}
              </figure>
            )
          case 'code':
            return (
              <pre key={i} className='code'>
                {b.code}
              </pre>
            )
          case 'hr':
            return <hr key={i} />
        }
      })}
    </div>
  )
}

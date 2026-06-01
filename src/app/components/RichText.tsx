import { Fragment, type ReactNode } from 'react'

// Minimal inline-markdown renderer for the instructional copy.
// Supports **bold** and *italic* exactly as written in the locale JSON,
// so the EN source can be stored verbatim (markers and all) and translations
// keep the same emphasis. No other markdown is interpreted.
const TOKEN = /\*\*([^*]+)\*\*|\*([^*]+)\*/g

export default function RichText({ text }: { text: string }): ReactNode {
  const out: ReactNode[] = []
  let last = 0
  let key = 0
  let m: RegExpExecArray | null

  TOKEN.lastIndex = 0
  while ((m = TOKEN.exec(text)) !== null) {
    if (m.index > last) out.push(<Fragment key={key++}>{text.slice(last, m.index)}</Fragment>)
    if (m[1] !== undefined) out.push(<strong key={key++}>{m[1]}</strong>)
    else out.push(<em key={key++}>{m[2]}</em>)
    last = TOKEN.lastIndex
  }
  if (last < text.length) out.push(<Fragment key={key++}>{text.slice(last)}</Fragment>)

  return <>{out}</>
}

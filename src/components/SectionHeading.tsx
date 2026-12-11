import type { ReactNode } from 'react'

type Props = { eyebrow: string; title: ReactNode; text?: string; dark?: boolean }

export default function SectionHeading({ eyebrow, title, text, dark = false }: Props) {
  return <div className={`section-heading ${dark ? 'on-dark' : ''}`} data-reveal><p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p><h2>{title}</h2>{text && <p className="section-lede">{text}</p>}</div>
}

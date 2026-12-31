import { useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react'
import { useUser } from '../session.tsx'
import type { Track } from '../api.ts'

/** Shows {漢字|かんじ} with or without its reading, as the student has chosen. [漢字] is underlined and never has a reading. */
export function Jp({ text, always = false }: { text: string; always?: boolean }) {
  const { furigana } = useUser()
  const parts = text.split(/(\{[^}]+\}|\[[^\]]+\])/)
  return (
    <span lang="ja">
      {parts.map((p, i) => {
        if (p.startsWith('[')) return <u key={i}>{p.slice(1, -1)}</u>
        const m = /^\{([^|]+)\|([^}]+)\}$/.exec(p)
        if (!m) return p
        return furigana || always ? <ruby key={i}>{m[1]}<rp>(</rp><rt>{m[2]}</rt><rp>)</rp></ruby> : m[1]
      })}
    </span>
  )
}
export const plain = (s: string) => s.replace(/\{([^|}]+)\|[^}]+\}/g, '$1')

export function Tile({ text, track, soft, large }: { text: string; track?: Track; soft?: boolean; large?: boolean }) {
  return (
    <span data-track={track} aria-hidden="true">
      <span lang="ja" className={`nx-tile${soft ? ' nx-tile--soft' : ''}${large ? ' nx-tile--lg' : ''}`} data-len={[...text].length}>{text}</span>
    </span>
  )
}

export const LevelBadge = ({ level }: { level: 1 | 2 }) => <span className={`nx-badge nx-badge--ssw${level}`}>SSW {level}</span>

export function Progress({ done, total, label, review }: { done: number; total: number; label: string; review?: boolean }) {
  const pct = total ? Math.round((100 * done) / total) : 0
  return (
    <div className="nx-progress">
      <div className="nx-progress__text"><span>{label}</span><b>{done} of {total}</b></div>
      <div className={`nx-bar${review ? ' nx-bar--review' : ''}`}><span style={{ width: `${pct}%` }} /></div>
    </div>
  )
}

export function Field({ label, help, error, ...input }: { label: string; help?: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <div className="nx-field">
      <label htmlFor={id}>{label}</label>
      <input {...input} id={id} className="nx-input" aria-invalid={error ? true : undefined} aria-describedby={help || error ? `${id}-h` : undefined} />
      {(error || help) && <p id={`${id}-h`} className={error ? 'nx-field__error' : 'nx-field__help'}>{error ?? help}</p>}
    </div>
  )
}
export function TextArea({ label, help, ...input }: { label: string; help?: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  return (
    <div className="nx-field">
      <label htmlFor={id}>{label}</label>
      <textarea {...input} id={id} className="nx-input" aria-describedby={help ? `${id}-h` : undefined} />
      {help && <p id={`${id}-h`} className="nx-field__help">{help}</p>}
    </div>
  )
}
export function Select({ label, value, onChange, children, required }: { label: string; value: string; onChange: (v: string) => void; children: ReactNode; required?: boolean }) {
  const id = useId()
  return (
    <div className="nx-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} className="nx-input" value={value} required={required} onChange={(e) => onChange(e.target.value)}>{children}</select>
    </div>
  )
}

export const ErrorText = ({ children }: { children?: ReactNode }) => (children ? <p role="alert" className="nx-field__error">{children}</p> : null)
export const Notice = ({ children }: { children: ReactNode }) => <div className="nx-notice">{children}</div>

export function Loading({ error, retry }: { error?: string; retry?: () => void }) {
  if (!error) return <p className="nx-muted" role="status">Loading…</p>
  return (
    <div className="nx-stack">
      <ErrorText>{error}</ErrorText>
      {retry && <div><button className="nx-btn nx-btn--outline" onClick={retry}>Try again</button></div>}
    </div>
  )
}

export function PageHead({ title, ja, children }: { title: string; ja?: string; children?: ReactNode }) {
  return (
    <header className="lead">
      <h1>{title}{ja && <span lang="ja" className="nx-muted" style={{ fontSize: 13.5, marginLeft: 9 }}>{ja}</span>}</h1>
      {children && <p className="nx-muted">{children}</p>}
    </header>
  )
}

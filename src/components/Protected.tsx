import { useEffect, type ReactNode } from 'react'
import { useUser } from '../session.tsx'

export const PrintMessage = () => (
  <p className="nx-print-message">Nexora Academy lessons can only be studied online. Printing is turned off.</p>
)

const isTyping = (t: EventTarget | null) => t instanceof HTMLElement && !!t.closest('textarea, input')

/** Study material: no printing, copying or saving, and the student's name across it. */
export function Protected({ children }: { children: ReactNode }) {
  const user = useUser()
  useEffect(() => {
    const block = (e: Event) => { if (!isTyping(e.target)) e.preventDefault() }
    const keys = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && ['p', 's'].includes(e.key.toLowerCase())) { e.preventDefault(); e.stopPropagation() }
    }
    const events = ['copy', 'cut', 'contextmenu', 'dragstart'] as const
    for (const e of events) document.addEventListener(e, block)
    window.addEventListener('keydown', keys, true)
    return () => {
      for (const e of events) document.removeEventListener(e, block)
      window.removeEventListener('keydown', keys, true)
    }
  }, [])
  const mark = `${user.name} · ${user.studentNo}`
  return (
    <div className="nx-protected">
      <div className="nx-protected__mark" aria-hidden="true">{Array.from({ length: 200 }, (_, i) => <span key={i}>{mark}</span>)}</div>
      {children}
    </div>
  )
}

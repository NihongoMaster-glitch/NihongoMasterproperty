import { useEffect, useRef, useState, type FormEvent } from 'react'
import { api, message } from '../api.ts'
import { dayName, formatTime } from '../format.ts'
import { MAX } from '../pages/Profile.tsx'
import { useLoad } from '../useLoad.ts'
import { ErrorText, Loading, Notice } from './ui.tsx'

interface Sent { open: boolean; receipts: { id: number; name: string; at: number; refused: boolean }[] }

/** Upload of a payment receipt. While staff check it, the page looks every 30 seconds whether the book is open. */
export function SendReceipt({ id, onOpen }: { id: string; onOpen?: () => void }) {
  const { data, error, reload } = useLoad<Sent>(`/receipts/${id}`)
  const [state, setState] = useState<{ error?: string; busy?: boolean }>({})
  const picker = useRef<HTMLInputElement>(null)
  const opened = useRef(onOpen)
  useEffect(() => { opened.current = onOpen })
  const waiting = !!data && !data.open && data.receipts.some((r) => !r.refused)
  useEffect(() => { if (data?.open) opened.current?.() }, [data?.open])
  useEffect(() => {
    if (!waiting) return
    const timer = setInterval(() => { if (document.visibilityState === 'visible') reload() }, 30_000)
    return () => clearInterval(timer)
  }, [waiting, reload])
  if (!data) return <Loading error={error} retry={reload} />
  if (data.open) return <Notice><b>This book is open for you.</b> You can study it now.</Notice>
  const send = async (e: FormEvent) => {
    e.preventDefault()
    const file = picker.current?.files?.[0]
    if (!file) return setState({ error: 'Choose your receipt first.' })
    if (file.size > MAX) return setState({ error: 'This file is too big. Use a file of 4 MB or less.' })
    setState({ busy: true })
    try {
      await api(`/receipts/${id}?${new URLSearchParams({ name: file.name })}`, file)
      picker.current!.value = ''
      setState({})
      reload()
    } catch (e) { setState({ error: message(e) }) }
  }
  const remove = async (receipt: number) => {
    try { await api(`/receipts/${receipt}`, undefined, 'DELETE'); setState({}); reload() } catch (e) { setState({ error: message(e) }) }
  }
  return (
    <div className="send-receipt">
      <h3>Send your receipt</h3>
      <div role="status">{waiting && <Notice><b>Your receipt is sent.</b> Staff are checking your payment. Please wait 3 to 5 minutes.</Notice>}</div>
      {data.receipts.length > 0 && <ul className="nx-list to-check">{data.receipts.map((r) => (
        <li key={r.id}><span className={`nx-badge ${r.refused ? 'nx-badge--review' : 'nx-badge--correct'}`}>{r.refused ? 'Not accepted' : 'Sent'}</span>
          <div style={{ overflowWrap: 'anywhere' }}><strong>{r.name}</strong><span className="nx-small nx-muted">{r.refused ? 'Staff could not confirm this receipt. Send a clear one, or ask staff.' : `${dayName(r.at)}, ${formatTime(r.at)}`}</span></div>
          <button type="button" className="nx-btn nx-btn--quiet" aria-label={`Remove ${r.name}`} onClick={() => void remove(r.id)}>Remove</button></li>))}</ul>}
      <form className="nx-stack" onSubmit={(e) => void send(e)}>
        <div className="nx-field"><label htmlFor="receipt">{waiting ? 'Send another receipt' : 'Your GCash or bank receipt'}</label>
          <input id="receipt" ref={picker} type="file" className="nx-input" accept=".pdf,.jpg,.jpeg,.png" aria-describedby="receipt-help" onChange={() => setState({})} />
          <p id="receipt-help" className="nx-small nx-muted">A screenshot, photo or PDF, up to 4 MB. Show the amount, date and reference number.</p></div>
        <ErrorText>{state.error}</ErrorText>
        <div><button className={`nx-btn ${waiting ? 'nx-btn--outline' : ''}`} disabled={state.busy}>{state.busy ? 'Sending' : 'Send receipt'}</button></div>
      </form>
    </div>
  )
}

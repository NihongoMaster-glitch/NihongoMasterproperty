import { useState, type FormEvent } from 'react'
import { api, message, type Entry, type ModuleInfo, type OfficialExam, type Price, type Profile, type Purchase, type StudentFile } from '../../api.ts'
import { PAY_STATUS, PurchaseTable } from '../../components/Purchases.tsx'
import { ErrorText, Field, Loading, Select } from '../../components/ui.tsx'
import { formatDate, formatDay, formatTime, money, today } from '../../format.ts'
import { useLoad } from '../../useLoad.ts'
import { ExamBadge } from '../Examination.tsx'
import { FileList, LEVEL_NAMES } from '../Profile.tsx'

const METHODS = ['Cash', 'Bank transfer', 'GCash', 'Maya', 'PayPay', 'Credit or debit card', 'Convenience store', 'Other']
export const CURRENCIES = ['PHP', 'JPY', 'USD', 'IDR', 'VND', 'NPR', 'MMK']
const entry = (e: Entry) => [e.title, e.place, e.years].filter(Boolean).join(', ')

/** Profile, files, exams and payments of one student, for staff. */
export function StudentRecords({ id, waitingFor, open, modules, onModule }: { id: number; waitingFor?: string; open: string[]; modules: ModuleInfo[]; onModule: (id: string) => void }) {
  const { data, error, reload } = useLoad<{ profile: Profile; documents: StudentFile[]; purchases: Purchase[]; exams: OfficialExam[] }>(`/staff/students/${id}/records`)
  const prices = useLoad<Price[]>('/staff/prices')
  if (!data || !prices.data) return <Loading error={error ?? prices.error} retry={() => { reload(); prices.reload() }} />
  const p = data.profile
  const receipts = data.documents.filter((f) => f.kind === 'receipt'), own = data.documents.filter((f) => f.kind !== 'receipt')
  const rows: [string, string | string[]][] = [
    ['Name in Japanese', p.nameJa], ['Date of birth', p.birthDate && formatDay(p.birthDate)], ['Nationality', p.nationality], ['Phone', p.phone], ['Other contact', p.messenger], ['Address', p.address],
    ['Nihongo level', p.updatedAt ? LEVEL_NAMES[p.level] : ''], ['Goal', p.goal], ['Education', p.education.map(entry)], ['Work experience', p.work.map(entry)], ['Other information', p.other],
  ]
  const filled = rows.filter(([, v]) => v.length)
  return (
    <>
      <Payments id={id} receipts={receipts} open={open} waitingFor={waitingFor} prices={prices.data} rows={data.purchases} modules={modules} reload={(opened) => { reload(); if (opened) onModule(opened) }} />
      <div className="grid-2">
        <section className="nx-card nx-stack"><h2>Profile</h2>
          {filled.length ? <dl className="profile-facts">{filled.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{Array.isArray(v) ? v.map((x, i) => <div key={i}>{x}</div>) : v}</dd></div>)}</dl> : <p className="nx-muted">The student has not filled it in yet.</p>}
        </section>
        <section className="nx-card nx-stack"><h2>Files</h2>
          {own.length ? <FileList files={own} path={`/staff/students/${id}/documents`} /> : <p className="nx-muted">No files yet.</p>}
          <h2 style={{ marginTop: 8 }}>Official exams</h2>
          {data.exams.length ? <ul className="nx-list">{data.exams.map((x) => <li key={x.id}><ExamBadge status={x.status} /><div><strong>{x.name}</strong><span className="nx-small nx-muted">{formatDay(x.date)}{x.score && `, score ${x.score}`}</span></div><span /></li>)}</ul> : <p className="nx-muted">None added yet.</p>}
        </section>
      </div>
    </>
  )
}

function Payments({ id, receipts, open, waitingFor, prices, rows, modules, reload }: { id: number; receipts: StudentFile[]; open: string[]; waitingFor?: string; prices: Price[]; rows: Purchase[]; modules: ModuleInfo[]; reload: (opened: string | null) => void }) {
  const empty = { item: '', moduleId: '', amount: '', currency: 'PHP', paidOn: today(), method: 'GCash', account: '', reference: '', status: 'paid' }
  const choose = (from: typeof empty, moduleId: string) => {
    const m = modules.find((x) => x.id === moduleId), price = prices.find((x) => x.moduleId === moduleId)
    return { ...from, moduleId, item: m ? `SSW ${m.level} ${m.name}` : from.item, ...(price && { amount: String(price.amount), currency: price.currency }) }
  }
  const [f, setF] = useState(() => (waitingFor ? choose(empty, waitingFor) : empty))
  const [state, setState] = useState<{ note?: string; error?: string }>({})
  const act = async (run: () => Promise<unknown>, opened: string | null, note: string) => {
    setState({})
    try { await run(); setState({ note }); reload(opened); return true } catch (e) { setState({ error: message(e) }); return false }
  }
  const add = async (e: FormEvent) => {
    e.preventDefault()
    if (await act(() => api(`/staff/students/${id}/purchases`, f), f.status === 'paid' ? f.moduleId || null : null, 'Payment added.')) setF({ ...empty, currency: f.currency, method: f.method })
  }
  return (
    <section className="nx-card nx-stack">
      <h2>Payments</h2>
      {receipts.length > 0 && <ul className="receipts">{receipts.map((r) => {
        const m = modules.find((x) => x.id === r.moduleId), path = `/api/staff/students/${id}/documents/${r.id}`
        return (
          <li key={r.id}>
            {r.type.startsWith('image/') && <a href={path} download aria-label={`Download ${r.name}`}><img src={path} alt={`Receipt ${r.name}`} onError={(e) => { e.currentTarget.parentElement!.hidden = true }} /></a>}
            <div><strong>Receipt for {m ? `SSW ${m.level} ${m.name}` : 'a book'}</strong><span className="nx-small nx-muted">{r.name}, sent {formatDate(r.at)}, {formatTime(r.at)}</span>
              <div className="nx-row"><a href={path} download aria-label={`Download receipt ${r.name}`}>Download</a>
                {r.state === 'used' || open.includes(r.moduleId!) ? <span className="nx-badge nx-badge--correct">Payment confirmed</span> : r.state === 'refused' ? <><span className="nx-badge nx-badge--review">Not accepted</span><button type="button" className="nx-btn nx-btn--quiet" onClick={() => void act(() => api(`/staff/students/${id}/receipts/${r.id}`, { refused: false }), null, 'The receipt is back in the list to check.')}>Check it again</button></>
                  : <button type="button" className="nx-btn nx-btn--quiet" onClick={() => void act(() => api(`/staff/students/${id}/receipts/${r.id}`, { refused: true }), null, 'The student is asked to send a new receipt.')}>Do not accept</button>}</div></div>
          </li>)
      })}</ul>}
      {rows.length ? <PurchaseTable rows={rows} action={(p) => (
        <div className="nx-row" style={{ flexWrap: 'nowrap' }}>
          <select className="nx-input" style={{ width: 'auto' }} aria-label={`Status of ${p.item}`} value={p.status} onChange={(e) => void act(() => api(`/staff/purchases/${p.id}`, { status: e.target.value }), e.target.value === 'paid' ? p.moduleId : null, 'Status changed.')}>{Object.entries(PAY_STATUS).map(([k, [, n]]) => <option key={k} value={k}>{n}</option>)}</select>
          <button className="nx-btn nx-btn--quiet" aria-label={`Delete payment for ${p.item}`} onClick={() => { if (confirm(`Delete the payment of ${money(p.amount, p.currency)} for ${p.item}? The student will not see it any more.`)) void act(() => api(`/staff/purchases/${p.id}`, undefined, 'DELETE'), null, 'Payment deleted.') }}>Delete</button>
        </div>)} /> : <p className="nx-muted">No payments recorded yet.</p>}
      <p role="status">{state.note}</p>
      <details className="add-payment" open={waitingFor ? true : undefined}><summary>Add a payment</summary>
        <form className="nx-stack" onSubmit={(e) => void add(e)}>
          <div className="grid-3">
            <Select label="Module (optional)" value={f.moduleId} onChange={(moduleId) => setF(choose(f, moduleId))}><option value="">No module</option>{modules.map((m) => <option key={m.id} value={m.id}>SSW {m.level} {m.name}</option>)}</Select>
            <Field label="What was bought" required maxLength={160} value={f.item} onChange={(e) => setF({ ...f, item: e.target.value })} />
            <Field label="Amount" required inputMode="decimal" value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value.replace(/[,\s]/g, '') })} />
            <Select label="Currency" value={f.currency} onChange={(currency) => setF({ ...f, currency })}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</Select>
            <Field label="Date" type="date" required value={f.paidOn} onChange={(e) => setF({ ...f, paidOn: e.target.value })} />
            <Select label="Paid with" value={f.method} onChange={(method) => setF({ ...f, method })}>{METHODS.map((c) => <option key={c}>{c}</option>)}</Select>
            <Field label="Payment account (optional)" maxLength={80} placeholder="BDO, ends in 1234" value={f.account} onChange={(e) => setF({ ...f, account: e.target.value })} help="Last 4 digits only. Never a full card or account number." />
            <Field label="Receipt number (optional)" maxLength={60} value={f.reference} onChange={(e) => setF({ ...f, reference: e.target.value })} />
            <Select label="Status" value={f.status} onChange={(status) => setF({ ...f, status })}>{Object.entries(PAY_STATUS).map(([k, [, n]]) => <option key={k} value={k}>{n}</option>)}</Select>
          </div>
          <p className="nx-small nx-muted">Choose Paid only after you see the money in your GCash or bank account. The book then opens for the student, and a waiting account is accepted. A refund does not close it, so change that under Account and modules.</p>
          <ErrorText>{state.error}</ErrorText>
          <div><button className="nx-btn">Add payment</button></div>
        </form>
      </details>
    </section>
  )
}

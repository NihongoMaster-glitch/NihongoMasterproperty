import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { api, message, type ModuleInfo, type PayDetail, type Price } from '../../api.ts'
import { ErrorText, Field, Loading, Notice, PageHead, Select } from '../../components/ui.tsx'
import { formatDate, formatTime, plural } from '../../format.ts'
import { useLoad } from '../../useLoad.ts'
import { CURRENCIES } from './Records.tsx'

export function StaffPrices() {
  const options = useLoad<{ modules: ModuleInfo[] }>('/staff/options')
  const prices = useLoad<Price[]>('/staff/prices')
  if (!options.data || !prices.data) return <Loading error={options.error ?? prices.error} retry={() => { options.reload(); prices.reload() }} />
  const missing = options.data.modules.length - prices.data.length
  return (
    <>
      <PageHead title="Books and prices">{missing > 0 ? `${plural(missing, 'book')} without a price.` : 'Every book has a price.'}</PageHead>
      <PayDetails />
      <div className="lead"><h2>Prices</h2><p className="nx-muted">Everyone can see these prices, also before they sign up.</p></div>
      <ul className="prices">{options.data.modules.map((m) => <PriceForm key={m.id} m={m} price={prices.data!.find((p) => p.moduleId === m.id)} reload={prices.reload} />)}</ul>
    </>
  )
}

type Saved = PayDetail & { changedBy: string; changedAt: number }

function PayDetails() {
  const { data, error, reload } = useLoad<Saved[]>('/staff/pay-details')
  if (!data) return <Loading error={error} retry={reload} />
  return <PayDetailsForm saved={data} reload={reload} />
}

function PayDetailsForm({ saved, reload }: { saved: Saved[]; reload: () => void }) {
  const start = (method: string) => { const d = saved.find((x) => x.method === method); return { bank: d?.bank ?? '', name: d?.name ?? '', number: d?.number ?? '' } }
  const [gcash, setGcash] = useState(() => start('GCash'))
  const [bank, setBank] = useState(() => start('Bank transfer'))
  const [password, setPassword] = useState('')
  const [state, setState] = useState<{ note?: string; error?: string; busy?: boolean }>({})
  const save = async (e: FormEvent) => {
    e.preventDefault()
    setState({ busy: true })
    try {
      await api('/staff/pay-details', { gcash, bank, password })
      setPassword('')
      setState({ note: gcash.number || bank.number ? 'Saved. Students see these details now.' : 'Saved. Students see no payment details.' })
      reload()
    } catch (e) { setState({ error: message(e) }) }
  }
  return (
    <form className="nx-card nx-stack" aria-label="Payment details" onSubmit={(e) => void save(e)}>
      <h2>Payment details</h2>
      <p>Students see these after they sign up. They are not on the public pages. Leave a number empty if you do not use that way to pay.</p>
      {!saved.length && <Notice><b>Students cannot see where to pay yet.</b> Add your GCash or bank details here.</Notice>}
      <fieldset className="pay-way"><legend>GCash</legend>
        <Field label="GCash number" inputMode="tel" autoComplete="off" maxLength={20} placeholder="09XX XXX XXXX" value={gcash.number} onChange={(e) => { setGcash({ ...gcash, number: e.target.value }); setState({}) }} />
        <Field label="GCash account name" autoComplete="off" maxLength={100} value={gcash.name} onChange={(e) => { setGcash({ ...gcash, name: e.target.value }); setState({}) }} />
      </fieldset>
      <fieldset className="pay-way"><legend>Bank transfer</legend>
        <Field label="Bank name" autoComplete="off" maxLength={100} value={bank.bank} onChange={(e) => { setBank({ ...bank, bank: e.target.value }); setState({}) }} />
        <Field label="Bank account number" inputMode="numeric" autoComplete="off" maxLength={30} value={bank.number} onChange={(e) => { setBank({ ...bank, number: e.target.value }); setState({}) }} />
        <Field label="Bank account name" autoComplete="off" maxLength={100} value={bank.name} onChange={(e) => { setBank({ ...bank, name: e.target.value }); setState({}) }} />
      </fieldset>
      <div style={{ maxWidth: 336 }}><Field label="Your password" type="password" autoComplete="current-password" required value={password} onChange={(e) => { setPassword(e.target.value); setState({}) }} help="Your sign-in password for this site. Never type a GCash PIN or bank password here." /></div>
      <ErrorText>{state.error}</ErrorText>
      <div className="nx-row"><button className="nx-btn" disabled={state.busy}>Save payment details</button><span role="status">{state.note}</span></div>
      {saved[0] && <p className="nx-small nx-muted">Last changed by {saved[0].changedBy}, {formatDate(saved[0].changedAt)}, {formatTime(saved[0].changedAt)}. Check the numbers with a small test payment.</p>}
    </form>
  )
}

function PriceForm({ m, price, reload }: { m: ModuleInfo; price?: Price; reload: () => void }) {
  const [f, setF] = useState({ amount: price ? String(price.amount) : '', currency: price?.currency ?? 'PHP', note: price?.note ?? '' })
  const [state, setState] = useState<{ note?: string; error?: string }>({})
  const set = (part: Partial<typeof f>) => { setF({ ...f, ...part }); setState({}) }
  const name = `SSW ${m.level} ${m.name}`
  const save = async (e: FormEvent) => {
    e.preventDefault()
    try { await api(`/staff/prices/${m.id}`, f); setState({ note: f.amount ? 'Saved' : 'No price shown' }); reload() } catch (e) { setState({ error: message(e) }) }
  }
  return (
    <li><form className="nx-card price" aria-label={name} onSubmit={(e) => void save(e)}>
      <div><strong>{name}</strong><Link to={`/books/${m.id}`} aria-label={`See the ${name} book`}>See book</Link></div>
      <Field label="Price" inputMode="decimal" value={f.amount} onChange={(e) => set({ amount: e.target.value.replace(/[,\s]/g, '') })} />
      <Select label="Currency" value={f.currency} onChange={(currency) => set({ currency })}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</Select>
      <Field label="Information (optional)" maxLength={120} placeholder="One payment, 6 months" value={f.note} onChange={(e) => set({ note: e.target.value })} />
      <div className="price__save"><button className="nx-btn">Save</button><span role="status">{state.note}</span><ErrorText>{state.error}</ErrorText></div>
    </form></li>
  )
}

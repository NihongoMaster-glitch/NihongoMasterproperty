import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { api, message, type ModuleInfo, type Price } from '../../api.ts'
import { ErrorText, Field, Loading, PageHead, Select } from '../../components/ui.tsx'
import { plural } from '../../format.ts'
import { useLoad } from '../../useLoad.ts'
import { CURRENCIES } from './Records.tsx'

export function StaffPrices() {
  const options = useLoad<{ modules: ModuleInfo[] }>('/staff/options')
  const prices = useLoad<Price[]>('/staff/prices')
  if (!options.data || !prices.data) return <Loading error={options.error ?? prices.error} retry={() => { options.reload(); prices.reload() }} />
  const missing = options.data.modules.length - prices.data.length
  return (
    <>
      <PageHead title="Books and prices">Everyone can see these prices on the first page. {missing > 0 ? `${plural(missing, 'book')} without a price.` : 'Every book has a price.'}</PageHead>
      <ul className="prices">{options.data.modules.map((m) => <PriceForm key={m.id} m={m} price={prices.data!.find((p) => p.moduleId === m.id)} reload={prices.reload} />)}</ul>
    </>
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

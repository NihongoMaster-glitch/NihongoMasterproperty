import { useRef, useState, type FormEvent } from 'react'
import { api, message, type DocumentKind, type Entry, type Profile, type StudentFile } from '../api.ts'
import { ErrorText, Field, Loading, PageHead, Select, TextArea } from '../components/ui.tsx'
import { fileSize, formatDate, today } from '../format.ts'
import { useSession, useUser } from '../session.tsx'
import { useLoad } from '../useLoad.ts'

export const LEVEL_NAMES: Record<string, string> = {
  none: 'I have not started', kana: 'I am learning hiragana and katakana', N5: 'JLPT N5', N4: 'JLPT N4', 'JFT-Basic A2': 'JFT-Basic A2', N3: 'JLPT N3', N2: 'JLPT N2', N1: 'JLPT N1',
}
export const KIND_NAMES: Record<Exclude<DocumentKind, 'receipt'>, string> = { certificate: 'Certificate', resume: 'Resume', id: 'ID or personal document', other: 'Other' }
export const MAX = 4 * 1024 * 1024

type ProfileData = Profile & { documents: StudentFile[] }

export function ProfilePage() {
  const { data, error, reload } = useLoad<ProfileData>('/profile')
  if (!data) return <Loading error={error} retry={reload} />
  return (
    <>
      <PageHead title="My Profile" ja="プロフィール">Only you and Nexora Academy staff can see this page. Fill in what you want to share.</PageHead>
      <ProfileForm profile={data} />
      <Files files={data.documents} reload={reload} />
    </>
  )
}

function ProfileForm({ profile }: { profile: Profile }) {
  const user = useUser()
  const { setUser } = useSession()
  const [f, setF] = useState({ ...profile, name: user.name })
  const [state, setState] = useState<{ note?: string; error?: string; busy?: boolean }>({})
  const set = (change: Partial<typeof f>) => { setF({ ...f, ...change }); setState({}) }
  const input = (key: 'name' | 'nameJa' | 'phone' | 'messenger' | 'address' | 'birthDate' | 'nationality') => ({ value: f[key], onChange: (e: { target: { value: string } }) => set({ [key]: e.target.value }) })
  const save = async (e: FormEvent) => {
    e.preventDefault()
    setState({ busy: true })
    try {
      const { name } = await api<{ name: string }>('/profile', f)
      setUser({ ...user, name })
      setState({ note: 'Your profile is saved.' })
    } catch (e) { setState({ error: message(e) }) }
  }
  return (
    <form className="profile" onSubmit={(e) => void save(e)}>
      <section className="nx-card nx-stack">
        <h2>About me</h2>
        <div className="grid-2">
          <Field label="Full name" required maxLength={100} autoComplete="name" {...input('name')} />
          <Field label="Name in Japanese (katakana)" maxLength={100} lang="ja" {...input('nameJa')} />
          <Field label="Date of birth" type="date" max={today()} autoComplete="bday" {...input('birthDate')} />
          <Field label="Nationality" maxLength={60} {...input('nationality')} />
        </div>
      </section>
      <section className="nx-card nx-stack">
        <h2>Contact</h2>
        <div className="grid-2">
          <Field label="Phone" type="tel" maxLength={40} autoComplete="tel" {...input('phone')} />
          <Field label="LINE, WhatsApp or Messenger" maxLength={120} {...input('messenger')} />
          <Field label="Email" value={user.email} readOnly help="To change your email, ask Nexora Academy staff." />
          <Field label="Address" maxLength={300} autoComplete="street-address" {...input('address')} />
        </div>
      </section>
      <section className="nx-card nx-stack">
        <h2>Goal and Nihongo level</h2>
        <Select label="My Nihongo level now" value={f.level} onChange={(level) => set({ level })}>{Object.entries(LEVEL_NAMES).map(([id, name]) => <option key={id} value={id}>{name}</option>)}</Select>
        <TextArea label="My goal" rows={3} maxLength={600} value={f.goal} onChange={(e) => set({ goal: e.target.value })} help="For example: pass the nursing care exam by June and work in Osaka." />
      </section>
      <Entries title="Education" labels={['Course or degree', 'School']} add="Add a school" value={f.education} onChange={(education) => set({ education })} />
      <Entries title="Work experience" labels={['Job', 'Company']} add="Add a job" value={f.work} onChange={(work) => set({ work })} />
      <section className="nx-card nx-stack">
        <h2>Other information</h2>
        <TextArea label="Anything else we should know" rows={3} maxLength={1000} value={f.other} onChange={(e) => set({ other: e.target.value })} help="For example: licenses, other languages or an emergency contact." />
      </section>
      <div className="profile__save"><button className="nx-btn" disabled={state.busy}>Save my profile</button><span role="status">{state.note}</span><ErrorText>{state.error}</ErrorText></div>
    </form>
  )
}

function Entries({ title, labels, add, value, onChange }: { title: string; labels: [string, string]; add: string; value: Entry[]; onChange: (v: Entry[]) => void }) {
  const change = (i: number, part: Partial<Entry>) => onChange(value.map((e, n) => (n === i ? { ...e, ...part } : e)))
  return (
    <section className="nx-card nx-stack">
      <h2>{title}</h2>
      {value.map((e, i) => (
        <fieldset key={i} className="entry">
          <legend className="nx-sr">{title} {i + 1}</legend>
          <Field label={labels[0]} maxLength={160} value={e.title} onChange={(x) => change(i, { title: x.target.value })} />
          <Field label={labels[1]} maxLength={160} value={e.place} onChange={(x) => change(i, { place: x.target.value })} />
          <Field label="Years" maxLength={60} placeholder="2019 to 2023" value={e.years} onChange={(x) => change(i, { years: x.target.value })} />
          <button type="button" className="nx-btn nx-btn--quiet" aria-label={`Remove ${e.title || `${title} ${i + 1}`}`} onClick={() => onChange(value.filter((_, n) => n !== i))}>Remove</button>
        </fieldset>))}
      {value.length < 12 && <div><button type="button" className="nx-btn nx-btn--outline" onClick={() => onChange([...value, { title: '', place: '', years: '' }])}>{add}</button></div>}
    </section>
  )
}

export function FileList({ files, path, remove }: { files: StudentFile[]; path: string; remove?: (f: StudentFile) => void }) {
  return (
    <ul className="nx-list">{files.map((f) => (
      <li key={f.id}><span className="nx-badge">{f.kind === 'receipt' ? 'Receipt' : KIND_NAMES[f.kind]}</span><div style={{ overflowWrap: 'anywhere' }}><strong>{f.name}</strong><span className="nx-small nx-muted">{fileSize(f.size)}, added {formatDate(f.at)}</span></div>
        <div className="nx-row"><a href={`/api${path}/${f.id}`} download aria-label={`Download ${f.name}`}>Download</a>{remove && <button type="button" className="nx-btn nx-btn--quiet" onClick={() => remove(f)} aria-label={`Remove ${f.name}`}>Remove</button>}</div></li>))}</ul>
  )
}

function Files({ files, reload }: { files: StudentFile[]; reload: () => void }) {
  const [kind, setKind] = useState<keyof typeof KIND_NAMES>('certificate')
  const [state, setState] = useState<{ note?: string; error?: string; busy?: boolean }>({})
  const picker = useRef<HTMLInputElement>(null)
  const send = async (e: FormEvent) => {
    e.preventDefault()
    const file = picker.current?.files?.[0]
    if (!file) return setState({ error: 'Choose a file first.' })
    if (file.size > MAX) return setState({ error: 'This file is too big. Use a file of 4 MB or less.' })
    setState({ busy: true })
    try {
      await api(`/documents?${new URLSearchParams({ kind, name: file.name })}`, file)
      picker.current!.value = ''
      setState({ note: `${file.name} is added.` })
      reload()
    } catch (e) { setState({ error: message(e) }) }
  }
  const remove = async (f: StudentFile) => {
    if (!confirm(`Remove ${f.name}? It cannot be brought back.`)) return
    try { await api(`/documents/${f.id}`, undefined, 'DELETE'); setState({ note: `${f.name} is removed.` }); reload() } catch (e) { setState({ error: message(e) }) }
  }
  return (
    <section className="nx-card nx-stack">
      <h2>My files</h2>
      <p>Add your certificates, resume and other documents. Do not add photos of bank cards.</p>
      <form className="add-file" onSubmit={(e) => void send(e)}>
        <Select label="Kind of file" value={kind} onChange={(k) => setKind(k as keyof typeof KIND_NAMES)}>{Object.entries(KIND_NAMES).map(([id, name]) => <option key={id} value={id}>{name}</option>)}</Select>
        <div className="nx-field"><label htmlFor="file">File</label><input ref={picker} id="file" type="file" className="nx-input" accept=".pdf,.jpg,.jpeg,.png,.docx" aria-describedby="file-h" onChange={() => setState({})} /><p id="file-h" className="nx-field__help">PDF, JPG, PNG or Word. Up to 4 MB each, 12 files.</p></div>
        <button className="nx-btn" disabled={state.busy}>{state.busy ? 'Adding…' : 'Add file'}</button>
      </form>
      <p role="status">{state.note}</p>
      <ErrorText>{state.error}</ErrorText>
      {files.length > 0 ? <FileList files={files} path="/documents" remove={(f) => void remove(f)} /> : <p className="nx-muted">No files yet.</p>}
    </section>
  )
}

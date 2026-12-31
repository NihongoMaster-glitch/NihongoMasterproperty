import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api, message, type Activity, type Certificate, type PrivacyInfo, type ModuleInfo, type ModuleProgress, type N5Score, type OpenReceipt, type SkillProgress, type Topic, type Track, type User } from '../../api.ts'
import { PassBadge } from '../N5Test.tsx'
import { ErrorText, Field, Loading, Notice, PageHead, Progress, Select } from '../../components/ui.tsx'
import { dayName, formatDate, formatTime, groupBy, plural } from '../../format.ts'
import { useLoad } from '../../useLoad.ts'
import { StudentRecords } from './Records.tsx'

interface Options { modules: ModuleInfo[]; lessons: { id: string; title: string; group: string }[] }
const moduleName = (m: ModuleInfo) => `SSW ${m.level} ${m.name}`
const STATUS = { pending: ['nx-badge--review', 'Waiting'], active: ['nx-badge--correct', 'Active'], suspended: ['', 'Closed'] } as const
const Status = ({ status }: { status: User['status'] }) => <span className={`nx-badge ${STATUS[status][0]}`}>{STATUS[status][1]}</span>

interface StudentRow extends User { createdAt: number; lessons: number; activeAt: number | null; modules: string[]; receipts: OpenReceipt[] }

export function Students() {
  const { data, error, reload } = useLoad<StudentRow[]>('/staff/students')
  const { data: options } = useLoad<Options>('/staff/options')
  // Coming back to this page shows new receipts.
  useEffect(() => {
    const look = () => { if (document.visibilityState === 'visible') reload() }
    document.addEventListener('visibilitychange', look)
    return () => document.removeEventListener('visibilitychange', look)
  }, [reload])
  const { data: privacy } = useLoad<PrivacyInfo>('/privacy')
  if (!data) return <Loading error={error} retry={reload} />
  const pending = data.filter((s) => s.status === 'pending')
  // The receipt that has waited longest comes first.
  const sentAt = (s: StudentRow) => s.receipts.at(-1)?.at ?? Infinity
  const toCheck = data.filter((s) => s.status !== 'suspended' && (s.status === 'pending' || s.receipts.length)).sort((a, b) => (sentAt(a) === sentAt(b) ? 0 : sentAt(a) - sentAt(b)))
  const bookOf = (s: StudentRow) => options?.modules.find((m) => m.id === s.receipts[0]?.moduleId) ?? s.requested
  const asked = data.filter((s) => s.deletionAskedAt)
  return (
    <>
      <PageHead title="Students">{plural(data.length, 'account')}, {pending.length} waiting for approval</PageHead>
      <div><button type="button" className="nx-btn nx-btn--outline" onClick={reload}>Check for new receipts</button></div>
      {privacy && !privacy.contact && <Notice><b>The privacy notice has no contact yet.</b> Add PRIVACY_CONTACT in your hosting settings before students join. HOSTING.md has the steps.</Notice>}
      {asked.length > 0 && <Notice><b>Asked for their data to be deleted:</b> {asked.map((s, i) => <span key={s.id}>{i > 0 && ', '}<Link to={`/staff/students/${s.id}`}>{s.name}</Link> ({formatDate(s.deletionAskedAt!)})</span>)}</Notice>}
      {toCheck.length > 0 && (
        <section className="nx-card"><div className="lead" style={{ marginBottom: 12 }}><h2>Waiting for approval</h2><p className="nx-muted">Open the receipt, check that the money arrived, then record the payment. The book then opens.</p></div>
          <ul className="nx-list to-check">{toCheck.map((s) => (
            <li key={s.id}><span className={`nx-badge ${s.receipts.length ? 'nx-badge--correct' : ''}`}>{s.receipts.length ? 'Receipt sent' : 'No receipt yet'}</span><div><strong>{s.name}</strong><span className="nx-small nx-muted">{s.email} · {bookOf(s) ? moduleName(bookOf(s)!) : 'No module chosen'}{s.receipts.length > 0 && ` · sent ${dayName(sentAt(s))}, ${formatTime(sentAt(s))}`}</span></div>
              <Link className="nx-btn" to={`/staff/students/${s.id}`} aria-label={`Record payment from ${s.name}`}>Record payment</Link></li>))}</ul></section>
      )}
      {data.length === 0 ? <p className="nx-muted">New students appear here after they create an account.</p> : (
        <div className="nx-tablewrap"><table className="nx-table"><thead><tr><th>Student</th><th>Number</th><th>Status</th><th>Lessons finished</th><th>Last activity</th></tr></thead>
          <tbody>{data.map((s) => <tr key={s.id}><td><Link to={`/staff/students/${s.id}`}>{s.name}</Link></td><td>{s.studentNo}</td><td><Status status={s.status} /></td><td>{s.lessons}</td><td>{s.activeAt ? dayName(s.activeAt) : 'None yet'}</td></tr>)}</tbody></table></div>
      )}
    </>
  )
}

interface StudentData extends User { n5Tests: (N5Score & { id: number; paper: number; submittedAt: number })[]; certificates: Certificate[]; receipts: OpenReceipt[]; paid: (string | null)[]; modules: ModuleProgress[]; language: SkillProgress[]; weak: Topic[]; activity: Activity[]; mocks: { id: number; moduleId: string; submittedAt: number; score: number }[] }

export function Student() {
  const { id } = useParams()
  const { data, error, reload } = useLoad<StudentData>(`/staff/students/${id}`)
  const options = useLoad<Options>('/staff/options')
  if (!data || !options.data) return <Loading error={error ?? options.error} retry={reload} />
  return <StudentView key={data.id} s={data} options={options.data} reload={reload} />
}

function StudentView({ s, options, reload }: { s: StudentData; options: Options; reload: () => void }) {
  const [mods, setMods] = useState(() => s.modules.map((m) => m.id))
  // Payments come first for a waiting student, and stay there when the payment opens the account.
  const [payFirst] = useState(s.status === 'pending' || s.receipts.length > 0)
  const canPick = (id: string) => mods.includes(id) || s.paid.includes(id) || s.modules.some((m) => m.id === id)
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  const [temp, setTemp] = useState('')
  const [typed, setTyped] = useState('')
  const navigate = useNavigate()
  const remove = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    try { await api(`/staff/students/${s.id}`, undefined, 'DELETE'); navigate('/') } catch (e) { setError(message(e)) }
  }
  const save = async (status: User['status']) => {
    setError('')
    setNote('')
    try { await api(`/staff/students/${s.id}`, { status, modules: mods }); setNote('Saved.'); reload() } catch (e) { setError(message(e)) }
  }
  const reset = async () => {
    if (!confirm(`Reset the password for ${s.name}? They will be signed out.`)) return
    setError('')
    try { setTemp((await api<{ password: string }>(`/staff/students/${s.id}/reset`, {})).password) } catch (e) { setError(message(e)) }
  }
  const records = <StudentRecords id={s.id} waitingFor={s.receipts[0]?.moduleId ?? (s.status === 'pending' ? s.requested?.id : undefined)} open={s.modules.map((m) => m.id)} modules={options.modules} onModule={(m) => { setMods((x) => (x.includes(m) ? x : [...x, m])); reload() }} />
  return (
    <>
      <header className="lead"><p className="nx-small"><Link to="/">Students</Link></p><div className="nx-row"><h1>{s.name}</h1><Status status={s.status} /></div><p className="nx-muted">{s.email} · {s.studentNo}</p></header>
      {s.deletionAskedAt && <Notice><b>This student asked on {formatDate(s.deletionAskedAt)} for their data to be deleted.</b>{s.status === 'active' && ' Contact them to confirm, close the account, then delete it below.'}</Notice>}
      {payFirst && records}
      <div className="grid-2">
        <section className="nx-card nx-stack">
          <h2>Account and modules</h2>
          <p className="nx-small nx-muted">A book opens when you record its payment as Paid. Books that are not paid cannot be chosen here.</p>
          <div className="modules-pick">{options.modules.map((m) => (
            <label key={m.id} className="check"><input type="checkbox" disabled={!canPick(m.id)} checked={mods.includes(m.id)} onChange={(e) => setMods(e.target.checked ? [...mods, m.id] : mods.filter((x) => x !== m.id))} /><span>{moduleName(m)}{!m.ready && <span className="nx-muted"> (in preparation)</span>}</span></label>))}</div>
          <ErrorText>{error}</ErrorText>
          <div className="nx-row">
            {s.status === 'active' ? <button className="nx-btn" onClick={() => void save('active')}>Save modules</button> : (s.paid.length > 0 || s.modules.length > 0) && <button className="nx-btn" onClick={() => void save('active')}>{s.status === 'pending' ? 'Approve student' : 'Open account again'}</button>}
            {s.status !== 'suspended' && <button className="nx-btn nx-btn--outline" onClick={() => { if (confirm(`Close the account for ${s.name}? They will be signed out. Their progress is kept.`)) void save('suspended') }}>Close account</button>}
            <button className="nx-btn nx-btn--quiet" onClick={() => void reset()}>Reset password</button>
          </div>
          <p role="status">{note}</p>
          {temp && <Notice><b>Temporary password: {temp}</b><br />Give it to the student in person or by phone. It is shown once, and they must change it when they sign in.</Notice>}
        </section>
        <section className="nx-card nx-stack">
          <h2>Progress</h2>
          {s.modules.map((m) => <Progress key={m.id} done={m.finished} total={6} label={moduleName(m)} />)}
          <div data-track="language" className="nx-stack">{s.language.map((l) => <Progress key={l.id} done={l.done} total={l.total} label={l.en} />)}</div>
        </section>
        <section className="nx-card"><h2 style={{ marginBottom: 12 }}>Weak areas</h2>
          {s.weak.length ? <ul className="nx-list">{s.weak.map((t) => <li key={t.topic}><span className="nx-badge nx-badge--review">{t.percent}%</span><strong>{t.topic}</strong><span /></li>)}</ul> : <p className="nx-muted">None now.</p>}
          {s.mocks.length > 0 && <><h2 style={{ margin: '17px 0 12px' }}>Mock exams</h2><ul className="nx-list">{s.mocks.map((m) => <li key={m.id}><b>{m.score}%</b><span>{(() => { const x = options.modules.find((o) => o.id === m.moduleId); return x ? moduleName(x) : m.moduleId })()}</span><span className="nx-muted">{dayName(m.submittedAt)}</span></li>)}</ul></>}
          {s.n5Tests.length > 0 && <><h2 style={{ margin: '17px 0 12px' }}>N5 practice tests</h2><ul className="nx-list">{s.n5Tests.map((t) => <li key={t.id}><b>{t.total} of 180</b><span>Test {t.paper} <PassBadge passed={t.passed} /></span><span className="nx-muted">{dayName(t.submittedAt)}</span></li>)}</ul></>}
        </section>
        {s.certificates.length > 0 && <Certificates items={s.certificates} name={s.name} reload={reload} />}
        <section className="nx-card"><h2 style={{ marginBottom: 12 }}>Recent activity</h2>
          <p style={{ marginBottom: 12 }}><Link to={`/staff/students/${s.id}/report`}>See progress report</Link></p>
          {s.activity.length ? <ul className="nx-list">{s.activity.map((a) => <li key={a.id}><span className="nx-small nx-muted">{dayName(a.at)}</span><div><strong>{a.title}</strong><span className="nx-small nx-muted">{a.detail}</span></div><span /></li>)}</ul> : <p className="nx-muted">Nothing yet.</p>}
        </section>
      </div>
      {!payFirst && records}
      {s.status !== 'active' && (
        <form className="nx-card nx-stack" onSubmit={(e) => void remove(e)}>
          <h2>Delete this account for good</h2>
          <p>This removes the name, email, profile, files, payments, progress, answers and writing. It cannot be undone. Download any payment records you must keep for tax first. Daily backups made before today still hold everything except the files for up to 14 days.</p>
          <Field label={`Type the student's full name to confirm: ${s.name}`} value={typed} autoComplete="off" onChange={(e) => setTyped(e.target.value)} />
          <div><button className="nx-btn nx-btn--outline" disabled={typed.trim() !== s.name}>Delete account and data</button></div>
        </form>
      )}
    </>
  )
}

const LessonOptions = ({ lessons }: { lessons: Options['lessons'] }) =>
  groupBy(lessons, (l) => l.group).map(([g, ls]) => <optgroup key={g} label={g}>{ls.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}</optgroup>)
const ModuleOptions = ({ modules }: { modules: ModuleInfo[] }) => <><option value="">All students</option>{modules.map((m) => <option key={m.id} value={m.id}>{moduleName(m)}</option>)}</>
const isSkills = (id: string) => id.startsWith('ssw')

export function StaffAssignments() {
  const list = useLoad<{ id: number; title: string; dueAt: number; lesson: string; module: ModuleInfo | null }[]>('/staff/assignments')
  const options = useLoad<Options>('/staff/options')
  const empty = { title: '', lessonId: '', moduleId: '', due: '' }
  const [f, setF] = useState(empty)
  const [error, setError] = useState('')
  if (!list.data || !options.data) return <Loading error={list.error ?? options.error} retry={list.reload} />
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    try { await api('/staff/assignments', { ...f, dueAt: new Date(f.due).getTime() }); setF(empty); list.reload() } catch (e) { setError(message(e)) }
  }
  const remove = async (id: number) => {
    if (!confirm('Remove this assignment for all students?')) return
    try { await api(`/staff/assignments/${id}`, undefined, 'DELETE'); list.reload() } catch (e) { setError(message(e)) }
  }
  return (
    <>
      <PageHead title="Assignments">Students see an assignment on their dashboard at once. It is done when they finish the lesson.</PageHead>
      <div className="grid-2">
        <form className="nx-card nx-stack" onSubmit={(e) => void submit(e)}>
          <h2>New assignment</h2>
          <Select label="Lesson" required value={f.lessonId} onChange={(lessonId) => setF({ ...f, lessonId, moduleId: isSkills(lessonId) ? '' : f.moduleId, title: options.data!.lessons.find((l) => l.id === lessonId)?.title ?? '' })}><option value="">Choose a lesson</option><LessonOptions lessons={options.data.lessons} /></Select>
          <Field label="Title" required maxLength={120} value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
          {isSkills(f.lessonId) ? <p className="nx-small nx-muted">Goes to students enrolled in this module.</p> : <Select label="For" value={f.moduleId} onChange={(moduleId) => setF({ ...f, moduleId })}><ModuleOptions modules={options.data.modules} /></Select>}
          <Field label="Due" type="datetime-local" required value={f.due} onChange={(e) => setF({ ...f, due: e.target.value })} help="In your own time zone." />
          <ErrorText>{error}</ErrorText><div><button className="nx-btn">Give assignment</button></div>
        </form>
        <section className="nx-card"><h2 style={{ marginBottom: 12 }}>Given</h2>
          {list.data.length ? <ul className="nx-list">{list.data.map((a) => <li key={a.id}><span className="nx-small">{formatDate(a.dueAt)}<br />{formatTime(a.dueAt)}</span><div><strong>{a.title}</strong><span className="nx-small nx-muted">{a.lesson} · {a.module ? moduleName(a.module) : 'All students'}</span></div><button className="nx-btn nx-btn--quiet" onClick={() => void remove(a.id)} aria-label={`Remove ${a.title}`}>Remove</button></li>)}</ul> : <p className="nx-muted">No assignments yet.</p>}
        </section>
      </div>
    </>
  )
}

export function StaffClasses() {
  const list = useLoad<{ id: number; title: string; track: Track; link: string | null; startsAt: number; module: ModuleInfo | null }[]>('/staff/events')
  const options = useLoad<Options>('/staff/options')
  const empty = { title: '', track: 'language', moduleId: '', link: '', start: '' }
  const [f, setF] = useState(empty)
  const [error, setError] = useState('')
  if (!list.data || !options.data) return <Loading error={list.error ?? options.error} retry={list.reload} />
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    try { await api('/staff/events', { ...f, startsAt: new Date(f.start).getTime() }); setF(empty); list.reload() } catch (e) { setError(message(e)) }
  }
  const remove = async (id: number) => {
    if (!confirm('Remove this class from every student’s schedule?')) return
    try { await api(`/staff/events/${id}`, undefined, 'DELETE'); list.reload() } catch (e) { setError(message(e)) }
  }
  return (
    <>
      <PageHead title="Class schedule">Each student sees the time in their own time zone.</PageHead>
      <div className="grid-2">
        <form className="nx-card nx-stack" onSubmit={(e) => void submit(e)}>
          <h2>New class</h2>
          <Field label="Title" required maxLength={120} value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
          <Select label="Type" value={f.track} onChange={(track) => setF({ ...f, track })}><option value="language">Japanese</option><option value="skills">Skills</option></Select>
          <Select label="For" value={f.moduleId} onChange={(moduleId) => setF({ ...f, moduleId })}><ModuleOptions modules={options.data.modules} /></Select>
          <Field label="Starts" type="datetime-local" required value={f.start} onChange={(e) => setF({ ...f, start: e.target.value })} help="In your own time zone." />
          <Field label="Online class link (optional)" type="url" value={f.link} onChange={(e) => setF({ ...f, link: e.target.value })} />
          <ErrorText>{error}</ErrorText><div><button className="nx-btn">Add class</button></div>
        </form>
        <section className="nx-card"><h2 style={{ marginBottom: 12 }}>Coming up</h2>
          {list.data.length ? <ul className="nx-list">{list.data.map((a) => <li key={a.id}><span className="nx-small">{formatDate(a.startsAt)}<br />{formatTime(a.startsAt)}</span><div><strong>{a.title}</strong><span className="nx-small nx-muted">{a.module ? moduleName(a.module) : 'All students'}</span></div><button className="nx-btn nx-btn--quiet" onClick={() => void remove(a.id)} aria-label={`Remove ${a.title}`}>Remove</button></li>)}</ul> : <p className="nx-muted">No classes yet.</p>}
        </section>
      </div>
    </>
  )
}

interface Writing { id: number; name: string; lesson: string; body: string; at: number; feedback: string | null }

export function StaffWriting() {
  const { data, error, reload } = useLoad<Writing[]>('/staff/submissions')
  if (!data) return <Loading error={error} retry={reload} />
  return (
    <>
      <PageHead title="Student writing">{plural(data.filter((s) => !s.feedback).length, 'piece')} waiting for feedback</PageHead>
      {data.length === 0 && <p className="nx-muted">Writing that students send appears here.</p>}
      {data.map((s) => <WritingCard key={s.id} s={s} reload={reload} />)}
    </>
  )
}
function WritingCard({ s, reload }: { s: Writing; reload: () => void }) {
  const [feedback, setFeedback] = useState(s.feedback ?? '')
  const [note, setNote] = useState('')
  const send = async (e: FormEvent) => {
    e.preventDefault()
    try { await api(`/staff/submissions/${s.id}`, { feedback }); setNote('Sent.'); reload() } catch (e) { setNote(message(e)) }
  }
  return (
    <form className="nx-card nx-stack" onSubmit={(e) => void send(e)}>
      <div><h2>{s.name}</h2><p className="nx-small nx-muted">{s.lesson} · {dayName(s.at)}, {formatTime(s.at)}</p></div>
      <p className="nx-jp" lang="ja" style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{s.body}</p>
      <div className="nx-field"><label htmlFor={`f${s.id}`}>Your feedback</label><textarea id={`f${s.id}`} className="nx-input" style={{ minHeight: 69 }} required maxLength={2000} value={feedback} onChange={(e) => setFeedback(e.target.value)} /></div>
      <div className="nx-row"><button className="nx-btn">{s.feedback ? 'Update feedback' : 'Send feedback'}</button><span role="status">{note}</span></div>
    </form>
  )
}

export function StaffLessons() {
  const { data, error, reload } = useLoad<Options>('/staff/options')
  if (!data) return <Loading error={error} retry={reload} />
  return (
    <>
      <PageHead title="Lessons">Open any lesson to check it as students see it.</PageHead>
      <div className="grid-3">{groupBy(data.lessons, (l) => l.group).map(([g, ls]) => (
        <section key={g} className="nx-card"><h2 style={{ marginBottom: 6 }}>{g}</h2><ul>{ls.map((l) => <li key={l.id} style={{ padding: '4px 0' }}><Link to={`/lessons/${l.id}`}>{l.title}</Link></li>)}</ul></section>))}</div>
    </>
  )
}

function Certificates({ items, name, reload }: { items: Certificate[]; name: string; reload: () => void }) {
  const [state, setState] = useState<{ note?: string; error?: string }>({})
  const correct = async (c: Certificate) => {
    if (!confirm(`Change the name on ${c.number} from ${c.name} to ${name}?`)) return
    try { await api(`/staff/certificates/${c.id}/name`, {}); setState({ note: 'The name is changed.' }); reload() } catch (e) { setState({ error: message(e) }) }
  }
  return (
    <section className="nx-card"><h2 style={{ marginBottom: 12 }}>Certificates</h2>
      <ul className="nx-list to-check certificates">{items.map((c) => (
        <li key={c.id}><div><strong>SSW {c.level} {c.book}</strong><span className="nx-small nx-muted">{c.number}<br />{c.name}, {c.score}%</span></div>
          <div className="nx-row"><Link to={`/certificates/${c.id}`} aria-label={`See certificate ${c.number}`}>See</Link>
            {c.name !== name && <button type="button" className="nx-btn nx-btn--quiet" onClick={() => void correct(c)}>Correct the name</button>}</div></li>))}</ul>
      <p role="status">{state.note}</p><ErrorText>{state.error}</ErrorText>
    </section>
  )
}

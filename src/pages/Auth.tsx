import { useLayoutEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api, message, type Book, type User } from '../api.ts'
import { PayHere } from '../components/HowToPay.tsx'
import { SendReceipt } from '../components/SendReceipt.tsx'
import { ErrorText, Field, Loading, Notice, Select } from '../components/ui.tsx'
import { parseModuleId } from '../../server/content/categories.ts'
import { PRIVACY_VERSION } from '../../server/privacy.ts'
import { useSession } from '../session.tsx'
import { useLoad } from '../useLoad.ts'
import students from '../pictures/students.webp'

const COURSES = [
  ['Japanese Language', 'M12 6C9.5 4.5 6 4 2.5 4.500v14c3.5-.5 7 0 9.5 1.5 2.5-1.5 6-2 9.5-1.500v-14C18 4 14.5 4.5 12 6Zm0 0v14'],
  ['SSW 1 Review', 'M2.5 18.500h19v-2h-19zM4.5 16.500V14a7.5 7.5 0 0 1 15 0v2.500M9.5 12V6.500a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V12'],
  ['SSW 2 Review', 'M12 8.500a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM10 3h4l.5 2.7 1.8 1 2.6-.9 2 3.4-2.1 1.800v2l2.1 1.8-2 3.4-2.6-.9-1.8 1L14 21h-4l-.5-2.7-1.8-1-2.6.9-2-3.400L5.2 13v-2L3.1 9.200l2-3.4 2.6.9 1.8-1Z'],
]

/** Keeps only the email address, and only in this browser. Some browsers block storage, and sign-in must still work. */
const saved = {
  read: () => { try { return localStorage.getItem('nexora-email') ?? '' } catch { return '' } },
  write: (email: string) => { try { if (email) localStorage.setItem('nexora-email', email); else localStorage.removeItem('nexora-email') } catch { /* Nothing to keep. */ } },
}

export function AuthPage({ children }: { children: ReactNode }) {
  useLayoutEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div className="auth">
      <div className="auth__side">
        <div className="auth__panel">
          <div className="auth__photo"><img src={students} alt="Three students studying together with a laptop" width="926" height="521" />
            <Link className="auth__home" to="/"><img className="auth__logo" src="/logo.svg" alt="Nexora Academy first page" width="960" height="277" /></Link></div>
          <div className="auth__words">
            <p className="auth__ja" lang="ja">日本語と技能を学ぶ。</p>
            <p className="auth__en">Learn Japanese. Build your skills.</p>
            <p>Prepare for your Japanese language and SSW skills exams.</p>
            <ul>{COURSES.map(([name, path]) => <li key={name}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>{name}</li>)}</ul>
            <p className="auth__motto"><b>NEXORA ACADEMY</b>Learn today. Work in Japan tomorrow.</p>
            <p className="nx-small">Lessons are studied in this site only. Printing is turned off.</p>
          </div>
        </div>
      </div>
      <main className="auth__form">{children}<p className="auth__privacy nx-small"><Link to="/privacy">Privacy notice</Link></p></main>
    </div>
  )
}

export function SignIn() {
  const { setUser, notice } = useSession()
  const [email, setEmail] = useState(saved.read)
  const [remember, setRemember] = useState(() => !!saved.read())
  const [password, setPassword] = useState('')
  const [shown, setShown] = useState(false)
  const [forgot, setForgot] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const { user } = await api<{ user: User }>('/login', { email, password })
      saved.write(remember ? email : '')
      setUser(user)
    } catch (e) { setError(message(e)); setBusy(false) }
  }
  return (
    <AuthPage>
      <form className="nx-stack" onSubmit={(e) => void submit(e)}>
        <div className="lead auth__welcome"><h1>Welcome back</h1><p className="nx-muted">Sign in to continue learning.</p></div>
        {notice && <Notice>{notice}</Notice>}
        <Field label="Email address" type="email" autoComplete="username" placeholder="Enter your email address" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <div className="auth__password">
          <Field label="Password" type={shown ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="button" aria-label="Show password" aria-pressed={shown} onClick={() => setShown(!shown)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.500S22 12 22 12s-3.6 6.5-10 6.500S2 12 2 12Z" /><circle cx="12" cy="12" r="3" />{shown && <path d="M4 4l16 16" />}</svg></button>
        </div>
        <div className="auth__row">
          <label className="check"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /><span>Remember me</span></label>
          <button type="button" aria-expanded={forgot} onClick={() => setForgot(!forgot)}>Forgot password?</button>
        </div>
        <p role="status" className="auth__forgot">{forgot && 'Ask Nexora Academy staff to reset your password.'}</p>
        <ErrorText>{error}</ErrorText>
        <button className="nx-btn nx-btn--block" disabled={busy}>Sign in</button>
        <p className="auth__new">New student? <Link to="/register">Create an account</Link></p>
      </form>
    </AuthPage>
  )
}

export function Register() {
  const { setUser } = useSession()
  const { data: categories, error: loadError, reload } = useLoad<{ slug: string; en: string; ja: string; levels: number[] }[]>('/categories')
  // Coming from a book page, its exam level and job category are already chosen.
  const book = parseModuleId(useSearchParams()[0].get('book') ?? '')
  const [form, setForm] = useState({ name: '', email: '', password: '', level: String(book?.level ?? 1), category: book?.category.slug ?? '' })
  const [agreed, setAgreed] = useState(false)
  const [privacy, setPrivacy] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value })
  const options = (categories ?? []).filter((c) => c.levels.includes(Number(form.level)))
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      setUser((await api<{ user: User }>('/register', { ...form, level: Number(form.level), agreed, privacy: privacy && PRIVACY_VERSION })).user)
    } catch (e) { setError(message(e)); setBusy(false) }
  }
  return (
    <AuthPage>
      <form className="nx-stack" onSubmit={(e) => void submit(e)}>
        <div className="lead"><h1>Create your account</h1><p className="nx-muted">Lessons open after staff confirm your payment.</p></div>
        <Field label="Full name" autoComplete="name" required maxLength={100} value={form.name} onChange={set('name')} help="Your name appears across every lesson page." />
        <Field label="Email" type="email" autoComplete="username" required value={form.email} onChange={set('email')} />
        <Field label="Password" type="password" autoComplete="new-password" required minLength={12} maxLength={200} value={form.password} onChange={set('password')} help="At least 12 characters. Three or four words work well." />
        <fieldset className="nx-field">
          <legend className="nx-label" style={{ marginBottom: 4 }}>Which exam are you preparing for?</legend>
          <div className="nx-row">
            {['1', '2'].map((l) => (
              <button key={l} type="button" className="nx-chip" aria-pressed={form.level === l} onClick={() => setForm({ ...form, level: l, category: '' })}>SSW {l}</button>
            ))}
          </div>
        </fieldset>
        {categories ? (
          <Select label="Job category" required value={form.category} onChange={(category) => setForm({ ...form, category })}>
            <option value="">Choose your job category</option>
            {options.map((c) => <option key={c.slug} value={c.slug}>{c.en} ({c.ja})</option>)}
          </Select>
        ) : <Loading error={loadError} retry={reload} />}
        <label className="check"><input type="checkbox" required checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
          <span>I will study lessons in this site only. I will not print, copy, photograph or share them.</span></label>
        <label className="check"><input type="checkbox" required checked={privacy} onChange={(e) => setPrivacy(e.target.checked)} />
          <span>I have read the <a href="/privacy" target="_blank">privacy notice</a> and agree to it. If I am under 18, my parent or guardian agrees too.</span></label>
        <ErrorText>{error}</ErrorText>
        <button className="nx-btn nx-btn--block" disabled={busy}>Create account</button>
        <p>Already have an account? <Link to="/sign-in">Sign in</Link></p>
      </form>
    </AuthPage>
  )
}

function PayForBook({ id, onOpen }: { id: string; onOpen: () => void }) {
  const { data, error, reload } = useLoad<Book>(`/books/${id}`)
  return <section className="nx-stack"><h2>How to pay</h2>{data ? <PayHere price={data.price} /> : <Loading error={error} retry={reload} />}<SendReceipt id={id} onOpen={onOpen} /></section>
}

export function Waiting() {
  const { user, signOut, refresh } = useSession()
  const [checked, setChecked] = useState('')
  const check = async () => {
    setChecked('')
    try { await refresh(); setChecked('Not confirmed yet. If you sent your receipt, please wait 3 to 5 minutes and check again.') } catch (e) { setChecked(message(e)) }
  }
  return (
    <AuthPage>
      <div className="nx-stack">
        <h1>Waiting for approval</h1>
        <p>Thank you, {user!.name}. Your book opens after Nexora Academy staff confirm your payment. After you send your receipt, please wait 3 to 5 minutes. This page opens your book by itself.</p>
        {user!.requested && <p className="nx-muted">You asked for: SSW {user!.requested.level} {user!.requested.name}</p>}
        {user!.requested && <PayForBook id={user!.requested.id} onOpen={() => void refresh()} />}
        <div className="nx-row">
          <button className="nx-btn" onClick={() => void check()}>Check again</button>
          <button className="nx-btn nx-btn--outline" onClick={() => void signOut()}>Sign out</button>
        </div>
        <p role="status" className="nx-muted">{checked}</p>
      </div>
    </AuthPage>
  )
}

export function PasswordForm() {
  const { refresh } = useSession()
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setSaved(false)
    try {
      await api('/password', { current, next })
      setCurrent('')
      setNext('')
      setSaved(true)
      await refresh()
    } catch (e) { setError(message(e)) }
  }
  return (
    <form className="nx-stack" onSubmit={(e) => void submit(e)}>
      <Field label="Current password" type="password" autoComplete="current-password" required value={current} onChange={(e) => setCurrent(e.target.value)} />
      <Field label="New password" type="password" autoComplete="new-password" required minLength={12} maxLength={200} value={next} onChange={(e) => setNext(e.target.value)} help="At least 12 characters." />
      <ErrorText>{error}</ErrorText>
      <div><button className="nx-btn">Save new password</button></div>
      <p role="status">{saved && 'Your new password is saved.'}</p>
    </form>
  )
}

export const MustChange = () => (
  <AuthPage><div className="nx-stack"><h1>Choose your own password</h1><p className="nx-muted">You signed in with a temporary password.</p><PasswordForm /></div></AuthPage>
)

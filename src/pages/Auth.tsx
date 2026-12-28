import { useLayoutEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api, message, type Book, type User } from '../api.ts'
import { HowToPay } from '../components/HowToPay.tsx'
import { SendReceipt } from '../components/SendReceipt.tsx'
import { ErrorText, Field, Loading, Notice, Select } from '../components/ui.tsx'
import { parseModuleId } from '../../server/content/categories.ts'
import { PRIVACY_VERSION } from '../../server/privacy.ts'
import { useSession } from '../session.tsx'
import { useLoad } from '../useLoad.ts'

export function AuthPage({ children }: { children: ReactNode }) {
  useLayoutEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div className="auth">
      <div className="auth__side">
        <div className="nx-stack">
          <p className="auth__kanji" lang="ja" aria-hidden="true" style={{ color: 'var(--on-brand)' }}>学ぶ</p>
          <p>Japanese and job skills for your SSW 1 or SSW 2 exam, and for your first day at work in Japan.</p>
        </div>
        <p className="nx-small">Lessons are studied in this site only. Printing is turned off. <Link to="/privacy" style={{ color: 'inherit' }}>Privacy notice</Link></p>
      </div>
      <main className="auth__form"><Link className="auth__home" to="/"><img className="auth__logo" src="/logo.svg" alt="Nexora Academy first page" width="960" height="277" /></Link>{children}</main>
    </div>
  )
}

export function SignIn() {
  const { setUser, notice } = useSession()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      setUser((await api<{ user: User }>('/login', { email, password })).user)
    } catch (e) { setError(message(e)); setBusy(false) }
  }
  return (
    <AuthPage>
      <form className="nx-stack" onSubmit={(e) => void submit(e)}>
        <h1>Sign in to study</h1>
        {notice && <Notice>{notice}</Notice>}
        <Field label="Email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label="Password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <ErrorText>{error}</ErrorText>
        <button className="nx-btn nx-btn--block" disabled={busy}>Sign in</button>
        <p>New student? <Link to="/register">Create an account</Link></p>
        <p className="nx-small nx-muted">Forgot your password? Ask Nexora Academy staff to reset it.</p>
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
          <legend className="nx-label" style={{ marginBottom: 6 }}>Which exam are you preparing for?</legend>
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
  return <section className="nx-stack"><h2>How to pay</h2>{data ? <HowToPay price={data.price} joined /> : <Loading error={error} retry={reload} />}<SendReceipt id={id} onOpen={onOpen} /></section>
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

import { Link, useNavigate } from 'react-router-dom'
import { CATEGORIES, moduleId } from '../../server/content/categories.ts'
import type { ModuleProgress, Purchase, SkillProgress } from '../api.ts'
import { PurchaseTable } from '../components/Purchases.tsx'
import { LevelBadge, Loading, PageHead, Select, Tile } from '../components/ui.tsx'
import { useSession, useUser } from '../session.tsx'
import { useLoad } from '../useLoad.ts'
import { PasswordForm } from './Auth.tsx'
import { MyData } from './Privacy.tsx'

export function Account() {
  const user = useUser()
  const { signOut } = useSession()
  const student = user.role === 'student'
  return (
    <>
      <PageHead title="My Account" ja={student ? 'アカウント' : undefined}>{user.name} · {user.email}{student && ` · ${user.studentNo}`}</PageHead>
      {student && <><CanLearn /><MyPurchases /></>}
      <section className="nx-card" style={{ maxWidth: 480 }}><h2 style={{ marginBottom: 16 }}>Change password</h2><PasswordForm /></section>
      {student && <MyData />}
      <div><button className="nx-btn nx-btn--outline" onClick={() => void signOut()}>Sign out</button></div>
    </>
  )
}

function CanLearn() {
  const navigate = useNavigate()
  const { data, error, reload } = useLoad<{ modules: ModuleProgress[]; language: SkillProgress[] }>('/dashboard')
  return (
    <section className="nx-card">
      <h2 style={{ marginBottom: 16 }}>What I can learn</h2>
      {!data ? <Loading error={error} retry={reload} /> : (
        <ul className="nx-list">
          <li><Tile text="言葉" track="language" soft /><div><strong>Japanese language</strong><span className="nx-small nx-muted">{data.language.map((s) => s.en).join(', ')}</span></div><Link to="/language" aria-label="Open Japanese language">Open</Link></li>
          {data.modules.map((m) => <li key={m.id}><Tile text={m.kanji} soft /><div><strong>{m.name}</strong><span className="nx-small"><LevelBadge level={m.level} />{!m.ready && <span className="nx-muted"> In preparation</span>}</span></div><Link to={`/skills/${m.id}`} aria-label={`Open ${m.name}`}>Open</Link></li>)}
        </ul>)}
      {data && <div style={{ marginTop: 24, maxWidth: 420 }}><Select label="Buy another book" value="" onChange={(id) => { if (id) navigate(`/books/${id}`) }}>
        <option value="">Choose a book to see its price</option>
        {CATEGORIES.flatMap((k) => k.levels.map((l) => ({ id: moduleId(l, k.slug), name: `SSW ${l} ${k.en}` }))).filter((b) => !data.modules.some((m) => m.id === b.id)).map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
      </Select></div>}
    </section>
  )
}

function MyPurchases() {
  const { data, error, reload } = useLoad<Purchase[]>('/purchases')
  return (
    <section className="nx-stack">
      <h2>What I bought</h2>
      {!data ? <Loading error={error} retry={reload} /> : data.length ? <PurchaseTable rows={data} /> : <p className="nx-muted">No payments are recorded yet. Staff add them after you pay the school.</p>}
      {!!data?.length && <p className="nx-small nx-muted">Staff add each payment here. If something is wrong, tell them the date and the amount.</p>}
    </section>
  )
}

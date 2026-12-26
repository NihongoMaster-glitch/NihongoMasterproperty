import { MyData } from './Privacy.tsx'
import { PageHead } from '../components/ui.tsx'
import { useSession, useUser } from '../session.tsx'
import { PasswordForm } from './Auth.tsx'

export function Account() {
  const user = useUser()
  const { signOut } = useSession()
  return (
    <>
      <PageHead title="My account">{user.name} · {user.email}{user.role === 'student' && ` · ${user.studentNo}`}</PageHead>
      <section className="nx-card" style={{ maxWidth: 480 }}><h2 style={{ marginBottom: 16 }}>Change password</h2><PasswordForm /></section>
      {user.role === 'student' && <MyData />}
      <div><button className="nx-btn nx-btn--outline" onClick={() => void signOut()}>Sign out</button></div>
    </>
  )
}

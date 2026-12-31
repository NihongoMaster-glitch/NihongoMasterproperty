import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PRIVACY_VERSION } from '../../server/privacy.ts'
import { api, message, type PrivacyInfo, type User } from '../api.ts'
import { ErrorText, Notice } from '../components/ui.tsx'
import { formatDate } from '../format.ts'
import { useSession, useUser } from '../session.tsx'
import { useLoad } from '../useLoad.ts'

const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(PRIVACY_VERSION))

function NoticeText() {
  const { data } = useLoad<PrivacyInfo>('/privacy')
  const school = data?.legalName ?? 'Nexora Academy'
  return (
    <div className="notice-text">
      <p>{school} (“the school”) runs this site. This notice says what we keep about you, why, and what you can ask us to do. Date of this notice: {date}.</p>
      <h2>What we keep</h2>
      <ul>
        <li><b>Your account:</b> name, email, student number, the exam level and job category you chose, and when you agreed to this notice and the lesson rules. Your password is stored in a scrambled form that we cannot read.</li>
        <li><b>Your study:</b> lessons you open and finish, your answers, review cards, mock exam scores, weak areas, activity and certificates.</li>
        <li><b>Your profile, if you fill it in:</b> phone and other contact, address, date of birth, nationality, goal, Japanese level, education, work experience and official exam results. You choose what to add, except your name.</li>
        <li><b>Files you add:</b> certificates, your resume, other documents, and receipts for your payments to the school.</li>
        <li><b>Your payments to the school:</b> what you bought, when, how much, how you paid and the receipt number. We keep at most the last 4 digits of a card or account. You do not pay on this site.</li>
        <li><b>Your writing:</b> what you send to your teacher, and the feedback.</li>
      </ul>
      <p>Your internet address is used for a short time to stop password guessing. We do not save it in your student record. Our hosting company may keep it in its own technical records.</p>
      <p>Voice recordings in speaking lessons stay on your device. They are not sent to us.</p>
      <h2>Why we use it</h2>
      <ul>
        <li>To let you sign in and to save your progress.</li>
        <li>To help teachers see your progress and support you.</li>
        <li>To guide your study and prepare you for your exam and job, using your profile and files.</li>
        <li>To show you what you bought and which lessons are open for you.</li>
        <li>To protect the lessons. Your name and number appear across lesson pages, and we record which lessons you open.</li>
      </ul>
      <p>We do not sell your information or use it for advertising. The site has no advertising or tracking. It uses one cookie, which keeps you signed in.</p>
      <h2>Who can see it</h2>
      <p>Nexora Academy staff with a staff account can see your account, profile, files, payments, progress and writing. Other students cannot. A hosting company stores the site and its data for us, so your information may be stored outside the country where you live. We do not send your information to an employer or recruitment agency from this site unless you agree first.</p>
      <h2>How long we keep it</h2>
      <p>We keep it while you study with us. When your account is closed, we keep it until it is no longer needed or you ask us to delete it. You can remove your own files at any time. A payment receipt stays after staff confirm the payment, and you can ask staff to remove it. Files are not in our daily backups. After deletion, other information can stay in those backups for up to 14 days. Everything can stay for a limited time in our hosting company’s own backups.</p>
      <h2>What you can do</h2>
      <ul>
        <li>Open <b>My Account</b> to download a copy of your data.</li>
        <li>Open <b>My Account</b> to ask us to delete your account and data. Staff will confirm with you first.</li>
        <li>Open <b>My Profile</b> to change your name and profile. Ask us to correct your email, or to explain anything in this notice.</li>
        <li>You can also contact the data protection authority in your country.</li>
      </ul>
      <h2>If you are under 18</h2>
      <p>Please read this with your parent or guardian. They must agree before you create an account.</p>
      <h2>Changes and questions</h2>
      <p>If we change this notice in an important way, we will ask you to read it and agree again. For any question, contact {data?.contact ? <b>{data.contact}</b> : 'your Nexora Academy staff member'}.</p>
    </div>
  )
}

export function Privacy() {
  const { user } = useSession()
  return <main className="privacy-page"><p><Link to="/">{user ? 'Back to the site' : 'Back to sign in'}</Link></p><h1>Privacy notice</h1><NoticeText /></main>
}

export function AgreeAgain() {
  const { setUser, signOut } = useSession()
  const [error, setError] = useState('')
  const agree = async () => {
    try { setUser((await api<{ user: User }>('/privacy', { version: PRIVACY_VERSION })).user) } catch (e) { setError(message(e)) }
  }
  return (
    <main className="privacy-page">
      <h1>Please read our privacy notice</h1>
      <p>It is new or has changed since you last agreed. Your progress is saved.</p>
      <NoticeText />
      <ErrorText>{error}</ErrorText>
      <div className="nx-row"><button className="nx-btn" onClick={() => void agree()}>I have read it and agree</button>
        <a className="nx-btn nx-btn--outline" href="/api/my-data" download>Download my data</a>
        <button className="nx-btn nx-btn--quiet" onClick={() => void signOut()}>Sign out</button></div>
    </main>
  )
}

export function MyData() {
  const user = useUser()
  const { setUser } = useSession()
  const [error, setError] = useState('')
  const ask = async (on: boolean) => {
    if (on && !confirm('Ask Nexora Academy to delete your account and all your progress? Staff will contact you first.')) return
    setError('')
    try { setUser((await api<{ user: User }>('/deletion-request', { on })).user) } catch (e) { setError(message(e)) }
  }
  return (
    <section className="nx-card nx-stack" style={{ maxWidth: 480 }}>
      <h2>My data</h2>
      <p>See what we keep and why in the <Link to="/privacy">privacy notice</Link>.</p>
      {user.deletionAskedAt && <Notice>You asked for deletion on {formatDate(user.deletionAskedAt)}. Staff will contact you. You can keep studying until then.</Notice>}
      <div className="nx-row">
        <a className="nx-btn nx-btn--outline" href="/api/my-data" download>Download my data</a>
        {user.deletionAskedAt
          ? <button className="nx-btn nx-btn--quiet" onClick={() => void ask(false)}>Keep my account</button>
          : <button className="nx-btn nx-btn--quiet" onClick={() => void ask(true)}>Ask to delete my account</button>}
      </div>
      <ErrorText>{error}</ErrorText>
    </section>
  )
}

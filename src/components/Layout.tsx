import { useEffect, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { api, type Track } from '../api.ts'
import { useSession, useUser } from '../session.tsx'
import { PrintMessage } from './Protected.tsx'

export const LANGUAGE_NAV = [
  ['kanji', 'Kanji'], ['adjectives', 'Adjectives'], ['verbs', 'Verbs'], ['vocabulary', 'Vocabulary'], ['grammar', 'Grammar'],
  ['reading', 'Reading'], ['speaking', 'Speaking'], ['writing', 'Writing'], ['memorizing', 'Memorizing'],
]

export function TopBar({ children }: { children?: ReactNode }) {
  const { user, signOut } = useSession()
  return (
    <header className="nx-top">
      <Link to="/" className="nx-brand"><img src="/logo-compact.svg" alt="Nexora Academy" width="139" height="40" /></Link>
      <div className="nx-top__end">
        {children}
        {user && <Link to="/account" className="top-name">{user.name.split(' ')[0]}</Link>}
        {user && <button className="sign-out" onClick={() => void signOut()}>Sign out</button>}
      </div>
    </header>
  )
}

function FuriganaButton() {
  const user = useUser()
  const { setUser } = useSession()
  const toggle = () => {
    setUser({ ...user, furigana: !user.furigana })
    api('/furigana', { on: !user.furigana }).catch(() => setUser(user))
  }
  return <button onClick={toggle} aria-pressed={user.furigana}><span lang="ja">ふりがな</span> {user.furigana ? 'on' : 'off'}</button>
}

function Group({ title, track, links }: { title: string; track?: Track; links: string[][] }) {
  return (
    <div data-track={track}>
      <h2>{title}</h2>
      <ul>{links.map(([to, label]) => <li key={to}><NavLink to={to} end>{label}</NavLink></li>)}</ul>
    </div>
  )
}

const TABS: [string, string, string, Track][] = [
  ['/', '今日', 'Today', 'skills'], ['/language', '言葉', 'Language', 'language'], ['/skills', '技能', 'Skills', 'skills'],
  ['/schedule', '予定', 'Schedule', 'skills'], ['/weak', '苦手', 'Weak area', 'skills'],
]

/** New page: back to the top, with focus on the content for keyboard and screen reader users. */
export function useScrollReset() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])
}

export function StudentLayout() {
  useScrollReset()
  return (
    <>
      <PrintMessage />
      <div className="app no-print">
        <a className="skip nx-btn" href="#main">Skip to content</a>
        <TopBar><FuriganaButton /></TopBar>
        <div className="nx-shell">
          <nav className="nx-side" aria-label="Main">
            <Group title="Home" links={[['/', 'My Dashboard']]} />
            <Group title="My Study" links={[['/review', 'My Daily Review'], ['/assignments', 'My Assignment'], ['/activity', 'My Activity'], ['/schedule', 'My Class Schedule'], ['/weak', 'My Weak Area']]} />
            <Group title="My Language Learning" track="language" links={LANGUAGE_NAV.map(([id, label]) => [`/language/${id}`, label])} />
            <Group title="My Skills Learning" links={[['/skills', 'My modules']]} />
          </nav>
          <main id="main" tabIndex={-1} className="nx-main" style={{ outline: 'none', width: '100%' }}><Outlet /></main>
        </div>
        <nav className="nx-tabs" aria-label="Main, phone">
          {TABS.map(([to, jp, en, track]) => (
            <div key={to} data-track={track} style={{ display: 'grid' }}><NavLink to={to} end={to === '/'}><span lang="ja">{jp}</span>{en}</NavLink></div>
          ))}
        </nav>
      </div>
    </>
  )
}

export function StaffLayout() {
  useScrollReset()
  return (
    <>
      <PrintMessage />
      <div className="app" style={{ gridTemplateRows: 'auto auto 1fr' }}>
        <TopBar />
        <nav className="staff-nav" aria-label="Staff">
          <NavLink to="/" end>Students</NavLink>
          <NavLink to="/staff/assignments">Assignments</NavLink>
          <NavLink to="/staff/classes">Class schedule</NavLink>
          <NavLink to="/staff/writing">Student writing</NavLink>
          <NavLink to="/staff/lessons">Lessons</NavLink>
        </nav>
        <main id="main" tabIndex={-1} className="nx-main" style={{ outline: 'none' }}><Outlet /></main>
      </div>
    </>
  )
}

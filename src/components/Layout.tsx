import { useEffect, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { api, type Track } from '../api.ts'
import { useSession, useUser } from '../session.tsx'
import { Menu, MenuButton, useMenu } from './Menu.tsx'
import { PrintMessage } from './Protected.tsx'

export function TopBar({ start, children }: { start?: ReactNode; children?: ReactNode }) {
  const { user, signOut } = useSession()
  return (
    <header className="nx-top">
      {start}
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
  const menu = useMenu()
  return (
    <>
      <PrintMessage />
      <div className="app no-print">
        <a className="skip nx-btn" href="#main">Skip to content</a>
        <TopBar start={<MenuButton menu={menu} />}><FuriganaButton /></TopBar>
        <div className="nx-shell">
          <Menu menu={menu} />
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
          <NavLink to="/staff/prices">Books and prices</NavLink>
        </nav>
        <main id="main" tabIndex={-1} className="nx-main" style={{ outline: 'none' }}><Outlet /></main>
      </div>
    </>
  )
}

import { Activity, BookMarked, BookOpen, Brain, BriefcaseBusiness, CalendarDays, ClipboardCheck, ClipboardList, Languages, LayoutDashboard, Menu as MenuIcon, MessageCircle, NotebookPen, PenLine, RefreshCw, Sparkles, Target, UserRound, WalletCards, X, Zap, type LucideIcon } from 'lucide-react'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import type { Track } from '../api.ts'

type Item = [to: string, ja: string, en: string, icon: LucideIcon]
const GROUPS: { ja: string; en: string; track?: Track; items: Item[] }[] = [
  { ja: 'ホーム', en: 'Home', items: [
    ['/', 'マイページ', 'My Dashboard', LayoutDashboard],
    ['/profile', 'プロフィール', 'My Profile', UserRound],
    ['/account', 'アカウント', 'My Account', WalletCards],
    ['/examination', '試験', 'My Examination', ClipboardCheck],
  ] },
  { ja: '学習', en: 'My Study', items: [
    ['/review', '毎日の復習', 'My Daily Review', RefreshCw],
    ['/assignments', '課題', 'My Assignment', ClipboardList],
    ['/activity', '学習の記録', 'My Activity', Activity],
    ['/schedule', '授業の予定', 'My Class Schedule', CalendarDays],
    ['/weak', '苦手な分野', 'My Weak Area', Target],
  ] },
  { ja: '日本語の学習', en: 'My Language Learning', track: 'language', items: [
    ['/language/kanji', '漢字', 'Kanji', Languages],
    ['/language/adjectives', '形容詞', 'Adjectives', Sparkles],
    ['/language/verbs', '動詞', 'Verbs', Zap],
    ['/language/vocabulary', '単語', 'Vocabulary', BookMarked],
    ['/language/grammar', '文法', 'Grammar', NotebookPen],
    ['/language/reading', '読む', 'Reading', BookOpen],
    ['/language/speaking', '話す', 'Speaking', MessageCircle],
    ['/language/writing', '書く', 'Writing', PenLine],
    ['/language/memorizing', '覚える', 'Memorizing', Brain],
  ] },
  { ja: '技能の学習', en: 'My Skills Learning', items: [['/skills', '学習モジュール', 'My modules', BriefcaseBusiness]] },
]

const PHONE = '(max-width: 760px)'
const usePhone = () => useSyncExternalStore(
  (changed) => { const m = matchMedia(PHONE); m.addEventListener('change', changed); return () => m.removeEventListener('change', changed) },
  () => matchMedia(PHONE).matches,
)
// Some browsers block storage. The menu then starts open each time.
const saved = () => { try { return localStorage.getItem('menu') !== 'closed' } catch { return true } }

/** On a computer the menu closes to icons. On a phone it closes completely, because the tabs stay at the bottom. */
export function useMenu() {
  const phone = usePhone()
  const { pathname } = useLocation()
  const [wide, setWide] = useState(saved)
  const [openedAt, setOpenedAt] = useState<string | null>(null)
  const open = phone ? openedAt === pathname : wide
  useEffect(() => {
    if (!phone || !open) return
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenedAt(null) }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [phone, open])
  const toggle = () => {
    if (phone) return setOpenedAt(open ? null : pathname)
    setWide(!wide)
    try { localStorage.setItem('menu', wide ? 'closed' : 'open') } catch { /* not kept */ }
  }
  return { open, phone, toggle, close: () => setOpenedAt(null) }
}
type MenuState = ReturnType<typeof useMenu>

export function MenuButton({ menu }: { menu: MenuState }) {
  const Icon = menu.phone && menu.open ? X : MenuIcon
  return (
    <button className="menu-button" onClick={menu.toggle} aria-expanded={menu.open} aria-controls="menu" aria-label="Menu" title={menu.open ? 'Close menu' : 'Open menu'}>
      <Icon size={24} aria-hidden="true" />
    </button>
  )
}

export function Menu({ menu }: { menu: MenuState }) {
  const small = !menu.open && !menu.phone
  return (
    <>
      {menu.phone && menu.open && <div className="menu-shade" onClick={menu.close} />}
      <nav id="menu" className="nx-side" data-open={menu.open} aria-label="Main">
        {GROUPS.map((g) => (
          <div key={g.en} data-track={g.track}>
            <h2><span lang="ja">{g.ja}</span>{g.en}</h2>
            <ul>{g.items.map(([to, ja, en, Icon]) => (
              <li key={to}><NavLink to={to} end title={small ? `${ja} ${en}` : undefined} onClick={menu.close}>
                <Icon size={20} aria-hidden="true" /><span className="menu-text"><span lang="ja">{ja}</span>{en}</span>
              </NavLink></li>))}</ul>
          </div>))}
      </nav>
    </>
  )
}

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { api, setSignedOutHandler, type User } from './api.ts'

const IDLE_MS = 30 * 60_000
const PING_MS = 5 * 60_000

interface Session {
  user: User | null
  loading: boolean
  notice: string
  setUser: (u: User | null) => void
  refresh: () => Promise<void>
  signOut: (notice?: string) => Promise<void>
}
const Context = createContext<Session | null>(null)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState('')
  const signedIn = user !== null
  const wasSignedIn = useRef(false)

  const setUser = useCallback((u: User | null) => {
    wasSignedIn.current = u !== null
    setNotice('')
    setUserState(u)
  }, [])
  const refresh = useCallback(async () => {
    const { user } = await api<{ user: User | null }>('/me')
    if (!user && wasSignedIn.current) setNotice('You were signed out because of a break, or because you signed in on another device.')
    wasSignedIn.current = user !== null
    setUserState(user)
  }, [])
  const signOut = useCallback(async (why = '') => {
    await api('/logout', {}).catch(() => {})
    wasSignedIn.current = false
    setUserState(null)
    setNotice(why)
  }, [])

  useEffect(() => {
    setSignedOutHandler(() => {
      if (wasSignedIn.current) setNotice('You were signed out because of a break, or because you signed in on another device.')
      wasSignedIn.current = false
      setUserState(null)
    })
    refresh().catch(() => {}).finally(() => setLoading(false))
  }, [refresh])

  // Keeps the session open while someone is reading, and closes it after 30 quiet minutes.
  useEffect(() => {
    if (!signedIn) return
    let last = Date.now()
    let ping = Date.now()
    const touch = () => { last = Date.now() }
    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const
    for (const e of events) window.addEventListener(e, touch, { passive: true, capture: true })
    const timer = setInterval(() => {
      const now = Date.now()
      if (now - last > IDLE_MS) void signOut('You were signed out after 30 minutes without activity. Your progress is saved.')
      else if (last > ping && now - ping > PING_MS) { ping = now; refresh().catch(() => {}) }
    }, 30_000)
    return () => {
      clearInterval(timer)
      for (const e of events) window.removeEventListener(e, touch, { capture: true })
    }
  }, [signedIn, refresh, signOut])

  return <Context value={{ user, loading, notice, setUser, refresh, signOut }}>{children}</Context>
}

export function useSession() {
  const s = useContext(Context)
  if (!s) throw new Error('SessionProvider is missing')
  return s
}
export function useUser() {
  const { user } = useSession()
  if (!user) throw new Error('Not signed in')
  return user
}

import { useCallback, useEffect, useState } from 'react'
import { api, message } from './api.ts'

/** Loads one address. Old data is dropped when the address changes. */
export function useLoad<T>(path: string) {
  const [state, setState] = useState<{ path: string; data?: T; error?: string }>({ path })
  const [round, setRound] = useState(0)
  useEffect(() => {
    let live = true
    api<T>(path).then(
      (data) => live && setState({ path, data }),
      (e) => live && setState({ path, error: message(e) }),
    )
    return () => { live = false }
  }, [path, round])
  const reload = useCallback(() => setRound((r) => r + 1), [])
  const fresh = state.path === path
  return { data: fresh ? state.data : undefined, error: fresh ? state.error : undefined, reload }
}

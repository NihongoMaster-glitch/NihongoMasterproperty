import type { Block, SkillId, Track } from '../server/content/types.ts'

export type { Block, SkillId, Track }

export interface ModuleInfo { id: string; level: 1 | 2; name: string; ja: string; kanji: string; ready: boolean }
export interface User {
  id: number; name: string; email: string; role: 'student' | 'staff'; status: 'pending' | 'active' | 'suspended'
  furigana: boolean; mustChange: boolean; mustAgree: boolean; deletionAskedAt: number | null; studentNo: string; requested: ModuleInfo | null
}
export interface Unit { id: string; title: string; summary: string; done: boolean }
export interface ModuleProgress extends ModuleInfo { units: Unit[]; mockDone: boolean; finished: number }
export interface SkillProgress { id: SkillId; kanji: string; en: string; ja: string; about: string; total: number; done: number }
export interface Assignment { id: number; title: string; lessonId: string; dueAt: number; track: Track; kanji: string; doneAt: number | null }
export interface ClassEvent { id: number; title: string; track: Track; link: string | null; startsAt: number }
export interface Topic { topic: string; track: Track; percent: number; answers: number }
export interface Activity { id: number; track: Track; title: string; detail: string; at: number }
export interface Question { id: string; topic: string; jp: string; en: string; options: { jp: string; en: string }[] }

export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) { super(message); this.status = status }
}

export interface PrivacyInfo { version: string; legalName: string; contact: string | null }

let onSignedOut = () => {}
export const setSignedOutHandler = (fn: () => void) => { onSignedOut = fn }

export async function api<T>(path: string, body?: unknown, method = body === undefined ? 'GET' : 'POST'): Promise<T> {
  let res: Response
  try {
    res = await fetch(`/api${path}`, {
      method, credentials: 'same-origin',
      ...(body !== undefined && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
    })
  } catch {
    throw new ApiError(0, 'No connection. Check your internet, then try again.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    if (res.status === 401 && path !== '/login') onSignedOut()
    throw new ApiError(res.status, data.error ?? 'Something went wrong. Please try again.')
  }
  return data as T
}

export const message = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong. Please try again.')

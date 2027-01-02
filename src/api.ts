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
export interface Question { id: string; topic: string; jp: string; en: string; options: { jp: string; en: string }[]; audio?: string[]; task?: string; passage?: string[]; passageEn?: string }
export type Level = 'N5' | 'N4' | 'N3' | 'N2' | 'N1'
/** Levels that have practice tests. */
export type TestLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1'
export interface JlptScore { sections: { name: string; points: number; of: number; need: number }[]; total: number; pass: number; passed: boolean }
export interface TakenTest extends JlptScore { id: number; level: Level; paper: number; submittedAt: number }

export interface Entry { title: string; place: string; years: string }
export interface Profile {
  nameJa: string; phone: string; messenger: string; address: string; birthDate: string; nationality: string; goal: string; level: string
  education: Entry[]; work: Entry[]; other: string; updatedAt: number | null
}
export type DocumentKind = 'certificate' | 'resume' | 'id' | 'other' | 'receipt'
export interface StudentFile { id: number; name: string; kind: DocumentKind; type: string; size: number; at: number; moduleId: string | null; state: 'sent' | 'refused' | 'used' }
export interface OpenReceipt { id: number; moduleId: string; at: number }
export interface Purchase { id: number; item: string; moduleId: string | null; amount: number; currency: string; paidOn: string; method: string; account: string; reference: string; status: 'paid' | 'waiting' | 'refunded' }
export interface OfficialExam { id: number; name: string; date: string; status: 'planned' | 'waiting' | 'passed' | 'failed'; score: string }

export interface Price { moduleId: string; amount: number; currency: string; note: string }
export interface Certificate { id: number; number: string; name: string; score: number; issuedAt: number; moduleId: string; level: 1 | 2; book: string; ja: string }
export interface PayDetail { method: string; bank: string; name: string; number: string }
export interface Book { units: { title: string; summary: string; questions: number; words: number }[]; mock: { questions: number; minutes: number }; price: Price | null }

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
      ...(body instanceof Blob ? { headers: { 'Content-Type': 'application/octet-stream' }, body }
        : body !== undefined && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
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

import type { Track } from '../server/content/types.ts'
import { addDays, startOfDay, weekStart } from './format.ts'

export interface AnswerCount { at: number; topic: string; track: Track; answers: number; correct: number }
export interface Milestone { at: number; track: Track; title: string; detail: string }
export interface ReportData { name?: string; answers: AnswerCount[]; milestones: Milestone[] }
export interface Week { start: number; language: number; skills: number; total: number }
export interface Change { topic: string; before: number; now: number; answers: number }

export const WEEKS = 8
const MIN_ANSWERS = 5

/** Monday to Sunday in the reader's time zone. The last one is this week. */
export function weekly(rows: AnswerCount[], now: number): Week[] {
  return Array.from({ length: WEEKS }, (_, i) => {
    const start = weekStart(now, i - WEEKS + 1)
    const inWeek = rows.filter((r) => r.at >= start.getTime() && r.at < addDays(start, 7).getTime())
    const sum = (track: Track) => inWeek.filter((r) => r.track === track).reduce((n, r) => n + r.answers, 0)
    const language = sum('language'), skills = sum('skills')
    return { start: start.getTime(), language, skills, total: language + skills }
  })
}

/** The last 4 weeks against the 4 before. A topic needs enough answers in both, or the change means little. */
export function changes(rows: AnswerCount[], now: number, limit = 8): Change[] {
  const from = weekStart(now, 1 - WEEKS).getTime(), middle = weekStart(now, 1 - WEEKS / 2).getTime()
  const topics = new Map<string, { a: number; ac: number; b: number; bc: number }>()
  for (const r of rows) {
    if (r.at < from) continue
    const t = topics.get(r.topic) ?? { a: 0, ac: 0, b: 0, bc: 0 }
    if (r.at < middle) { t.a += r.answers; t.ac += r.correct } else { t.b += r.answers; t.bc += r.correct }
    topics.set(r.topic, t)
  }
  return [...topics].filter(([, t]) => t.a >= MIN_ANSWERS && t.b >= MIN_ANSWERS)
    .map(([topic, t]) => ({ topic, before: Math.round((100 * t.ac) / t.a), now: Math.round((100 * t.bc) / t.b), answers: t.a + t.b }))
    .sort((x, y) => y.answers - x.answers).slice(0, limit)
    .sort((x, y) => (y.now - y.before) - (x.now - x.before))
}

/** Milestones of one day share a point on the timeline. */
export function milestoneDays(list: Milestone[], limit = 7): { day: number; items: Milestone[] }[] {
  const days = new Map<number, Milestone[]>()
  for (const m of list) { const d = startOfDay(m.at); days.set(d, [...(days.get(d) ?? []), m]) }
  return [...days].map(([day, items]) => ({ day, items })).slice(-limit)
}

/** A round top for the axis, always divisible by 2. */
export function niceMax(n: number) {
  if (n <= 10) return 10
  const p = 10 ** Math.floor(Math.log10(n))
  return ([1, 2, 4, 6, 8, 10].find((k) => k * p >= n) ?? 10) * p
}

import type { Db } from './db.ts'
import { cardById, lessonById, LESSONS, lessonOfQuestion, lessonsOf, moduleById } from './content/index.ts'
import { SKILLS } from './content/language.ts'
import type { Card, Track } from './content/types.ts'
import { createCardState, gradeCard } from './srs.ts'

export const REVIEW_LIMIT = 30
const WINDOW = 20
const MIN_ANSWERS = 5

export interface Topic { topic: string; track: Track; percent: number; answers: number }

/** A topic becomes weak under 70% of the last 20 answers, and stays weak until it reaches 80%. */
export function weakTopics(answers: { topic: string; track: string; correct: number }[]): Topic[] {
  const byTopic = new Map<string, { track: Track; recent: number[]; weak: boolean; percent: number }>()
  for (const a of answers) {
    const t = byTopic.get(a.topic) ?? { track: a.track as Track, recent: [], weak: false, percent: 0 }
    t.recent = [...t.recent, a.correct].slice(-WINDOW)
    t.percent = Math.round((100 * t.recent.reduce((x, y) => x + y, 0)) / t.recent.length)
    if (t.recent.length >= MIN_ANSWERS && t.percent < 70) t.weak = true
    else if (t.percent >= 80) t.weak = false
    byTopic.set(a.topic, t)
  }
  return [...byTopic].filter(([, t]) => t.weak)
    .map(([topic, t]) => ({ topic, track: t.track, percent: t.percent, answers: t.recent.length }))
    .sort((a, b) => a.percent - b.percent)
}

export const userWeakTopics = (db: Db, userId: number) =>
  weakTopics(db.prepare('SELECT topic, track, correct FROM answers WHERE user_id = ? ORDER BY id').all(userId) as never)

export function dueCards(db: Db, userId: number, now: number): Card[] {
  const rows = db.prepare('SELECT card_id FROM cards WHERE user_id = ? AND due <= ? ORDER BY due, card_id').all(userId, now) as { card_id: string }[]
  return rows.map((r) => cardById.get(r.card_id)).filter((c) => c !== undefined)
}

export function addCards(db: Db, userId: number, cards: Card[], now: number) {
  const s = createCardState(now)
  const add = db.prepare('INSERT OR IGNORE INTO cards VALUES (?, ?, ?, ?, ?, ?)')
  let added = 0
  for (const c of cards) added += Number(add.run(userId, c.id, s.box, s.due, s.reviews, s.correctStreak).changes)
  return added
}

export function reviewCard(db: Db, userId: number, cardId: string, knew: boolean, now: number) {
  const row = db.prepare('SELECT box, due, reviews, streak FROM cards WHERE user_id = ? AND card_id = ? AND due <= ?').get(userId, cardId, now) as
    { box: number; due: number; reviews: number; streak: number } | undefined
  if (!row) return false
  const next = gradeCard({ box: row.box, due: row.due, reviews: row.reviews, correctStreak: row.streak }, knew, now)
  db.prepare('UPDATE cards SET box = ?, due = ?, reviews = ?, streak = ? WHERE user_id = ? AND card_id = ?')
    .run(next.box, next.due, next.reviews, next.correctStreak, userId, cardId)
  return true
}

export const doneLessons = (db: Db, userId: number) =>
  new Set((db.prepare('SELECT lesson_id FROM lessons_done WHERE user_id = ?').all(userId) as { lesson_id: string }[]).map((r) => r.lesson_id))

export const enrolledModules = (db: Db, userId: number) =>
  (db.prepare('SELECT module_id FROM enrollments WHERE user_id = ? ORDER BY module_id').all(userId) as { module_id: string }[]).map((r) => r.module_id)

export function languageProgress(done: Set<string>) {
  return SKILLS.map((s) => {
    const lessons = lessonsOf(s.id)
    return { ...s, total: lessons.length, done: lessons.filter((l) => done.has(l.id)).length }
  })
}

export function canOpen(db: Db, user: { id: number; role: string }, lessonId: string) {
  const lesson = lessonById.get(lessonId)
  if (!lesson) return null
  if (user.role === 'staff' || lesson.track === 'language') return lesson
  return enrolledModules(db, user.id).includes(lesson.group) ? lesson : null
}

export interface LessonResult { answers: number; first: number | null; now: number | null; trend: number[] }

/** For each lesson: correct on the first try, correct on the latest try, and the last 8 study days. */
export function lessonResults(db: Db, userId: number, track: Track): Map<string, LessonResult> {
  const rows = db.prepare('SELECT question_id, correct, at FROM answers WHERE user_id = ? AND track = ? ORDER BY id').all(userId, track) as { question_id: string; correct: number; at: number }[]
  const lessons = new Map<string, { answers: number; first: Map<string, number>; now: Map<string, number>; days: Map<number, number[]> }>()
  for (const r of rows) {
    const id = lessonOfQuestion.get(r.question_id)?.id
    if (!id) continue
    const l = lessons.get(id) ?? { answers: 0, first: new Map(), now: new Map(), days: new Map() }
    l.answers++
    if (!l.first.has(r.question_id)) l.first.set(r.question_id, r.correct)
    l.now.set(r.question_id, r.correct)
    const day = Math.floor(r.at / 86_400_000)
    l.days.set(day, [...(l.days.get(day) ?? []), r.correct])
    lessons.set(id, l)
  }
  const percent = (list: Iterable<number>) => { const a = [...list]; return Math.round((100 * a.reduce((x, y) => x + y, 0)) / a.length) }
  return new Map([...lessons].map(([id, l]) => [id, { answers: l.answers, first: percent(l.first.values()), now: percent(l.now.values()), trend: [...l.days.values()].map(percent).slice(-8) }]))
}

/** Every lesson of one track that this student can open, with their own results. */
export function lessonIndex(db: Db, userId: number, track: Track) {
  const mods = enrolledModules(db, userId), done = doneLessons(db, userId), results = lessonResults(db, userId, track)
  const none: LessonResult = { answers: 0, first: null, now: null, trend: [] }
  return LESSONS.filter((l) => l.track === track && (track === 'language' || mods.includes(l.group)))
    .map((l) => ({ id: l.id, title: l.title, group: l.group, level: l.level ?? null, done: done.has(l.id), ...(results.get(l.id) ?? none) }))
}

const REPORT_DAYS = 63

/** Counts in 15-minute steps, so each browser can make weeks in its own time zone. */
export function reportAnswers(db: Db, userId: number, now: number) {
  return db.prepare(`SELECT at / 900000 * 900000 AS at, topic, track, COUNT(*) AS answers, SUM(correct) AS correct FROM answers
    WHERE user_id = ? AND at >= ? GROUP BY 1, topic, track ORDER BY 1`).all(userId, now - REPORT_DAYS * 86_400_000)
}

/** School target for booking: 80% or more on the last two mock exams, and no weak topic in the module. */
export function readyToBook(db: Db, userId: number, moduleId: string) {
  const m = moduleById.get(moduleId)
  if (!m) return false
  const scores = db.prepare('SELECT score FROM mocks WHERE user_id = ? AND module_id = ? AND submitted_at IS NOT NULL ORDER BY id DESC LIMIT 2')
    .all(userId, moduleId) as { score: number }[]
  if (scores.length < 2 || scores.some((s) => s.score < 80)) return false
  const topics = new Set(m.units.flatMap((u) => u.questions.map((q) => q.topic)))
  return !userWeakTopics(db, userId).some((t) => topics.has(t.topic))
}

import { randomInt } from 'node:crypto'
import { parseModuleId } from './content/categories.ts'
import { moduleById } from './content/index.ts'
import type { Db } from './db.ts'
import { doneLessons } from './study.ts'

/** One finished mock exam at this score, with every unit done, earns the certificate. */
export const CERTIFICATE_SCORE = 80
/** No letters or digits that look alike, because people read this number aloud and type it. */
const LETTERS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'

interface Row { id: number; number: string; module_id: string; name: string; score: number; issued_at: number }
const view = (r: Row) => {
  const m = parseModuleId(r.module_id)!
  return { id: r.id, number: r.number, name: r.name, score: r.score, issuedAt: r.issued_at, moduleId: r.module_id, level: m.level, book: m.category.en, ja: m.category.ja }
}

export const certificatesOf = (db: Db, userId: number) => (db.prepare('SELECT * FROM certificates WHERE user_id = ? ORDER BY id DESC').all(userId) as unknown as Row[]).map(view)
export const findCertificate = (db: Db, id: number, userId?: number) => {
  const r = db.prepare('SELECT * FROM certificates WHERE id = ? AND (? IS NULL OR user_id = ?)').get(id, userId ?? null, userId ?? null) as unknown as Row | undefined
  return r && view(r)
}

const bestScore = (db: Db, userId: number, moduleId: string) =>
  (db.prepare('SELECT MAX(score) s FROM mocks WHERE user_id = ? AND module_id = ? AND submitted_at IS NOT NULL').get(userId, moduleId) as { s: number | null }).s ?? 0

export function earned(db: Db, userId: number, moduleId: string) {
  const m = moduleById.get(moduleId), done = doneLessons(db, userId)
  return !!m && m.units.every((u) => done.has(u.id)) && bestScore(db, userId, moduleId) >= CERTIFICATE_SCORE
}

/** The name is copied, so a later change of the account name does not change the certificate. */
export function issue(db: Db, user: { id: number; name: string }, moduleId: string, now: number): number {
  const old = db.prepare('SELECT id FROM certificates WHERE user_id = ? AND module_id = ?').get(user.id, moduleId) as { id: number } | undefined
  if (old) return old.id
  const year = new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'Asia/Manila' }).format(now)
  const number = `NA-${year}-${Array.from({ length: 8 }, () => LETTERS[randomInt(LETTERS.length)]).join('')}`
  return Number(db.prepare('INSERT INTO certificates (user_id, number, module_id, name, score, issued_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(user.id, number, moduleId, user.name, bestScore(db, user.id, moduleId), now).lastInsertRowid)
}

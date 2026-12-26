import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import type { Db } from './db.ts'

export const SESSION_IDLE_MS = 30 * 60 * 1000
export const MIN_PASSWORD = 12

const derive = (password: string, salt: Buffer) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password.normalize('NFKC'), salt, 32, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (e, k) => (e ? reject(e) : resolve(k))))

export async function hashPassword(password: string) {
  const salt = randomBytes(16)
  return `${salt.toString('base64url')}.${(await derive(password, salt)).toString('base64url')}`
}

export async function checkPassword(password: string, stored: string) {
  const [salt, key] = stored.split('.')
  return timingSafeEqual(await derive(password, Buffer.from(salt, 'base64url')), Buffer.from(key, 'base64url'))
}

export const temporaryPassword = () => randomBytes(12).toString('base64url')

const hashToken = (token: string) => createHash('sha256').update(token).digest('hex')

/** One session per person: signing in ends any other session. */
export function startSession(db: Db, userId: number, now: number) {
  const token = randomBytes(32).toString('base64url')
  db.prepare('DELETE FROM sessions WHERE user_id = ? OR last_seen < ?').run(userId, now - SESSION_IDLE_MS)
  db.prepare('INSERT INTO sessions VALUES (?, ?, ?)').run(hashToken(token), userId, now)
  return token
}

export interface User {
  id: number; name: string; email: string; role: 'student' | 'staff'; status: 'pending' | 'active' | 'suspended'
  requested_module: string | null; furigana: number; must_change: number
  privacy_version: string | null; deletion_asked_at: number | null
}

export function sessionUser(db: Db, token: string, now: number): User | null {
  const id = hashToken(token)
  const row = db.prepare(`SELECT u.id, u.name, u.email, u.role, u.status, u.requested_module, u.furigana, u.must_change, u.privacy_version, u.deletion_asked_at
    FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.last_seen >= ?`).get(id, now - SESSION_IDLE_MS)
  if (!row) return null
  db.prepare('UPDATE sessions SET last_seen = ? WHERE token_hash = ?').run(now, id)
  return row as unknown as User
}

export const endSessions = (db: Db, userId: number) => db.prepare('DELETE FROM sessions WHERE user_id = ?').run(userId)

/** Counts events per key in a sliding window. Kept in memory, so it resets when the server restarts. */
export class Limiter {
  private hits = new Map<string, number[]>()
  private max: number
  private windowMs: number
  constructor(max: number, windowMs: number) { this.max = max; this.windowMs = windowMs }
  private recent(key: string, now: number) {
    const list = (this.hits.get(key) ?? []).filter((t) => t > now - this.windowMs)
    if (list.length) this.hits.set(key, list)
    else this.hits.delete(key)
    return list
  }
  blocked(key: string, now: number) { return this.recent(key, now).length >= this.max }
  add(key: string, now: number) {
    if (this.hits.size > 10_000) for (const k of [...this.hits.keys()]) this.recent(k, now)
    this.hits.set(key, [...this.recent(key, now), now])
  }
  clear(key: string) { this.hits.delete(key) }
}

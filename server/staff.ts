import { hashPassword, MIN_PASSWORD } from './auth.ts'
import type { Db } from './db.ts'

/** The password is temporary: it must be changed at the first sign-in. */
export async function createStaff(db: Db, name: string, email: string, password: string) {
  const address = email.trim().toLowerCase()
  if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) throw new Error('Give a full name and a full email address for the staff account.')
  if (password.length < MIN_PASSWORD) throw new Error(`The staff password needs at least ${MIN_PASSWORD} characters.`)
  const hash = await hashPassword(password)
  if (db.prepare('SELECT 1 FROM users WHERE email = ?').get(address)) throw new Error('This email already has an account.')
  db.prepare("INSERT INTO users (name, email, password, role, status, must_change, created_at) VALUES (?, ?, ?, 'staff', 'active', 1, ?)")
    .run(name.trim(), address, hash, Date.now())
  return address
}

/** On a new site, makes the first staff account from the host's settings. */
export async function createFirstStaff(db: Db, env: NodeJS.ProcessEnv) {
  if (!env.FIRST_STAFF_EMAIL || db.prepare("SELECT 1 FROM users WHERE role = 'staff'").get()) return false
  await createStaff(db, env.FIRST_STAFF_NAME ?? '', env.FIRST_STAFF_EMAIL, env.FIRST_STAFF_PASSWORD ?? '')
  return true
}

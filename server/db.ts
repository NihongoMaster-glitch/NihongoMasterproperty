import { existsSync, mkdirSync, readdirSync, renameSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { CATEGORIES, moduleId } from './content/categories.ts'

export type Db = DatabaseSync

/** The school's first prices, in hundredths. Used once, for a new site. After that staff change them under Books and prices. */
const FIRST_PRICES = [{ level: 1, amount: 89900, currency: 'PHP' }, { level: 2, amount: 89900, currency: 'PHP' }] as const

export function openDb(path: string): Db {
  const db = new DatabaseSync(path)
  const newPrices = !db.prepare("SELECT 1 FROM sqlite_master WHERE name = 'prices'").get()
  db.exec(`
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;
PRAGMA busy_timeout = 5000;
PRAGMA secure_delete = ON;
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student','staff')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','active','suspended')),
  requested_module TEXT, furigana INTEGER NOT NULL DEFAULT 1, must_change INTEGER NOT NULL DEFAULT 0,
  agreed_at INTEGER, created_at INTEGER NOT NULL,
  privacy_version TEXT, privacy_at INTEGER, deletion_asked_at INTEGER
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, last_seen INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS enrollments (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, module_id TEXT NOT NULL, PRIMARY KEY (user_id, module_id)
);
CREATE TABLE IF NOT EXISTS lessons_done (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, lesson_id TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (user_id, lesson_id)
);
CREATE TABLE IF NOT EXISTS cards (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, card_id TEXT NOT NULL,
  box INTEGER NOT NULL, due INTEGER NOT NULL, reviews INTEGER NOT NULL, streak INTEGER NOT NULL, PRIMARY KEY (user_id, card_id)
);
CREATE TABLE IF NOT EXISTS answers (
  id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL, topic TEXT NOT NULL, track TEXT NOT NULL, correct INTEGER NOT NULL, at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS answers_user ON answers (user_id, id);
CREATE TABLE IF NOT EXISTS activity (
  id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  track TEXT NOT NULL, title TEXT NOT NULL, detail TEXT NOT NULL, at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS activity_user ON activity (user_id, id);
CREATE TABLE IF NOT EXISTS access_log (
  id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, lesson_id TEXT NOT NULL, at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS access_user ON access_log (user_id, at);
CREATE TABLE IF NOT EXISTS assignments (
  id INTEGER PRIMARY KEY, title TEXT NOT NULL, lesson_id TEXT NOT NULL, module_id TEXT, due_at INTEGER NOT NULL, created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY, title TEXT NOT NULL, track TEXT NOT NULL, module_id TEXT, link TEXT, starts_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS submissions (
  id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, lesson_id TEXT NOT NULL,
  body TEXT NOT NULL, at INTEGER NOT NULL, feedback TEXT, feedback_at INTEGER
);
CREATE TABLE IF NOT EXISTS mocks (
  id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, module_id TEXT NOT NULL,
  question_ids TEXT NOT NULL, answers TEXT NOT NULL DEFAULT '{}', started_at INTEGER NOT NULL, ends_at INTEGER NOT NULL,
  submitted_at INTEGER, score INTEGER
);
CREATE TABLE IF NOT EXISTS jlpt_tests (
  id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, level TEXT NOT NULL, paper INTEGER NOT NULL, part INTEGER NOT NULL DEFAULT 0,
  ends_at INTEGER, answers TEXT NOT NULL DEFAULT '{}', started_at INTEGER NOT NULL, submitted_at INTEGER, rights TEXT
);
CREATE INDEX IF NOT EXISTS jlpt_tests_user ON jlpt_tests (user_id);
CREATE TABLE IF NOT EXISTS profiles (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, data TEXT NOT NULL, updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS purchases (
  id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, item TEXT NOT NULL, module_id TEXT,
  amount INTEGER NOT NULL, currency TEXT NOT NULL, paid_on TEXT NOT NULL, method TEXT NOT NULL, account TEXT NOT NULL,
  reference TEXT NOT NULL, status TEXT NOT NULL CHECK (status IN ('paid','waiting','refunded')), created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS purchases_user ON purchases (user_id);
CREATE TABLE IF NOT EXISTS certificates (
  id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, number TEXT NOT NULL UNIQUE,
  module_id TEXT NOT NULL, name TEXT NOT NULL, score INTEGER NOT NULL, issued_at INTEGER NOT NULL, UNIQUE (user_id, module_id)
);
CREATE TABLE IF NOT EXISTS pay_details (
  method TEXT PRIMARY KEY, bank TEXT NOT NULL, name TEXT NOT NULL, number TEXT NOT NULL, changed_by TEXT NOT NULL, changed_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS prices (
  module_id TEXT PRIMARY KEY, amount INTEGER NOT NULL, currency TEXT NOT NULL, note TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS exams (
  id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, name TEXT NOT NULL,
  date TEXT NOT NULL, status TEXT NOT NULL CHECK (status IN ('planned','waiting','passed','failed')), score TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS exams_user ON exams (user_id);
`)
  if (newPrices) {
    const add = db.prepare("INSERT INTO prices VALUES (?, ?, ?, '')")
    for (const p of FIRST_PRICES) for (const c of CATEGORIES) if (c.levels.includes(p.level)) add.run(moduleId(p.level, c.slug), p.amount, p.currency)
  }
  const columns = new Set((db.prepare('PRAGMA table_info(users)').all() as { name: string }[]).map((c) => c.name))
  for (const [name, type] of [['privacy_version', 'TEXT'], ['privacy_at', 'INTEGER'], ['deletion_asked_at', 'INTEGER'], ['receipt_alerts', 'INTEGER NOT NULL DEFAULT 1']]) {
    if (!columns.has(name)) db.exec(`ALTER TABLE users ADD COLUMN ${name} ${type}`)
  }
  return db
}

/** Students' own files. Kept apart so the daily copies stay small and a deleted file is really gone. */
export function openFiles(path: string): Db {
  const db = new DatabaseSync(path)
  db.exec(`
PRAGMA journal_mode = WAL;
PRAGMA busy_timeout = 5000;
PRAGMA secure_delete = ON;
CREATE TABLE IF NOT EXISTS documents (
  id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, name TEXT NOT NULL, kind TEXT NOT NULL,
  type TEXT NOT NULL, size INTEGER NOT NULL, body BLOB NOT NULL, at INTEGER NOT NULL,
  module_id TEXT, state TEXT NOT NULL DEFAULT 'sent' -- a receipt is sent, refused or used
);
CREATE INDEX IF NOT EXISTS documents_user ON documents (user_id);
`)
  const columns = new Set((db.prepare('PRAGMA table_info(documents)').all() as { name: string }[]).map((c) => c.name))
  for (const [name, type] of [['module_id', 'TEXT'], ['state', "TEXT NOT NULL DEFAULT 'sent'"]]) if (!columns.has(name)) db.exec(`ALTER TABLE documents ADD COLUMN ${name} ${type}`)
  return db
}

/** Safe while the site is running. The copy is complete before it gets its final name. */
export function backupDaily(db: Db, dir: string, now: Date, keep = 14) {
  mkdirSync(dir, { recursive: true, mode: 0o700 })
  const file = join(dir, `nexora-${now.toISOString().slice(0, 10)}.db`)
  if (existsSync(file)) return null
  rmSync(`${file}.part`, { force: true })
  db.prepare('VACUUM INTO ?').run(`${file}.part`)
  renameSync(`${file}.part`, file)
  const old = readdirSync(dir).filter((f) => /^nexora-\d{4}-\d\d-\d\d\.db$/.test(f)).sort().slice(0, -keep)
  for (const f of old) rmSync(join(dir, f))
  return file
}

export function transaction<T>(db: Db, run: () => T): T {
  db.exec('BEGIN IMMEDIATE')
  try {
    const result = run()
    db.exec('COMMIT')
    return result
  } catch (e) {
    db.exec('ROLLBACK')
    throw e
  }
}

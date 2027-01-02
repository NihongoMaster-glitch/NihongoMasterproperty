import { parseModuleId } from './content/categories.ts'
import { moduleById } from './content/index.ts'
import { transaction, type Db } from './db.ts'
import { fail, text, type Ctx, type Route } from './http.ts'
import { enrolledModules } from './study.ts'

const MB = 1024 * 1024
export const FILE_MAX = 4 * MB
const FILES_PER_STUDENT = 12
const BYTES_PER_STUDENT = 20 * MB
/** Leaves room on a 1 GB disk for the database and its daily copies. */
const BYTES_IN_ALL = 400 * MB

const RECEIPT = 'receipt'
const RECEIPTS_PER_BOOK = 3
/** Anyone can register, so files from waiting accounts can never fill the space that students need. */
const BYTES_WAITING = 100 * MB

export const DOCUMENT_KINDS = ['certificate', 'resume', 'id', 'other']
export const LEVELS = ['none', 'kana', 'N5', 'N4', 'JFT-Basic A2', 'N3', 'N2', 'N1']
export const METHODS = ['Cash', 'Bank transfer', 'GCash', 'Maya', 'PayPay', 'Credit or debit card', 'Convenience store', 'Other']
export const CURRENCIES = ['PHP', 'JPY', 'USD', 'IDR', 'VND', 'NPR', 'MMK']
const PURCHASE_STATUS = ['paid', 'waiting', 'refunded']
const EXAM_STATUS = ['planned', 'waiting', 'passed', 'failed']

const optional = (v: unknown, label: string, max: number) => (typeof v === 'string' && v.trim() ? text(v, label, max) : '')
const oneOf = (v: unknown, list: string[], label: string) => (list.includes(v as string) ? (v as string) : fail(400, `Choose ${label}.`))
function day(v: unknown, label: string) {
  const s = String(v ?? '')
  const t = /^(19|20)\d\d-\d\d-\d\d$/.test(s) ? Date.parse(`${s}T00:00:00Z`) : NaN
  return Number.isNaN(t) || new Date(t).toISOString().slice(0, 10) !== s ? fail(400, `Choose ${label}.`) : s
}

/** Money is kept in hundredths, so 1500.50 is 150050. */
function cents(v: unknown) {
  if (typeof v !== 'string' || !/^\d{1,9}(\.\d{1,2})?$/.test(v) || !(Number(v) > 0)) fail(400, 'Enter the amount as a number, like 1500 or 1500.50.')
  return Math.round(Number(v) * 100)
}

/** Where students pay. Shown only to signed-in students and staff. */
export const payDetailsOf = (db: Db) => db.prepare('SELECT method, bank, name, number, changed_by changedBy, changed_at changedAt FROM pay_details ORDER BY method DESC').all() as unknown as { method: string; bank: string; name: string; number: string; changedBy: string; changedAt: number }[]

interface PayEntry { bank?: unknown; name?: unknown; number?: unknown }
/** Checks both ways to pay first, so nothing is saved by half. An empty number means that way is not offered. */
export function readPayDetails(body: Record<string, unknown>) {
  const part = (v: unknown) => (v && typeof v === 'object' ? v : {}) as PayEntry
  const gcash = part(body.gcash), bank = part(body.bank)
  const rows: { method: string; bank: string; name: string; number: string }[] = []
  const mobile = String(gcash.number ?? '').replace(/[\s-]/g, '').replace(/^\+?63(?=9)/, '0')
  if (mobile) {
    if (!/^09\d{9}$/.test(mobile)) fail(400, 'Enter the GCash number as 11 digits, like 09XX XXX XXXX.')
    rows.push({ method: 'GCash', bank: '', name: text(gcash.name, 'The GCash account name', 100), number: mobile.replace(/(\d{4})(\d{3})(\d{4})/, '$1 $2 $3') })
  }
  const account = String(bank.number ?? '').trim()
  if (account) {
    if (!/^\d[\d -]{4,28}\d$/.test(account)) fail(400, 'Enter the bank account number with digits only.')
    rows.push({ method: 'Bank transfer', bank: text(bank.bank, 'The bank name', 100), name: text(bank.name, 'The bank account name', 100), number: account })
  }
  return rows
}
export function savePayDetails(db: Db, rows: ReturnType<typeof readPayDetails>, by: string, now: number) {
  transaction(db, () => {
    db.prepare('DELETE FROM pay_details').run()
    for (const r of rows) db.prepare('INSERT INTO pay_details VALUES (?, ?, ?, ?, ?, ?)').run(r.method, r.bank, r.name, r.number, by, now)
  })
}

interface PriceRow { moduleId: string; amount: number; currency: string; note: string }
const pricesOf = (db: Db) => (db.prepare('SELECT module_id moduleId, amount, currency, note FROM prices').all() as unknown as PriceRow[]).map((p) => ({ ...p, amount: p.amount / 100 }))

/** What anyone may see before joining: titles and counts, never lesson text, questions or answers. */
function bookView(db: Db, id: string) {
  const m = parseModuleId(id) && moduleById.get(id)
  if (!m) return fail(404, 'This book was not found.')
  return {
    units: m.units.map((u) => ({ title: u.title, summary: u.summary, questions: u.questions.length, words: u.cards.length })),
    mock: { questions: m.mock.questions, minutes: m.mock.minutes },
    price: pricesOf(db).find((p) => p.moduleId === id) ?? null,
  }
}

interface Entry { title: string; place: string; years: string }
function entries(v: unknown, label: string): Entry[] {
  if (!Array.isArray(v)) return []
  if (v.length > 12) fail(400, `${label}: add up to 12.`)
  return v.map((e: Partial<Entry> | null) => ({ title: optional(e?.title, label, 160), place: optional(e?.place, label, 160), years: optional(e?.years, label, 60) }))
    .filter((e) => e.title || e.place || e.years)
}

const EMPTY = { nameJa: '', phone: '', messenger: '', address: '', birthDate: '', nationality: '', goal: '', level: 'none', education: [] as Entry[], work: [] as Entry[], other: '' }
export function profileOf(db: Db, userId: number) {
  const row = db.prepare('SELECT data, updated_at FROM profiles WHERE user_id = ?').get(userId) as { data: string; updated_at: number } | undefined
  return { ...EMPTY, ...(row ? (JSON.parse(row.data) as typeof EMPTY) : {}), updatedAt: row?.updated_at ?? null }
}

interface FileRow { id: number; name: string; kind: string; type: string; size: number; at: number; moduleId: string | null; state: 'sent' | 'refused' | 'used' }
export const documentsOf = (files: Db, userId: number) => files.prepare('SELECT id, name, kind, type, size, at, module_id moduleId, state FROM documents WHERE user_id = ? ORDER BY id DESC').all(userId) as unknown as FileRow[]
const ownFiles = (files: Db, userId: number) => documentsOf(files, userId).filter((f) => f.kind !== RECEIPT)
const receiptsOf = (files: Db, userId: number) => documentsOf(files, userId).filter((f) => f.kind === RECEIPT)
/** Receipts that staff still have to check. */
export function openReceipts(db: Db, files: Db, userId: number) {
  const open = enrolledModules(db, userId)
  return receiptsOf(files, userId).filter((f) => f.state === 'sent' && !open.includes(f.moduleId!)).map(({ id, moduleId, at }) => ({ id, moduleId, at }))
}
export const purchasesOf = (db: Db, userId: number) =>
  (db.prepare('SELECT id, item, module_id moduleId, amount, currency, paid_on paidOn, method, account, reference, status FROM purchases WHERE user_id = ? ORDER BY paid_on DESC, id DESC').all(userId) as { amount: number }[])
    .map((p) => ({ ...p, amount: p.amount / 100 }))
export const examsOf = (db: Db, userId: number) => db.prepare('SELECT id, name, date, status, score FROM exams WHERE user_id = ? ORDER BY date DESC, id DESC').all(userId)

/** The file's own first bytes decide its type, not its name. */
function fileType(b: Buffer, name: string) {
  const head = b.subarray(0, 8).toString('latin1')
  if (head.startsWith('%PDF-')) return ['.pdf', 'application/pdf']
  if (head.startsWith('\xff\xd8\xff')) return ['.jpg', 'image/jpeg']
  if (head.startsWith('\x89PNG\r\n\x1a\n')) return ['.png', 'image/png']
  if (head.startsWith('PK\x03\x04') && /\.docx$/i.test(name)) return ['.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  return fail(400, 'Choose a PDF, JPG, PNG or Word (.docx) file.')
}

function sendFile(c: Ctx, files: Db, userId: number, id: string) {
  const f = files.prepare('SELECT name, type, body FROM documents WHERE id = ? AND user_id = ?').get(Number(id), userId) as { name: string; type: string; body: Uint8Array } | undefined
  if (!f) return fail(404, 'This file was not found.')
  c.res.setHeader('Content-Type', f.type)
  // Always saved as a file, so nothing a student uploads can run inside the site.
  c.res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(f.name).replace(/['()*]/g, (x) => `%${x.charCodeAt(0).toString(16)}`)}`)
  c.res.end(Buffer.from(f.body))
}

/** Checks the file and the space that is left, then keeps it. */
function saveFile(c: Ctx, files: Db, kind: string, moduleId: string | null = null) {
  const given = (c.query.get('name') ?? '').replace(/[\p{Cc}/\\]/gu, ' ').trim()
  const [ext, type] = fileType(c.file, given)
  if (kind === RECEIPT && ext === '.docx') fail(400, 'Choose a photo, a screenshot or a PDF of your receipt.')
  const name = `${given.replace(/\.[a-z0-9]{1,5}$/i, '').slice(0, 100) || 'File'}${ext}`
  const mine = files.prepare('SELECT COALESCE(SUM(size), 0) size FROM documents WHERE user_id = ?').get(c.user.id) as { size: number }
  if (mine.size + c.file.length > BYTES_PER_STUDENT) fail(400, `Your files can be ${BYTES_PER_STUDENT / MB} MB in all. Remove one first.`)
  const all = files.prepare('SELECT COALESCE(SUM(size), 0) size FROM documents').get() as { size: number }
  let left = BYTES_IN_ALL - all.size
  if (c.user.status === 'pending') {
    const waiting = new Set((c.db.prepare("SELECT id FROM users WHERE status = 'pending'").all() as { id: number }[]).map((u) => u.id))
    const used = (files.prepare('SELECT user_id id, SUM(size) size FROM documents GROUP BY user_id').all() as { id: number; size: number }[]).reduce((n, r) => n + (waiting.has(r.id) ? r.size : 0), 0)
    left = Math.min(left, BYTES_WAITING - used)
  }
  if (c.file.length > left) fail(507, 'The school’s file space is full. Please tell Nexora Academy staff.')
  files.prepare('INSERT INTO documents (user_id, name, kind, type, size, body, at, module_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run(c.user.id, name, kind, type, c.file.length, c.file, c.now, moduleId)
}

export interface ReceiptEvents { sent: (c: Ctx, moduleId: string) => void; refused: (studentId: number) => void }
export function recordRoutes(files: Db, student: (c: Ctx, id: string) => { id: number }, events: ReceiptEvents): Route[] {
  const ok = { ok: true }
  return [
    ['GET', /^\/api\/books\/([a-z0-9-]+)$/, 'public', (c) => bookView(c.db, c.params[0])],
    ['GET', /^\/api\/pay-details$/, 'joining', (c) => payDetailsOf(c.db).map(({ method, bank, name, number }) => ({ method, bank, name, number }))],
    ['GET', /^\/api\/staff\/pay-details$/, 'staff', (c) => payDetailsOf(c.db)],
    ['GET', /^\/api\/staff\/prices$/, 'staff', (c) => pricesOf(c.db)],
    ['POST', /^\/api\/staff\/prices\/([a-z0-9-]+)$/, 'staff', (c) => {
      const id = c.params[0]
      if (!parseModuleId(id)) fail(404, 'This book was not found.')
      if (c.body.amount === '') { c.db.prepare('DELETE FROM prices WHERE module_id = ?').run(id); return ok }
      c.db.prepare('INSERT INTO prices VALUES (?, ?, ?, ?) ON CONFLICT (module_id) DO UPDATE SET amount = excluded.amount, currency = excluded.currency, note = excluded.note')
        .run(id, cents(c.body.amount), oneOf(c.body.currency, CURRENCIES, 'a currency'), optional(c.body.note, 'The note', 120))
      return ok
    }],
    ['GET', /^\/api\/profile$/, 'student', (c) => ({ ...profileOf(c.db, c.user.id), documents: ownFiles(files, c.user.id) })],
    ['POST', /^\/api\/profile$/, 'student', (c) => {
      const b = c.body
      const name = text(b.name, 'Your full name', 100)
      const data: typeof EMPTY = {
        nameJa: optional(b.nameJa, 'Your name in Japanese', 100), phone: optional(b.phone, 'Your phone number', 40), messenger: optional(b.messenger, 'Your other contact', 120),
        address: optional(b.address, 'Your address', 300), birthDate: b.birthDate ? day(b.birthDate, 'your date of birth') : '', nationality: optional(b.nationality, 'Your nationality', 60),
        goal: optional(b.goal, 'Your goal', 600), level: oneOf(b.level, LEVELS, 'your Nihongo level'),
        education: entries(b.education, 'Education'), work: entries(b.work, 'Work experience'), other: optional(b.other, 'Other information', 1000),
      }
      transaction(c.db, () => {
        c.db.prepare('UPDATE users SET name = ? WHERE id = ?').run(name, c.user.id)
        c.db.prepare('INSERT INTO profiles VALUES (?, ?, ?) ON CONFLICT (user_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at').run(c.user.id, JSON.stringify(data), c.now)
      })
      return { name }
    }],

    ['POST', /^\/api\/documents$/, 'student', (c) => {
      const kind = oneOf(c.query.get('kind'), DOCUMENT_KINDS, 'what kind of file this is')
      if (ownFiles(files, c.user.id).length >= FILES_PER_STUDENT) fail(400, `You can keep ${FILES_PER_STUDENT} files. Remove one first.`)
      saveFile(c, files, kind)
      return ok
    }, FILE_MAX],
    ['GET', /^\/api\/documents\/(\d+)$/, 'student', (c) => sendFile(c, files, c.user.id, c.params[0])],
    ['DELETE', /^\/api\/documents\/(\d+)$/, 'student', (c) => { files.prepare('DELETE FROM documents WHERE id = ? AND user_id = ? AND kind <> ?').run(Number(c.params[0]), c.user.id, RECEIPT); return ok }],

    ['GET', /^\/api\/receipts\/([a-z0-9-]+)$/, 'joining', (c) => ({
      open: enrolledModules(c.db, c.user.id).includes(c.params[0]),
      receipts: receiptsOf(files, c.user.id).filter((f) => f.moduleId === c.params[0] && f.state !== 'used').map(({ id, name, at, state }) => ({ id, name, at, refused: state === 'refused' })),
    })],
    ['POST', /^\/api\/receipts\/([a-z0-9-]+)$/, 'joining', (c) => {
      const id = c.params[0]
      if (!parseModuleId(id)) fail(404, 'This book was not found.')
      if (enrolledModules(c.db, c.user.id).includes(id)) fail(400, 'This book is already open for you.')
      if (receiptsOf(files, c.user.id).filter((f) => f.moduleId === id && f.state === 'sent').length >= RECEIPTS_PER_BOOK) fail(400, 'Staff already have your receipts for this book. Please wait while they check.')
      saveFile(c, files, RECEIPT, id)
      events.sent(c, id)
      return ok
    }, FILE_MAX],
    // Once the book is open, the receipt stays with the payment record.
    ['DELETE', /^\/api\/receipts\/(\d+)$/, 'joining', (c) => {
      const f = receiptsOf(files, c.user.id).find((x) => x.id === Number(c.params[0])) ?? fail(404, 'This receipt was not found.')
      if (f.state === 'used' || enrolledModules(c.db, c.user.id).includes(f.moduleId!)) fail(400, 'This receipt belongs to a confirmed payment. Ask staff if you need it removed.')
      files.prepare('DELETE FROM documents WHERE id = ?').run(f.id)
      return ok
    }],
    ['POST', /^\/api\/staff\/students\/(\d+)\/receipts\/(\d+)$/, 'staff', (c) => {
      const r = files.prepare("UPDATE documents SET state = ? WHERE id = ? AND user_id = ? AND kind = ? AND state <> 'used'").run(c.body.refused ? 'refused' : 'sent', Number(c.params[1]), student(c, c.params[0]).id, RECEIPT)
      if (!r.changes) fail(404, 'This receipt was not found.')
      if (c.body.refused) events.refused(Number(c.params[0]))
      return ok
    }],

    ['GET', /^\/api\/purchases$/, 'student', (c) => purchasesOf(c.db, c.user.id)],

    ['GET', /^\/api\/exams$/, 'student', (c) => examsOf(c.db, c.user.id)],
    ['POST', /^\/api\/exams$/, 'student', (c) => {
      const n = c.db.prepare('SELECT COUNT(*) n FROM exams WHERE user_id = ?').get(c.user.id) as { n: number }
      if (n.n >= 50) fail(400, 'You can keep 50 exams. Remove one first.')
      c.db.prepare('INSERT INTO exams (user_id, name, date, status, score) VALUES (?, ?, ?, ?, ?)')
        .run(c.user.id, text(c.body.name, 'The exam name', 120), day(c.body.date, 'the exam date'), oneOf(c.body.status, EXAM_STATUS, 'the result'), optional(c.body.score, 'The score', 40))
      return ok
    }],
    ['POST', /^\/api\/exams\/(\d+)$/, 'student', (c) => {
      const r = c.db.prepare('UPDATE exams SET status = ?, score = ? WHERE id = ? AND user_id = ?')
        .run(oneOf(c.body.status, EXAM_STATUS, 'the result'), optional(c.body.score, 'The score', 40), Number(c.params[0]), c.user.id)
      return r.changes ? ok : fail(404, 'This exam was not found.')
    }],
    ['DELETE', /^\/api\/exams\/(\d+)$/, 'student', (c) => { c.db.prepare('DELETE FROM exams WHERE id = ? AND user_id = ?').run(Number(c.params[0]), c.user.id); return ok }],

    ['GET', /^\/api\/staff\/students\/(\d+)\/records$/, 'staff', (c) => {
      const { id } = student(c, c.params[0])
      return { profile: profileOf(c.db, id), documents: documentsOf(files, id), purchases: purchasesOf(c.db, id), exams: examsOf(c.db, id) }
    }],
    ['GET', /^\/api\/staff\/students\/(\d+)\/documents\/(\d+)$/, 'staff', (c) => sendFile(c, files, student(c, c.params[0]).id, c.params[1])],
    ['POST', /^\/api\/staff\/students\/(\d+)\/purchases$/, 'staff', (c) => {
      const { id } = student(c, c.params[0])
      const b = c.body
      const amount = cents(b.amount)
      const mod = b.moduleId ? String(b.moduleId) : null
      if (mod && !parseModuleId(mod)) fail(400, 'Choose a module from the list.')
      const account = optional(b.account, 'The payment account', 80)
      const reference = optional(b.reference, 'The receipt number', 60)
      if (/\d{7}/.test(account.replace(/[\s-]/g, ''))) fail(400, 'For safety, enter only the last 4 digits of the payment account.')
      if (/^\d{13,19}$/.test(reference.replace(/[\s-]/g, '')) && b.method === 'Credit or debit card') fail(400, 'Enter the receipt number, not the card number.')
      const status = oneOf(b.status, PURCHASE_STATUS, 'the payment status')
      const row = [id, text(b.item, 'What was bought', 160), mod, amount, oneOf(b.currency, CURRENCIES, 'a currency'), day(b.paidOn, 'the date'), oneOf(b.method, METHODS, 'how it was paid'), account, reference, status, c.now]
      transaction(c.db, () => {
        c.db.prepare('INSERT INTO purchases (user_id, item, module_id, amount, currency, paid_on, method, account, reference, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(...row)
        if (mod && status === 'paid') openModule(c.db, id, mod)
      })
      if (mod && status === 'paid') settleReceipts(files, id, mod)
      return ok
    }],
    ['POST', /^\/api\/staff\/purchases\/(\d+)$/, 'staff', (c) => {
      const status = oneOf(c.body.status, PURCHASE_STATUS, 'the payment status')
      const p = c.db.prepare('SELECT user_id, module_id FROM purchases WHERE id = ?').get(Number(c.params[0])) as { user_id: number; module_id: string | null } | undefined
      if (!p) return fail(404, 'This payment was not found.')
      transaction(c.db, () => {
        c.db.prepare('UPDATE purchases SET status = ? WHERE id = ?').run(status, Number(c.params[0]))
        if (p.module_id && status === 'paid') openModule(c.db, p.user_id, p.module_id)
      })
      if (p.module_id && status === 'paid') settleReceipts(files, p.user_id, p.module_id)
      return ok
    }],
    ['DELETE', /^\/api\/staff\/purchases\/(\d+)$/, 'staff', (c) => { c.db.prepare('DELETE FROM purchases WHERE id = ?').run(Number(c.params[0])); return ok }],
  ]
}
/** A paid book opens for the student, and a waiting account is accepted with it. */
function openModule(db: Db, userId: number, id: string) {
  db.prepare('INSERT OR IGNORE INTO enrollments VALUES (?, ?)').run(userId, id)
  db.prepare("UPDATE users SET status = 'active' WHERE id = ? AND status = 'pending'").run(userId)
}

/** So an old receipt never comes back as a new one, for example after a refund. */
const settleReceipts = (files: Db, userId: number, id: string) => files.prepare("UPDATE documents SET state = 'used' WHERE user_id = ? AND module_id = ? AND kind = ? AND state = 'sent'").run(userId, id, RECEIPT)

/** Books and other items this student has paid for. Null is a payment without a book, such as a class. */
export const paidItems = (db: Db, userId: number) =>
  (db.prepare("SELECT DISTINCT module_id id FROM purchases WHERE user_id = ? AND status = 'paid'").all(userId) as { id: string | null }[]).map((p) => p.id)

import type { IncomingMessage, ServerResponse } from 'node:http'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join, normalize, sep } from 'node:path'
import { checkPassword, endSessions, hashPassword, Limiter, MIN_PASSWORD, sessionUser, startSession, temporaryPassword, type User } from './auth.ts'
import { openFiles, transaction, type Db } from './db.ts'
import { CATEGORIES, moduleId, parseModuleId } from './content/categories.ts'
import { N3_COURSE, N3_PAGE } from './content/n3/index.ts'
import { N2_COURSE, N2_PAGE } from './content/n2/index.ts'
import { N1_COURSE, N1_PAGE } from './content/n1/index.ts'
import { N4_COURSE, N4_PAGE } from './content/n4/index.ts'
import { N5_COURSE, N5_PAGE } from './content/n5/index.ts'
import { cardById, LESSONS, lessonById, lessonOfQuestion, lessonsOf, mockPool, moduleById, questionById } from './content/index.ts'
import { fail, HttpError, text, type Ctx, type Route } from './http.ts'
import { PRIVACY_VERSION } from './privacy.ts'
import { CERTIFICATE_SCORE, certificatesOf, earned, findCertificate, issue } from './certificates.ts'
import type { SendMail } from './mail.ts'
import { jlptTestRoutes, jlptTestsOf } from './jlpt-tests.ts'
import { documentsOf, examsOf, openReceipts, paidItems, profileOf, purchasesOf, readPayDetails, recordRoutes, savePayDetails, type ReceiptEvents } from './records.ts'
import { SKILLS } from './content/language.ts'
import type { Question, SkillsModule } from './content/types.ts'
import { addCards, canOpen, doneLessons, dueCards, enrolledModules, languageProgress, readyToBook, REVIEW_LIMIT, reviewCard, userWeakTopics, lessonIndex, reportAnswers } from './study.ts'

const COOKIE = 'nexora_session'
const LESSONS_PER_HOUR = 60
const DAY = 86_400_000

const password = (v: unknown) => {
  const s = typeof v === 'string' ? v : ''
  if (s.length < MIN_PASSWORD) fail(400, `Use a password of at least ${MIN_PASSWORD} characters.`)
  if (s.length > 200) fail(400, 'Use a password of 200 characters or fewer.')
  return s
}
const time = (v: unknown, label: string) =>
  typeof v === 'number' && Number.isSafeInteger(v) && v > 0 && v < 4e12 ? v : fail(400, `Choose ${label}.`)
const idOf = (s: string) => Number(s)

/** Never includes the answer or the explanation. */
const publicQuestion = (q: Question) => ({ id: q.id, topic: q.topic, jp: q.jp, en: q.en, options: q.options, ...(q.audio && { audio: q.audio }) })

function moduleInfo(id: string) {
  const parsed = parseModuleId(id)
  if (!parsed) return null
  return { id, level: parsed.level, name: parsed.category.en, ja: parsed.category.ja, kanji: parsed.category.kanji, ready: moduleById.has(id) }
}
function moduleProgress(db: Db, userId: number, id: string, done: Set<string>) {
  const info = moduleInfo(id)
  if (!info) return null
  const m = moduleById.get(id)
  const passedMock = db.prepare('SELECT 1 FROM mocks WHERE user_id = ? AND module_id = ? AND submitted_at IS NOT NULL').get(userId, id)
  const units = m?.units.map((u) => ({ id: u.id, title: u.title, summary: u.summary, done: done.has(u.id) })) ?? []
  return { ...info, units, mockDone: !!passedMock, finished: units.filter((u) => u.done).length + (passedMock ? 1 : 0) }
}
const requireModule = (c: Ctx, id: string): SkillsModule => {
  const m = moduleById.get(id)
  if (!m || (c.user.role !== 'staff' && !enrolledModules(c.db, c.user.id).includes(id))) return fail(404, 'You are not enrolled in this module.')
  return m
}
const log = (c: Ctx, track: string, title: string, detail: string) =>
  c.db.prepare('INSERT INTO activity (user_id, track, title, detail, at) VALUES (?, ?, ?, ?, ?)').run(c.user.id, track, title, detail, c.now)
const recordAnswer = (c: Ctx, q: Question, correct: boolean) =>
  c.db.prepare('INSERT INTO answers (user_id, question_id, topic, track, correct, at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(c.user.id, q.id, q.topic, lessonOfQuestion.get(q.id)!.track, correct ? 1 : 0, c.now)

function lessonLabel(id: string) {
  const l = lessonById.get(id)
  if (!l) return null
  const group = l.track === 'skills' ? moduleInfo(l.group)! : SKILLS.find((s) => s.id === l.group)!
  return { title: l.title, track: l.track, group: 'level' in group ? `SSW ${group.level} ${group.name}` : group.en, kanji: group.kanji }
}

function assignmentsFor(db: Db, userId: number) {
  const mods = enrolledModules(db, userId)
  const done = db.prepare('SELECT at FROM lessons_done WHERE user_id = ? AND lesson_id = ?')
  return (db.prepare('SELECT * FROM assignments ORDER BY due_at').all() as { id: number; title: string; lesson_id: string; module_id: string | null; due_at: number; created_at: number }[])
    .filter((a) => (!a.module_id || mods.includes(a.module_id)) && lessonById.has(a.lesson_id))
    .map((a) => ({ id: a.id, title: a.title, lessonId: a.lesson_id, dueAt: a.due_at, ...pickLabel(a.lesson_id), doneAt: (done.get(userId, a.lesson_id) as { at: number } | undefined)?.at ?? null }))
}
const pickLabel = (id: string) => { const l = lessonLabel(id)!; return { track: l.track, kanji: l.kanji } }

function eventsFor(db: Db, userId: number, from: number, to: number) {
  const mods = enrolledModules(db, userId)
  return (db.prepare('SELECT * FROM events WHERE starts_at >= ? AND starts_at < ? ORDER BY starts_at').all(from, to) as { id: number; title: string; track: string; module_id: string | null; link: string | null; starts_at: number }[])
    .filter((e) => !e.module_id || mods.includes(e.module_id))
    .map((e) => ({ id: e.id, title: e.title, track: e.track, link: e.link, startsAt: e.starts_at }))
}

interface MockRow { id: number; user_id: number; module_id: string; question_ids: string; answers: string; started_at: number; ends_at: number; submitted_at: number | null; score: number | null }

const COURSES = { n5: [N5_PAGE, N5_COURSE], n4: [N4_PAGE, N4_COURSE], n3: [N3_PAGE, N3_COURSE], n2: [N2_PAGE, N2_COURSE], n1: [N1_PAGE, N1_COURSE] } as const

function report(c: Ctx, userId: number) {
  const lessons = (c.db.prepare('SELECT lesson_id, at FROM lessons_done WHERE user_id = ? ORDER BY at DESC LIMIT 100').all(userId) as { lesson_id: string; at: number }[])
    .flatMap((r) => { const l = lessonLabel(r.lesson_id); return l ? [{ at: r.at, track: l.track, title: l.title, detail: l.group }] : [] })
  const mocks = (c.db.prepare('SELECT module_id, submitted_at at, score FROM mocks WHERE user_id = ? AND submitted_at IS NOT NULL ORDER BY id DESC LIMIT 20').all(userId) as { module_id: string; at: number; score: number }[])
    .map((r) => { const m = moduleInfo(r.module_id)!; return { at: r.at, track: 'skills', title: `Mock exam: ${r.score}%`, detail: `SSW ${m.level} ${m.name}` } })
  const jlpt = jlptTestsOf(c.db, userId).map((t) => ({ at: t.submittedAt, track: 'language', title: `${t.level} practice test ${t.paper}: ${t.total} points`, detail: `JLPT ${t.level}` }))
  return { answers: reportAnswers(c.db, userId, c.now), milestones: [...lessons, ...mocks, ...jlpt].sort((a, b) => a.at - b.at) }
}

function finishMock(c: Ctx, row: MockRow) {
  const ids = JSON.parse(row.question_ids) as string[]
  const answers = JSON.parse(row.answers) as Record<string, number>
  transaction(c.db, () => {
    let right = 0
    for (const id of ids) {
      const q = questionById.get(id)
      if (!q) continue
      const correct = answers[id] === q.answer
      if (correct) right++
      recordAnswer(c, q, correct)
    }
    row.score = Math.round((100 * right) / ids.length)
    row.submitted_at = Math.min(c.now, row.ends_at)
    c.db.prepare('UPDATE mocks SET submitted_at = ?, score = ? WHERE id = ?').run(row.submitted_at, row.score, row.id)
    log(c, 'skills', `Mock exam: ${moduleInfo(row.module_id)!.name}`, `${right} of ${ids.length} correct`)
  })
}
function loadMock(c: Ctx, id: number) {
  const row = c.db.prepare('SELECT * FROM mocks WHERE id = ? AND user_id = ?').get(id, c.user.id) as unknown as MockRow | undefined
  if (!row) return fail(404, 'This mock exam was not found.')
  if (!row.submitted_at && c.now >= row.ends_at) finishMock(c, row)
  return row
}
function mockView(c: Ctx, row: MockRow) {
  const info = moduleInfo(row.module_id)!
  const answers = JSON.parse(row.answers) as Record<string, number>
  const questions = (JSON.parse(row.question_ids) as string[]).map((id) => questionById.get(id)).filter((q) => q !== undefined)
  const finished = row.submitted_at !== null
  return {
    id: row.id, module: info, remainingMs: Math.max(0, row.ends_at - c.now), finished, score: row.score, answers,
    // The English and the answers are held back until the exam is finished.
    questions: questions.map((q) => finished ? { ...publicQuestion(q), answer: q.answer, why: q.why } : { id: q.id, jp: q.jp, options: q.options.map((o) => ({ jp: o.jp, en: '' })) }),
  }
}

const needsPrivacy = (u: User) => u.role === 'student' && u.privacy_version !== PRIVACY_VERSION

/** Everything kept about one student. Questions are named by topic only, so lesson text does not leave the site. */
function personalData(db: Db, files: Db, id: number) {
  const all = (sql: string) => db.prepare(sql).all(id)
  const date = (column: string) => `strftime('%Y-%m-%dT%H:%M:%SZ', ${column} / 1000, 'unixepoch')`
  return {
    account: db.prepare(`SELECT name, email, status, requested_module AS requestedModule, ${date('created_at')} AS createdAt, ${date('agreed_at')} AS agreedToLessonRules, privacy_version AS privacyNotice, ${date('privacy_at')} AS agreedToPrivacyNotice, ${date('deletion_asked_at')} AS askedForDeletion FROM users WHERE id = ?`).get(id),
    profile: profileOf(db, id),
    documents: documentsOf(files, id),
    purchases: purchasesOf(db, id),
    officialExams: examsOf(db, id),
    modules: enrolledModules(db, id),
    lessonsFinished: all(`SELECT lesson_id AS lesson, ${date('at')} AS at FROM lessons_done WHERE user_id = ? ORDER BY at`),
    lessonsOpened: all(`SELECT lesson_id AS lesson, ${date('at')} AS at FROM access_log WHERE user_id = ? ORDER BY id`),
    answers: all(`SELECT topic, correct, ${date('at')} AS at FROM answers WHERE user_id = ? ORDER BY id`),
    reviewCards: all(`SELECT card_id AS card, box, reviews, ${date('due')} AS due FROM cards WHERE user_id = ?`),
    mockExams: all(`SELECT module_id AS module, score, ${date('started_at')} AS startedAt, ${date('submitted_at')} AS finishedAt FROM mocks WHERE user_id = ? ORDER BY id`),
    jlptPracticeTests: jlptTestsOf(db, id).map(({ submittedAt, ...t }) => ({ ...t, finishedAt: new Date(submittedAt).toISOString() })),
    certificates: certificatesOf(db, id),
    writing: all(`SELECT lesson_id AS lesson, body, ${date('at')} AS at, feedback FROM submissions WHERE user_id = ? ORDER BY id`),
    activity: all(`SELECT title, detail, ${date('at')} AS at FROM activity WHERE user_id = ? ORDER BY id`),
  }
}

const limits = () => ({ login: new Limiter(8, 15 * 60_000), loginIp: new Limiter(60, 15 * 60_000), register: new Limiter(60, 60 * 60_000) })
type Limits = ReturnType<typeof limits>

function routes(limit: Limits, secure: boolean, dummyHash: Promise<string>, school: School, files: Db, alerts: Alerts): Route[] {
  const setCookie = (res: ServerResponse, value: string, clear = false) =>
    res.setHeader('Set-Cookie', `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax${secure ? '; Secure' : ''}${clear ? '; Max-Age=0' : ''}`)
  const me = (u: User) => ({ id: u.id, name: u.name, email: u.email, role: u.role, status: u.status, furigana: !!u.furigana, mustChange: !!u.must_change,
    mustAgree: needsPrivacy(u), deletionAskedAt: u.deletion_asked_at,
    studentNo: `NX-${String(u.id).padStart(4, '0')}`, requested: u.requested_module ? moduleInfo(u.requested_module) : null })
  const userById = (db: Db, id: number) => db.prepare('SELECT id, name, email, role, status, requested_module, furigana, must_change, privacy_version, deletion_asked_at FROM users WHERE id = ?').get(id) as unknown as User
  const student = (c: Ctx, id: string) => {
    const u = userById(c.db, idOf(id))
    return u?.role === 'student' ? u : fail(404, 'Student not found.')
  }

  return [
    ['GET', /^\/api\/health$/, 'public', (c) => { c.db.prepare('SELECT 1 FROM users LIMIT 1').get(); return { ok: true } }],
    ['GET', /^\/api\/categories$/, 'public', () => CATEGORIES.map((c) => ({ slug: c.slug, en: c.en, ja: c.ja, levels: c.levels }))],
    ['GET', /^\/api\/privacy$/, 'public', () => ({ version: PRIVACY_VERSION, legalName: school.legalName || 'Nexora Academy', contact: school.privacyContact || null })],
    ['GET', /^\/api\/me$/, 'public', (c) => ({ user: c.user ? me(c.user) : null })],

    ['POST', /^\/api\/register$/, 'public', async (c) => {
      if (limit.register.blocked(c.ip, c.now)) fail(429, 'Too many new accounts from this connection. Try again in an hour.')
      const name = text(c.body.name, 'Your full name', 100)
      const email = text(c.body.email, 'Your email', 200).toLowerCase()
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail(400, 'Enter the full email address, like name@example.com.')
      const pass = password(c.body.password)
      const mod = moduleId(Number(c.body.level), String(c.body.category))
      if (!parseModuleId(mod)) fail(400, 'Choose an exam level and a job category.')
      if (c.body.agreed !== true) fail(400, 'Please agree to study lessons in this site only.')
      if (c.body.privacy !== PRIVACY_VERSION) fail(400, 'Please read and agree to the privacy notice.')
      limit.register.add(c.ip, c.now)
      const hash = await hashPassword(pass)
      if (c.db.prepare('SELECT 1 FROM users WHERE email = ?').get(email)) fail(409, 'This email already has an account. Sign in instead.')
      const { lastInsertRowid } = c.db.prepare('INSERT INTO users (name, email, password, requested_module, furigana, agreed_at, created_at, privacy_version, privacy_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
        .run(name, email, hash, mod, mod.startsWith('ssw1') ? 1 : 0, c.now, c.now, PRIVACY_VERSION, c.now)
      setCookie(c.res, startSession(c.db, Number(lastInsertRowid), c.now))
      return { user: me(userById(c.db, Number(lastInsertRowid))) }
    }],
    ['POST', /^\/api\/login$/, 'public', async (c) => {
      const email = String(c.body.email ?? '').trim().toLowerCase().slice(0, 200)
      const pass = String(c.body.password ?? '').slice(0, 200)
      if (limit.login.blocked(email, c.now) || limit.loginIp.blocked(c.ip, c.now)) fail(429, 'Too many tries. Wait 15 minutes, then try again.')
      limit.login.add(email, c.now)
      const row = c.db.prepare('SELECT id, password, status FROM users WHERE email = ?').get(email) as { id: number; password: string; status: string } | undefined
      const ok = await checkPassword(pass, row?.password ?? (await dummyHash))
      if (!row || !ok) {
        // Only wrong tries count here, so a full class on one school connection can sign in.
        limit.loginIp.add(c.ip, c.now)
        return fail(401, 'The email or password is not right.')
      }
      if (row.status === 'suspended') fail(403, 'This account is closed. Please contact Nexora Academy.')
      limit.login.clear(email)
      setCookie(c.res, startSession(c.db, row.id, c.now))
      return { user: me(userById(c.db, row.id)) }
    }],
    ['POST', /^\/api\/logout$/, 'signedIn', (c) => { endSessions(c.db, c.user.id); setCookie(c.res, '', true); return { ok: true } }],
    ['POST', /^\/api\/furigana$/, 'signedIn', (c) => { c.db.prepare('UPDATE users SET furigana = ? WHERE id = ?').run(c.body.on ? 1 : 0, c.user.id); return { ok: true } }],
    ['POST', /^\/api\/password$/, 'signedIn', async (c) => {
      const key = `change:${c.user.id}`
      if (limit.login.blocked(key, c.now)) fail(429, 'Too many tries. Wait 15 minutes, then try again.')
      limit.login.add(key, c.now)
      const next = password(c.body.next)
      const row = c.db.prepare('SELECT password FROM users WHERE id = ?').get(c.user.id) as { password: string }
      if (!(await checkPassword(String(c.body.current ?? '').slice(0, 200), row.password))) fail(400, 'Your current password is not right.')
      c.db.prepare('UPDATE users SET password = ?, must_change = 0 WHERE id = ?').run(await hashPassword(next), c.user.id)
      setCookie(c.res, startSession(c.db, c.user.id, c.now))
      return { ok: true }
    }],

    // Changing where money goes needs the password again, so an open staff screen is not enough.
    ['POST', /^\/api\/staff\/pay-details$/, 'staff', async (c) => {
      const rows = readPayDetails(c.body), key = `pay:${c.user.id}`
      if (limit.login.blocked(key, c.now)) fail(429, 'Too many tries. Wait 15 minutes, then try again.')
      const row = c.db.prepare('SELECT password FROM users WHERE id = ?').get(c.user.id) as { password: string }
      if (!(await checkPassword(String(c.body.password ?? '').slice(0, 200), row.password))) { limit.login.add(key, c.now); fail(400, 'Your password is not right. Nothing is changed.') }
      limit.login.clear(key)
      savePayDetails(c.db, rows, c.user.name, c.now)
      return { ok: true }
    }],

    ['GET', /^\/api\/staff\/alerts$/, 'staff', (c) => ({ ready: !!alerts.send, on: !!(c.db.prepare('SELECT receipt_alerts a FROM users WHERE id = ?').get(c.user.id) as { a: number }).a })],
    ['POST', /^\/api\/staff\/alerts$/, 'staff', (c) => { c.db.prepare('UPDATE users SET receipt_alerts = ? WHERE id = ?').run(c.body.on ? 1 : 0, c.user.id); return { ok: true } }],
    ['POST', /^\/api\/staff\/alerts\/test$/, 'staff', async (c) => {
      if (!alerts.send) return fail(400, 'Email is not set up yet.')
      const key = `mail:${c.user.id}`
      if (limit.login.blocked(key, c.now)) fail(429, 'Too many test emails. Wait 15 minutes, then try again.')
      limit.login.add(key, c.now)
      try { await alerts.send({ to: [c.user.email], subject: 'Test email from Nexora Academy', text: 'Email alerts work. You get an email like this when a student sends a payment receipt.\n' }) } catch (e) {
        console.error('Test email was not sent:', e instanceof Error ? e.message : e)
        fail(502, 'The email service did not accept the email. Check the email settings in HOSTING.md.')
      }
      return { ok: true }
    }],

    ['POST', /^\/api\/privacy$/, 'signedIn', (c) => {
      if (c.body.version !== PRIVACY_VERSION) fail(400, 'The privacy notice has changed. Reload the page and read it again.')
      c.db.prepare('UPDATE users SET privacy_version = ?, privacy_at = ? WHERE id = ?').run(PRIVACY_VERSION, c.now, c.user.id)
      return { user: me(userById(c.db, c.user.id)) }
    }],
    // These two stay open to students who are still waiting or have not agreed to a new notice.
    ['GET', /^\/api\/my-data$/, 'signedIn', (c) => {
      c.res.setHeader('Content-Disposition', 'attachment; filename="nexora-academy-my-data.json"')
      return personalData(c.db, files, c.user.id)
    }],
    ['POST', /^\/api\/deletion-request$/, 'signedIn', (c) => {
      if (c.user.role !== 'student') fail(403, 'This is for student accounts.')
      c.db.prepare('UPDATE users SET deletion_asked_at = ? WHERE id = ?').run(c.body.on === true ? c.now : null, c.user.id)
      return { user: me(userById(c.db, c.user.id)) }
    }],

    ['GET', /^\/api\/dashboard$/, 'student', (c) => {
      const done = doneLessons(c.db, c.user.id)
      return {
        due: Math.min(REVIEW_LIMIT, dueCards(c.db, c.user.id, c.now).length),
        assignments: assignmentsFor(c.db, c.user.id).filter((a) => !a.doneAt),
        events: eventsFor(c.db, c.user.id, c.now - 7 * DAY, c.now + 8 * DAY),
        language: languageProgress(done),
        modules: enrolledModules(c.db, c.user.id).map((m) => moduleProgress(c.db, c.user.id, m, done)).filter(Boolean),
        weak: userWeakTopics(c.db, c.user.id).slice(0, 3),
        activity: c.db.prepare('SELECT id, track, title, detail, at FROM activity WHERE user_id = ? ORDER BY id DESC LIMIT 3').all(c.user.id),
        answered: (c.db.prepare('SELECT COUNT(*) n FROM answers WHERE user_id = ?').get(c.user.id) as { n: number }).n,
      }
    }],
    ['GET', /^\/api\/language\/(n[12345])$/, 'student', (c) => {
      const [page, course] = COURSES[c.params[0] as keyof typeof COURSES]
      const done = doneLessons(c.db, c.user.id)
      return { ...page, lessons: course.flatMap((step, i) => step.map((l) => ({ id: l.id, title: l.title, summary: `${lessonLabel(l.id)!.group}: ${l.summary}`, done: done.has(l.id), section: `Step ${i + 1}` }))) }
    }],
    ['GET', /^\/api\/language\/([a-z]+)$/, 'student', (c) => {
      const skill = SKILLS.find((s) => s.id === c.params[0]) ?? fail(404, 'Page not found.')
      const done = doneLessons(c.db, c.user.id)
      return { ...skill, lessons: lessonsOf(skill.id).map((l) => ({ id: l.id, title: l.title, summary: l.summary, done: done.has(l.id), section: l.level ? `JLPT ${l.level}` : 'First steps and work' })) }
    }],
    ['GET', /^\/api\/modules\/([a-z0-9-]+)$/, 'student', (c) => {
      const id = c.params[0]
      if (!enrolledModules(c.db, c.user.id).includes(id)) fail(404, 'You are not enrolled in this module.')
      const mocks = c.db.prepare('SELECT id, started_at startedAt, ends_at endsAt, submitted_at submittedAt, score FROM mocks WHERE user_id = ? AND module_id = ? ORDER BY id DESC LIMIT 5').all(c.user.id, id) as { endsAt: number; submittedAt: number | null }[]
      return { ...moduleProgress(c.db, c.user.id, id, doneLessons(c.db, c.user.id)), mock: moduleById.get(id)?.mock ?? null,
        mocks: mocks.map((m) => ({ ...m, open: !m.submittedAt && m.endsAt > c.now })), readyToBook: readyToBook(c.db, c.user.id, id),
        certificate: { score: CERTIFICATE_SCORE, earned: earned(c.db, c.user.id, id), id: certificatesOf(c.db, c.user.id).find((x) => x.moduleId === id)?.id ?? null } }
    }],
    ['POST', /^\/api\/modules\/([a-z0-9-]+)\/certificate$/, 'student', (c) => {
      const m = requireModule(c, c.params[0])
      if (!earned(c.db, c.user.id, m.id)) fail(400, `Finish every unit and score ${CERTIFICATE_SCORE}% or more on a mock exam first.`)
      return { id: issue(c.db, c.user, m.id, c.now) }
    }],
    ['GET', /^\/api\/certificates\/(\d+)$/, 'student', (c) => findCertificate(c.db, idOf(c.params[0]), c.user.id) ?? fail(404, 'This certificate was not found.')],
    ['GET', /^\/api\/staff\/certificates\/(\d+)$/, 'staff', (c) => {
      const id = idOf(c.params[0]), found = findCertificate(c.db, id) ?? fail(404, 'This certificate was not found.')
      return { ...found, userId: (c.db.prepare('SELECT user_id u FROM certificates WHERE id = ?').get(id) as { u: number }).u }
    }],
    // Only staff can correct a name, so a certificate cannot be passed to someone else.
    ['POST', /^\/api\/staff\/certificates\/(\d+)\/name$/, 'staff', (c) => {
      const r = c.db.prepare('UPDATE certificates SET name = (SELECT name FROM users WHERE id = user_id) WHERE id = ?').run(idOf(c.params[0]))
      return r.changes ? { ok: true } : fail(404, 'This certificate was not found.')
    }],

    ['GET', /^\/api\/lessons\/([\w.-]+)$/, 'signedIn', (c) => {
      const l = canOpen(c.db, c.user, c.params[0]) ?? fail(404, 'This lesson is not open for you.')
      if (c.user.role === 'student') {
        const opened = c.db.prepare('SELECT COUNT(DISTINCT lesson_id) n FROM access_log WHERE user_id = ? AND at > ? AND lesson_id <> ?').get(c.user.id, c.now - 3_600_000, l.id) as { n: number }
        if (opened.n >= LESSONS_PER_HOUR) fail(429, 'You have opened many lessons in one hour. Take a break and come back soon.')
        c.db.prepare('INSERT INTO access_log (user_id, lesson_id, at) VALUES (?, ?, ?)').run(c.user.id, l.id, c.now)
      }
      const siblings = lessonsOf(l.group)
      const at = siblings.indexOf(l)
      const sub = c.db.prepare('SELECT body, at, feedback FROM submissions WHERE user_id = ? AND lesson_id = ? ORDER BY id DESC LIMIT 1').get(c.user.id, l.id)
      return { id: l.id, title: l.title, track: l.track, group: l.group, level: l.level ?? null, label: lessonLabel(l.id)!.group, blocks: l.blocks, questions: l.questions.map(publicQuestion), cards: l.cards.length,
        position: at + 1, total: siblings.length, next: siblings[at + 1]?.id ?? null, done: doneLessons(c.db, c.user.id).has(l.id), submission: sub ?? null }
    }],
    ['POST', /^\/api\/lessons\/([\w.-]+)\/done$/, 'student', (c) => {
      const l = canOpen(c.db, c.user, c.params[0]) ?? fail(404, 'This lesson is not open for you.')
      if (l.blocks.some((b) => b.type === 'compose') && !c.db.prepare('SELECT 1 FROM submissions WHERE user_id = ? AND lesson_id = ?').get(c.user.id, l.id)) fail(400, 'Send your writing to your teacher first.')
      const answered = new Set((c.db.prepare('SELECT DISTINCT question_id id FROM answers WHERE user_id = ?').all(c.user.id) as { id: string }[]).map((r) => r.id))
      const left = l.questions.filter((q) => !answered.has(q.id)).length
      if (left) fail(400, `Answer every question first. ${left} left.`)
      return transaction(c.db, () => {
        const isNew = Number(c.db.prepare('INSERT OR IGNORE INTO lessons_done VALUES (?, ?, ?)').run(c.user.id, l.id, c.now).changes) > 0
        const added = addCards(c.db, c.user.id, l.cards, c.now)
        if (isNew) log(c, l.track, l.title, `Finished in ${lessonLabel(l.id)!.group}`)
        return { cardsAdded: added }
      })
    }],
    ['POST', /^\/api\/lessons\/([\w.-]+)\/submission$/, 'student', (c) => {
      const l = canOpen(c.db, c.user, c.params[0]) ?? fail(404, 'This lesson is not open for you.')
      if (!l.blocks.some((b) => b.type === 'compose')) fail(400, 'This lesson has no writing task.')
      const body = text(c.body.body, 'Your writing', 2000)
      const today = c.db.prepare('SELECT COUNT(*) n FROM submissions WHERE user_id = ? AND at > ?').get(c.user.id, c.now - DAY) as { n: number }
      if (today.n >= 10) fail(429, 'You can send 10 pieces of writing a day.')
      c.db.prepare('INSERT INTO submissions (user_id, lesson_id, body, at) VALUES (?, ?, ?, ?)').run(c.user.id, l.id, body, c.now)
      log(c, l.track, l.title, 'Sent to your teacher')
      return { ok: true }
    }],
    ['POST', /^\/api\/answers$/, 'student', (c) => {
      const q = questionById.get(String(c.body.questionId)) ?? fail(404, 'Question not found.')
      const lesson = lessonOfQuestion.get(q.id)!
      if (!canOpen(c.db, c.user, lesson.id)) fail(404, 'Question not found.')
      if (!Number.isInteger(c.body.choice) || !q.options[c.body.choice as number]) fail(400, 'Choose one answer.')
      const open = c.db.prepare('SELECT question_ids FROM mocks WHERE user_id = ? AND submitted_at IS NULL AND ends_at > ?').all(c.user.id, c.now) as { question_ids: string }[]
      if (open.some((m) => (JSON.parse(m.question_ids) as string[]).includes(q.id))) fail(409, 'Finish your mock exam first. This question is in it.')
      const correct = c.body.choice === q.answer
      recordAnswer(c, q, correct)
      return { correct, answer: q.answer, why: q.why }
    }],

    ['GET', /^\/api\/review$/, 'student', (c) => {
      const due = dueCards(c.db, c.user.id, c.now)
      const total = (c.db.prepare('SELECT COUNT(*) n FROM cards WHERE user_id = ?').get(c.user.id) as { n: number }).n
      return { due: due.length, total, card: due[0] ? { id: due[0].id, front: due[0].front } : null }
    }],
    ['POST', /^\/api\/review\/flip$/, 'student', (c) => {
      const id = String(c.body.id)
      if (!c.db.prepare('SELECT 1 FROM cards WHERE user_id = ? AND card_id = ?').get(c.user.id, id)) fail(404, 'Card not found.')
      const card = cardById.get(id) ?? fail(404, 'Card not found.')
      return { reading: card.reading, meaning: card.meaning }
    }],
    ['POST', /^\/api\/review\/grade$/, 'student', (c) => {
      if (!reviewCard(c.db, c.user.id, String(c.body.id), c.body.knew === true, c.now)) fail(409, 'This card is not due now.')
      return { ok: true }
    }],
    ['POST', /^\/api\/review\/finish$/, 'student', (c) => {
      const n = Number(c.body.count)
      if (!Number.isInteger(n) || n < 1 || n > 500) fail(400, 'Nothing to record.')
      log(c, 'language', 'My Daily Review', `${n} ${n === 1 ? 'card' : 'cards'} reviewed`)
      return { ok: true }
    }],

    ['GET', /^\/api\/assignments$/, 'student', (c) => assignmentsFor(c.db, c.user.id)],
    ['GET', /^\/api\/activity$/, 'student', (c) => c.db.prepare('SELECT id, track, title, detail, at FROM activity WHERE user_id = ? ORDER BY id DESC LIMIT 100').all(c.user.id)],
    ['GET', /^\/api\/index\/(language|skills)$/, 'student', (c) => lessonIndex(c.db, c.user.id, c.params[0] as 'language' | 'skills').map(({ group, ...l }) => ({ ...l, group: lessonLabel(l.id)!.group, groupId: group }))],
    ['GET', /^\/api\/report$/, 'student', (c) => report(c, c.user.id)],
    ['GET', /^\/api\/schedule$/, 'student', (c) => {
      const from = Number(c.query.get('from')), to = Number(c.query.get('to'))
      if (!(to > from) || to - from > 40 * DAY) fail(400, 'Choose a week.')
      return { events: eventsFor(c.db, c.user.id, from, to), assignments: assignmentsFor(c.db, c.user.id).filter((a) => a.dueAt >= from && a.dueAt < to) }
    }],
    ['GET', /^\/api\/weak$/, 'student', (c) => userWeakTopics(c.db, c.user.id)],
    ['GET', /^\/api\/weak\/practice$/, 'student', (c) => {
      const topic = c.query.get('topic') ?? ''
      const pool = LESSONS.filter((l) => l.questions.some((q) => q.topic === topic) && canOpen(c.db, c.user, l.id)).flatMap((l) => l.questions.filter((q) => q.topic === topic))
      if (!pool.length || !userWeakTopics(c.db, c.user.id).some((t) => t.topic === topic)) fail(404, 'This topic is not in your weak areas now.')
      const last = new Map((c.db.prepare('SELECT question_id id, MAX(id) n FROM answers WHERE user_id = ? GROUP BY question_id').all(c.user.id) as { id: string; n: number }[]).map((r) => [r.id, r.n]))
      return { topic, questions: pool.sort((a, b) => (last.get(a.id) ?? 0) - (last.get(b.id) ?? 0)).slice(0, 10).map(publicQuestion) }
    }],

    ['POST', /^\/api\/modules\/([a-z0-9-]+)\/mock$/, 'student', (c) => {
      const m = requireModule(c, c.params[0])
      const done = doneLessons(c.db, c.user.id)
      if (!m.units.every((u) => done.has(u.id))) fail(400, 'Finish units 1 to 5 first.')
      const open = c.db.prepare('SELECT id FROM mocks WHERE user_id = ? AND module_id = ? AND submitted_at IS NULL AND ends_at > ?').get(c.user.id, m.id, c.now) as { id: number } | undefined
      if (open) return { id: open.id }
      const pool = mockPool(m)
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]] }
      const r = c.db.prepare('INSERT INTO mocks (user_id, module_id, question_ids, started_at, ends_at) VALUES (?, ?, ?, ?, ?)')
        .run(c.user.id, m.id, JSON.stringify(pool.slice(0, m.mock.questions).map((q) => q.id)), c.now, c.now + m.mock.minutes * 60_000)
      return { id: Number(r.lastInsertRowid) }
    }],
    ['GET', /^\/api\/mocks\/(\d+)$/, 'student', (c) => mockView(c, loadMock(c, idOf(c.params[0])))],
    ['POST', /^\/api\/mocks\/(\d+)\/answer$/, 'student', (c) => {
      const row = loadMock(c, idOf(c.params[0]))
      if (row.submitted_at) fail(409, 'This mock exam is finished.')
      const id = String(c.body.questionId)
      if (!(JSON.parse(row.question_ids) as string[]).includes(id) || !questionById.get(id)?.options[c.body.choice as number]) fail(400, 'Choose one answer.')
      c.db.prepare('UPDATE mocks SET answers = ? WHERE id = ?').run(JSON.stringify({ ...JSON.parse(row.answers), [id]: c.body.choice }), row.id)
      return { ok: true }
    }],
    ['POST', /^\/api\/mocks\/(\d+)\/submit$/, 'student', (c) => {
      const row = loadMock(c, idOf(c.params[0]))
      if (!row.submitted_at) finishMock(c, row)
      return mockView(c, row)
    }],

    ['GET', /^\/api\/staff\/options$/, 'staff', () => ({
      modules: CATEGORIES.flatMap((k) => k.levels.map((l) => moduleInfo(moduleId(l, k.slug)))),
      lessons: LESSONS.map((l) => ({ id: l.id, title: l.title, group: `${lessonLabel(l.id)!.group}${l.level ? ` (${l.level})` : ''}` })),
    })],
    ['GET', /^\/api\/staff\/students$/, 'staff', (c) =>
      (c.db.prepare(`SELECT u.*, (SELECT COUNT(*) FROM lessons_done d WHERE d.user_id = u.id) lessons, (SELECT MAX(at) FROM activity a WHERE a.user_id = u.id) active_at
        FROM users u WHERE role = 'student' ORDER BY status = 'pending' DESC, name`).all() as unknown as (User & { created_at: number; lessons: number; active_at: number | null })[])
        .map((u) => ({ ...me(u), createdAt: u.created_at, lessons: u.lessons, activeAt: u.active_at, modules: enrolledModules(c.db, u.id), receipts: openReceipts(c.db, files, u.id) }))],
    ['GET', /^\/api\/staff\/students\/(\d+)$/, 'staff', (c) => {
      const u = student(c, c.params[0])
      const done = doneLessons(c.db, u.id)
      return { ...me(u), certificates: certificatesOf(c.db, u.id), paid: paidItems(c.db, u.id), receipts: openReceipts(c.db, files, u.id), modules: enrolledModules(c.db, u.id).map((m) => moduleProgress(c.db, u.id, m, done)).filter(Boolean), language: languageProgress(done), weak: userWeakTopics(c.db, u.id),
        activity: c.db.prepare('SELECT id, track, title, detail, at FROM activity WHERE user_id = ? ORDER BY id DESC LIMIT 20').all(u.id),
        mocks: c.db.prepare('SELECT id, module_id moduleId, submitted_at submittedAt, score FROM mocks WHERE user_id = ? AND submitted_at IS NOT NULL ORDER BY id DESC LIMIT 10').all(u.id), jlptTests: jlptTestsOf(c.db, u.id) }
    }],
    ['GET', /^\/api\/staff\/students\/(\d+)\/report$/, 'staff', (c) => { const u = student(c, c.params[0]); return { name: u.name, ...report(c, u.id) } }],
    ['POST', /^\/api\/staff\/students\/(\d+)$/, 'staff', (c) => {
      const u = student(c, c.params[0])
      const status = c.body.status
      const mods = c.body.modules
      if (status !== 'active' && status !== 'suspended' && status !== 'pending') return fail(400, 'Choose a status.')
      if (!Array.isArray(mods) || !mods.every((m) => typeof m === 'string' && parseModuleId(m))) return fail(400, 'Choose modules from the list.')
      const paid = paidItems(c.db, u.id), open = enrolledModules(c.db, u.id)
      const unpaid = mods.find((m) => !open.includes(m) && !paid.includes(m))
      if (unpaid) return fail(400, `Record the payment for SSW ${moduleInfo(unpaid)!.level} ${moduleInfo(unpaid)!.name} first. The book then opens by itself.`)
      if (status === 'active' && u.status !== 'active' && !paid.length && !open.length) return fail(400, 'Record the payment first. The account then opens by itself.')
      transaction(c.db, () => {
        c.db.prepare('UPDATE users SET status = ? WHERE id = ?').run(status, u.id)
        c.db.prepare('DELETE FROM enrollments WHERE user_id = ?').run(u.id)
        for (const m of new Set(mods)) c.db.prepare('INSERT INTO enrollments VALUES (?, ?)').run(u.id, m)
        if (status === 'suspended') endSessions(c.db, u.id)
      })
      return { ok: true }
    }],
    ['DELETE', /^\/api\/staff\/students\/(\d+)$/, 'staff', (c) => {
      const u = student(c, c.params[0])
      if (u.status === 'active') fail(400, 'Close the account first, then delete it.')
      files.prepare('DELETE FROM documents WHERE user_id = ?').run(u.id)
      c.db.prepare('DELETE FROM users WHERE id = ?').run(u.id)
      return { ok: true }
    }],
    ['POST', /^\/api\/staff\/students\/(\d+)\/reset$/, 'staff', async (c) => {
      const u = student(c, c.params[0])
      const temp = temporaryPassword()
      c.db.prepare('UPDATE users SET password = ?, must_change = 1 WHERE id = ?').run(await hashPassword(temp), u.id)
      endSessions(c.db, u.id)
      limit.login.clear(u.email)
      return { password: temp }
    }],
    ['GET', /^\/api\/staff\/assignments$/, 'staff', (c) => (c.db.prepare('SELECT * FROM assignments ORDER BY due_at DESC LIMIT 200').all() as { id: number; title: string; lesson_id: string; module_id: string | null; due_at: number }[])
      .map((a) => ({ id: a.id, title: a.title, dueAt: a.due_at, lesson: lessonLabel(a.lesson_id)?.title ?? 'Removed lesson', module: a.module_id ? moduleInfo(a.module_id) : null }))],
    ['POST', /^\/api\/staff\/assignments$/, 'staff', (c) => {
      const l = lessonById.get(String(c.body.lessonId)) ?? fail(400, 'Choose a lesson.')
      const mod = l.track === 'skills' ? l.group : (c.body.moduleId ? String(c.body.moduleId) : null)
      if (mod && !parseModuleId(mod)) fail(400, 'Choose who it is for.')
      c.db.prepare('INSERT INTO assignments (title, lesson_id, module_id, due_at, created_at) VALUES (?, ?, ?, ?, ?)')
        .run(text(c.body.title, 'A title', 120), l.id, mod, time(c.body.dueAt, 'a due date'), c.now)
      return { ok: true }
    }],
    ['DELETE', /^\/api\/staff\/assignments\/(\d+)$/, 'staff', (c) => { c.db.prepare('DELETE FROM assignments WHERE id = ?').run(idOf(c.params[0])); return { ok: true } }],
    ['GET', /^\/api\/staff\/events$/, 'staff', (c) => (c.db.prepare('SELECT * FROM events WHERE starts_at > ? ORDER BY starts_at LIMIT 200').all(c.now - DAY) as { id: number; title: string; track: string; module_id: string | null; link: string | null; starts_at: number }[])
      .map((e) => ({ id: e.id, title: e.title, track: e.track, link: e.link, startsAt: e.starts_at, module: e.module_id ? moduleInfo(e.module_id) : null }))],
    ['POST', /^\/api\/staff\/events$/, 'staff', (c) => {
      const link = c.body.link ? text(c.body.link, 'The link', 500) : null
      if (link && !/^https:\/\/[^\s]+$/.test(link)) fail(400, 'Start the class link with https://')
      const mod = c.body.moduleId ? String(c.body.moduleId) : null
      if (mod && !parseModuleId(mod)) fail(400, 'Choose who it is for.')
      c.db.prepare('INSERT INTO events (title, track, module_id, link, starts_at) VALUES (?, ?, ?, ?, ?)')
        .run(text(c.body.title, 'A title', 120), c.body.track === 'skills' ? 'skills' : 'language', mod, link, time(c.body.startsAt, 'a date and time'))
      return { ok: true }
    }],
    ['DELETE', /^\/api\/staff\/events\/(\d+)$/, 'staff', (c) => { c.db.prepare('DELETE FROM events WHERE id = ?').run(idOf(c.params[0])); return { ok: true } }],
    ['GET', /^\/api\/staff\/submissions$/, 'staff', (c) => (c.db.prepare(`SELECT s.id, s.body, s.at, s.feedback, s.lesson_id, u.name FROM submissions s JOIN users u ON u.id = s.user_id
      ORDER BY s.feedback IS NOT NULL, s.id DESC LIMIT 100`).all() as { lesson_id: string }[]).map(({ lesson_id, ...s }) => ({ ...s, lesson: lessonLabel(lesson_id)?.title ?? '' }))],
    ['POST', /^\/api\/staff\/submissions\/(\d+)$/, 'staff', (c) => {
      const r = c.db.prepare('UPDATE submissions SET feedback = ?, feedback_at = ? WHERE id = ?').run(text(c.body.feedback, 'Your feedback', 2000), c.now, idOf(c.params[0]))
      return r.changes ? { ok: true } : fail(404, 'Writing not found.')
    }],
    ...jlptTestRoutes,
    ...recordRoutes(files, student, receiptEvents(alerts)),
  ]
}

const TYPES: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon' }

async function readBytes(req: IncomingMessage, max: number, tooBig: string) {
  const chunks: Buffer[] = []
  let size = 0
  for await (const chunk of req) {
    size += (chunk as Buffer).length
    if (size > max) fail(413, tooBig)
    chunks.push(chunk as Buffer)
  }
  return Buffer.concat(chunks)
}
async function readFile(req: IncomingMessage, max: number) {
  // A browser cannot send this type from another site without asking first.
  if (req.headers['content-type'] !== 'application/octet-stream') fail(415, 'Send a file.')
  return readBytes(req, max, `This file is too big. Use a file of ${max / 1024 / 1024} MB or less.`)
}
async function readBody(req: IncomingMessage) {
  if (!/^application\/json\b/.test(req.headers['content-type'] ?? '')) fail(415, 'Send JSON.')
  const bytes = await readBytes(req, 64 * 1024, 'That is too long.')
  try {
    const v = JSON.parse(bytes.toString('utf8') || '{}')
    return v && typeof v === 'object' ? (v as Record<string, unknown>) : {}
  } catch { return fail(400, 'Send valid JSON.') }
}

export interface School { legalName?: string; privacyContact?: string }
interface Alerts { send: SendMail | null; siteUrl: string }

/** Tells staff that a receipt is waiting. The email names the book only, so student data stays on the site. */
function receiptEvents({ send, siteUrl }: Alerts): ReceiptEvents {
  // A student who sends several files causes one email, and nobody can flood the staff mailbox.
  const perStudent = new Limiter(1, 10 * 60_000), inAll = new Limiter(30, 60 * 60_000)
  return {
    sent(c, moduleId) {
      const key = String(c.user.id)
      if (!send || perStudent.blocked(key, c.now) || inAll.blocked('all', c.now)) return
      const to = (c.db.prepare("SELECT email FROM users WHERE role = 'staff' AND status = 'active' AND receipt_alerts = 1").all() as { email: string }[]).map((u) => u.email)
      if (!to.length) return
      perStudent.add(key, c.now)
      inAll.add('all', c.now)
      const m = moduleInfo(moduleId)!
      // The student never waits for the email, and a failed email never loses the receipt.
      send({ to, subject: 'A student sent a payment receipt', text: `A student sent a payment receipt for SSW ${m.level} ${m.name}.\n\nThe student was told to wait 3 to 5 minutes.\n\n1. Sign in as staff and open Students.\n2. Check that the money is in your GCash or bank account.\n3. Choose Record payment.\n${siteUrl ? `\n${siteUrl}\n` : ''}\nTo stop these emails, open My Account on the staff site.\n` })
        .catch((e) => console.error('Receipt alert was not sent:', e instanceof Error ? e.message : e))
    },
    refused: (studentId) => perStudent.clear(String(studentId)),
  }
}

export interface AppOptions { sendMail?: SendMail | null; siteUrl?: string; db: Db; files?: Db; school?: School; staticDir?: string; secure?: boolean; ipHeader?: string; clock?: () => number }

export function createApp({ db, files = openFiles(':memory:'), staticDir, secure = false, ipHeader, school = {}, sendMail = null, siteUrl = '', clock = Date.now }: AppOptions) {
  const table = routes(limits(), secure, hashPassword(temporaryPassword()), school, files, { send: sendMail, siteUrl })
  // After an older backup is restored, a student number can be used again. Files without their student go first.
  const known = new Set((db.prepare('SELECT id FROM users').all() as { id: number }[]).map((u) => u.id))
  for (const { id } of files.prepare('SELECT DISTINCT user_id id FROM documents').all() as { id: number }[]) if (!known.has(id)) files.prepare('DELETE FROM documents WHERE user_id = ?').run(id)

  return async (req: IncomingMessage, res: ServerResponse) => {
    const url = new URL(req.url ?? '/', 'http://local')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Referrer-Policy', 'same-origin')
    res.setHeader('Permissions-Policy', 'microphone=(self), camera=(), geolocation=()')
    res.setHeader('Content-Security-Policy', "default-src 'self'; img-src 'self' data:; media-src 'self' blob:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'")
    if (secure) res.setHeader('Strict-Transport-Security', 'max-age=31536000')

    if (!url.pathname.startsWith('/api/')) return serveStatic(req, res, url.pathname, staticDir)

    res.setHeader('Cache-Control', 'no-store')
    const send = (status: number, value: unknown) => {
      res.statusCode = status
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.end(JSON.stringify(value))
    }
    try {
      const method = req.method ?? 'GET'
      if (method !== 'GET') {
        const origin = req.headers.origin
        if (origin && URL.parse(origin)?.host !== req.headers.host) fail(403, 'This request came from another site.')
      }
      const now = clock()
      const token = /(?:^|;\s*)nexora_session=([\w-]+)/.exec(req.headers.cookie ?? '')?.[1]
      const user = token ? sessionUser(db, token, now) : null
      const matches = table.flatMap((r) => { const m = r[1].exec(url.pathname); return m ? [{ r, params: m.slice(1) }] : [] })
      const hit = matches.find((m) => m.r[0] === method) ?? fail(matches.length ? 405 : 404, 'Page not found.')
      const [, , access, handler, upload] = hit.r
      if (access !== 'public') {
        if (!user) return send(401, { error: 'Please sign in again.' })
        if (access !== 'signedIn' || url.pathname.startsWith('/api/lessons/')) {
          if (user.status !== 'active' && !(access === 'joining' && user.status === 'pending')) fail(403, 'Your account is waiting for approval.')
          if (user.must_change) fail(403, 'Change your password first.')
          if (needsPrivacy(user)) fail(403, 'Read the privacy notice first.')
        }
        if ((access === 'student' || access === 'staff') && user.role !== access || access === 'joining' && user.role !== 'student') fail(403, 'This page is not for your account.')
      }
      const forwarded = ipHeader ? String(req.headers[ipHeader] ?? '').split(',').at(-1)?.trim() : ''
      const file = upload ? await readFile(req, upload) : Buffer.alloc(0)
      const body = method === 'POST' && !upload ? await readBody(req) : {}
      const value = await handler({ db, user: user as User, body, file, query: url.searchParams, params: hit.params, now, res, ip: forwarded || (req.socket.remoteAddress ?? '') })
      // A download has already been sent by its handler.
      if (value !== undefined) send(200, value)
    } catch (e) {
      if (e instanceof HttpError) return send(e.status, { error: e.message })
      console.error(e)
      send(500, { error: 'Something went wrong on our side. Please try again.' })
    }
  }
}

function serveStatic(req: IncomingMessage, res: ServerResponse, pathname: string, dir?: string) {
  let path = '/'
  try { path = normalize(decodeURIComponent(pathname)) } catch { /* fall through to the app page */ }
  let file = dir && join(dir, path)
  if (!dir || !file || (req.method !== 'GET' && req.method !== 'HEAD') || path.includes('\0') || !file.startsWith(join(dir, sep))) {
    res.statusCode = 404
    return void res.end('Not found')
  }
  if (!existsSync(file) || !statSync(file).isFile()) {
    // Lesson addresses contain dots, so only known file types count as missing files.
    if (TYPES[extname(path)]) { res.statusCode = 404; return void res.end('Not found') }
    file = join(dir, 'index.html')
  }
  res.setHeader('Content-Type', TYPES[extname(file)] ?? 'application/octet-stream')
  res.setHeader('Cache-Control', path.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache')
  if (req.method === 'HEAD') return void res.end()
  createReadStream(file).on('error', () => res.destroy()).pipe(res)
}

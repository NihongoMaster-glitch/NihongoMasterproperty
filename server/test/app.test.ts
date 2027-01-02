import assert from 'node:assert/strict'
import { createServer, type Server } from 'node:http'
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { after, before, test } from 'node:test'
import { createApp } from '../app.ts'
import { hashPassword } from '../auth.ts'
import { CATEGORIES, moduleId } from '../content/categories.ts'
import { N3_COURSE } from '../content/n3/index.ts'
import { N2_COURSE } from '../content/n2/index.ts'
import { N1_COURSE } from '../content/n1/index.ts'
import { N4_COURSE } from '../content/n4/index.ts'
import { N5_COURSE } from '../content/n5/index.ts'
import { JLPT_TESTS, score } from '../content/jlpt-test.ts'
import { lessonById, LESSONS, MODULES, mockPool, moduleById, questionById } from '../content/index.ts'
import { backupDaily, openDb, openFiles, type Db } from '../db.ts'
import { brevoMailer, type Mail } from '../mail.ts'
import { PRIVACY_VERSION } from '../privacy.ts'
import { FILE_MAX } from '../records.ts'
import { changes, niceMax, weekly } from '../../src/report.ts'
import { weakTopics } from '../study.ts'

const DAY = 86_400_000
const files = openFiles(':memory:')
const mails: Mail[] = []
let mailFails = false
let db: Db, server: Server, base: string
let now = Date.UTC(2027, 0, 4, 9)

function client() {
  let cookie = ''
  // oxlint-disable-next-line no-explicit-any
  const call = async (method: string, path: string, body?: unknown, headers: Record<string, string> = {}) => {
    const res = await fetch(base + path, { method, headers: { ...(body !== undefined && { 'content-type': 'application/json' }), cookie, ...headers }, body: body === undefined ? undefined : JSON.stringify(body) })
    const set = res.headers.getSetCookie()[0]
    if (set) cookie = set.split(';')[0]
    return { status: res.status, set, body: (await res.json()) as any }
  }
  return { get cookie() { return cookie }, get: (p: string) => call('GET', p), post: (p: string, b: unknown = {}, h?: Record<string, string>) => call('POST', p, b, h), del: (p: string) => call('DELETE', p) }
}
type Client = ReturnType<typeof client>
const form = (email: string, extra = {}) => ({ name: 'Test Student', email, password: 'correct horse battery', level: 1, category: 'agriculture', agreed: true, privacy: PRIVACY_VERSION, ...extra })
const staff = client()

async function newStudent(email: string, modules = ['ssw1-agriculture']) {
  const c = client()
  const { body } = await c.post('/api/register', form(email))
  const path = `/api/staff/students/${body.user.id}`
  const paid = { amount: '899', currency: 'PHP', paidOn: '2027-01-02', method: 'GCash', status: 'paid' }
  for (const moduleId of modules) assert.equal((await staff.post(`${path}/purchases`, { ...paid, item: 'Book', moduleId })).status, 200)
  if (!modules.length) {
    assert.equal((await staff.post(`${path}/purchases`, { ...paid, item: 'Speaking class' })).status, 200)
    assert.equal((await staff.post(path, { status: 'active', modules })).status, 200)
  }
  return Object.assign(c, { id: body.user.id as number })
}
async function finishLesson(c: Client, id: string, right = true) {
  for (const q of lessonById.get(id)!.questions) {
    const r = await c.post('/api/answers', { questionId: q.id, choice: right ? q.answer : (q.answer + 1) % q.options.length })
    assert.equal(r.body.correct, right)
  }
  return c.post(`/api/lessons/${id}/done`)
}

before(async () => {
  db = openDb(':memory:')
  db.prepare("INSERT INTO users (name, email, password, role, status, created_at) VALUES ('Staff', 'staff@example.com', ?, 'staff', 'active', 0)").run(await hashPassword('staff password 123'))
  const dist = mkdtempSync(join(tmpdir(), 'nexora-'))
  writeFileSync(join(dist, 'index.html'), 'app page')
  const app = createApp({ db, files, staticDir: dist, clock: () => now, siteUrl: 'https://study.example.com', sendMail: async (m) => { if (mailFails) throw new Error('down'); mails.push(m) } })
  server = createServer((q, s) => void app(q, s)).listen(0, '127.0.0.1')
  await new Promise((r) => server.once('listening', r))
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
  assert.equal((await staff.post('/api/login', { email: 'staff@example.com', password: 'staff password 123' })).status, 200)
})
after(() => { server.close(); db.close() })

test('content: every question has one valid answer and enough options', () => {
  for (const q of questionById.values()) {
    assert.ok(q.options[q.answer], q.id)
    assert.ok(q.options.length >= 3, q.id)
    assert.equal(new Set(q.options.map((o) => o.jp)).size, q.options.length, q.id)
  }
  for (const m of MODULES) assert.ok(mockPool(m).length >= m.mock.questions, m.id)
  const expected = CATEGORIES.flatMap((c) => c.levels.map((l) => moduleId(l, c.slug)))
  assert.deepEqual(MODULES.map((m) => m.id).sort(), expected.sort(), 'every job category has a module')
  for (const m of MODULES) assert.equal(m.units.length, 5, m.id)
})

test('content: SSW 1 Japanese has a reading for every kanji', () => {
  const bare = (s: string) => /[一-龥々]/.test(s.replace(/\{[^|}]+\|[ぁ-んー]+\}/g, ''))
  for (const m of MODULES.filter((x) => x.level === 1)) for (const q of mockPool(m)) {
    for (const s of [q.jp, ...q.options.map((o) => o.jp)]) assert.ok(!bare(s), `${q.id}: ${s}`)
  }
})

for (const [level, course, heardId, kanjiId] of [['N5', N5_COURSE, 'listen-numbers', 'numbers-1'], ['N4', N4_COURSE, 'listen-tasks', 'seasons'], ['N3', N3_COURSE, 'tasks', 'government'], ['N2', N2_COURSE, 'tasks', 'land'], ['N1', N1_COURSE, 'tasks', 'government']] as const) test(`content: the ${level} course is complete, readable and in steps`, async () => {
  const key = level.toLowerCase()
  const bare = (s: string) => /[一-龥々]/.test(s.replace(/\{[^|}]+\|[ぁ-んー]+\}/g, ''))
  const lessons = LESSONS.filter((l) => l.level === level)
  assert.deepEqual(course.flat().map((l) => l.id).sort(), lessons.map((l) => l.id).sort(), 'every lesson is in one step')
  for (const step of course) assert.ok(step.length >= 5)
  for (const l of lessons) {
    assert.ok(!l.title.includes('{'), l.title)
    const lines = l.blocks.flatMap((b) => b.type === 'passage' ? b.jp : b.type === 'examples' || b.type === 'speak' ? b.lines.map((x) => x.jp) : [])
    for (const s of lines) assert.ok(!bare(s), `${l.id}: ${s}`)
    for (const q of l.questions.filter((x) => !x.generated)) for (const s of [q.jp, ...q.options.map((o) => o.jp), ...(q.audio ?? [])]) assert.ok(!bare(s), `${q.id}: ${s}`)
    for (const q of l.questions) assert.equal(new Set(q.options.map((o) => o.jp)).size, l.questions.length < 4 && q.generated ? q.options.length : 4, q.id)
  }
  const c = await newStudent(`${key}@example.com`)
  const page = (await c.get(`/api/language/${key}`)).body
  assert.equal(page.lessons.length, lessons.length)
  assert.equal(page.lessons[0].section, 'Step 1')
  const heard = (await c.get(`/api/lessons/speaking.${key}-${heardId}`)).body.questions[0]
  assert.ok(heard.audio.length && !('answer' in heard) && !('why' in heard))
  assert.ok((await finishLesson(c, `kanji.${key}-${kanjiId}`)).body.cardsAdded > 0)
  assert.equal((await c.get(`/api/language/${key}`)).body.lessons[0].done, true)
})

test('content: explanations never show the code for readings', () => {
  for (const l of LESSONS) for (const q of l.questions) assert.ok(!/\{[^}]*\|/.test(q.why), `${q.id}: ${q.why}`)
})

test('content: the JLPT practice tests are complete, new and readable', () => {
  const bare = (s: string) => /[一-龥々]/.test(s.replace(/\[[^\]]+\]/g, '').replace(/\{[^|}]+\|[ぁ-んー]+\}/g, ''))
  const seen = new Set(LESSONS.flatMap((l) => l.questions.map((q) => q.jp + (q.audio ?? []).join(''))))
  const topics = new Set(LESSONS.flatMap((l) => l.questions.map((q) => q.topic)))
  const shape = { N5: [[21, 20], [22, 40], [24, 30]], N4: [[28, 25], [29, 55], [28, 35]], N3: [[35, 30], [39, 70], [28, 40]], N2: [[71, 105], [31, 50]], N1: [[66, 110], [31, 55]] }
  for (const level of ['N5', 'N4', 'N3', 'N2', 'N1'] as const) for (const t of JLPT_TESTS[level].papers) {
    assert.deepEqual(t.parts.map((p) => [p.questions.length, p.minutes]), shape[level])
    for (const q of t.byId.values()) {
      assert.equal(new Set(q.options.map((o) => o.jp)).size, q.spoken && !q.hidden ? 3 : 4, q.id)
      assert.ok(q.why && q.en && q.task && topics.has(q.topic), `${q.id} can be explained and practiced`)
      const key = q.jp + (q.passage ?? q.audio ?? []).join('')
      assert.ok(!seen.has(key) || /[ltoux]\d$/.test(q.id), `${q.id} is new`)
      seen.add(key)
      // A spelling question shows its options without a reading, because the reading is the question.
      for (const s of [q.jp, ...(/w\d$/.test(q.id) ? [] : q.options.map((o) => o.jp)), ...(q.audio ?? []), ...(q.passage ?? [])]) assert.ok(!bare(s), `${q.id}: ${s}`)
    }
  }
  const take = (level: 'N5' | 'N3', wrong: (topic: string, part: number) => boolean) => {
    const [paper] = JLPT_TESTS[level].papers
    return score(level, paper, Object.fromEntries(paper.parts.flatMap((p, i) => p.questions.map((q) => [q.id, wrong(q.topic, i) ? -1 : q.answer]))))
  }
  assert.deepEqual([take('N5', () => false).total, take('N3', () => false).total], [180, 180])
  assert.equal(take('N5', () => false).passed, true)
  const deaf = take('N5', (_, part) => part === 2)
  assert.deepEqual([deaf.total, deaf.passed], [120, false], 'listening alone can fail the test')
  const unread = take('N3', (topic) => topic === 'N3 reading')
  assert.deepEqual([unread.total, unread.passed], [120, false], 'in N3, reading alone can fail the test')
})

for (const level of ['N5', 'N4', 'N3', 'N2', 'N1'] as const) test(`${level} practice test: timed parts, no answers before the end, own results only`, async () => {
  const key = level.toLowerCase(), [paper] = JLPT_TESTS[level].papers, size = paper.parts.map((p) => p.questions.length), two = size.length === 2, topic = `${level} ${two ? 'listening' : 'reading'}`, sections = two ? [60, 60, 0] : level === 'N3' ? [36, 0, 60] : [59, 60], total = two ? 120 : level === 'N3' ? 96 : 119, passed = size.length === 3 && level !== 'N3', before = now
  const c = await newStudent(`${key}test@example.com`), other = await newStudent(`${key}other@example.com`)
  assert.equal((await c.post(`/api/jlpt-tests/${key}`, { paper: 3 })).status, 400)
  const { id } = (await c.post(`/api/jlpt-tests/${key}`, { paper: 1 })).body
  assert.equal((await c.post(`/api/jlpt-tests/${key}`, { paper: 1 })).body.id, id, 'continues')
  assert.equal((await c.post(`/api/jlpt-tests/${key}`, { paper: 2 })).status, 409)
  const path = `/api/jlpt-tests/${id}`
  assert.equal((await other.get(path)).status, 404)
  assert.deepEqual((await c.get(path)).body.questions, [], 'nothing to see before the clock runs')
  const right = paper.byId
  const first = paper.parts[0].questions[0]
  assert.equal((await c.post(`${path}/answer`, { questionId: first.id, choice: 0 })).status, 409)
  const run = async (part: number, good: boolean) => {
    const v = (await c.post(`${path}/start`, { part })).body
    assert.equal(v.running, true)
    for (const q of v.questions) {
      assert.ok(!('answer' in q) && !('why' in q) && q.en === '' && q.options.every((o: { en: string }) => o.en === ''))
      if (right.get(q.id)!.hidden) assert.ok(q.jp !== right.get(q.id)!.jp && !JSON.stringify(q.audio.slice(0, -5)).includes(right.get(q.id)!.jp), 'the question comes after the talk')
      if (right.get(q.id)!.spoken) assert.equal(q.options[0].jp, '1{番|ばん}')
      const a = right.get(q.id)!.answer
      assert.equal((await c.post(`${path}/answer`, { questionId: q.id, choice: good ? a : (a + 1) % q.options.length })).status, 200)
    }
    return v
  }
  await run(0, true)
  assert.equal((await c.post(`${path}/answer`, { questionId: paper.parts[1].questions[0].id, choice: 0 })).status, 400, 'later parts stay closed')
  assert.equal((await c.post(`${path}/finish`, { part: 0 })).body.part, 1)
  assert.equal((await c.post(`${path}/finish`, { part: 0 })).body.part, 1, 'a second click changes nothing')
  assert.equal((await c.post(`${path}/start`, { part: 0 })).body.running, false)
  await c.post(`${path}/start`, { part: 1 })
  assert.equal((await c.post(`${path}/finish`, { part: 0 })).body.running, true, 'a late click does not close the next part')
  now += (paper.parts[1].minutes + 1) * 60_000
  await c.post('/api/login', { email: `${key}test@example.com`, password: 'correct horse battery' })
  const rest = (await c.get(path)).body
  assert.deepEqual([rest.part, rest.running, rest.finished], [2, false, two], 'time closes the part, and the last part ends the test')
  if (!two) await run(2, true)
  const end = two ? rest : (await c.post(`${path}/finish`, { part: 2 })).body
  assert.deepEqual(end.parts.map((p: { right: number }) => p.right), two ? [size[0], 0] : [size[0], 0, size[2]])
  assert.deepEqual(end.result, { sections: JLPT_TESTS[level].sections.map(({ name, of, need }, i) => ({ name, of, need, points: sections[i] })), total, pass: JLPT_TESTS[level].pass, passed })
  assert.ok(end.questions.length === paper.byId.size && end.questions[0].why)
  const list = (await c.get(`/api/jlpt-tests/${key}`)).body
  assert.deepEqual([list.open, list.taken.length, list.taken[0].total], [null, 1, total])
  assert.ok((await c.get('/api/weak')).body.some((t: { topic: string }) => t.topic === topic))
  assert.ok((await c.get(`/api/weak/practice?topic=${encodeURIComponent(topic)}`)).body.questions.length, 'and it can be practiced')
  assert.ok((await c.get('/api/report')).body.milestones.some((m: { title: string }) => m.title === `${level} practice test 1: ${total} points`))
  await staff.post('/api/login', { email: 'staff@example.com', password: 'staff password 123' })
  assert.equal((await staff.get(`/api/staff/students/${c.id}`)).body.jlptTests[0].total, total)
  assert.equal(db.prepare('SELECT COUNT(*) n FROM jlpt_tests WHERE user_id = ?').get(other.id)!.n, 0)
  now = before
})

test('page addresses open the app, and files outside the site stay closed', async () => {
  const page = async (path: string) => { const r = await fetch(base + path); return [r.status, await r.text()] }
  assert.deepEqual(await page('/lessons/ssw1-agriculture.1'), [200, 'app page'])
  assert.equal((await page('/assets/missing.js'))[0], 404)
  assert.equal((await page('/missing.webp'))[0], 404)
  for (const p of ['/..%2f..%2f..%2fetc%2fpasswd', '/%2e%2e/%2e%2e/etc/passwd', '/%00', '/%']) assert.ok(!String((await page(p))[1]).includes('root:'), p)
})

test('sign-up checks the form and waits for approval', async () => {
  const c = client()
  assert.equal((await c.post('/api/register', form('a@example.com', { password: 'short' }))).status, 400)
  assert.equal((await c.post('/api/register', form('a@example.com', { agreed: false }))).status, 400)
  assert.equal((await c.post('/api/register', form('a@example.com', { privacy: 'old' }))).status, 400)
  assert.equal((await c.post('/api/register', form('a@example.com', { level: 2, category: 'nursing-care' }))).status, 400)
  const r = await c.post('/api/register', form('a@example.com', { role: 'staff', status: 'active' }))
  assert.equal(r.body.user.status, 'pending')
  assert.equal(r.body.user.role, 'student')
  assert.match(r.set!, /HttpOnly; SameSite=Lax/)
  assert.equal((await client().post('/api/register', form('A@example.com'))).status, 409)
  for (const p of ['/api/dashboard', '/api/lessons/kanji.safety', '/api/review', '/api/modules/ssw1-agriculture']) assert.equal((await c.get(p)).status, 403, p)
})

test('signed-out visitors and students are kept out of what is not theirs', async () => {
  for (const p of ['/api/dashboard', '/api/lessons/kanji.safety', '/api/staff/students']) assert.equal((await client().get(p)).status, 401, p)
  const c = await newStudent('b@example.com')
  assert.equal((await c.get('/api/staff/students')).status, 403)
  assert.equal((await c.post(`/api/staff/students/${c.id}`, { status: 'active', modules: ['ssw2-manufacturing'] })).status, 403)
  assert.equal((await c.get('/api/lessons/ssw1-agriculture.1')).status, 200)
  assert.equal((await c.get('/api/lessons/ssw2-manufacturing.1')).status, 404)
  assert.equal((await c.post('/api/answers', { questionId: 'ssw2-manufacturing.3.q0', choice: 0 })).status, 404)
})

test('requests from another site are refused', async () => {
  const c = await newStudent('csrf@example.com')
  assert.equal((await c.post('/api/logout', {}, { origin: 'https://evil.example' })).status, 403)
  assert.equal((await c.post('/api/logout', {}, { origin: 'null' })).status, 403)
  assert.equal((await c.post('/api/logout', {}, { 'content-type': 'text/plain' })).status, 415)
})

test('lessons never carry answers or explanations', async () => {
  const lesson = (await staff.get('/api/lessons/ssw1-agriculture.4')).body
  for (const q of lesson.questions) assert.deepEqual(Object.keys(q).sort(), ['en', 'id', 'jp', 'options', 'topic'])
})

test('one session per student, and a 30 minute limit', async () => {
  const first = await newStudent('c@example.com')
  const second = client()
  assert.equal((await second.post('/api/login', { email: 'C@example.com', password: 'correct horse battery' })).status, 200)
  assert.equal((await first.get('/api/dashboard')).status, 401)
  assert.equal((await second.get('/api/dashboard')).status, 200)
  now += 31 * 60_000
  assert.equal((await second.get('/api/dashboard')).status, 401)
  await staff.post('/api/login', { email: 'staff@example.com', password: 'staff password 123' })
})

test('repeated wrong passwords are blocked, and a closed account cannot sign in', async () => {
  const c = await newStudent('d@example.com')
  for (let i = 0; i < 8; i++) assert.equal((await client().post('/api/login', { email: 'd@example.com', password: 'wrong' })).status, 401)
  assert.equal((await client().post('/api/login', { email: 'd@example.com', password: 'correct horse battery' })).status, 429)
  const temp = (await staff.post(`/api/staff/students/${c.id}/reset`)).body.password
  assert.equal((await c.get('/api/dashboard')).status, 401)
  const again = client()
  assert.equal((await again.post('/api/login', { email: 'd@example.com', password: temp })).body.user.mustChange, true)
  assert.equal((await again.get('/api/lessons/kanji.safety')).status, 403)
  assert.equal((await again.post('/api/password', { current: temp, next: 'my own new password' })).status, 200)
  assert.equal((await again.get('/api/lessons/kanji.safety')).status, 200)
  await staff.post(`/api/staff/students/${c.id}`, { status: 'suspended', modules: [] })
  assert.equal((await again.get('/api/dashboard')).status, 401)
  assert.equal((await client().post('/api/login', { email: 'd@example.com', password: 'my own new password' })).status, 403)
})

test('finishing a lesson saves progress and starts daily review', async () => {
  const c = await newStudent('e@example.com')
  assert.equal((await c.post('/api/lessons/kanji.safety/done')).status, 400)
  const done = await finishLesson(c, 'kanji.safety')
  assert.equal(done.body.cardsAdded, 8)
  assert.equal((await c.post('/api/lessons/kanji.safety/done')).body.cardsAdded, 0)
  const first = (await c.get('/api/review')).body
  assert.equal(first.due, 8)
  assert.equal(first.card.meaning, undefined)
  await c.post('/api/review/grade', { id: first.card.id, knew: true })
  assert.equal((await c.post('/api/review/grade', { id: first.card.id, knew: true })).status, 409)
  assert.equal((await c.get('/api/review')).body.due, 7)
  assert.equal((await c.get('/api/activity')).body[0].title, 'Safety')

  const back = client()
  await back.post('/api/login', { email: 'e@example.com', password: 'correct horse battery' })
  assert.equal((await back.get('/api/dashboard')).body.language.find((s: { id: string }) => s.id === 'kanji').done, 1)
})

test('assignments and classes reach the right students', async () => {
  const farm = await newStudent('f@example.com')
  const kitchen = await newStudent('g@example.com', ['ssw1-food-service'])
  await staff.post('/api/staff/assignments', { title: 'Unit 1', lessonId: 'ssw1-agriculture.1', dueAt: now + DAY })
  await staff.post('/api/staff/events', { title: 'Speaking', track: 'language', startsAt: now + DAY, link: 'https://example.com/room' })
  assert.equal((await staff.post('/api/staff/events', { title: 'Bad', startsAt: now, link: 'javascript:alert(1)' })).status, 400)
  assert.equal((await farm.get('/api/assignments')).body.length, 1)
  assert.equal((await kitchen.get('/api/assignments')).body.length, 0)
  assert.equal((await kitchen.get(`/api/schedule?from=${now}&to=${now + 7 * DAY}`)).body.events.length, 1)
  await finishLesson(farm, 'ssw1-agriculture.1')
  assert.ok((await farm.get('/api/assignments')).body[0].doneAt)
})

test('writing goes to the teacher and feedback comes back to that student only', async () => {
  const c = await newStudent('h@example.com')
  assert.equal((await c.post('/api/lessons/writing.work-report/done')).status, 400)
  await c.post('/api/lessons/writing.work-report/submission', { body: '今日は掃除しました。' })
  const [s] = (await staff.get('/api/staff/submissions')).body
  await staff.post(`/api/staff/submissions/${s.id}`, { feedback: 'Good.' })
  assert.equal((await c.get('/api/lessons/writing.work-report')).body.submission.feedback, 'Good.')
  assert.equal((await (await newStudent('i@example.com')).get('/api/lessons/writing.work-report')).body.submission, null)
})

test('a class on one connection can sign in, and password guessing from it is stopped', async () => {
  const c = await newStudent('wifi@example.com')
  for (let i = 0; i < 70; i++) assert.equal((await c.post('/api/login', { email: 'wifi@example.com', password: 'correct horse battery' })).status, 200)
  const guess = []
  for (let i = 0; i < 61; i++) guess.push((await client().post('/api/login', { email: `guess${i}@example.com`, password: 'x' })).status)
  assert.equal(guess.at(-1), 429)
  now += 16 * 60_000
})

test('daily backup: one a day, two weeks kept, and it opens', () => {
  const dir = mkdtempSync(join(tmpdir(), 'nexora-backup-'))
  for (let d = 1; d <= 16; d++) assert.ok(backupDaily(db, dir, new Date(Date.UTC(2027, 0, d))))
  assert.equal(backupDaily(db, dir, new Date(Date.UTC(2027, 0, 16, 9))), null)
  const files = readdirSync(dir).sort()
  assert.equal(files.length, 14)
  assert.equal(files[0], 'nexora-2027-01-03.db')
  const copy = openDb(join(dir, files[13]))
  assert.equal(copy.prepare('SELECT COUNT(*) n FROM users').get()!.n, db.prepare('SELECT COUNT(*) n FROM users').get()!.n)
  copy.close()
})

test('a changed privacy notice must be accepted before studying', async () => {
  const c = await newStudent('notice@example.com')
  db.prepare("UPDATE users SET privacy_version = 'old' WHERE id = ?").run(c.id)
  assert.equal((await c.get('/api/me')).body.user.mustAgree, true)
  assert.equal((await c.get('/api/lessons/kanji.safety')).status, 403)
  assert.equal((await c.get('/api/my-data')).status, 200)
  assert.equal((await c.post('/api/privacy', { version: 'old' })).status, 400)
  assert.equal((await c.post('/api/privacy', { version: PRIVACY_VERSION })).body.user.mustAgree, false)
  assert.equal((await c.get('/api/lessons/kanji.safety')).status, 200)
})

test('students get their own data, and deleting an account removes all of it', async () => {
  const c = await newStudent('gone@example.com')
  await finishLesson(c, 'kanji.safety')
  await c.post('/api/lessons/writing.work-report/submission', { body: '私の文' })
  const data = JSON.stringify((await c.get('/api/my-data')).body)
  assert.match(data, /gone@example\.com/)
  assert.match(data, /私の文/)
  assert.doesNotMatch(data, /b@example\.com|question|password/)

  assert.ok((await c.post('/api/deletion-request', { on: true })).body.user.deletionAskedAt)
  assert.ok((await staff.get('/api/staff/students')).body.find((s: { id: number }) => s.id === c.id).deletionAskedAt)
  assert.equal((await c.del(`/api/staff/students/${c.id}`)).status, 403)
  assert.equal((await staff.del(`/api/staff/students/${c.id}`)).status, 400)
  await staff.post(`/api/staff/students/${c.id}`, { status: 'suspended', modules: [] })
  assert.equal((await staff.del(`/api/staff/students/${c.id}`)).status, 200)

  const tables = (db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND sql LIKE '%user_id%'").all() as { name: string }[]).map((t) => t.name)
  assert.ok(tables.length >= 9)
  for (const t of tables) assert.equal(db.prepare(`SELECT COUNT(*) n FROM ${t} WHERE user_id = ?`).get(c.id)!.n, 0, t)
  assert.equal((await client().post('/api/login', { email: 'gone@example.com', password: 'correct horse battery' })).status, 401)
  assert.ok((await newStudent('next@example.com')).id > c.id, 'student numbers are never used twice')
})

test('weak topics enter under 70% and leave at 80%', () => {
  const a = (correct: number, n: number) => Array.from({ length: n }, () => ({ topic: 'T', track: 'skills', correct }))
  assert.equal(weakTopics(a(0, 4)).length, 0)
  assert.equal(weakTopics([...a(1, 6), ...a(0, 4)])[0].percent, 60)
  assert.equal(weakTopics([...a(0, 4), ...a(1, 11)]).length, 1)
  assert.equal(weakTopics([...a(0, 4), ...a(1, 16)]).length, 0)
})

test('mock exam: locked first, hides answers, scores, and stops on time', async () => {
  const c = await newStudent('j@example.com')
  const m = MODULES[0]
  assert.equal((await c.post(`/api/modules/${m.id}/mock`)).status, 400)
  for (const u of m.units) assert.equal((await finishLesson(c, u.id)).status, 200)
  const take = async (right: boolean) => {
    const { id } = (await c.post(`/api/modules/${m.id}/mock`)).body
    assert.equal((await c.post(`/api/modules/${m.id}/mock`)).body.id, id)
    const exam = (await c.get(`/api/mocks/${id}`)).body
    assert.equal(exam.questions.length, 20)
    for (const q of exam.questions) {
      assert.equal(q.answer, undefined)
      assert.equal(q.en, undefined)
      const answer = questionById.get(q.id)!.answer
      await c.post(`/api/mocks/${id}/answer`, { questionId: q.id, choice: right ? answer : (answer + 1) % 4 })
    }
    assert.equal((await c.post('/api/answers', { questionId: exam.questions[0].id, choice: 0 })).status, 409)
    return id as number
  }
  for (let i = 0; i < 2; i++) assert.equal((await c.post(`/api/mocks/${await take(true)}/submit`)).body.score, 100)
  assert.equal((await c.get(`/api/modules/${m.id}`)).body.readyToBook, true)
  const late = await take(false)
  now += 29 * 60_000
  await c.get('/api/me')
  now += 2 * 60_000
  assert.equal((await c.post(`/api/mocks/${late}/answer`, { questionId: 'x', choice: 0 })).status, 409)
  assert.equal((await c.get(`/api/mocks/${late}`)).body.score, 0)
  assert.equal((await c.get(`/api/modules/${m.id}`)).body.readyToBook, false)
  const q = m.units[3].questions[0]
  for (let i = 0; i < 20; i++) await c.post('/api/answers', { questionId: q.id, choice: (q.answer + 1) % 4 })
  // The mock exam draws at random, so another topic can be weak too. This one is at 0% and comes first.
  const [worst] = (await c.get('/api/weak')).body
  assert.deepEqual([worst.topic, worst.percent], [q.topic, 0])
  assert.ok((await c.get(`/api/weak/practice?topic=${encodeURIComponent(q.topic)}`)).body.questions.length > 0)
  await staff.post('/api/login', { email: 'staff@example.com', password: 'staff password 123' })
  assert.equal((await (await newStudent('k@example.com')).get(`/api/mocks/${late}`)).status, 404)
})

test('opening too many lessons in an hour is stopped', async () => {
  now += 2 * 3_600_000
  await staff.post('/api/login', { email: 'staff@example.com', password: 'staff password 123' })
  const c = await newStudent('l@example.com', MODULES.map((m) => m.id))
  const ids = LESSONS.map((l) => l.id)
  let blocked = 0
  for (const id of ids) if ((await c.get(`/api/lessons/${id}`)).status === 429) blocked++
  assert.equal(blocked, ids.length - 60)
  assert.equal((await c.get(`/api/lessons/${ids[0]}`)).status, 200)
})

test('progress report: own results only, and staff can open it', async () => {
  const c = await newStudent('report@example.com'), other = await newStudent('report2@example.com')
  await finishLesson(c, 'ssw1-agriculture.1')
  const mine = (await c.get('/api/report')).body
  assert.equal(mine.answers.reduce((n: number, a: { answers: number }) => n + a.answers, 0), lessonById.get('ssw1-agriculture.1')!.questions.length)
  assert.deepEqual(mine.milestones.map((m: { title: string }) => m.title), ['Know your exam'])
  assert.deepEqual((await other.get('/api/report')).body, { answers: [], milestones: [] })
  assert.equal((await other.get(`/api/staff/students/${c.id}/report`)).status, 403)
  assert.equal((await staff.get(`/api/staff/students/${c.id}/report`)).body.name, 'Test Student')
})

test('progress report: weeks and changes', () => {
  const at = new Date(2027, 2, 10, 12).getTime()
  const row = (days: number, topic: string, answers: number, correct: number) => ({ at: at - days * DAY, topic, track: 'skills' as const, answers, correct })
  const rows = [row(0, 'A', 10, 9), row(35, 'A', 10, 5), row(1, 'B', 4, 4), row(35, 'B', 10, 5), row(60, 'A', 50, 0)]
  assert.deepEqual(weekly(rows, at).map((w) => w.total), [0, 0, 20, 0, 0, 0, 0, 14])
  assert.deepEqual(changes(rows, at), [{ topic: 'A', before: 50, now: 90, answers: 20 }], 'few answers and old answers are left out')
  assert.deepEqual([3, 11, 45, 230].map(niceMax), [10, 20, 60, 400])
})

test('lesson index: first try, latest try and only the student\'s own modules', async () => {
  const c = await newStudent('index@example.com')
  await finishLesson(c, 'ssw1-agriculture.1', false)
  now += DAY
  await c.post('/api/login', { email: 'index@example.com', password: 'correct horse battery' })
  await finishLesson(c, 'ssw1-agriculture.1')
  const rows = (await c.get('/api/index/skills')).body
  assert.equal(rows.length, 5)
  const { answers, ...row } = rows.find((r: { id: string }) => r.id === 'ssw1-agriculture.1')
  assert.equal(answers, 2 * lessonById.get('ssw1-agriculture.1')!.questions.length)
  assert.deepEqual(row, { id: 'ssw1-agriculture.1', title: 'Know your exam', done: true, first: 0, now: 100, trend: [0, 100], group: 'SSW 1 Agriculture', groupId: 'ssw1-agriculture', level: null })
  const language = (await c.get('/api/index/language')).body
  assert.equal(language.length, 685)
  assert.ok(language.every((r: { answers: number; now: null }) => r.answers === 0 && r.now === null))
})

test('profile: saved for the student, checked, and closed to other students', async () => {
  assert.equal((await staff.post('/api/login', { email: 'staff@example.com', password: 'staff password 123' })).status, 200)
  const c = await newStudent('profile@example.com'), other = await newStudent('profile2@example.com')
  assert.equal((await c.get('/api/profile')).body.level, 'none')
  const p = { name: 'New Name', phone: '0917 000 0000', level: 'N5', birthDate: '2001-02-03', education: [{ title: 'Nursing', place: 'City College', years: '2019 to 2022' }, { title: ' ', place: '', years: '' }], work: 'x' }
  assert.equal((await c.post('/api/profile', p)).status, 200)
  const saved = (await c.get('/api/profile')).body
  assert.deepEqual([saved.phone, saved.level, saved.education.length, saved.work.length], ['0917 000 0000', 'N5', 1, 0])
  assert.equal((await c.get('/api/me')).body.user.name, 'New Name')
  for (const bad of [{ name: '' }, { level: 'N9' }, { birthDate: '2001-02-31' }, { goal: 'x'.repeat(601) }]) assert.equal((await c.post('/api/profile', { ...p, ...bad })).status, 400)
  assert.equal((await other.get('/api/profile')).body.phone, '')
  assert.equal((await other.get(`/api/staff/students/${c.id}/records`)).status, 403)
  assert.equal((await staff.get(`/api/staff/students/${c.id}/records`)).body.profile.phone, '0917 000 0000')
})

const PDF = Buffer.from('%PDF-1.4 sample')
const upload = (c: { cookie: string }, name: string, file: Buffer, type = 'application/octet-stream') =>
  fetch(`${base}/api/documents?${new URLSearchParams({ kind: 'certificate', name })}`, { method: 'POST', headers: { cookie: c.cookie, 'Content-Type': type }, body: new Uint8Array(file) })

test('files: only safe types, only the owner and staff can open them, and deleting the account removes them', async () => {
  const c = await newStudent('files@example.com'), other = await newStudent('files2@example.com')
  assert.equal((await upload(c, '../N5 "証明書".exe', PDF)).status, 200)
  assert.equal((await upload(c, 'page.pdf', Buffer.from('<script>alert(1)</script>'))).status, 400)
  assert.equal((await upload(c, 'a.pdf', PDF, 'text/plain')).status, 415)
  assert.equal((await upload(c, 'big.pdf', Buffer.concat([PDF, Buffer.alloc(FILE_MAX)]))).status, 413)
  assert.equal((await upload({ cookie: '' }, 'a.pdf', PDF)).status, 401)
  const [f] = (await c.get('/api/profile')).body.documents
  assert.equal(f.name, '.. N5 "証明書".pdf')
  const open = (who: { cookie: string }, path: string) => fetch(base + path, { headers: { cookie: who.cookie } })
  const mine = await open(c, `/api/documents/${f.id}`)
  assert.equal(await mine.text(), PDF.toString())
  assert.match(mine.headers.get('content-disposition')!, /^attachment;/)
  assert.equal(mine.headers.get('x-content-type-options'), 'nosniff')
  assert.equal((await open(other, `/api/documents/${f.id}`)).status, 404)
  assert.equal((await open(staff, `/api/staff/students/${c.id}/documents/${f.id}`)).status, 200)
  assert.equal((await open(staff, `/api/staff/students/${other.id}/documents/${f.id}`)).status, 404)
  await other.del(`/api/documents/${f.id}`)
  assert.equal((await c.get('/api/profile')).body.documents.length, 1)
  for (let i = 1; i < 12; i++) assert.equal((await upload(c, `${i}.pdf`, PDF)).status, 200)
  assert.equal((await upload(c, '13.pdf', PDF)).status, 400)
  const count = () => (files.prepare('SELECT COUNT(*) n FROM documents WHERE user_id = ?').get(c.id) as { n: number }).n
  assert.equal(count(), 12)
  await staff.post(`/api/staff/students/${c.id}`, { status: 'suspended', modules: [] })
  assert.equal((await staff.del(`/api/staff/students/${c.id}`)).status, 200)
  assert.equal(count(), 0)
})

test('files left by a student who is not in a restored backup are removed at start', () => {
  const store = openFiles(':memory:')
  store.prepare("INSERT INTO documents (user_id, name, kind, type, size, body, at) VALUES (9999, 'a.pdf', 'id', 'application/pdf', 1, x'00', 0)").run()
  createApp({ db, files: store })
  assert.equal((store.prepare('SELECT COUNT(*) n FROM documents').get() as { n: number }).n, 0)
})

test('payments: staff record them, a paid module opens, and card numbers are refused', async () => {
  const c = await newStudent('pay@example.com', []), other = await newStudent('pay2@example.com', [])
  db.prepare('DELETE FROM purchases WHERE user_id IN (?, ?)').run(c.id, other.id)
  const pay = { item: 'SSW 1 Agriculture', moduleId: 'ssw1-agriculture', amount: '1500.50', currency: 'PHP', paidOn: '2027-01-02', method: 'GCash', account: 'ends in 1234', reference: 'R-1', status: 'waiting' }
  const add = (extra = {}) => staff.post(`/api/staff/students/${c.id}/purchases`, { ...pay, ...extra })
  assert.equal((await c.post(`/api/staff/students/${c.id}/purchases`, pay)).status, 403)
  for (const bad of [{ amount: '0' }, { amount: '1.234' }, { amount: 'abc' }, { currency: 'XXX' }, { paidOn: 'today' }, { account: '4111 1111 1111 1111' }, { method: 'Credit or debit card', reference: '4111-1111-1111-1111' }, { moduleId: 'nope' }]) assert.equal((await add(bad)).status, 400, JSON.stringify(bad))
  assert.equal((await add()).status, 200)
  const [p] = (await c.get('/api/purchases')).body
  assert.deepEqual([p.amount, p.status, p.paidOn, p.account], [1500.5, 'waiting', '2027-01-02', 'ends in 1234'])
  assert.equal((await c.get('/api/modules/ssw1-agriculture')).status, 404)
  assert.equal((await staff.post(`/api/staff/purchases/${p.id}`, { status: 'paid' })).status, 200)
  assert.equal((await c.get('/api/modules/ssw1-agriculture')).status, 200)
  assert.deepEqual((await other.get('/api/purchases')).body, [])
  assert.equal((await c.del(`/api/staff/purchases/${p.id}`)).status, 403)
  const mine = (await c.get('/api/my-data')).body
  assert.equal(mine.purchases.length, 1)
  await staff.del(`/api/staff/purchases/${p.id}`)
  assert.deepEqual((await c.get('/api/purchases')).body, [])
})

test('official exams belong to one student', async () => {
  const c = await newStudent('exam@example.com'), other = await newStudent('exam2@example.com')
  assert.equal((await c.post('/api/exams', { name: 'JFT-Basic', date: '2027-03-01', status: 'planned' })).status, 200)
  assert.equal((await c.post('/api/exams', { name: 'JFT-Basic', date: '', status: 'planned' })).status, 400)
  const [x] = (await c.get('/api/exams')).body
  assert.equal((await other.post(`/api/exams/${x.id}`, { status: 'passed' })).status, 404)
  assert.equal((await c.post(`/api/exams/${x.id}`, { status: 'passed', score: '210' })).status, 200)
  await other.del(`/api/exams/${x.id}`)
  assert.deepEqual((await c.get('/api/exams')).body[0].score, '210')
  assert.equal((await staff.get(`/api/staff/students/${c.id}/records`)).body.exams.length, 1)
})

test('books: open to everyone, without lesson text, and only staff set prices', async () => {
  const guest = client(), c = await newStudent('book@example.com')
  const path = '/api/books/ssw1-nursing-care'
  const book = (await guest.get(path)).body
  assert.equal(book.units.length, 5)
  assert.equal(book.price.amount, 899)
  assert.deepEqual(Object.keys(book).sort(), ['mock', 'price', 'units'])
  for (const u of book.units) assert.deepEqual(Object.keys(u).sort(), ['questions', 'summary', 'title', 'words'])
  for (const m of MODULES) assert.equal((await guest.get(`/api/books/${m.id}`)).status, 200)
  assert.equal((await guest.get('/api/books/ssw2-nursing-care')).status, 404)
  const price = { amount: '1500', currency: 'PHP', note: 'One payment' }
  assert.equal((await guest.post('/api/staff/prices/ssw1-nursing-care', price)).status, 401)
  assert.equal((await c.post('/api/staff/prices/ssw1-nursing-care', price)).status, 403)
  assert.equal((await staff.post('/api/staff/prices/ssw1-nursing-care', { ...price, amount: '-1' })).status, 400)
  assert.equal((await staff.post('/api/staff/prices/ssw1-nursing-care', price)).status, 200)
  assert.equal((await guest.get(path)).body.price.amount, 1500)
  assert.equal((await staff.post('/api/staff/prices/ssw1-nursing-care', { ...price, amount: '' })).status, 200)
  assert.equal((await guest.get(path)).body.price, null)
})

test('prices: every book starts at PHP 899, and a price that staff change or remove stays that way', () => {
  const path = join(mkdtempSync(join(tmpdir(), 'nexora-prices-')), 'site.db')
  const rows = (d: Db) => d.prepare('SELECT module_id id, amount, currency FROM prices ORDER BY id').all() as { id: string; amount: number; currency: string }[]
  const first = openDb(path)
  assert.deepEqual(rows(first).map((r) => r.id), MODULES.map((m) => m.id).sort())
  assert.ok(rows(first).every((r) => r.amount === 89900 && r.currency === 'PHP'))
  first.exec("DELETE FROM prices WHERE module_id = 'ssw2-aviation'; UPDATE prices SET amount = 100000 WHERE module_id = 'ssw2-construction'")
  const before = rows(first)
  first.close()
  const again = openDb(path)
  assert.deepEqual(rows(again), before)
  again.close()
})

test('a book opens only after its payment is recorded as Paid', async () => {
  const c = client()
  const { id } = (await c.post('/api/register', form('unpaid@example.com'))).body.user
  const path = `/api/staff/students/${id}`, book = 'ssw1-agriculture'
  const status = async () => (await c.get('/api/me')).body.user.status
  const pay = { item: 'Book', moduleId: book, amount: '899', currency: 'PHP', paidOn: '2027-01-02', method: 'GCash', status: 'waiting' }
  assert.equal((await staff.post(path, { status: 'active', modules: [book] })).status, 400)
  assert.equal((await staff.post(path, { status: 'active', modules: [] })).status, 400)
  assert.equal((await staff.post(`${path}/purchases`, pay)).status, 200)
  assert.equal((await staff.post(path, { status: 'active', modules: [book] })).status, 400, 'a payment that is still waiting is not enough')
  assert.equal(await status(), 'pending')
  const [p] = (await staff.get(`${path}/records`)).body.purchases
  assert.equal((await staff.post(`/api/staff/purchases/${p.id}`, { status: 'paid' })).status, 200)
  assert.equal(await status(), 'active')
  assert.equal((await c.get(`/api/modules/${book}`)).status, 200)
  assert.equal((await staff.post(path, { status: 'active', modules: [book, 'ssw2-construction'] })).status, 400)
  assert.equal((await staff.post(path, { status: 'suspended', modules: [book] })).status, 200)
  assert.equal((await staff.post(`${path}/purchases`, { ...pay, status: 'paid' })).status, 200)
  assert.equal((await staff.get(path)).body.status, 'suspended', 'a payment does not open a closed account')
  assert.equal((await staff.post(path, { status: 'active', modules: [book] })).status, 200)
})

test('receipts: a waiting student sends one, only staff see it, and a confirmed payment uses it', async () => {
  const c = client(), book = 'ssw1-agriculture', now = () => files.prepare('SELECT COUNT(*) n FROM documents WHERE user_id = ?').get(id) as { n: number }
  const { id } = (await c.post('/api/register', form('receipt@example.com'))).body.user
  const path = `/api/staff/students/${id}`, png = Buffer.from('\x89PNG\r\n\x1a\nx', 'latin1')
  const send = (who: { cookie: string }, body = png, to = book, name = 'gcash.png') =>
    fetch(`${base}/api/receipts/${to}?${new URLSearchParams({ name })}`, { method: 'POST', headers: { cookie: who.cookie, 'Content-Type': 'application/octet-stream' }, body: new Uint8Array(body) })
  const list = async () => ((await staff.get('/api/staff/students')).body as { id: number; receipts: { id: number; moduleId: string }[] }[]).find((s) => s.id === id)!.receipts

  assert.equal((await upload(c, 'a.pdf', PDF)).status, 403, 'other files still need an open account')
  assert.equal((await send({ cookie: '' })).status, 401)
  assert.equal((await send(staff)).status, 403)
  assert.equal((await send(c, Buffer.from('<script>'))).status, 400)
  assert.equal((await send(c, Buffer.from('PK\x03\x04', 'latin1'), book, 'a.docx')).status, 400)
  assert.equal((await send(c, png, 'nope')).status, 404)
  assert.equal((await send(c, Buffer.concat([png, Buffer.alloc(FILE_MAX)]))).status, 413)
  assert.equal(now().n, 0)
  for (let i = 0; i < 3; i++) assert.equal((await send(c)).status, 200)
  assert.equal((await send(c)).status, 400, 'three at a time for one book')
  const [first, second] = await list()
  assert.equal((await list()).length, 3)

  const other = await newStudent('receipt2@example.com')
  assert.equal((await other.del(`/api/receipts/${first.id}`)).status, 404)
  assert.equal((await other.post(`${path}/receipts/${first.id}`, { refused: true })).status, 403)
  assert.equal((await fetch(`${base}/api/documents/${first.id}`, { headers: { cookie: other.cookie } })).status, 404)
  assert.equal((await fetch(`${base}${path}/documents/${first.id}`, { headers: { cookie: staff.cookie } })).status, 200)

  assert.equal((await staff.post(`${path}/receipts/${first.id}`, { refused: true })).status, 200)
  assert.equal((await c.get(`/api/receipts/${book}`)).body.receipts.filter((r: { refused: boolean }) => r.refused).length, 1)
  assert.equal((await c.del(`/api/receipts/${second.id}`)).status, 200)
  assert.equal((await list()).length, 1)
  assert.equal((await c.get('/api/me')).body.user.status, 'pending', 'a receipt alone opens nothing')

  assert.equal((await staff.post(`${path}/purchases`, { item: 'Book', moduleId: book, amount: '899', currency: 'PHP', paidOn: '2027-01-02', method: 'GCash', status: 'paid' })).status, 200)
  assert.equal((await c.get(`/api/receipts/${book}`)).body.open, true)
  assert.equal((await send(c)).status, 400)
  const kept = (await staff.get(`${path}/records`)).body.documents.find((f: { state: string }) => f.state === 'used')
  assert.equal((await c.del(`/api/receipts/${kept.id}`)).status, 400)
  assert.equal((await c.del(`/api/documents/${kept.id}`)).status, 200)
  assert.equal(now().n, 2, 'a used receipt cannot be removed by the student')
  assert.equal((await c.get('/api/profile')).body.documents.length, 0, 'receipts are not among the profile files')
  assert.equal((await staff.post(path, { status: 'active', modules: [] })).status, 200)
  assert.equal((await list()).length, 0, 'a used receipt does not come back after a refund')
  assert.equal((await send(c)).status, 200)
  assert.equal((await list()).length, 1)
  assert.equal((await staff.post(path, { status: 'suspended', modules: [] })).status, 200)
  assert.equal((await send(c)).status, 401, 'closing an account signs the student out')
})

test('receipts from waiting accounts cannot fill the space of the school', async () => {
  const c = client()
  const { id } = (await c.post('/api/register', form('space@example.com'))).body.user
  const filler = (await client().post('/api/register', form('space2@example.com'))).body.user.id
  files.prepare("INSERT INTO documents (user_id, name, kind, type, size, body, at) VALUES (?, 'a.png', 'receipt', 'image/png', ?, x'00', 0)").run(filler, 100 * 1024 * 1024)
  const send = () => fetch(`${base}/api/receipts/ssw1-agriculture?name=a.pdf`, { method: 'POST', headers: { cookie: c.cookie, 'Content-Type': 'application/octet-stream' }, body: new Uint8Array(PDF) })
  assert.equal((await send()).status, 507)
  assert.equal((await staff.post(`/api/staff/students/${id}/purchases`, { item: 'Book', moduleId: 'ssw2-construction', amount: '899', currency: 'PHP', paidOn: '2027-01-02', method: 'GCash', status: 'paid' })).status, 200)
  assert.equal((await send()).status, 200, 'an accepted student still has space')
  files.prepare('DELETE FROM documents WHERE user_id = ?').run(filler)
})

test('an older file store gets the receipt columns and keeps its files', () => {
  const dir = mkdtempSync(join(tmpdir(), 'nx-files-')), path = join(dir, 'files.db')
  const old = new DatabaseSync(path)
  old.exec("CREATE TABLE documents (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, name TEXT NOT NULL, kind TEXT NOT NULL, type TEXT NOT NULL, size INTEGER NOT NULL, body BLOB NOT NULL, at INTEGER NOT NULL); INSERT INTO documents VALUES (1, 1, 'a.pdf', 'id', 'application/pdf', 1, x'00', 0)")
  old.close()
  openFiles(path).close()
  const again = openFiles(path)
  assert.deepEqual({ ...again.prepare('SELECT name, state, module_id FROM documents').get() }, { name: 'a.pdf', state: 'sent', module_id: null })
  again.close()
  rmSync(dir, { recursive: true })
})

test('payment details: only students with an account see them, and changing them needs the staff password', async () => {
  const c = client(), path = '/api/staff/pay-details'
  await c.post('/api/register', form('details@example.com'))
  const gcash = { number: '+63 900-000 0000', name: 'Test School' }, bank = { bank: 'Test Bank', number: '0000-1111-22', name: 'Test School' }
  const boss = client(), password = 'a staff password here'
  db.prepare("INSERT INTO users (name, email, password, role, status, created_at) VALUES ('Pay Staff', 'paystaff@example.com', ?, 'staff', 'active', 0)").run(await hashPassword(password))
  assert.equal((await boss.post('/api/login', { email: 'paystaff@example.com', password })).status, 200)
  assert.equal((await c.post(path, { gcash, bank, password: 'correct horse battery' })).status, 403)
  assert.equal((await boss.post(path, { gcash, bank })).status, 400)
  assert.equal((await boss.post(path, { gcash, bank, password: 'wrong' })).status, 400)
  for (const bad of [{ gcash: { ...gcash, number: '12345' } }, { gcash: { ...gcash, name: '' } }, { gcash, bank: { ...bank, number: 'abc' } }, { gcash, bank: { ...bank, bank: '' } }]) assert.equal((await boss.post(path, { ...bad, password })).status, 400, JSON.stringify(bad))
  assert.deepEqual((await c.get('/api/pay-details')).body, [], 'nothing is saved by half')
  assert.equal((await boss.post(path, { gcash, bank, password })).status, 200)
  assert.deepEqual((await c.get('/api/pay-details')).body, [{ method: 'GCash', bank: '', name: 'Test School', number: '0900 000 0000' }, { method: 'Bank transfer', ...bank }])
  assert.equal((await client().get('/api/pay-details')).status, 401)
  assert.equal((await c.get(path)).status, 403)
  assert.equal((await boss.get(path)).body[0].changedBy, 'Pay Staff')
  assert.ok(!JSON.stringify((await client().get('/api/books/ssw1-agriculture')).body).includes('0900'))
  assert.equal((await boss.post(path, { gcash, bank: { number: '' }, password })).status, 200)
  assert.equal((await c.get('/api/pay-details')).body.length, 1)
  let last = 0
  for (let i = 0; i < 30 && last !== 429; i++) last = (await boss.post(path, { gcash, password: 'guess' })).status
  assert.equal(last, 429)
})

test('email alerts: staff hear about a receipt once, without student data, and a failed email loses nothing', async () => {
  const c = client(), book = 'ssw1-agriculture'
  const { id } = (await c.post('/api/register', form('alert@example.com', { name: 'Private Person' }))).body.user
  const send = () => fetch(`${base}/api/receipts/${book}?name=mine.pdf`, { method: 'POST', headers: { cookie: c.cookie, 'Content-Type': 'application/octet-stream' }, body: new Uint8Array(PDF) })
  mails.length = 0
  db.prepare("INSERT INTO users (name, email, password, role, status, created_at) VALUES ('Left', 'left@example.com', 'x', 'staff', 'suspended', 0)").run()
  assert.equal((await send()).status, 200)
  assert.equal((await send()).status, 200)
  assert.equal(mails.length, 1, 'several files cause one email')
  assert.ok(mails[0].to.includes('staff@example.com') && !mails[0].to.includes('left@example.com') && !mails[0].to.includes('alert@example.com'))
  assert.match(mails[0].text, /SSW 1 Agriculture[\s\S]*https:\/\/study\.example\.com/)
  assert.doesNotMatch(JSON.stringify(mails[0]), /Private|alert@|mine\.pdf|NX-/)

  const [first] = (await staff.get(`/api/staff/students/${id}/records`)).body.documents
  await staff.post(`/api/staff/students/${id}/receipts/${first.id}`, { refused: true })
  await send()
  assert.equal(mails.length, 2, 'a new receipt after a refusal alerts again')

  db.prepare("UPDATE users SET receipt_alerts = 0 WHERE role = 'staff'").run()
  now += 11 * 60_000
  assert.equal((await staff.get('/api/staff/alerts')).body.on, false)
  await staff.post('/api/staff/alerts', { on: true })
  mailFails = true
  const file = (await staff.get(`/api/staff/students/${id}/records`)).body.documents[0]
  await staff.post(`/api/staff/students/${id}/receipts/${file.id}`, { refused: true })
  assert.equal((await send()).status, 200, 'the receipt is kept when the email fails')
  assert.equal((await staff.post('/api/staff/alerts/test')).status, 502)
  mailFails = false
  assert.equal((await staff.post('/api/staff/alerts/test')).status, 200)
  assert.deepEqual(mails.at(-1)!.to, ['staff@example.com'])
  assert.equal((await c.get('/api/staff/alerts')).status, 403)
})

test('the email service gets the key in a header only, and errors never contain it', async () => {
  assert.equal(brevoMailer('', 'a@example.com'), null)
  assert.equal(brevoMailer('key', undefined), null)
  let seen: { url: string; init: RequestInit } | undefined
  const answer = (status: number) => (async (url: string, init: RequestInit) => { seen = { url, init }; return new Response('{"code":"unauthorized"}', { status }) }) as unknown as typeof fetch
  const mail = { to: ['a@example.com', 'b@example.com'], subject: 'S', text: 'T' }
  await brevoMailer('secret-key', 'school@example.com', answer(201))!(mail)
  assert.equal(new Headers(seen!.init.headers).get('api-key'), 'secret-key')
  const body = JSON.parse(String(seen!.init.body))
  assert.deepEqual(body.to, [{ email: 'a@example.com' }, { email: 'b@example.com' }])
  assert.deepEqual([body.sender.email, body.subject, body.textContent, body.htmlContent], ['school@example.com', 'S', 'T', '<p>T</p>'])
  assert.ok(!String(seen!.init.body).includes('secret-key'))
  await assert.rejects(brevoMailer('secret-key', 'school@example.com', answer(401))!(mail), (e: Error) => /401 unauthorized/.test(e.message) && !e.message.includes('secret-key'))
})

test('certificates: earned by study, locked to the name, and private', async () => {
  const book = 'ssw1-agriculture', c = await newStudent('cert@example.com'), other = await newStudent('cert2@example.com')
  const get = () => c.post(`/api/modules/${book}/certificate`)
  const mock = (score: number) => db.prepare("INSERT INTO mocks (user_id, module_id, question_ids, started_at, ends_at, submitted_at, score) VALUES (?, ?, '[]', 0, 0, 1, ?)").run(c.id, book, score)
  mock(100)
  assert.equal((await get()).status, 400, 'the units come first')
  for (const u of moduleById.get(book)!.units) db.prepare('INSERT INTO lessons_done VALUES (?, ?, 0)').run(c.id, u.id)
  db.prepare('DELETE FROM mocks WHERE user_id = ?').run(c.id)
  assert.equal((await get()).status, 400, 'and a mock exam')
  mock(79)
  assert.equal((await get()).status, 400)
  assert.equal((await c.get(`/api/modules/${book}`)).body.certificate.earned, false)
  mock(80)
  const { id } = (await get()).body
  assert.equal((await get()).body.id, id, 'one certificate for each book')
  const mine = (await c.get(`/api/certificates/${id}`)).body
  assert.match(mine.number, /^NA-2027-[2-9A-HJKMNP-Z]{8}$/)
  assert.deepEqual([mine.name, mine.score, mine.book], ['Test Student', 80, 'Agriculture'])

  assert.equal((await other.get(`/api/certificates/${id}`)).status, 404)
  assert.equal((await client().get(`/api/certificates/${id}`)).status, 401)
  assert.equal((await other.post(`/api/modules/${book}/certificate`)).status, 400)
  assert.equal((await c.post('/api/modules/ssw2-construction/certificate')).status, 404)
  db.prepare("UPDATE users SET name = 'Someone Else' WHERE id = ?").run(c.id)
  assert.equal((await c.get(`/api/certificates/${id}`)).body.name, 'Test Student', 'a new account name does not change it')
  assert.equal((await c.post(`/api/staff/certificates/${id}/name`)).status, 403)
  assert.equal((await staff.post(`/api/staff/certificates/${id}/name`)).status, 200)
  assert.equal((await staff.get(`/api/staff/certificates/${id}`)).body.name, 'Someone Else')
  assert.equal((await staff.get(`/api/staff/students/${c.id}`)).body.certificates.length, 1)
  assert.equal((await c.get('/api/my-data')).body.certificates.length, 1)
  db.prepare('DELETE FROM users WHERE id = ?').run(c.id)
  assert.equal((await staff.get(`/api/staff/certificates/${id}`)).status, 404)
})

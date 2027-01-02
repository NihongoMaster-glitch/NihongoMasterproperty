import type { TestLevel } from './content/course.ts'
import { JLPT_TESTS, score, type TestQuestion } from './content/jlpt-test.ts'
import { transaction, type Db } from './db.ts'
import { fail, type Ctx, type Route } from './http.ts'

/** A test has two or three timed parts. `ends_at` is empty before a part starts, so a student can rest between parts. */
interface Row { id: number; user_id: number; level: TestLevel; paper: number; part: number; ends_at: number | null; answers: string; started_at: number; submitted_at: number | null; rights: string | null }

const ANOTHER = 'Finish the test you started first.'
const paperOf = (row: Row) => JLPT_TESTS[row.level].papers[row.paper - 1]
const result = (row: Row) => score(row.level, paperOf(row), JSON.parse(row.answers) as Record<string, number>)

/** Finished tests, newest first, for the student, staff and the student's own data file. */
export const jlptTestsOf = (db: Db, userId: number) =>
  (db.prepare('SELECT * FROM jlpt_tests WHERE user_id = ? AND submitted_at IS NOT NULL ORDER BY id DESC LIMIT 40').all(userId) as unknown as Row[])
    .map((r) => ({ id: r.id, level: r.level, paper: r.paper, submittedAt: r.submitted_at!, ...result(r) }))

function closePart(c: Ctx, row: Row) {
  const answers = JSON.parse(row.answers) as Record<string, number>
  const parts = paperOf(row).parts, at = Math.min(c.now, row.ends_at!)
  transaction(c.db, () => {
    const add = c.db.prepare("INSERT INTO answers (user_id, question_id, topic, track, correct, at) VALUES (?, ?, ?, 'language', ?, ?)")
    for (const q of parts[row.part].questions) add.run(c.user.id, q.id, q.topic, answers[q.id] === q.answer ? 1 : 0, at)
    row.part += 1
    row.ends_at = null
    if (row.part === parts.length) {
      row.submitted_at = at
      row.rights = JSON.stringify(parts.map((p) => p.questions.filter((q) => answers[q.id] === q.answer).length))
      c.db.prepare("INSERT INTO activity (user_id, track, title, detail, at) VALUES (?, 'language', ?, ?, ?)").run(c.user.id, `JLPT ${row.level} practice test ${row.paper}`, `${result(row).total} of 180 points`, at)
    }
    c.db.prepare('UPDATE jlpt_tests SET part = ?, ends_at = ?, submitted_at = ?, rights = ? WHERE id = ?').run(row.part, row.ends_at, row.submitted_at, row.rights, row.id)
  })
}
function load(c: Ctx) {
  const row = c.db.prepare('SELECT * FROM jlpt_tests WHERE id = ? AND user_id = ?').get(Number(c.params[0]), c.user.id) as unknown as Row | undefined
  if (!row) return fail(404, 'This practice test was not found.')
  if (row.ends_at !== null && c.now >= row.ends_at) closePart(c, row)
  return row
}

const shown = (q: TestQuestion) => ({ id: q.id, topic: q.topic, task: q.task, jp: q.jp, audio: q.audio, passage: q.passage })
const HIDDEN = '{質問|しつもん}を{聞|き}いて、{答|こた}えを{選|えら}んでください。'
/** While the test runs, English and answers are held back. Spoken options are only numbers. */
const during = (q: TestQuestion) => ({ ...shown(q), ...(q.hidden && { jp: HIDDEN }), en: '', options: q.options.map((o, i) => ({ jp: q.spoken ? `${i + 1}{番|ばん}` : o.jp, en: '' })) })
const after = (q: TestQuestion) => ({ ...shown(q), en: q.en, passageEn: q.passageEn, options: q.options, answer: q.answer, why: q.why })

function view(c: Ctx, row: Row) {
  const { parts } = paperOf(row), done = row.submitted_at !== null, running = row.ends_at !== null
  const rights = row.rights ? JSON.parse(row.rights) as number[] : null
  const questions = done ? parts.flatMap((p) => p.questions) : running ? parts[row.part].questions : []
  const all = JSON.parse(row.answers) as Record<string, number>
  return {
    id: row.id, level: row.level, paper: row.paper, part: row.part, running, finished: done, remainingMs: running ? Math.max(0, row.ends_at! - c.now) : 0,
    parts: parts.map((p, i) => ({ name: p.name, minutes: p.minutes, questions: p.questions.length, right: rights?.[i] ?? null, ids: done ? p.questions.map((q) => q.id) : [] })),
    result: done ? result(row) : null,
    answers: Object.fromEntries(questions.flatMap((q) => all[q.id] === undefined ? [] : [[q.id, all[q.id]]])),
    questions: questions.map(done ? after : during),
  }
}

/** The part number comes with each step, so a late or repeated click cannot start or close the next part. */
const samePart = (c: Ctx, row: Row) => c.body.part === row.part && row.submitted_at === null

/** One unfinished test at a time for each level. */
const openTest = (c: Ctx, level: TestLevel) =>
  c.db.prepare('SELECT id, paper FROM jlpt_tests WHERE user_id = ? AND level = ? AND submitted_at IS NULL').get(c.user.id, level) as { id: number; paper: number } | undefined

export const jlptTestRoutes: Route[] = [
  ['GET', /^\/api\/jlpt-tests\/(n[1-5])$/, 'student', (c) => {
    const level = c.params[0].toUpperCase() as TestLevel, { papers } = JLPT_TESTS[level]
    return { papers: papers.length, parts: papers[0].parts.map((p) => ({ name: p.name, minutes: p.minutes, questions: p.questions.length })), open: openTest(c, level) ?? null, taken: jlptTestsOf(c.db, c.user.id).filter((t) => t.level === level) }
  }],
  ['POST', /^\/api\/jlpt-tests\/(n[1-5])$/, 'student', (c) => {
    const level = c.params[0].toUpperCase() as TestLevel, paper = c.body.paper
    if (!Number.isInteger(paper) || !JLPT_TESTS[level].papers[(paper as number) - 1]) fail(400, 'Choose a practice test.')
    const open = openTest(c, level)
    if (open) return open.paper === paper ? { id: open.id } : fail(409, ANOTHER)
    return { id: Number(c.db.prepare('INSERT INTO jlpt_tests (user_id, level, paper, started_at) VALUES (?, ?, ?, ?)').run(c.user.id, level, paper as number, c.now).lastInsertRowid) }
  }],
  ['GET', /^\/api\/jlpt-tests\/(\d+)$/, 'student', (c) => view(c, load(c))],
  ['POST', /^\/api\/jlpt-tests\/(\d+)\/start$/, 'student', (c) => {
    const row = load(c)
    if (samePart(c, row) && row.ends_at === null) {
      row.ends_at = c.now + paperOf(row).parts[row.part].minutes * 60_000
      c.db.prepare('UPDATE jlpt_tests SET ends_at = ? WHERE id = ?').run(row.ends_at, row.id)
    }
    return view(c, row)
  }],
  ['POST', /^\/api\/jlpt-tests\/(\d+)\/answer$/, 'student', (c) => {
    const row = load(c)
    if (row.ends_at === null) fail(409, 'This part is finished.')
    const q = paperOf(row).parts[row.part].questions.find((x) => x.id === c.body.questionId)
    if (!Number.isInteger(c.body.choice) || !q?.options[c.body.choice as number]) return fail(400, 'Choose one answer.')
    c.db.prepare('UPDATE jlpt_tests SET answers = ? WHERE id = ?').run(JSON.stringify({ ...JSON.parse(row.answers), [q.id]: c.body.choice }), row.id)
    return { ok: true }
  }],
  ['POST', /^\/api\/jlpt-tests\/(\d+)\/finish$/, 'student', (c) => {
    const row = load(c)
    if (samePart(c, row) && row.ends_at !== null) closePart(c, row)
    return view(c, row)
  }],
]

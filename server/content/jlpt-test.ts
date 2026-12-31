import type { Question } from './types.ts'
import { ask, type TestLevel, type Q } from './course.ts'
import { N3_PAPERS, type N3Topic } from './n3/test-papers.ts'
import { N4_PAPERS, type N4Topic } from './n4/test-papers.ts'
import { N5_PAPERS, type N5Topic } from './n5/test-papers.ts'

type Read = { jp: string[]; en: string; questions: Q[] }
type Heard = [lines: string[], q: Q]
/** A practice paper. `T` is the lesson topic to practice after a mistake in grammar. */
export interface Paper<T extends string> {
  kanji: Q[]; spelling: Q[]; context: Q[]; same: Q[]; usage?: Q[]
  grammar: [T, Q][]; order: Q[]; text: { jp: string[]; en: string; questions: [T, Q][] }; short: Read[]; middle: Read | Read[]; long?: Read; notice: Read
  task: Heard[]; point: Heard[]; gist?: Heard[]; say: Q[]; reply: Q[]
}

export interface TestQuestion extends Question {
  /** What to do, in plain English, above the question. */
  task: string
  passage?: string[]
  passageEn?: string
  /** The options are only heard, never shown, until the test is finished. */
  spoken?: boolean
  /** The question too is only heard until the test is finished, after the talk. */
  hidden?: boolean
}
interface Part { name: string; minutes: number; questions: TestQuestion[] }
export interface PracticeTest { parts: Part[]; byId: Map<string, TestQuestion> }

type Minutes = [vocabulary: number, reading: number, listening: number]

function build<T extends string>(level: TestLevel, minutes: Minutes, topics: Record<T, string>, p: Paper<T>, n: number): PracticeTest {
  const q = (kind: string, i: number, topic: string, raw: Q, task: string, more: Partial<TestQuestion> = {}): TestQuestion =>
    ({ ...ask(`${level.toLowerCase()}-test-${n}.${kind}${i}`, topic, raw), task, ...more })
  const plainList = (kind: string, topic: string, items: Q[], task: string) => items.map((x, i) => q(kind, i, topic, x, task))
  const read = (kind: string, r: Read, task: string, start = 0) =>
    r.questions.map((x, i) => q(kind, start + i, `${level} reading`, x, task, { passage: r.jp, passageEn: r.en }))
  const heard = (kind: string, items: Heard[], task: string) => items.map(([lines, x], i) => q(kind, i, `${level} listening`, x, task, { audio: [x[0], ...lines] }))
  const spoken = (kind: string, items: Heard[], task: string, hidden?: boolean) => items.map(([lines, x], i) => {
    const made = q(kind, i, `${level} listening`, x, task, { spoken: true, hidden })
    return { ...made, audio: [...lines, x[0], ...made.options.map((o, k) => `${'一二三四'[k]}、${o.jp}`.replace(/^(.)/, (d) => `{${d}|${{ 一: 'いち', 二: 'に', 三: 'さん', 四: 'よん' }[d]}}`))] }
  })
  const parts: Part[] = [
    { name: 'Vocabulary', minutes: minutes[0], questions: [
      ...plainList('k', `${level} kanji`, p.kanji, 'How do you read the underlined word?'),
      ...plainList('w', `${level} kanji`, p.spelling, 'How do you write the underlined word?'),
      ...plainList('c', `${level} words`, p.context, 'Choose the best word for the blank.'),
      ...plainList('m', `${level} words`, p.same, 'Choose the sentence with almost the same meaning.'),
      ...plainList('u', `${level} words`, p.usage ?? [], 'Choose the sentence that uses this word correctly.')] },
    { name: 'Grammar and reading', minutes: minutes[1], questions: [
      ...p.grammar.map(([t, x], i) => q('g', i, topics[t], x, 'Choose the best answer for the blank.')),
      ...plainList('o', `${level} sentences`, p.order, 'Put the four parts in order. Choose the part that goes in the ★ place.'),
      ...p.text.questions.map(([t, x], i) => q('t', i, topics[t], x, 'Read the text. Choose the best answer for the blank.', { passage: p.text.jp, passageEn: p.text.en })),
      ...p.short.flatMap((r, i) => read('s', r, 'Read the text and answer the question.', i)),
      ...[p.middle].flat().flatMap((r, i) => read('l', r, 'Read the text and answer the question.', i * 3)),
      ...(p.long ? read('x', p.long, 'Read the long text and answer the question.') : []),
      ...read('n', p.notice, 'Look at the notice and answer the question.')] },
    { name: 'Listening', minutes: minutes[2], questions: [
      ...heard('a', p.task, 'Listen and choose what to do next.'),
      ...heard('b', p.point, 'Listen for the one thing the question asks.'),
      ...spoken('h', p.gist ?? [], 'Listen to the talk. The question comes after it. Answers 1 to 4 are only spoken.', true),
      ...spoken('e', p.say.map((x) => [[], x]), 'Listen. What do you say? Answers 1 to 3 are only spoken.'),
      ...spoken('r', p.reply.map((x) => [[], x]), 'Listen. Choose the best reply. Answers 1 to 3 are only spoken.')] },
  ]
  return { parts, byId: new Map(parts.flatMap((x) => x.questions.map((y) => [y.id, y] as const))) }
}

/** A scored part of the result, as on the real score report. `need` is the least a student must reach in it. */
interface Section { name: string; of: number; need: number; has: (q: TestQuestion, part: number) => boolean }
const LISTENING: Section = { name: 'Listening', of: 60, need: 19, has: (_, part) => part === 2 }
const TWO: Section[] = [{ name: 'Language and reading', of: 120, need: 38, has: (_, part) => part < 2 }, LISTENING]
const isReading = (q: TestQuestion) => q.topic.endsWith(' reading')
const THREE: Section[] = [
  { name: 'Vocabulary and grammar', of: 60, need: 19, has: (q, part) => part < 2 && !isReading(q) },
  { name: 'Reading', of: 60, need: 19, has: isReading }, LISTENING]

/** Minutes and sections follow the test guide on jlpt.jp, and `pass` is the pass mark out of 180. */
export const JLPT_TESTS: Record<TestLevel, { pass: number; sections: Section[]; papers: PracticeTest[] }> = {
  N5: { pass: 80, sections: TWO, papers: N5_PAPERS.map((p, i) => build('N5', [20, 40, 30], { P: 'N5 particles', S: 'N5 sentences', V: 'N5 verb forms', A: 'N5 comparing and describing' } satisfies Record<N5Topic, string>, p, i + 1)) },
  N4: { pass: 90, sections: TWO, papers: N4_PAPERS.map((p, i) => build('N4', [25, 55, 35], { V: 'N4 verb forms', S: 'N4 sentences', C: 'N4 conditions and reasons', G: 'N4 giving and respect', R: 'N4 guessing and reporting' } satisfies Record<N4Topic, string>, p, i + 1)) },
  N3: { pass: 95, sections: THREE, papers: N3_PAPERS.map((p, i) => build('N3', [30, 70, 40], { S: 'N3 sentences', T: 'N3 time and change', C: 'N3 reasons and conditions', O: 'N3 opinions and emphasis', P: 'N3 polite speech' } satisfies Record<N3Topic, string>, p, i + 1)) },
}

/** Points in the shape of the real test. Each right answer in a section counts the same here. */
export function score(level: TestLevel, paper: PracticeTest, answers: Record<string, number>) {
  const { pass } = JLPT_TESTS[level]
  const sections = JLPT_TESTS[level].sections.map(({ name, of, need, has }) => {
    const qs = paper.parts.flatMap((p, i) => p.questions.filter((q) => has(q, i)))
    return { name, of, need, points: Math.round((of * qs.filter((q) => answers[q.id] === q.answer).length) / qs.length) }
  })
  const total = sections.reduce((n, x) => n + x.points, 0)
  return { sections, total, pass, passed: total >= pass && sections.every((x) => x.points >= x.need) }
}

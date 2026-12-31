import type { Question } from './types.ts'
import { ask, type Level, type Q } from './course.ts'
import { N4_PAPERS, type N4Topic } from './n4/test-papers.ts'
import { N5_PAPERS, type N5Topic } from './n5/test-papers.ts'

type Read = { jp: string[]; en: string; questions: Q[] }
type Heard = [lines: string[], q: Q]
/** A practice paper. `T` is the lesson topic to practice after a mistake in grammar. */
export interface Paper<T extends string> {
  kanji: Q[]; spelling: Q[]; context: Q[]; same: Q[]; usage?: Q[]
  grammar: [T, Q][]; order: Q[]; text: { jp: string[]; en: string; questions: [T, Q][] }; short: Read[]; middle: Read; notice: Read
  task: Heard[]; point: Heard[]; say: Q[]; reply: Q[]
}

export interface TestQuestion extends Question {
  /** What to do, in plain English, above the question. */
  task: string
  passage?: string[]
  passageEn?: string
  /** The options are only heard, never shown, until the test is finished. */
  spoken?: boolean
}
interface Part { name: string; minutes: number; questions: TestQuestion[] }
export interface PracticeTest { parts: Part[]; byId: Map<string, TestQuestion> }

type Minutes = [vocabulary: number, reading: number, listening: number]

function build<T extends string>(level: Level, minutes: Minutes, topics: Record<T, string>, p: Paper<T>, n: number): PracticeTest {
  const q = (kind: string, i: number, topic: string, raw: Q, task: string, more: Partial<TestQuestion> = {}): TestQuestion =>
    ({ ...ask(`${level.toLowerCase()}-test-${n}.${kind}${i}`, topic, raw), task, ...more })
  const plainList = (kind: string, topic: string, items: Q[], task: string) => items.map((x, i) => q(kind, i, topic, x, task))
  const read = (kind: string, r: Read, task: string, start = 0) =>
    r.questions.map((x, i) => q(kind, start + i, `${level} reading`, x, task, { passage: r.jp, passageEn: r.en }))
  const heard = (kind: string, items: Heard[], task: string) => items.map(([lines, x], i) => q(kind, i, `${level} listening`, x, task, { audio: [x[0], ...lines] }))
  const spoken = (kind: string, items: Q[], task: string) => items.map((x, i) => {
    const made = q(kind, i, `${level} listening`, x, task, { spoken: true })
    return { ...made, audio: [x[0], ...made.options.map((o, k) => `${'一二三'[k]}、${o.jp}`.replace(/^(.)/, (d) => `{${d}|${{ 一: 'いち', 二: 'に', 三: 'さん' }[d]}}`))] }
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
      ...read('l', p.middle, 'Read the text and answer the question.'),
      ...read('n', p.notice, 'Look at the notice and answer the question.')] },
    { name: 'Listening', minutes: minutes[2], questions: [
      ...heard('a', p.task, 'Listen and choose what to do next.'),
      ...heard('b', p.point, 'Listen for the one thing the question asks.'),
      ...spoken('e', p.say, 'Listen. What do you say? Answers 1 to 3 are only spoken.'),
      ...spoken('r', p.reply, 'Listen. Choose the best reply. Answers 1 to 3 are only spoken.')] },
  ]
  return { parts, byId: new Map(parts.flatMap((x) => x.questions.map((y) => [y.id, y] as const))) }
}

/** Minutes follow the test guide on jlpt.jp, and `pass` is the pass mark out of 180. */
export type TestLevel = Exclude<Level, 'N3'>
export const JLPT_TESTS: Record<TestLevel, { pass: number; papers: PracticeTest[] }> = {
  N5: { pass: 80, papers: N5_PAPERS.map((p, i) => build('N5', [20, 40, 30], { P: 'N5 particles', S: 'N5 sentences', V: 'N5 verb forms', A: 'N5 comparing and describing' } satisfies Record<N5Topic, string>, p, i + 1)) },
  N4: { pass: 90, papers: N4_PAPERS.map((p, i) => build('N4', [25, 55, 35], { V: 'N4 verb forms', S: 'N4 sentences', C: 'N4 conditions and reasons', G: 'N4 giving and respect', R: 'N4 guessing and reporting' } satisfies Record<N4Topic, string>, p, i + 1)) },
}

/** Points in the shape of the real test: 120 for language and reading, 60 for listening. Each right answer counts the same here. */
export function points(right: number[], counts: number[], pass: number) {
  const reading = Math.round((120 * (right[0] + right[1])) / (counts[0] + counts[1])), listening = Math.round((60 * right[2]) / counts[2])
  return { reading, listening, total: reading + listening, pass, passed: reading + listening >= pass && reading >= 38 && listening >= 19 }
}

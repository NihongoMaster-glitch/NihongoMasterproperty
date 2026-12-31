import type { Question } from '../types.ts'
import { ask } from './ask.ts'
import type { Q } from './grammar.ts'
import { PAPERS, type Paper } from './test-papers.ts'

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

const TOPIC = { P: 'N5 particles', S: 'N5 sentences', V: 'N5 verb forms', A: 'N5 comparing and describing' }

function build(p: Paper, n: number): PracticeTest {
  const q = (kind: string, i: number, topic: string, raw: Q, task: string, more: Partial<TestQuestion> = {}): TestQuestion =>
    ({ ...ask(`n5-test-${n}.${kind}${i}`, topic, raw), task, ...more })
  const plainList = (kind: string, topic: string, items: Q[], task: string) => items.map((x, i) => q(kind, i, topic, x, task))
  const read = (kind: string, r: Paper['middle'], task: string, start = 0) =>
    r.questions.map((x, i) => q(kind, start + i, 'N5 reading', x, task, { passage: r.jp, passageEn: r.en }))
  const heard = (kind: string, items: Paper['task'], task: string) => items.map(([lines, x], i) => q(kind, i, 'N5 listening', x, task, { audio: [x[0], ...lines] }))
  const spoken = (kind: string, items: Q[], task: string) => items.map((x, i) => {
    const made = q(kind, i, 'N5 listening', x, task, { spoken: true })
    return { ...made, audio: [x[0], ...made.options.map((o, k) => `${'一二三'[k]}、${o.jp}`.replace(/^(.)/, (d) => `{${d}|${{ 一: 'いち', 二: 'に', 三: 'さん' }[d]}}`))] }
  })
  const parts: Part[] = [
    { name: 'Vocabulary', minutes: 20, questions: [
      ...plainList('k', 'N5 kanji', p.kanji, 'How do you read the underlined word?'),
      ...plainList('w', 'N5 kanji', p.spelling, 'How do you write the underlined word?'),
      ...plainList('c', 'N5 words', p.context, 'Choose the best word for the blank.'),
      ...plainList('m', 'N5 words', p.same, 'Choose the sentence with almost the same meaning.')] },
    { name: 'Grammar and reading', minutes: 40, questions: [
      ...p.grammar.map(([t, x], i) => q('g', i, TOPIC[t], x, 'Choose the best answer for the blank.')),
      ...plainList('o', 'N5 sentences', p.order, 'Put the four parts in order. Choose the part that goes in the ★ place.'),
      ...p.text.questions.map(([t, x], i) => q('t', i, TOPIC[t], x, 'Read the text. Choose the best answer for the blank.', { passage: p.text.jp, passageEn: p.text.en })),
      ...p.short.flatMap((r, i) => read('s', r, 'Read the text and answer the question.', i)),
      ...read('l', p.middle, 'Read the text and answer the question.'),
      ...read('n', p.notice, 'Look at the notice and answer the question.')] },
    { name: 'Listening', minutes: 30, questions: [
      ...heard('a', p.task, 'Listen and choose what to do next.'),
      ...heard('b', p.point, 'Listen for the one thing the question asks.'),
      ...spoken('e', p.say, 'Listen. What do you say? Answers 1 to 3 are only spoken.'),
      ...spoken('r', p.reply, 'Listen. Choose the best reply. Answers 1 to 3 are only spoken.')] },
  ]
  return { parts, byId: new Map(parts.flatMap((x) => x.questions.map((y) => [y.id, y] as const))) }
}

export const N5_TESTS = PAPERS.map((p, i) => build(p, i + 1))

/** Points in the shape of the real test: 120 for language and reading, 60 for listening. Each right answer counts the same here. */
export function points(right: number[], counts: number[]) {
  const reading = Math.round((120 * (right[0] + right[1])) / (counts[0] + counts[1])), listening = Math.round((60 * right[2]) / counts[2])
  return { reading, listening, total: reading + listening, passed: reading + listening >= 80 && reading >= 38 && listening >= 19 }
}

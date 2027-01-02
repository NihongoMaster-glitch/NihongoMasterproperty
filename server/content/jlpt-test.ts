import type { Question } from './types.ts'
import { ask, type TestLevel, type Q } from './course.ts'
import { N1_PAPERS, type N1Topic } from './n1/test-papers.ts'
import { N2_PAPERS, type N2Topic } from './n2/test-papers.ts'
import { N3_PAPERS, type N3Topic } from './n3/test-papers.ts'
import { N4_PAPERS, type N4Topic } from './n4/test-papers.ts'
import { N5_PAPERS, type N5Topic } from './n5/test-papers.ts'

type Read = { jp: string[]; en: string; questions: Q[] }
type Heard = [lines: string[], q: Q]
/** A practice paper. `T` is the lesson topic to practice after a mistake in grammar. */
export interface Paper<T extends string> {
  kanji: Q[]; spelling: Q[]; formation?: Q[]; context: Q[]; same: Q[]; usage?: Q[]
  grammar: [T, Q][]; order: Q[]; text: { jp: string[]; en: string; questions: [T, Q][] }; short: Read[]; middle: Read | Read[]; compare?: Read; long?: Read; theme?: Read; notice: Read
  task: Heard[]; point: Heard[]; gist?: Heard[]; say: Q[]; reply: Q[]
  /** Talks where you put several facts together. In the last two the answers are on the paper. */
  wide?: Heard[]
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

/** In the higher levels vocabulary, grammar and reading are one part with one clock. */
type Minutes = [vocabulary: number, reading: number, listening: number] | [language: number, listening: number]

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
  const words = [
    ...plainList('k', `${level} kanji`, p.kanji, 'How do you read the underlined word?'),
    ...plainList('w', `${level} kanji`, p.spelling, 'How do you write the underlined word?'),
    ...plainList('f', `${level} words`, p.formation ?? [], 'Choose the part that makes the right word.'),
    ...plainList('c', `${level} words`, p.context, 'Choose the best word for the blank.'),
    ...plainList('m', `${level} words`, p.same, 'Choose the sentence with almost the same meaning.'),
    ...plainList('u', `${level} words`, p.usage ?? [], 'Choose the sentence that uses this word correctly.')]
  const reading = [
    ...p.grammar.map(([t, x], i) => q('g', i, topics[t], x, 'Choose the best answer for the blank.')),
    ...plainList('o', `${level} sentences`, p.order, 'Put the four parts in order. Choose the part that goes in the ★ place.'),
    ...p.text.questions.map(([t, x], i) => q('t', i, topics[t], x, 'Read the text. Choose the best answer for the blank.', { passage: p.text.jp, passageEn: p.text.en })),
    ...p.short.flatMap((r, i) => read('s', r, 'Read the text and answer the question.', i)),
    ...[p.middle].flat().flatMap((r, i) => read('l', r, 'Read the text and answer the question.', i * 3)),
    ...(p.compare ? read('d', p.compare, 'Read both texts, A and B, and answer the question.') : []),
    ...(p.long ? read('x', p.long, 'Read the long text and answer the question.') : []),
    ...(p.theme ? read('y', p.theme, 'Read what the writer argues and answer the question.') : []),
    ...read('n', p.notice, 'Look at the notice and answer the question.')]
  const listening = [
    ...heard('a', p.task, 'Listen and choose what to do next.'),
    ...heard('b', p.point, 'Listen for the one thing the question asks.'),
    ...spoken('h', p.gist ?? [], 'Listen to the talk. The question comes after it. Answers 1 to 4 are only spoken.', true),
    ...spoken('e', p.say.map((x) => [[], x]), 'Listen. What do you say? Answers 1 to 3 are only spoken.'),
    ...spoken('r', p.reply.map((x) => [[], x]), 'Listen. Choose the best reply. Answers 1 to 3 are only spoken.'),
    ...spoken('v', p.wide?.slice(0, -2) ?? [], 'Listen to the long talk and put the facts together. The question comes after it. Answers 1 to 4 are only spoken.', true),
    ...heard('z', p.wide?.slice(-2) ?? [], 'Listen to the long talk and put the facts together.')]
  const parts: Part[] = minutes.length === 2
    ? [{ name: 'Vocabulary, grammar and reading', minutes: minutes[0], questions: [...words, ...reading] }, { name: 'Listening', minutes: minutes[1], questions: listening }]
    : [{ name: 'Vocabulary', minutes: minutes[0], questions: words }, { name: 'Grammar and reading', minutes: minutes[1], questions: reading }, { name: 'Listening', minutes: minutes[2], questions: listening }]
  return { parts, byId: new Map(parts.flatMap((x) => x.questions.map((y) => [y.id, y] as const))) }
}

/** A scored part of the result, as on the real score report. `need` is the least a student must reach in it. */
interface Section { name: string; of: number; need: number; has: (q: TestQuestion) => boolean }
const isReading = (q: TestQuestion) => q.topic.endsWith(' reading'), isListening = (q: TestQuestion) => q.topic.endsWith(' listening')
const LISTENING: Section = { name: 'Listening', of: 60, need: 19, has: isListening }
const TWO: Section[] = [{ name: 'Language and reading', of: 120, need: 38, has: (q) => !isListening(q) }, LISTENING]
const THREE: Section[] = [
  { name: 'Vocabulary and grammar', of: 60, need: 19, has: (q) => !isListening(q) && !isReading(q) },
  { name: 'Reading', of: 60, need: 19, has: isReading }, LISTENING]

/** Minutes and sections follow the test guide on jlpt.jp, and `pass` is the pass mark out of 180. */
export const JLPT_TESTS: Record<TestLevel, { pass: number; sections: Section[]; papers: PracticeTest[] }> = {
  N5: { pass: 80, sections: TWO, papers: N5_PAPERS.map((p, i) => build('N5', [20, 40, 30], { P: 'N5 particles', S: 'N5 sentences', V: 'N5 verb forms', A: 'N5 comparing and describing' } satisfies Record<N5Topic, string>, p, i + 1)) },
  N4: { pass: 90, sections: TWO, papers: N4_PAPERS.map((p, i) => build('N4', [25, 55, 35], { V: 'N4 verb forms', S: 'N4 sentences', C: 'N4 conditions and reasons', G: 'N4 giving and respect', R: 'N4 guessing and reporting' } satisfies Record<N4Topic, string>, p, i + 1)) },
  N3: { pass: 95, sections: THREE, papers: N3_PAPERS.map((p, i) => build('N3', [30, 70, 40], { S: 'N3 sentences', T: 'N3 time and change', C: 'N3 reasons and conditions', O: 'N3 opinions and emphasis', P: 'N3 polite speech' } satisfies Record<N3Topic, string>, p, i + 1)) },
  N2: { pass: 90, sections: THREE, papers: N2_PAPERS.map((p, i) => build('N2', [105, 50], { S: 'N2 sentences', T: 'N2 time and change', C: 'N2 reasons and conditions', O: 'N2 opinions and limits', P: 'N2 formal speech' } satisfies Record<N2Topic, string>, p, i + 1)) },
  N1: { pass: 100, sections: THREE, papers: N1_PAPERS.map((p, i) => build('N1', [110, 55], { S: 'N1 sentences', T: 'N1 time and change', C: 'N1 reasons and conditions', O: 'N1 opinions and emphasis', P: 'N1 formal speech' } satisfies Record<N1Topic, string>, p, i + 1)) },
}

/** Points in the shape of the real test. Each right answer in a section counts the same here. */
export function score(level: TestLevel, paper: PracticeTest, answers: Record<string, number>) {
  const { pass } = JLPT_TESTS[level]
  const sections = JLPT_TESTS[level].sections.map(({ name, of, need, has }) => {
    const qs = [...paper.byId.values()].filter(has)
    return { name, of, need, points: Math.round((of * qs.filter((q) => answers[q.id] === q.answer).length) / qs.length) }
  })
  const total = sections.reduce((n, x) => n + x.points, 0)
  return { sections, total, pass, passed: total >= pass && sections.every((x) => x.points >= x.need) }
}

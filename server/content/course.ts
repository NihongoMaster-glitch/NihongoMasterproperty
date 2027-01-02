import type { Block, Lesson, Question, SkillId } from './types.ts'
import { makeLesson, makeQuestion, readingQuestions, wordCards, wordQuestions, words } from './build.ts'
import { kanjiRows } from './kanji-rows.ts'

/** Questions: [japanese, english, options, why]. Options are separated by " / ", with the right one first. "jp = en" adds English. */
export type Q = [jp: string, en: string, options: string, why: string]
export interface Pattern { id: string; title: string; summary: string; topic: string; text: string; examples: [jp: string, en: string][]; questions: Q[] }
export interface Passage { id: string; title: string; summary: string; jp: string[]; en: string; questions: Q[] }
export interface HeardLesson { id: string; title: string; summary: string; items: { audio: string[]; q: Q }[] }
export interface Dialogue { id: string; title: string; summary: string; tip: string; lines: [who: string, jp: string, en: string][] }
export interface WritingTask { id: string; title: string; text: string; prompt: string; jp: string; en: string }
type List = [id: string, title: string, rows: string]
export type Level = 'N5' | 'N4' | 'N3' | 'N2' | 'N1'
/** Levels that have practice tests. */
export type TestLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1'

export interface CourseContent {
  kanji: List[]; vocabulary: List[]; verbs: List[]; adjectives: List[]; grammar: Pattern[]; reading: Passage[]
  listening: HeardLesson[]; speaking: Dialogue[]; writing: WritingTask[]
}

/** Turns a written question into one the site can use. The right option comes first and is moved here. */
export const ask = (id: string, topic: string, [jp, en, options, why]: Q): Question =>
  makeQuestion(id, [topic, jp, en, options.split(' / ').map((o): [string, string] => { const [j, e = ''] = o.split(' = '); return [j, e] }), why])

const LISTEN: Block = { type: 'text', body: 'Press Play and listen two times before you answer. The words stay hidden until you check your answer. In the real test you hear each part once.' }
const STEPS = 10

export function buildCourse(level: Level, c: CourseContent) {
  const key = level.toLowerCase()
  const L = (skill: SkillId, n: string, l: Parameters<typeof makeLesson>[3]): Lesson => ({ ...makeLesson(`${skill}.${key}-${n}`, 'language', skill, l), level })
  const list = (skill: SkillId, topic: string) => ([n, title, rows]: List) => {
    const ws = words(rows)
    return L(skill, n, { title, summary: `${ws.length} words`, blocks: [{ type: 'words', words: ws }], extra: wordQuestions(`${skill}.${key}-${n}`, topic, ws), cards: wordCards(ws) })
  }
  const listening = c.listening.map((s) => L('speaking', s.id, {
    title: s.title, summary: s.summary, blocks: [LISTEN],
    extra: s.items.map(({ audio, q }, i) => ({ ...ask(`speaking.${key}-${s.id}.q${i}`, `${level} listening`, q), audio })),
  }))
  const speaking = c.speaking.map((d) => L('speaking', d.id, {
    title: d.title, summary: d.summary,
    blocks: [{ type: 'speak', title: 'Listen, then say your lines aloud', lines: d.lines.map(([who, jp, en]) => ({ who, jp, en })) }, { type: 'text', body: d.tip }],
  }))
  const lessons: Record<Exclude<SkillId, 'memorizing'>, Lesson[]> = {
    kanji: c.kanji.map(([n, title, rows]) => {
      const items = kanjiRows(rows), ws = items.flatMap((k) => k.words)
      return L('kanji', n, { title, summary: items.map((k) => k.char).join(' '), blocks: items, extra: readingQuestions(`kanji.${key}-${n}`, `${level} kanji`, ws), cards: wordCards(ws) })
    }),
    adjectives: c.adjectives.map(list('adjectives', `${level} adjectives`)),
    verbs: c.verbs.map(list('verbs', `${level} verbs`)),
    vocabulary: c.vocabulary.map(list('vocabulary', `${level} words`)),
    grammar: c.grammar.map((g) => L('grammar', g.id, {
      title: g.title, summary: g.summary,
      blocks: [{ type: 'text', body: g.text }, { type: 'examples', lines: g.examples.map(([jp, en]) => ({ jp, en })) }],
      extra: g.questions.map((q, i) => ask(`grammar.${key}-${g.id}.q${i}`, g.topic, q)),
    })),
    reading: c.reading.map((p) => L('reading', p.id, {
      title: p.title, summary: p.summary, blocks: [{ type: 'passage', jp: p.jp, en: p.en }],
      extra: p.questions.map((q, i) => ask(`reading.${key}-${p.id}.q${i}`, `${level} reading`, q)),
    })),
    // A listening lesson, then a speaking lesson, in turn.
    speaking: listening.flatMap((l, i) => [l, speaking[i]]),
    writing: c.writing.map((w) => L('writing', w.id, {
      title: w.title, summary: 'Your teacher will read this',
      blocks: [{ type: 'text', body: w.text }, { type: 'compose', prompt: w.prompt, example: { jp: w.jp, en: w.en } }],
    })),
  }
  /** The course in 10 steps. Each step takes the next part of every skill, so words come before the texts that use them. */
  const steps = Array.from({ length: STEPS }, (_, step) =>
    Object.values(lessons).flatMap((all) => all.filter((_, i) => Math.floor((i * STEPS) / all.length) === step)))
  return { lessons, steps }
}

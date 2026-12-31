import type { Block, Lesson, Question, SkillId } from '../types.ts'
import { makeLesson, makeQuestion, readingQuestions, wordCards, wordQuestions, words } from '../build.ts'
import { kanjiRows } from '../kanji-rows.ts'
import { N5_GRAMMAR, type Q } from './grammar.ts'
import { N5_LISTENING, N5_READING, N5_SPEAKING, N5_WRITING } from './practice.ts'
import { N5_ADJECTIVES, N5_KANJI, N5_VERBS, N5_VOCABULARY } from './words.ts'

const L = (skill: SkillId, n: string, l: Parameters<typeof makeLesson>[3]): Lesson => ({ ...makeLesson(`${skill}.n5-${n}`, 'language', skill, l), level: 'N5' })
const ask = (id: string, topic: string, [jp, en, options, why]: Q): Question =>
  makeQuestion(id, [topic, jp, en, options.split(' / ').map((o): [string, string] => { const [j, e = ''] = o.split(' = '); return [j, e] }), why])

const kanji = N5_KANJI.map(([n, title, rows]) => {
  const items = kanjiRows(rows), ws = items.flatMap((k) => k.words)
  return L('kanji', n, { title, summary: items.map((k) => k.char).join(' '), blocks: items, extra: readingQuestions(`kanji.n5-${n}`, 'N5 kanji', ws), cards: wordCards(ws) })
})
const list = (skill: SkillId, topic: string) => ([n, title, rows]: [string, string, string]) => {
  const ws = words(rows)
  return L(skill, n, { title, summary: `${ws.length} words`, blocks: [{ type: 'words', words: ws }], extra: wordQuestions(`${skill}.n5-${n}`, topic, ws), cards: wordCards(ws) })
}
const grammar = N5_GRAMMAR.map((g) => L('grammar', g.id, {
  title: g.title, summary: g.summary,
  blocks: [{ type: 'text', body: g.text }, { type: 'examples', lines: g.examples.map(([jp, en]) => ({ jp, en })) }],
  extra: g.questions.map((q, i) => ask(`grammar.n5-${g.id}.q${i}`, g.topic, q)),
}))
const reading = N5_READING.map((p) => L('reading', p.id, {
  title: p.title, summary: p.summary, blocks: [{ type: 'passage', jp: p.jp, en: p.en }],
  extra: p.questions.map((q, i) => ask(`reading.n5-${p.id}.q${i}`, 'N5 reading', q)),
}))
const LISTEN: Block = { type: 'text', body: 'Press Play and listen two times before you answer. The words stay hidden until you check your answer. In the real test you hear each part once.' }
const listening = N5_LISTENING.map((s) => L('speaking', s.id, {
  title: s.title, summary: s.summary, blocks: [LISTEN],
  extra: s.items.map(({ audio, q }, i) => ({ ...ask(`speaking.n5-${s.id}.q${i}`, 'N5 listening', q), audio })),
}))
const speaking = N5_SPEAKING.map((d) => L('speaking', d.id, {
  title: d.title, summary: d.summary,
  blocks: [{ type: 'speak', title: 'Listen, then say your lines aloud', lines: d.lines.map(([who, jp, en]) => ({ who, jp, en })) }, { type: 'text', body: d.tip }],
}))
const writing = N5_WRITING.map((w) => L('writing', w.id, {
  title: w.title, summary: 'Your teacher will read this',
  blocks: [{ type: 'text', body: w.text }, { type: 'compose', prompt: w.prompt, example: { jp: w.jp, en: w.en } }],
}))

export const N5: Record<Exclude<SkillId, 'memorizing'>, Lesson[]> = {
  kanji, adjectives: N5_ADJECTIVES.map(list('adjectives', 'N5 adjectives')), verbs: N5_VERBS.map(list('verbs', 'N5 verbs')),
  vocabulary: N5_VOCABULARY.map(list('vocabulary', 'N5 words')), grammar, reading,
  // A listening lesson, then a speaking lesson, in turn.
  speaking: listening.flatMap((l, i) => [l, speaking[i]]), writing,
}

const STEPS = 10
/** The course in 10 steps. Each step takes the next part of every skill, so words come before the texts that use them. */
export const N5_COURSE = Array.from({ length: STEPS }, (_, step) =>
  Object.values(N5).flatMap((all) => all.filter((_, i) => Math.floor((i * STEPS) / all.length) === step)))

export const N5_PAGE = { id: 'n5', kanji: 'N5', en: 'JLPT N5 course', ja: '日本語能力試験 N5', about: 'Ten steps with words, kanji, grammar, reading and listening for beginners.' }

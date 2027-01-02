import type { Block, Card, Lesson, Question, Track, Word } from './types.ts'

export const plain = (s: string) => s.replace(/\{([^|}]+)\|[^}]+\}/g, '$1')

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  // Final mixing, so ids that differ in one character still shuffle differently.
  h = Math.imul(h ^ (h >>> 15), 2246822507)
  h = Math.imul(h ^ (h >>> 13), 3266489909)
  return (h ^ (h >>> 16)) >>> 0
}

/** The same key always gives the same order, so an answer number stays valid between requests. */
export function seededOrder<T>(items: T[], key: string): T[] {
  return items
    .map((item, i) => ({ item, k: hash(`${key}#${i}`) }))
    .sort((a, b) => a.k - b.k)
    .map((x) => x.item)
}

export type RawQuestion = [topic: string, jp: string, en: string, options: [string, string][], why: string]

/** Authored questions list the right answer first. It is moved here. */
export function makeQuestion(id: string, raw: RawQuestion): Question {
  const [topic, jp, en, opts, why] = raw
  const right = opts[0]
  const options = seededOrder(opts, id)
  return { id, topic, jp, en, why: plain(why), options: options.map(([j, e]) => ({ jp: j, en: e })), answer: options.indexOf(right) }
}

function pick(word: Word, pool: Word[], id: string, field: 'en' | 'reading') {
  const seen = new Set([word[field]])
  const wrong: string[] = []
  for (const w of seededOrder(pool, id)) {
    if (seen.has(w[field])) continue
    seen.add(w[field])
    wrong.push(w[field])
    if (wrong.length === 3) break
  }
  return seededOrder([word[field], ...wrong], `${id}/o`)
}

/** Meaning questions for a word list. */
export function wordQuestions(prefix: string, topic: string, words: Word[]): Question[] {
  if (words.length < 3) return []
  return words.map((w, i) => {
    const id = `${prefix}.w${i}`
    const opts = pick(w, words, id, 'en')
    return {
      id, topic, generated: true,
      jp: `「${plain(w.jp)}」の{意味|いみ}は？`,
      en: `What does ${plain(w.jp)} mean?`,
      options: opts.map((o) => ({ jp: o, en: '' })),
      answer: opts.indexOf(w.en),
      why: `${plain(w.jp)} is read ${w.reading} and means “${w.en}”.`,
    }
  })
}

/** Reading questions, for words written with kanji. */
export function readingQuestions(prefix: string, topic: string, words: Word[]): Question[] {
  return words.map((w, i) => {
    const id = `${prefix}.r${i}`
    const opts = pick(w, words, id, 'reading')
    return {
      id, topic, generated: true,
      jp: `「${plain(w.jp)}」の{読|よ}み{方|かた}は？`,
      en: `How do you read ${plain(w.jp)}?`,
      options: opts.map((o) => ({ jp: o, en: '' })),
      answer: opts.indexOf(w.reading),
      why: `${plain(w.jp)} is read ${w.reading} and means “${w.en}”.`,
    }
  })
}

export const wordCards = (words: Word[]): Card[] =>
  words.map((w) => ({ id: `card:${plain(w.jp)}:${w.reading}`, front: plain(w.jp), reading: w.reading, meaning: w.en }))

interface LessonInput {
  title: string
  summary: string
  blocks: Block[]
  questions?: RawQuestion[]
  extra?: Question[]
  cards?: Card[]
}

export function makeLesson(id: string, track: Track, group: string, l: LessonInput): Lesson {
  return {
    id, track, group, title: plain(l.title), summary: l.summary, blocks: l.blocks, cards: l.cards ?? [],
    questions: [...(l.questions ?? []).map((q, i) => makeQuestion(`${id}.q${i}`, q)), ...(l.extra ?? [])],
  }
}

export const words = (s: string): Word[] =>
  s.trim().split('\n').map((row) => {
    const [jp, reading, en] = row.split('/').map((x) => x.trim())
    return { jp, reading, en }
  })

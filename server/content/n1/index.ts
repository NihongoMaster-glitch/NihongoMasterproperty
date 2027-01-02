import { buildCourse } from '../course.ts'
import { N1_GRAMMAR } from './grammar.ts'
import { N1_LISTENING, N1_READING, N1_SPEAKING, N1_WRITING } from './practice.ts'
import { N1_ADJECTIVES, N1_KANJI, N1_VERBS, N1_VOCABULARY } from './words.ts'

export const { lessons: N1, steps: N1_COURSE } = buildCourse('N1', {
  kanji: N1_KANJI, vocabulary: N1_VOCABULARY, verbs: N1_VERBS, adjectives: N1_ADJECTIVES, grammar: N1_GRAMMAR,
  reading: N1_READING, listening: N1_LISTENING, speaking: N1_SPEAKING, writing: N1_WRITING,
})
export const N1_PAGE = { id: 'n1', kanji: 'N1', en: 'JLPT N1 course', ja: '日本語能力試験 N1', about: 'Ten steps for after N2: 984 more kanji, business and news words, essays and very formal speech.' }

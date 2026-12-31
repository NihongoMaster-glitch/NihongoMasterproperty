import { buildCourse } from '../course.ts'
import { N2_GRAMMAR } from './grammar.ts'
import { N2_LISTENING, N2_READING, N2_SPEAKING, N2_WRITING } from './practice.ts'
import { N2_ADJECTIVES, N2_KANJI, N2_VERBS, N2_VOCABULARY } from './words.ts'

export const { lessons: N2, steps: N2_COURSE } = buildCourse('N2', {
  kanji: N2_KANJI, vocabulary: N2_VOCABULARY, verbs: N2_VERBS, adjectives: N2_ADJECTIVES, grammar: N2_GRAMMAR,
  reading: N2_READING, listening: N2_LISTENING, speaking: N2_SPEAKING, writing: N2_WRITING,
})
export const N2_PAGE = { id: 'n2', kanji: 'N2', en: 'JLPT N2 course', ja: '日本語能力試験 N2', about: 'Ten steps for after N3: 366 more kanji, work and news words, opinion texts and formal speech.' }

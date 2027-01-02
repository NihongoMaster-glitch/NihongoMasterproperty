import { buildCourse } from '../course.ts'
import { N3_GRAMMAR } from './grammar.ts'
import { N3_LISTENING, N3_READING, N3_SPEAKING, N3_WRITING } from './practice.ts'
import { N3_ADJECTIVES, N3_KANJI, N3_VERBS, N3_VOCABULARY } from './words.ts'

export const { lessons: N3, steps: N3_COURSE } = buildCourse('N3', {
  kanji: N3_KANJI, vocabulary: N3_VOCABULARY, verbs: N3_VERBS, adjectives: N3_ADJECTIVES, grammar: N3_GRAMMAR,
  reading: N3_READING, listening: N3_LISTENING, speaking: N3_SPEAKING, writing: N3_WRITING,
})
export const N3_PAGE = { id: 'n3', kanji: 'N3', en: 'JLPT N3 course', ja: '日本語能力試験 N3', about: 'Ten steps for after N4: 365 more kanji, everyday and work words, longer texts and natural speech.' }

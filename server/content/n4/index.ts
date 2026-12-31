import { buildCourse } from '../course.ts'
import { N4_GRAMMAR } from './grammar.ts'
import { N4_LISTENING, N4_READING, N4_SPEAKING, N4_WRITING } from './practice.ts'
import { N4_ADJECTIVES, N4_KANJI, N4_VERBS, N4_VOCABULARY } from './words.ts'

export const { lessons: N4, steps: N4_COURSE } = buildCourse('N4', {
  kanji: N4_KANJI, vocabulary: N4_VOCABULARY, verbs: N4_VERBS, adjectives: N4_ADJECTIVES, grammar: N4_GRAMMAR,
  reading: N4_READING, listening: N4_LISTENING, speaking: N4_SPEAKING, writing: N4_WRITING,
})
export const N4_PAGE = { id: 'n4', kanji: 'N4', en: 'JLPT N4 course', ja: '日本語能力試験 N4', about: 'Ten steps for after N5: more kanji and words, new verb forms, longer texts and polite speech.' }

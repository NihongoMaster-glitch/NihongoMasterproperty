import { buildCourse } from '../course.ts'
import { N5_GRAMMAR } from './grammar.ts'
import { N5_LISTENING, N5_READING, N5_SPEAKING, N5_WRITING } from './practice.ts'
import { N5_ADJECTIVES, N5_KANJI, N5_VERBS, N5_VOCABULARY } from './words.ts'

export const { lessons: N5, steps: N5_COURSE } = buildCourse('N5', {
  kanji: N5_KANJI, vocabulary: N5_VOCABULARY, verbs: N5_VERBS, adjectives: N5_ADJECTIVES, grammar: N5_GRAMMAR,
  reading: N5_READING, listening: N5_LISTENING, speaking: N5_SPEAKING, writing: N5_WRITING,
})
export const N5_PAGE = { id: 'n5', kanji: 'N5', en: 'JLPT N5 course', ja: '日本語能力試験 N5', about: 'Ten steps with words, kanji, grammar, reading and listening for beginners.' }

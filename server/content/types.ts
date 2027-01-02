// Japanese strings use {漢字|かんじ} to attach a reading. The site shows it as furigana.
export type Track = 'language' | 'skills'
export type SkillId =
  | 'kanji' | 'adjectives' | 'verbs' | 'vocabulary' | 'grammar'
  | 'reading' | 'speaking' | 'writing' | 'memorizing'

export interface Option { jp: string; en: string }

export interface Question {
  id: string
  topic: string
  jp: string
  en: string
  options: Option[]
  answer: number
  why: string
  /** Built from a word list, so not used in mock exams. */
  generated?: boolean
  /** Lines the site reads aloud. The student answers from hearing them. */
  audio?: string[]
}

export interface Card { id: string; front: string; reading: string; meaning: string; note?: string }
export interface Word { jp: string; reading: string; en: string }
export interface Line { jp: string; en: string }

export type Block =
  | { type: 'text'; title?: string; body: string }
  | { type: 'words'; title?: string; words: Word[] }
  | { type: 'kanji'; char: string; meaning: string; on: string; kun: string; strokes: number; words: Word[] }
  | { type: 'examples'; title?: string; lines: Line[] }
  | { type: 'passage'; jp: string[]; en: string }
  | { type: 'speak'; title: string; lines: (Line & { who: string })[] }
  | { type: 'trace'; chars: { char: string; reading: string }[] }
  | { type: 'bridge'; exam: Line; work: Line }
  | { type: 'compose'; prompt: string; example: Line }
  | { type: 'notice'; title: string; body: string }

export interface Lesson {
  id: string
  track: Track
  /** A language skill, or the module the unit belongs to. */
  group: string
  title: string
  summary: string
  blocks: Block[]
  questions: Question[]
  cards: Card[]
  level?: 'N5' | 'N4' | 'N3' | 'N2' | 'N1'
}

export interface MockFormat { questions: number; minutes: number; source: string }

export interface SkillsModule {
  id: string
  level: 1 | 2
  category: string
  units: Lesson[]
  mock: MockFormat
}

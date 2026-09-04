import { Link } from 'react-router-dom'
import { VOCABULARY } from '../data/vocabulary'
import { KANA } from '../data/kana'
import { GRAMMAR_LESSONS } from '../data/grammar'

const modules = [
  {
    to: '/kana',
    title: 'Kana Trainer',
    kanji: 'かな',
    description: 'Drill hiragana and katakana with instant-feedback quizzes.',
    stat: `${KANA.length} characters`,
    color: 'from-rose-500 to-orange-400',
  },
  {
    to: '/vocabulary',
    title: 'Vocabulary Flashcards',
    kanji: '単語',
    description: 'Learn N5 vocabulary with spaced-repetition flashcards.',
    stat: `${VOCABULARY.length} words`,
    color: 'from-sky-500 to-cyan-400',
  },
  {
    to: '/grammar',
    title: 'Grammar Lessons',
    kanji: '文法',
    description: 'Short, focused lessons on core Japanese grammar points.',
    stat: `${GRAMMAR_LESSONS.length} lessons`,
    color: 'from-violet-500 to-fuchsia-400',
  },
]

export function Home() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
          Learn Japanese, one step at a time
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-neutral-500 dark:text-neutral-400">
          日本語を勉強しましょう — Master hiragana, katakana, essential vocabulary, and
          foundational grammar with focused practice modules.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {modules.map((mod) => (
          <Link
            key={mod.to}
            to={mod.to}
            className="group flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${mod.color} text-lg font-bold text-white`}
            >
              {mod.kanji}
            </div>
            <h2 className="mt-4 text-lg font-semibold text-neutral-900 dark:text-white">
              {mod.title}
            </h2>
            <p className="mt-1 flex-1 text-sm text-neutral-500 dark:text-neutral-400">
              {mod.description}
            </p>
            <span className="mt-4 text-xs font-medium uppercase tracking-wide text-neutral-400">
              {mod.stat}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}

import { useState } from 'react'
import { GRAMMAR_LESSONS } from '../data/grammar'

export function Grammar() {
  const [activeId, setActiveId] = useState(GRAMMAR_LESSONS[0].id)
  const lesson = GRAMMAR_LESSONS.find((l) => l.id === activeId) ?? GRAMMAR_LESSONS[0]

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Grammar Lessons</h1>
      <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
        Short, focused explanations of core Japanese grammar points.
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-[220px_1fr]">
        <ul className="flex gap-2 overflow-x-auto sm:flex-col sm:overflow-visible">
          {GRAMMAR_LESSONS.map((l) => (
            <li key={l.id} className="shrink-0 sm:shrink">
              <button
                onClick={() => setActiveId(l.id)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                  l.id === activeId
                    ? 'bg-violet-600 text-white'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300'
                }`}
              >
                {l.title}
              </button>
            </li>
          ))}
        </ul>

        <article className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">{lesson.title}</h2>
          <p className="text-sm font-medium text-violet-600 dark:text-violet-400">
            {lesson.subtitle}
          </p>
          <p className="mt-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
            {lesson.explanation}
          </p>

          <div className="mt-6 space-y-3">
            {lesson.examples.map((ex, i) => (
              <div
                key={i}
                className="rounded-xl bg-neutral-50 p-4 dark:bg-neutral-950"
              >
                <p className="text-lg font-semibold text-neutral-900 dark:text-white">
                  {ex.japanese}
                </p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">{ex.reading}</p>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
                  {ex.translation}
                </p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </div>
  )
}

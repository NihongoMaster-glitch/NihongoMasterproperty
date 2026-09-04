import { useMemo, useState } from 'react'
import { VOCABULARY, VOCAB_CATEGORY_LABELS, type VocabCategory } from '../data/vocabulary'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { Flashcard } from '../components/Flashcard'
import { createCardState, gradeCard, getDueCards, masteryLevel, type CardStore } from '../lib/srs'

const CATEGORIES = Object.keys(VOCAB_CATEGORY_LABELS) as VocabCategory[]

export function VocabFlashcards() {
  const [activeCategories, setActiveCategories] = useState<Set<VocabCategory>>(
    new Set(CATEGORIES),
  )
  const [store, setStore] = useLocalStorage<CardStore>('vocab-srs', {})
  const [flipped, setFlipped] = useState(false)
  const [session, setSession] = useState({ reviewed: 0 })

  const items = useMemo(
    () => VOCABULARY.filter((v) => activeCategories.has(v.category)),
    [activeCategories],
  )

  const dueItems = useMemo(() => getDueCards(items, store), [items, store])
  const current = dueItems[0]

  const mastered = items.filter((v) => masteryLevel(store[v.id]) === 'mastered').length

  function toggleCategory(cat: VocabCategory) {
    setActiveCategories((prev) => {
      const next = new Set(prev)
      if (next.has(cat)) next.delete(cat)
      else next.add(cat)
      return next.size === 0 ? prev : next
    })
    setFlipped(false)
  }

  function grade(correct: boolean) {
    if (!current) return
    const prevState = store[current.id] ?? createCardState()
    const nextState = gradeCard(prevState, correct)
    setStore((prev) => ({ ...prev, [current.id]: nextState }))
    setSession((s) => ({ reviewed: s.reviewed + 1 }))
    setFlipped(false)
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Vocabulary Flashcards</h1>
      <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
        Flip each card, then grade yourself honestly — it controls when you'll see it again.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => toggleCategory(cat)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              activeCategories.has(cat)
                ? 'border-sky-300 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300'
                : 'border-neutral-200 text-neutral-500 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900'
            }`}
          >
            {VOCAB_CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center gap-4">
        {current ? (
          <>
            <Flashcard
              flipped={flipped}
              onFlip={() => setFlipped((f) => !f)}
              front={
                <div>
                  <p className="text-4xl font-bold text-neutral-900 dark:text-white">
                    {current.japanese}
                  </p>
                  <p className="mt-2 text-neutral-500 dark:text-neutral-400">{current.reading}</p>
                </div>
              }
              back={
                <div>
                  <p className="text-2xl font-semibold text-neutral-900 dark:text-white">
                    {current.meaning}
                  </p>
                  <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                    {current.romaji}
                  </p>
                </div>
              }
            />
            {flipped && (
              <div className="flex gap-3">
                <button
                  onClick={() => grade(false)}
                  className="rounded-lg bg-red-100 px-5 py-2 font-medium text-red-700 hover:bg-red-200 dark:bg-red-950 dark:text-red-300"
                >
                  Again
                </button>
                <button
                  onClick={() => grade(true)}
                  className="rounded-lg bg-green-100 px-5 py-2 font-medium text-green-700 hover:bg-green-200 dark:bg-green-950 dark:text-green-300"
                >
                  Good
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-neutral-300 p-10 text-center text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
            <p className="font-medium">All caught up!</p>
            <p className="mt-1 text-sm">No cards due in this selection right now.</p>
          </div>
        )}

        <p className="text-xs uppercase tracking-wide text-neutral-400">
          Reviewed: {session.reviewed} &middot; {dueItems.length} due &middot; {mastered}/
          {items.length} mastered
        </p>
      </div>
    </div>
  )
}

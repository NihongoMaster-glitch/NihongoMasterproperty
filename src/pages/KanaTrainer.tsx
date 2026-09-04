import { useMemo, useState } from 'react'
import { KANA, KANA_GROUP_LABELS, type KanaGroup, type KanaScript } from '../data/kana'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { createCardState, gradeCard, getDueCards, type CardStore } from '../lib/srs'

interface PracticeItem {
  id: string
  glyph: string
  romaji: string
  group: KanaGroup
}

const ALT_ROMAJI: Record<string, string[]> = {
  shi: ['si'],
  chi: ['ti'],
  tsu: ['tu'],
  fu: ['hu'],
  ji: ['zi', 'di'],
  zu: ['du'],
}

function isAnswerCorrect(input: string, romaji: string) {
  const normalized = input.trim().toLowerCase()
  if (normalized === romaji) return true
  return (ALT_ROMAJI[romaji] ?? []).includes(normalized)
}

const GROUPS: KanaGroup[] = ['seion', 'dakuten', 'handakuten', 'yoon']

export function KanaTrainer() {
  const [script, setScript] = useState<KanaScript | 'both'>('hiragana')
  const [activeGroups, setActiveGroups] = useState<Set<KanaGroup>>(new Set(['seion']))
  const [store, setStore] = useLocalStorage<CardStore>('kana-srs', {})
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null)
  const [session, setSession] = useState({ correct: 0, total: 0 })

  const items = useMemo<PracticeItem[]>(() => {
    const filtered = KANA.filter((k) => activeGroups.has(k.group))
    const scripts: KanaScript[] = script === 'both' ? ['hiragana', 'katakana'] : [script]
    return filtered.flatMap((k) =>
      scripts.map((s) => ({
        id: `${k.id}:${s}`,
        glyph: s === 'hiragana' ? k.hiragana : k.katakana,
        romaji: k.romaji,
        group: k.group,
      })),
    )
  }, [activeGroups, script])

  const dueItems = useMemo(() => getDueCards(items, store), [items, store])

  const current = dueItems[0]

  function toggleGroup(group: KanaGroup) {
    setActiveGroups((prev) => {
      const next = new Set(prev)
      if (next.has(group)) next.delete(group)
      else next.add(group)
      return next.size === 0 ? prev : next
    })
    setFeedback(null)
    setAnswer('')
  }

  function submitAnswer() {
    if (!current || !answer.trim() || feedback) return
    const correct = isAnswerCorrect(answer, current.romaji)
    setFeedback(correct ? 'correct' : 'incorrect')
    setSession((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }))
    const prevState = store[current.id] ?? createCardState()
    const nextState = gradeCard(prevState, correct)
    setStore((prev) => ({ ...prev, [current.id]: nextState }))
  }

  function nextCard() {
    setFeedback(null)
    setAnswer('')
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Kana Trainer</h1>
      <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
        Type the romaji reading for each character. Correct answers space out further apart.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {(['hiragana', 'katakana', 'both'] as const).map((s) => (
          <button
            key={s}
            onClick={() => {
              setScript(s)
              setFeedback(null)
              setAnswer('')
            }}
            className={`rounded-full px-3 py-1 text-sm font-medium capitalize transition-colors ${
              script === s
                ? 'bg-rose-600 text-white'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {GROUPS.map((g) => (
          <button
            key={g}
            onClick={() => toggleGroup(g)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              activeGroups.has(g)
                ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-300'
                : 'border-neutral-200 text-neutral-500 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900'
            }`}
          >
            {KANA_GROUP_LABELS[g]}
          </button>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center gap-4">
        {current ? (
          <>
            <div className="flex h-40 w-full max-w-sm items-center justify-center rounded-2xl border border-neutral-200 bg-white text-6xl font-bold text-neutral-900 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:text-white">
              {current.glyph}
            </div>
            <form
              className="flex w-full max-w-sm gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                if (feedback) nextCard()
                else submitAnswer()
              }}
            >
              <input
                autoFocus
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="type romaji..."
                disabled={!!feedback}
                className={`flex-1 rounded-lg border px-3 py-2 text-lg outline-none focus:ring-2 focus:ring-rose-400 disabled:opacity-70 dark:bg-neutral-900 dark:text-white ${
                  feedback === 'correct'
                    ? 'border-green-400'
                    : feedback === 'incorrect'
                      ? 'border-red-400'
                      : 'border-neutral-300 dark:border-neutral-700'
                }`}
              />
              <button
                type="submit"
                className="rounded-lg bg-rose-600 px-4 py-2 font-medium text-white hover:bg-rose-700"
              >
                {feedback ? 'Next' : 'Check'}
              </button>
            </form>
            {feedback === 'incorrect' && (
              <p className="text-sm text-red-600 dark:text-red-400">
                Correct answer: <span className="font-semibold">{current.romaji}</span>
              </p>
            )}
            {feedback === 'correct' && (
              <p className="text-sm text-green-600 dark:text-green-400">Correct!</p>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-neutral-300 p-10 text-center text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
            <p className="font-medium">All caught up!</p>
            <p className="mt-1 text-sm">No cards due in this selection right now.</p>
          </div>
        )}

        <p className="text-xs uppercase tracking-wide text-neutral-400">
          Session: {session.correct}/{session.total} correct &middot; {dueItems.length} due
        </p>
      </div>
    </div>
  )
}

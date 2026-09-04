import type { ReactNode } from 'react'

interface FlashcardProps {
  front: ReactNode
  back: ReactNode
  flipped: boolean
  onFlip: () => void
}

export function Flashcard({ front, back, flipped, onFlip }: FlashcardProps) {
  return (
    <button
      type="button"
      onClick={onFlip}
      className="flex h-64 w-full max-w-md flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm transition hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
    >
      {flipped ? back : front}
      <span className="mt-4 text-xs uppercase tracking-wide text-neutral-400">
        {flipped ? 'Click to flip back' : 'Click to reveal'}
      </span>
    </button>
  )
}

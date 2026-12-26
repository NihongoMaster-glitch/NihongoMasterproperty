// A simple Leitner-box spaced repetition system.
// Cards live in boxes 1-5; a correct answer promotes a card to the next box
// (with a longer interval before it's due again), a miss sends it back to box 1.

export interface CardState {
  box: number
  due: number
  reviews: number
  correctStreak: number
}

export type CardStore = Record<string, CardState>

const BOX_INTERVAL_DAYS = [0, 1, 2, 4, 8, 16] // index by box (1-5), box 0 unused
const DAY_MS = 24 * 60 * 60 * 1000

export function createCardState(now: number = Date.now()): CardState {
  return { box: 1, due: now, reviews: 0, correctStreak: 0 }
}

export function isDue(state: CardState, now: number = Date.now()): boolean {
  return state.due <= now
}

export function gradeCard(state: CardState, correct: boolean, now: number = Date.now()): CardState {
  const box = correct ? Math.min(state.box + 1, 5) : 1
  const interval = BOX_INTERVAL_DAYS[box] * DAY_MS
  return {
    box,
    due: now + interval,
    reviews: state.reviews + 1,
    correctStreak: correct ? state.correctStreak + 1 : 0,
  }
}

export function getDueCards<T extends { id: string }>(
  items: T[],
  store: CardStore,
  now: number = Date.now(),
): T[] {
  return items.filter((item) => {
    const state = store[item.id]
    if (!state) return true // never studied -> due immediately
    return isDue(state, now)
  })
}

export function masteryLevel(state: CardState | undefined): 'new' | 'learning' | 'mastered' {
  if (!state || state.reviews === 0) return 'new'
  if (state.box >= 5) return 'mastered'
  return 'learning'
}

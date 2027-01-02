/** Kanji rows: char / meaning / on / kun / strokes / words, as jp=reading=en separated by ; */
export const kanjiRows = (rows: string) => rows.trim().split('\n').map((r) => {
  const [char, meaning, on, kun, strokes, w] = r.split('/').map((x) => x.trim())
  return { type: 'kanji' as const, char, meaning, on, kun, strokes: Number(strokes),
    words: w.split(';').map((x) => { const [jp, reading, en] = x.split('='); return { jp, reading, en } }) }
})

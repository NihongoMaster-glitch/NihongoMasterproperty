import { useState, type ReactNode } from 'react'
import { api, message, type Question } from '../api.ts'
import { Heard } from './speech.tsx'
import { ErrorText, Jp } from './ui.tsx'

interface Result { correct: boolean; answer: number; why: string }

export function QuestionCard({ q, choice, onChoose, result, showEnglish = true, children }: {
  q: Question; choice: number | null; onChoose?: (i: number) => void; result?: Pick<Result, 'answer' | 'why'>; showEnglish?: boolean; children?: ReactNode
}) {
  return (
    <>
    {q.task && <p className="nx-muted">{q.task}</p>}
    {q.passage && <div className="test-passage">{q.passage.map((l) => <p key={l} className="nx-jp"><Jp text={l} /></p>)}{showEnglish && q.passageEn && <details><summary>Show English</summary><p className="nx-muted">{q.passageEn}</p></details>}</div>}
    {q.audio && <Heard lines={q.audio} open={!onChoose || !!result} />}
    <fieldset className="nx-quiz">
      <legend className="nx-quiz__q"><Jp text={q.jp} />{showEnglish && q.en && <span className="nx-small nx-muted" style={{ display: 'block', fontWeight: 400 }}>{q.en}</span>}</legend>
      <div className="nx-options">
        {q.options.map((o, i) => {
          const state = result && (i === result.answer ? 'correct' : i === choice ? 'wrong' : undefined)
          return (
            <label key={i} className="nx-option" data-state={state}>
              <input type="radio" name={q.id} checked={choice === i} disabled={!onChoose || !!result} onChange={() => onChoose?.(i)} />
              <span className="nx-option__n" aria-hidden="true">{i + 1}</span>
              <span><Jp text={o.jp} />{showEnglish && o.en && <small>{o.en}</small>}</span>
              <span className="nx-option__mark">{state === 'correct' ? 'Correct answer' : state === 'wrong' ? 'Your answer' : ''}</span>
            </label>
          )
        })}
      </div>
      {children}
    </fieldset>
    </>
  )
}

/** One question at a time. The server checks each answer. */
export function Quiz({ questions, onFinish }: { questions: Question[]; onFinish: (right: number) => void }) {
  const [at, setAt] = useState(0)
  const [choice, setChoice] = useState<number | null>(null)
  const [result, setResult] = useState<Result>()
  const [right, setRight] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const q = questions[at]

  const check = async () => {
    setBusy(true)
    setError('')
    try {
      const r = await api<Result>('/answers', { questionId: q.id, choice })
      setResult(r)
      if (r.correct) setRight(right + 1)
    } catch (e) { setError(message(e)) } finally { setBusy(false) }
  }
  const next = () => {
    if (at + 1 === questions.length) return onFinish(right)
    setAt(at + 1)
    setChoice(null)
    setResult(undefined)
  }
  return (
    <div className="nx-card nx-stack">
      <p className="nx-small nx-muted">Question {at + 1} of {questions.length} · {q.topic}</p>
      <QuestionCard key={q.id} q={q} choice={choice} onChoose={setChoice} result={result} />
      <div role="status">
        {result && (
          <div className="nx-stack" style={{ gap: 6 }}>
            <div><span className={`nx-badge nx-badge--${result.correct ? 'correct' : 'review'}`}>{result.correct ? 'Correct' : 'Review this one'}</span></div>
            <p>{result.why}</p>
          </div>
        )}
      </div>
      <ErrorText>{error}</ErrorText>
      <div>
        {result
          ? <button type="button" className="nx-btn" onClick={next} autoFocus>{at + 1 === questions.length ? 'See my result' : 'Next question'}</button>
          : <button type="button" className="nx-btn" disabled={choice === null || busy} onClick={() => void check()}>Check my answer</button>}
      </div>
    </div>
  )
}

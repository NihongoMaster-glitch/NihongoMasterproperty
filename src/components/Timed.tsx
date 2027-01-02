import { useEffect, useEffectEvent, useState } from 'react'
import { message, type Question } from '../api.ts'
import { QuestionCard } from './Quiz.tsx'
import { ErrorText } from './ui.tsx'

/** Questions against the clock. The server keeps the time and closes the exam by itself. */
export function Timed({ title, what, questions, remainingMs, saved, save, submit, finishLabel }: {
  title: string; what: string; questions: Question[]; remainingMs: number; saved: Record<string, number>
  save: (questionId: string, choice: number) => Promise<unknown>; submit: () => Promise<unknown>; finishLabel: string
}) {
  const [deadline] = useState(() => Date.now() + remainingMs)
  const [left, setLeft] = useState(remainingMs)
  const [answers, setAnswers] = useState(saved)
  const [at, setAt] = useState(0)
  const [asking, setAsking] = useState(false)
  const [error, setError] = useState('')
  const q = questions[at]
  const open = questions.filter((x) => answers[x.id] === undefined).length

  const finish = async () => { try { await submit() } catch (e) { setError(message(e)) } }
  const timeUp = useEffectEvent(() => void finish())
  useEffect(() => {
    const t = setInterval(() => {
      const ms = Math.max(0, deadline - Date.now())
      setLeft(ms)
      if (ms === 0) { clearInterval(t); timeUp() }
    }, 1000)
    return () => clearInterval(t)
  }, [deadline])

  const choose = async (choice: number) => {
    const before = answers[q.id]
    setAnswers((a) => ({ ...a, [q.id]: choice }))
    setError('')
    try { await save(q.id, choice) } catch (e) {
      setError(`${message(e)} This answer was not saved.`)
      setAnswers((a) => { const c = { ...a }; if (before === undefined) delete c[q.id]; else c[q.id] = before; return c })
    }
  }
  const s = Math.ceil(left / 1000)
  return (
    <div className="lesson">
      <h1>{title}</h1>
      <div className="nx-exam">
        <span role="timer" className="nx-exam__time" aria-label="Time left">{Math.floor(s / 60)}:{String(s % 60).padStart(2, '0')}</span>
        <span>{questions.length - open} of {questions.length} answered</span>
        <button className="nx-btn nx-exam__end" onClick={() => setAsking(true)}>Finish {what}</button>
      </div>
      {asking && (
        <div className="nx-card nx-stack" role="alertdialog" aria-label={`Finish ${what}`}>
          <h2>Finish the {what} now?</h2><p>{open ? `${open} not answered yet. They count as wrong.` : 'You have answered every question.'}</p>
          <div className="nx-row"><button className="nx-btn" autoFocus onClick={() => void finish()}>{finishLabel}</button><button className="nx-btn nx-btn--outline" onClick={() => setAsking(false)}>Keep going</button></div>
        </div>
      )}
      <div className="nx-card nx-stack">
        <p className="nx-small nx-muted">Question {at + 1} of {questions.length}</p>
        <QuestionCard key={q.id} q={q} choice={answers[q.id] ?? null} onChoose={(i) => void choose(i)} showEnglish={false} />
        <ErrorText>{error}</ErrorText>
        <div className="nx-row nx-between">
          <button className="nx-btn nx-btn--outline" disabled={at === 0} onClick={() => setAt(at - 1)}>Previous</button>
          <button className="nx-btn" disabled={at === questions.length - 1} onClick={() => setAt(at + 1)}>Next</button>
        </div>
      </div>
      <nav className="exam-nav" aria-label="Questions">{questions.map((x, i) => <button key={x.id} aria-current={i === at} data-done={answers[x.id] !== undefined} aria-label={`Question ${i + 1}${answers[x.id] !== undefined ? ', answered' : ''}`} onClick={() => setAt(i)}>{i + 1}</button>)}</nav>
    </div>
  )
}

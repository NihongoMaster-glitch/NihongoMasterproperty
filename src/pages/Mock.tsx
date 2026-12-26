import { useEffect, useEffectEvent, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, message, type ModuleInfo, type Question } from '../api.ts'
import { Protected } from '../components/Protected.tsx'
import { QuestionCard } from '../components/Quiz.tsx'
import { ErrorText, Loading, PageHead } from '../components/ui.tsx'
import { useLoad } from '../useLoad.ts'

interface MockData { id: number; module: ModuleInfo; remainingMs: number; finished: boolean; score: number | null; answers: Record<string, number>; questions: (Question & { answer?: number; why?: string })[] }

export function Mock() {
  const { id } = useParams()
  const { data, error, reload } = useLoad<MockData>(`/mocks/${id}`)
  if (!data) return <Loading error={error} retry={reload} />
  return <Protected>{data.finished ? <Results data={data} /> : <Exam data={data} done={reload} />}</Protected>
}

function Exam({ data, done }: { data: MockData; done: () => void }) {
  const [deadline] = useState(() => Date.now() + data.remainingMs)
  const [left, setLeft] = useState(data.remainingMs)
  const [answers, setAnswers] = useState(data.answers)
  const [at, setAt] = useState(0)
  const [asking, setAsking] = useState(false)
  const [error, setError] = useState('')
  const q = data.questions[at]
  const open = data.questions.filter((x) => answers[x.id] === undefined).length

  const submit = async () => {
    try { await api(`/mocks/${data.id}/submit`, {}); done() } catch (e) { setError(message(e)) }
  }
  const timeUp = useEffectEvent(() => void submit())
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
    try { await api(`/mocks/${data.id}/answer`, { questionId: q.id, choice }) } catch (e) {
      setError(`${message(e)} This answer was not saved.`)
      setAnswers((a) => { const c = { ...a }; if (before === undefined) delete c[q.id]; else c[q.id] = before; return c })
    }
  }
  const s = Math.ceil(left / 1000)
  return (
    <div className="lesson">
      <h1>Mock exam: {data.module.name}</h1>
      <div className="nx-exam">
        <span role="timer" className="nx-exam__time" aria-label="Time left">{Math.floor(s / 60)}:{String(s % 60).padStart(2, '0')}</span>
        <span>{data.questions.length - open} of {data.questions.length} answered</span>
        <button className="nx-btn nx-exam__end" onClick={() => setAsking(true)}>Finish exam</button>
      </div>
      {asking && (
        <div className="nx-card nx-stack" role="alertdialog" aria-label="Finish exam">
          <h2>Finish the exam now?</h2><p>{open ? `${open} not answered yet. They count as wrong.` : 'You have answered every question.'}</p>
          <div className="nx-row"><button className="nx-btn" autoFocus onClick={() => void submit()}>Finish and see my score</button><button className="nx-btn nx-btn--outline" onClick={() => setAsking(false)}>Keep going</button></div>
        </div>
      )}
      <div className="nx-card nx-stack">
        <p className="nx-small nx-muted">Question {at + 1} of {data.questions.length}</p>
        <QuestionCard key={q.id} q={q} choice={answers[q.id] ?? null} onChoose={(i) => void choose(i)} showEnglish={false} />
        <ErrorText>{error}</ErrorText>
        <div className="nx-row nx-between">
          <button className="nx-btn nx-btn--outline" disabled={at === 0} onClick={() => setAt(at - 1)}>Previous</button>
          <button className="nx-btn" disabled={at === data.questions.length - 1} onClick={() => setAt(at + 1)}>Next</button>
        </div>
      </div>
      <nav className="exam-nav" aria-label="Questions">{data.questions.map((x, i) => <button key={x.id} aria-current={i === at} data-done={answers[x.id] !== undefined} aria-label={`Question ${i + 1}${answers[x.id] !== undefined ? ', answered' : ''}`} onClick={() => setAt(i)}>{i + 1}</button>)}</nav>
    </div>
  )
}

function Results({ data }: { data: MockData }) {
  const right = data.questions.filter((q) => data.answers[q.id] === q.answer).length
  const wrong = data.questions.filter((q) => data.answers[q.id] !== q.answer)
  return (
    <div className="lesson">
      <PageHead title={`Mock exam: ${data.module.name}`}>{right} of {data.questions.length} correct</PageHead>
      <div className="nx-card nx-row nx-between"><div><p className="nx-figure">{data.score}%</p><p className="nx-muted">{data.score! >= 80 ? 'You reached the school target of 80%.' : 'The school target is 80%. Go through the questions below, then practice your weak areas.'}</p></div>
        <div className="nx-row"><Link className="nx-btn" to="/weak">My Weak Area</Link><Link className="nx-btn nx-btn--outline" to={`/skills/${data.module.id}`}>Back to module</Link></div></div>
      {wrong.length > 0 && <h2>Questions to review</h2>}
      {wrong.map((q) => <div key={q.id} className="nx-card nx-stack"><QuestionCard q={q} choice={data.answers[q.id] ?? null} result={{ answer: q.answer!, why: q.why! }}><p>{q.why}</p></QuestionCard></div>)}
    </div>
  )
}

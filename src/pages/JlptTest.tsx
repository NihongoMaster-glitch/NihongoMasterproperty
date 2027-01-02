import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api, message, type JlptScore, type TestLevel, type Question, type TakenTest } from '../api.ts'
import { Protected } from '../components/Protected.tsx'
import { QuestionCard } from '../components/Quiz.tsx'
import { Timed } from '../components/Timed.tsx'
import { ErrorText, Loading, Notice, PageHead, Tile } from '../components/ui.tsx'
import { dayName } from '../format.ts'
import { useLoad } from '../useLoad.ts'

interface PartInfo { name: string; minutes: number; questions: number; right: number | null; ids: string[] }
interface TestList { papers: number; parts: PartInfo[]; open: { id: number; paper: number } | null; taken: TakenTest[] }
interface TestData {
  id: number; level: TestLevel; paper: number; part: number; running: boolean; finished: boolean; remainingMs: number; parts: PartInfo[]; result: JlptScore | null
  answers: Record<string, number>; questions: (Question & { answer?: number; why?: string })[]
}

/** Levels with practice tests, in the order students see them. */
export const TESTS: TestLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1']

export const PassBadge = ({ passed }: { passed: boolean }) => <span className={`nx-badge nx-badge--${passed ? 'correct' : 'review'}`}>{passed ? 'Over the pass line' : 'Under the pass line'}</span>

/** On the course page of the level and on My Examination. */
export function JlptTests({ level }: { level: TestLevel }) {
  const path = `/jlpt-tests/${level.toLowerCase()}`
  const navigate = useNavigate()
  const { data, error, reload } = useLoad<TestList>(path)
  const [fault, setFault] = useState('')
  const start = async (paper: number) => {
    try { navigate(`/jlpt-tests/${(await api<{ id: number }>(path, { paper })).id}`) } catch (e) { setFault(message(e)) }
  }
  return (
    <section className="nx-card nx-stack" data-track="language">
      <div className="nx-row" style={{ flexWrap: 'nowrap', alignItems: 'start' }}><Tile text={level} soft /><div><h2>JLPT {level} practice tests</h2>
        {data && <p className="nx-muted">{data.parts.reduce((n, p) => n + p.questions, 0)} questions in {data.parts.length === 2 ? 'two' : 'three'} timed parts. You can rest between parts.</p>}</div></div>
      {!data ? <Loading error={error} retry={reload} /> : (
        <>
          <ul className="nx-list">{Array.from({ length: data.papers }, (_, i) => i + 1).map((n) => {
            const best = data.taken.filter((t) => t.paper === n).reduce((m, t) => Math.max(m, t.total), -1)
            const mine = data.open?.paper === n
            return (
              <li key={n}><span className="nx-muted" style={{ minWidth: 17 }}>{n}</span><div><strong>Practice test {n}</strong><span className="nx-small nx-muted">{mine ? 'Started, not finished' : best < 0 ? 'Not taken yet' : `Best: ${best} of 180 points`}</span></div>
                <button className={`nx-btn${data.open && !mine ? ' nx-btn--outline' : ''}`} disabled={!!data.open && !mine} aria-label={`${mine ? 'Continue' : best < 0 ? 'Start' : 'Take again'}: ${level} practice test ${n}`} onClick={() => void start(n)}>{mine ? 'Continue' : best < 0 ? 'Start' : 'Take again'}</button></li>)
          })}</ul>
          <ErrorText>{fault}</ErrorText>
          {data.taken.length > 0 && <><h3>My {level} results</h3>
            <ul className="nx-list">{data.taken.map((t) => <li key={t.id}><b className="nx-figure">{t.total}</b><div><PassBadge passed={t.passed} /><span className="nx-small nx-muted" style={{ display: 'block' }}>Test {t.paper}, {dayName(t.submittedAt)}</span></div><Link to={`/jlpt-tests/${t.id}`} aria-label={`See answers: ${level} test ${t.paper}, ${t.total} points`}>See answers</Link></li>)}</ul></>}
        </>)}
    </section>
  )
}

export function JlptTest() {
  const { id } = useParams()
  const { data, error, reload } = useLoad<TestData>(`/jlpt-tests/${id}`)
  if (!data) return <Loading error={error} retry={reload} />
  const part = data.parts[data.part]
  return (
    <Protected><div data-track="language">
      {data.finished ? <Results data={data} /> : !data.running ? <Break data={data} reload={reload} /> : (
        <Timed key={data.part} title={`${data.level} practice test ${data.paper}: ${part.name}`} what="part" questions={data.questions} remainingMs={data.remainingMs} saved={data.answers}
          save={(questionId, choice) => api(`/jlpt-tests/${data.id}/answer`, { questionId, choice })}
          submit={async () => { await api(`/jlpt-tests/${data.id}/finish`, { part: data.part }); reload() }}
          finishLabel={data.part === data.parts.length - 1 ? 'Finish and see my score' : 'Finish this part'} />)}
    </div></Protected>
  )
}

/** Before the first part, and the rest between parts. The clock is not running here. */
function Break({ data, reload }: { data: TestData; reload: () => void }) {
  const [error, setError] = useState('')
  const part = data.parts[data.part]
  const start = async () => { try { await api(`/jlpt-tests/${data.id}/start`, { part: data.part }); reload() } catch (e) { setError(message(e)) } }
  return (
    <div className="lesson">
      <PageHead title={`JLPT ${data.level} practice test ${data.paper}`}>{data.parts.length === 2 ? 'Two' : 'Three'} parts, one after another. The clock runs only while a part is open.</PageHead>
      <section className="nx-card"><ul className="nx-list">{data.parts.map((p, i) => (
        <li key={p.name}><span className="nx-muted" style={{ minWidth: 17 }}>{i + 1}</span><div><strong>{p.name}</strong><span className="nx-small nx-muted">{p.questions} questions, {p.minutes} minutes</span></div>
          {i < data.part ? <span className="nx-badge nx-badge--correct">Finished</span> : <span />}</li>))}</ul></section>
      <Notice>{data.part === data.parts.length - 1
        ? 'Use a quiet place or earphones, and check the sound first. The real test plays each question once, so try to answer after one play. Your device reads the Japanese aloud.'
        : 'When you finish a part, or its time ends, you cannot go back to it. Your answers are saved as you choose them.'}</Notice>
      <ErrorText>{error}</ErrorText>
      <div className="nx-row"><button className="nx-btn" onClick={() => void start()}>Start part {data.part + 1}: {part.name}</button><Link className="nx-btn nx-btn--outline" to={`/language/${data.level.toLowerCase()}`}>{data.part ? 'Rest and come back later' : `Back to ${data.level} course`}</Link></div>
    </div>
  )
}

function Results({ data }: { data: TestData }) {
  const r = data.result!
  const wrong = data.questions.filter((q) => data.answers[q.id] !== q.answer)
  return (
    <div className="lesson">
      <PageHead title={`JLPT ${data.level} practice test ${data.paper}`}>{data.questions.length - wrong.length} of {data.questions.length} correct</PageHead>
      <section className="nx-card nx-stack">
        <div className="nx-row"><p className="nx-figure">{r.total} of 180 points</p><PassBadge passed={r.passed} /></div>
        <ul className="nx-list">
          {r.sections.map((x) => <li key={x.name}><span /><strong>{x.name}</strong><span><b>{x.points} of {x.of}</b> <span className="nx-small nx-muted">(need {x.need})</span></span></li>)}
          <li><span /><strong>Total</strong><span><b>{r.total} of 180</b> <span className="nx-small nx-muted">(need {r.pass})</span></span></li>
        </ul>
        <p className="nx-small nx-muted">This is a school practice score. Here every right answer counts the same. The real JLPT uses scaled scores, so your real result can be different.</p>
        <div className="nx-row"><Link className="nx-btn" to="/weak">My Weak Area</Link><Link className="nx-btn nx-btn--outline" to={`/language/${data.level.toLowerCase()}`}>Back to {data.level} course</Link></div>
      </section>
      {data.parts.map((p) => {
        const review = wrong.filter((q) => p.ids.includes(q.id))
        return (
          <section key={p.name} className="nx-stack">
            <div className="section-head"><h2>{p.name}</h2><span className="nx-muted">{p.right} of {p.questions} correct</span></div>
            {review.map((q) => <div key={q.id} className="nx-card nx-stack"><p className="nx-small nx-muted">{q.topic}</p><QuestionCard q={q} choice={data.answers[q.id] ?? null} result={{ answer: q.answer!, why: q.why! }}><p>{q.why}</p></QuestionCard></div>)}
          </section>)
      })}
    </div>
  )
}

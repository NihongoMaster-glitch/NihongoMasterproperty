import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { api, message, type ModuleProgress, type OfficialExam } from '../api.ts'
import { ErrorText, Field, LevelBadge, Loading, PageHead, Select, Tile } from '../components/ui.tsx'
import { dayName, formatDay } from '../format.ts'
import { JlptTests } from './JlptTest.tsx'
import { useLoad } from '../useLoad.ts'

export const EXAM_STATUS = { planned: ['', 'Planned'], waiting: ['nx-badge--review', 'Waiting for result'], passed: ['nx-badge--correct', 'Passed'], failed: ['nx-badge--review', 'Not passed'] } as const
export const ExamBadge = ({ status }: { status: OfficialExam['status'] }) => <span className={`nx-badge ${EXAM_STATUS[status][0]}`}>{EXAM_STATUS[status][1]}</span>
const StatusOptions = () => Object.entries(EXAM_STATUS).map(([id, [, name]]) => <option key={id} value={id}>{name}</option>)
const EXAM_NAMES = ['JFT-Basic', 'JLPT N5', 'JLPT N4', 'JLPT N3', 'JLPT N2', 'JLPT N1', 'SSW 1 skills exam', 'SSW 2 skills exam', 'Nursing care Japanese exam']

export function Examination() {
  const { data, error, reload } = useLoad<{ modules: ModuleProgress[] }>('/dashboard')
  return (
    <>
      <PageHead title="My Examination" ja="試験">Practice with mock exams here, and keep a record of your official exams.</PageHead>
      <section className="nx-stack">
        <h2>Mock exams</h2>
        {!data ? <Loading error={error} retry={reload} /> : data.modules.length ? data.modules.map((m) => <ModuleExams key={m.id} m={m} />) : <p className="nx-muted">Your job category appears here after staff open it for you.</p>}
      </section>
      <JlptTests level="N5" />
      <JlptTests level="N4" />
      <JlptTests level="N3" />
      <OfficialExams />
    </>
  )
}

interface MockData { mock: { questions: number; minutes: number } | null; readyToBook: boolean; mocks: { id: number; submittedAt: number | null; score: number | null; open: boolean }[] }

function ModuleExams({ m }: { m: ModuleProgress }) {
  const { data, error, reload } = useLoad<MockData>(`/modules/${m.id}`)
  const left = m.units.filter((u) => !u.done).length
  const taken = data?.mocks.filter((x) => x.submittedAt) ?? []
  const open = data?.mocks.some((x) => x.open)
  return (
    <section className="nx-card nx-stack">
      <div className="exam-head"><Tile text={m.kanji} soft /><div><h3>{m.name}</h3><LevelBadge level={m.level} /> {data?.readyToBook && <span className="nx-badge nx-badge--correct">Ready to book</span>}</div>
        <Link className={`nx-btn${left ? ' nx-btn--outline' : ''}`} to={`/skills/${m.id}`} aria-label={`${left ? 'Study units' : open ? 'Continue mock exam' : 'Go to mock exam'}: ${m.name}`}>{left ? 'Study units' : open ? 'Continue mock exam' : 'Go to mock exam'}</Link></div>
      {!data ? <Loading error={error} retry={reload} /> : !data.mock ? <p>This mock exam is in preparation.</p> : (
        <>
          <p>{data.mock.questions} questions in {data.mock.minutes} minutes.{left > 0 && ` Finish ${left} more ${left === 1 ? 'unit' : 'units'} to open it.`}</p>
          {taken.length > 0 && <ul className="nx-list">{taken.map((x) => <li key={x.id}><b className="nx-figure">{x.score}%</b><span className="nx-muted">{dayName(x.submittedAt!)}</span><Link to={`/mocks/${x.id}`}>See answers</Link></li>)}</ul>}
        </>)}
    </section>
  )
}

function OfficialExams() {
  const { data, error, reload } = useLoad<OfficialExam[]>('/exams')
  const empty = { name: '', date: '', status: 'planned', score: '' }
  const [f, setF] = useState(empty)
  const [fault, setFault] = useState('')
  const act = async (run: () => Promise<unknown>) => { setFault(''); try { await run(); reload(); return true } catch (e) { setFault(message(e)); return false } }
  const add = async (e: FormEvent) => { e.preventDefault(); if (await act(() => api('/exams', f))) setF(empty) }
  return (
    <section className="nx-stack">
      <h2>Official exams</h2>
      <p>Write down the exams you booked and your results. This does not book an exam for you.</p>
      <div className="grid-2">
        <form className="nx-card nx-stack" onSubmit={(e) => void add(e)}>
          <h3>Add an exam</h3>
          <Field label="Exam" required maxLength={120} list="exam-names" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} help="For example: JFT-Basic." />
          <datalist id="exam-names">{EXAM_NAMES.map((n) => <option key={n} value={n} />)}</datalist>
          <Field label="Exam date" type="date" required value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} />
          <Select label="Result" value={f.status} onChange={(status) => setF({ ...f, status })}><StatusOptions /></Select>
          {(f.status === 'passed' || f.status === 'failed') && <Field label="Score (optional)" maxLength={40} value={f.score} onChange={(e) => setF({ ...f, score: e.target.value })} />}
          <div><button className="nx-btn">Add exam</button></div>
        </form>
        <section className="nx-card nx-stack">
          <h3>My exams</h3>
          <ErrorText>{fault}</ErrorText>
          {!data ? <Loading error={error} retry={reload} /> : data.length ? <ul className="nx-list">{data.map((x) => (
            <li key={x.id} className="exam-row"><div><strong>{x.name}</strong><span className="nx-small nx-muted">{formatDay(x.date)}{x.score && `, score ${x.score}`}</span></div>
              <select className="nx-input" aria-label={`Result of ${x.name}, ${formatDay(x.date)}`} value={x.status} onChange={(e) => void act(() => api(`/exams/${x.id}`, { status: e.target.value, score: x.score }))}><StatusOptions /></select>
              <button className="nx-btn nx-btn--quiet" aria-label={`Remove ${x.name}, ${formatDay(x.date)}`} onClick={() => { if (confirm(`Remove ${x.name} from your list?`)) void act(() => api(`/exams/${x.id}`, undefined, 'DELETE')) }}>Remove</button></li>))}</ul> : <p className="nx-muted">No official exams yet.</p>}
        </section>
      </div>
    </section>
  )
}

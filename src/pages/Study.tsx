import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, message, type Activity as ActivityRow, type Assignment, type ClassEvent, type Question, type Topic } from '../api.ts'
import { Protected } from '../components/Protected.tsx'
import { Quiz } from '../components/Quiz.tsx'
import { Listen } from '../components/speech.tsx'
import { ErrorText, Loading, PageHead, Tile } from '../components/ui.tsx'
import { addDays, dayName, formatDate, formatTime, groupBy, plural, startOfDay, weekStart } from '../format.ts'
import { useLoad } from '../useLoad.ts'

const ROUND = 30

export function DailyReview() {
  const { data, error, reload } = useLoad<{ due: number; total: number; card: { id: string; front: string } | null }>('/review')
  const [back, setBack] = useState<{ id: string; reading: string; meaning: string }>()
  const [count, setCount] = useState(0)
  const [stopped, setStopped] = useState(false)
  const [busy, setBusy] = useState(false)
  const [fault, setFault] = useState('')
  if (!data) return <Loading error={error} retry={reload} />
  const card = data.card
  const run = async (work: () => Promise<void>) => {
    setBusy(true)
    setFault('')
    try { await work() } catch (e) { setFault(message(e)) } finally { setBusy(false) }
  }
  const flip = () => run(async () => {
    if (!card || back?.id === card.id) return
    setBack({ id: card.id, ...(await api<{ reading: string; meaning: string }>('/review/flip', { id: card.id })) })
  })
  const grade = (knew: boolean) => run(async () => {
    await api('/review/grade', { id: card!.id, knew })
    const n = count + 1
    setCount(n)
    if (n === ROUND || data.due === 1) {
      setStopped(true)
      await api('/review/finish', { count: n })
    }
    reload()
  })
  const open = card && back?.id === card.id ? back : undefined

  if (!card || stopped) return (
    <>
      <PageHead title="My Daily Review" />
      <div className="nx-card nx-stack" style={{ maxWidth: 'var(--lesson-width)' }}>
        <h2>{count ? `${plural(count, 'card')} reviewed` : data.total ? 'Nothing to review now' : 'No cards yet'}</h2>
        <p>{data.total ? 'Cards come back after 1, 2, 4, 8 and 16 days as you remember them.' : 'Finish a kanji, vocabulary or memorizing lesson and its words will come here.'}</p>
        <div className="nx-row">
          {data.due > 0 && <button className="nx-btn" onClick={() => { setStopped(false); setCount(0) }}>Review {Math.min(ROUND, data.due)} more</button>}
          <Link className="nx-btn nx-btn--outline" to="/">Back to dashboard</Link>
        </div>
        <ErrorText>{fault}</ErrorText>
      </div>
    </>
  )
  return (
    <Protected>
      <div className="lesson" data-track="language">
        <PageHead title="My Daily Review">{plural(Math.min(ROUND - count, data.due), 'card')} left in this round</PageHead>
        <button className="nx-flash" onClick={() => void flip()} aria-live="polite" disabled={busy && !open}>
          <span className="nx-flash__word" lang="ja">{card.front}</span>
          {open ? <><span className="nx-flash__reading" lang="ja">{open.reading}</span><span>{open.meaning}</span></> : <span className="nx-muted">Say the reading and meaning, then tap to check</span>}
        </button>
        {open && (
          <div className="nx-row">
            <button className="nx-btn nx-btn--outline" disabled={busy} onClick={() => void grade(false)}>Again tomorrow</button>
            <button className="nx-btn" disabled={busy} onClick={() => void grade(true)}>I knew it</button>
            <Listen text={card.front} />
          </div>
        )}
        <ErrorText>{fault}</ErrorText>
      </div>
    </Protected>
  )
}

export function Assignments() {
  const { data, error, reload } = useLoad<Assignment[]>('/assignments')
  if (!data) return <Loading error={error} retry={reload} />
  const open = data.filter((a) => !a.doneAt)
  const done = data.filter((a) => a.doneAt).reverse()
  const row = (a: Assignment) => (
    <li key={a.id}>
      <Tile text={a.kanji} track={a.track} soft />
      <div><strong>{a.title}</strong><span className="nx-small nx-muted">{a.doneAt ? `Finished ${dayName(a.doneAt)}` : `Due ${dayName(a.dueAt)}, ${formatTime(a.dueAt)}`}</span></div>
      {a.doneAt ? <span className="nx-badge nx-badge--correct">Done</span> : (
        <div className="nx-row">{a.dueAt < Date.now() && <span className="nx-badge nx-badge--review">Late</span>}<Link className="nx-btn nx-btn--outline" to={`/lessons/${a.lessonId}`} aria-label={`Start ${a.title}`}>Start</Link></div>)}
    </li>
  )
  return (
    <>
      <PageHead title="My Assignment">An assignment is done when you finish its lesson.</PageHead>
      <section className="nx-card"><h2 style={{ marginBottom: 12 }}>To do</h2>{open.length ? <ul className="nx-list">{open.map(row)}</ul> : <p className="nx-muted">Nothing to do now.</p>}</section>
      {done.length > 0 && <section className="nx-card"><h2 style={{ marginBottom: 12 }}>Done</h2><ul className="nx-list">{done.map(row)}</ul></section>}
    </>
  )
}

export function ActivityPage() {
  const { data, error, reload } = useLoad<ActivityRow[]>('/activity')
  if (!data) return <Loading error={error} retry={reload} />
  const days = groupBy(data, (a) => startOfDay(a.at))
  return (
    <>
      <PageHead title="My Activity">Everything you have finished, newest first.</PageHead>
      <div><Link className="nx-btn nx-btn--outline" to="/activity/report">See my progress report</Link></div>
      {!days.length && <p className="nx-muted">Finish a lesson and it will be recorded here.</p>}
      {days.map(([day, rows]) => (
        <section key={day} className="nx-card">
          <h2 style={{ marginBottom: 12 }}>{dayName(day)}</h2>
          <ul className="nx-list">{rows.map((a) => (
            <li key={a.id}><Tile text={a.track === 'language' ? '言' : '技'} track={a.track} soft /><div><strong>{a.title}</strong><span className="nx-small nx-muted">{a.detail}</span></div><span className="nx-small nx-muted">{formatTime(a.at)}</span></li>))}</ul>
        </section>
      ))}
    </>
  )
}

export function Schedule() {
  const [offset, setOffset] = useState(0)
  const start = weekStart(Date.now(), offset)
  const { data, error, reload } = useLoad<{ events: ClassEvent[]; assignments: Assignment[] }>(`/schedule?from=${start.getTime()}&to=${addDays(start, 7).getTime()}`)
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone.replaceAll('_', ' ')
  return (
    <>
      <PageHead title="My Class Schedule">Times are shown in your time zone ({zone}).</PageHead>
      <div className="nx-row nx-between">
        <h2>{formatDate(start.getTime())} to {formatDate(addDays(start, 6).getTime())}</h2>
        <div className="nx-row">
          <button className="nx-btn nx-btn--outline" onClick={() => setOffset(offset - 1)}>Previous week</button>
          {offset !== 0 && <button className="nx-btn nx-btn--quiet" onClick={() => setOffset(0)}>This week</button>}
          <button className="nx-btn nx-btn--outline" onClick={() => setOffset(offset + 1)}>Next week</button>
        </div>
      </div>
      {!data ? <Loading error={error} retry={reload} /> : (
        <div className="nx-week">
          {Array.from({ length: 7 }, (_, i) => addDays(start, i).getTime()).map((day) => {
            const events = data.events.filter((e) => startOfDay(e.startsAt) === day)
            const due = data.assignments.filter((a) => startOfDay(a.dueAt) === day)
            return (
              <div key={day} className="nx-day" aria-current={day === startOfDay(Date.now()) ? 'date' : undefined}>
                <b>{formatDate(day)}</b>
                {events.map((e) => <div key={e.id} data-track={e.track}><div className="nx-class"><b>{formatTime(e.startsAt)}</b>{e.title}{e.link && <><br /><a href={e.link} target="_blank" rel="noreferrer">Join class</a></>}</div></div>)}
                {due.map((a) => <div key={a.id} className="nx-class"><b>Due {formatTime(a.dueAt)}</b><Link to={`/lessons/${a.lessonId}`}>{a.title}</Link></div>)}
                {!events.length && !due.length && <span className="nx-muted">No class</span>}
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}

export function WeakArea() {
  const { data, error, reload } = useLoad<Topic[]>('/weak')
  if (!data) return <Loading error={error} retry={reload} />
  return (
    <>
      <PageHead title="My Weak Area">A topic comes here when you get under 70% of its last 20 answers. It leaves when you reach 80%.</PageHead>
      {data.length ? (
        <div className="grid-2">{data.map((t) => (
          <section key={t.topic} className="nx-card nx-stack">
            <h2>{t.topic}</h2>
            <div className="nx-progress"><div className="nx-progress__text"><span>Last {plural(t.answers, 'answer')}</span><b>{t.percent}% correct</b></div>
              <div className="nx-bar nx-bar--review"><span style={{ width: `${t.percent}%` }} /></div></div>
            <div data-track={t.track}><Link className="nx-btn" to={`/weak/${encodeURIComponent(t.topic)}`}>Practice this topic</Link></div>
          </section>))}</div>
      ) : <p className="nx-muted">No weak topics now. Keep answering lesson questions and check again.</p>}
    </>
  )
}

export function WeakPractice() {
  const { topic = '' } = useParams()
  const { data, error, reload } = useLoad<{ topic: string; questions: Question[] }>(`/weak/practice?topic=${encodeURIComponent(topic)}`)
  const [right, setRight] = useState<number>()
  if (!data) return <Loading error={error} />
  return (
    <Protected>
      <div className="lesson">
        <PageHead title={`Practice: ${data.topic}`} />
        {right === undefined ? <Quiz questions={data.questions} onFinish={setRight} /> : (
          <div className="nx-card nx-stack">
            <h2>{right} of {data.questions.length} correct</h2>
            <div className="nx-row"><Link className="nx-btn" to="/weak">Back to My Weak Area</Link><button className="nx-btn nx-btn--outline" onClick={() => { setRight(undefined); reload() }}>Practice again</button></div>
          </div>
        )}
      </div>
    </Protected>
  )
}

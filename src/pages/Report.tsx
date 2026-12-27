import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Loading, PageHead } from '../components/ui.tsx'
import { dayName, formatDate, plural } from '../format.ts'
import { changes, milestoneDays, niceMax, weekly, WEEKS, type ReportData, type Week } from '../report.ts'
import { useLoad } from '../useLoad.ts'

const Table = ({ head, rows }: { head: string[]; rows: (string | number)[][] }) => (
  <details className="chart-table">
    <summary>See the numbers as a table</summary>
    <div className="nx-tablewrap"><table className="nx-table"><thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={String(r[0])}>{r.map((c, i) => <td key={head[i]}>{c}</td>)}</tr>)}</tbody></table></div>
  </details>
)

function WeekColumns({ weeks, active, setActive }: { weeks: Week[]; active: number | null; setActive: (i: number | null) => void }) {
  const top = niceMax(Math.max(...weeks.map((w) => w.total)))
  const w = active === null ? null : weeks[active]
  const total = weeks.reduce((n, x) => n + x.total, 0)
  return (
    <figure className="chart nx-card">
      <figcaption><h3>Questions answered each week</h3>
        <p className="chart-read" aria-live="polite">{w ? <><b>Week of {formatDate(w.start)}: {w.total}</b> {w.language} language, {w.skills} job skills</> : <><b>{WEEKS} weeks: {total}</b> Choose a column to see that week</>}</p></figcaption>
      <ul className="chart-key"><li><i style={{ background: 'var(--chart-language)' }} />My Language</li><li><i style={{ background: 'var(--chart-skills)' }} />My Skills</li></ul>
      <div className="cols">
        <div className="cols__grid" aria-hidden="true">{[top, top / 2, 0].map((t) => <span key={t}>{t.toLocaleString('en')}</span>)}</div>
        {weeks.map((x, i) => (
          <button key={x.start} className="col" aria-pressed={active === i} data-dim={active !== null && active !== i} onClick={() => setActive(active === i ? null : i)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i) }} onFocus={() => setActive(i)}
            aria-label={`Week of ${formatDate(x.start)}: ${x.total} answered, ${x.language} language, ${x.skills} job skills`}>
            <span className="col__plot">
              {x.language > 0 && <span style={{ height: `${(100 * x.language) / top}%`, background: 'var(--chart-language)' }} />}
              {x.skills > 0 && <span style={{ height: `${(100 * x.skills) / top}%`, background: 'var(--chart-skills)' }} />}
            </span>
            <span className="col__x">{new Date(x.start).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
          </button>))}
      </div>
      <Table head={['Week of', 'My Language', 'My Skills', 'Total']} rows={weeks.map((x) => [formatDate(x.start), x.language, x.skills, x.total])} />
    </figure>
  )
}

/** The chart stays in view while the text beside it scrolls and picks the week it talks about. */
function WeekStory({ weeks }: { weeks: Week[] }) {
  const [active, setActive] = useState<number | null>(null)
  const steps = useRef<HTMLDivElement>(null)
  const busiest = weeks.reduce((best, w, i) => (w.total > weeks[best].total ? i : best), 0)
  const current = weeks[WEEKS - 1], last = weeks[WEEKS - 2]
  const studied = weeks.filter((w) => w.total > 0).length
  useEffect(() => {
    const picks = [null, busiest, WEEKS - 1]
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(picks[Number((e.target as HTMLElement).dataset.step)])
    }, { rootMargin: '-55% 0px -35% 0px' })
    for (const el of steps.current!.children) seen.observe(el)
    return () => seen.disconnect()
  }, [busiest])
  const step = (n: number, title: string, body: ReactNode) => <section data-step={n}><h3>{title}</h3><p>{body}</p></section>
  return (
    <div className="story">
      <div className="story__chart"><WeekColumns weeks={weeks} active={active} setActive={setActive} /></div>
      <div className="story__steps" ref={steps}>
        {step(0, `${studied} of ${WEEKS} weeks with study`, 'Short, regular study helps you remember more than one long day.')}
        {step(1, `Busiest: week of ${formatDate(weeks[busiest].start)}`, <>{plural(weeks[busiest].total, 'question')} answered. {weeks[busiest].language} in My Language and {weeks[busiest].skills} in My Skills.</>)}
        {step(2, `This week so far: ${current.total}`, <>Last week: {last.total}. {current.total === 0 ? 'One short lesson is a good start.' : 'The week ends on Sunday.'}</>)}
      </div>
    </div>
  )
}

function Dumbbells({ data }: { data: ReturnType<typeof changes> }) {
  const ref = useRef<HTMLElement>(null)
  const [play, setPlay] = useState(false)
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPlay(true); seen.disconnect() } }, { threshold: 0.3 })
    seen.observe(ref.current!)
    return () => seen.disconnect()
  }, [])
  return (
    <figure className="chart nx-card" ref={ref} data-play={play}>
      <figcaption><h3>Correct answers by topic</h3><p className="chart-read">Topics with at least 5 answers in both periods</p></figcaption>
      <ul className="chart-key"><li><i className="dot-before" />4 weeks before</li><li><i className="dot-now" />Last 4 weeks</li></ul>
      <ul className="bells">{data.map((d) => {
        const diff = d.now - d.before
        return (
          <li key={d.topic}>
            <span className="bells__name">{d.topic}</span>
            <span className="bells__track" role="img" aria-label={`${d.topic}: ${d.before}% before, ${d.now}% now`} style={{ '--a': `${d.before}%`, '--b': `${d.now}%`, '--lo': `${Math.min(d.before, d.now)}%`, '--w': `${Math.abs(diff)}%` } as CSSProperties}>
              <i className="bells__line" /><i className="dot-before" /><i className="dot-now" />
            </span>
            <span className="bells__value"><b>{d.now}%</b><small>{diff > 0 ? `up ${diff}` : diff < 0 ? `down ${-diff}` : 'no change'}</small></span>
          </li>)
      })}</ul>
      <div className="bells__axis" aria-hidden="true"><span>0%</span><span>50%</span><span>100%</span></div>
      <Table head={['Topic', '4 weeks before', 'Last 4 weeks', 'Answers']} rows={data.map((d) => [d.topic, `${d.before}%`, `${d.now}%`, d.answers])} />
    </figure>
  )
}

function Timeline({ days }: { days: ReturnType<typeof milestoneDays> }) {
  const [picked, setPicked] = useState(days.length - 1)
  const open = days[picked]
  return (
    <div className="nx-card chart">
      <div className="line">{days.map((d, i) => (
        <button key={d.day} aria-pressed={i === picked} aria-label={`${formatDate(d.day)}, ${plural(d.items.length, 'milestone')}`} onClick={() => setPicked(i)}>
          <i /><span>{new Date(d.day).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
        </button>))}</div>
      <div className="line__card" aria-live="polite">
        <h3>{dayName(open.day)}</h3>
        <ul>{open.items.map((m) => <li key={`${m.at}${m.title}`} data-track={m.track}><strong>{m.title}</strong> <span className="nx-muted">{m.detail}</span></li>)}</ul>
      </div>
    </div>
  )
}

function Report({ data }: { data: ReportData }) {
  const [now] = useState(() => Date.now())
  const weeks = weekly(data.answers, now), topics = changes(data.answers, now), days = milestoneDays(data.milestones)
  if (!weeks.some((w) => w.total) && !days.length) return <p className="nx-muted">Nothing to show yet. The report starts with the first lesson questions.</p>
  return (
    <>
      {weeks.some((w) => w.total) && <section className="nx-stack"><h2>Study each week</h2><WeekStory weeks={weeks} /></section>}
      <section className="nx-stack"><h2>What changed</h2>
        {topics.length ? <Dumbbells data={topics} /> : <p className="nx-muted">This opens after 5 answers on the same topic in both the last 4 weeks and the 4 weeks before.</p>}</section>
      {days.length > 0 && <section className="nx-stack"><h2>Milestones</h2><Timeline days={days} /></section>}
    </>
  )
}

export function MyReport() {
  const { data, error, reload } = useLoad<ReportData>('/report')
  if (!data) return <Loading error={error} retry={reload} />
  return <><PageHead title="My progress report">Your last 8 weeks. <Link to="/activity">Back to My Activity</Link></PageHead><Report data={data} /></>
}

export function StudentReport() {
  const { id } = useParams()
  const { data, error, reload } = useLoad<ReportData>(`/staff/students/${id}/report`)
  if (!data) return <Loading error={error} retry={reload} />
  return <><PageHead title={`Progress report: ${data.name}`}>The last 8 weeks. <Link to={`/staff/students/${id}`}>Back to student</Link></PageHead><Report data={data} /></>
}

import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Track } from '../api.ts'
import { useLoad } from '../useLoad.ts'
import { Loading } from './ui.tsx'

interface Row { id: string; title: string; group: string; groupId: string; level: 'N5' | 'N4' | 'N3' | null; done: boolean; answers: number; first: number | null; now: number | null; trend: number[] }
type Key = 'title' | 'group' | 'status' | 'answers' | 'first' | 'now' | 'change'

const statusOf = (r: Row) => (r.done ? 'Finished' : r.answers ? 'Started' : 'Not started')
const changeOf = (r: Row) => (r.first === null || r.now === null ? null : r.now - r.first)
const valueOf = (r: Row, key: Key) => (key === 'status' ? statusOf(r) : key === 'change' ? changeOf(r) : r[key])

function sortRows(rows: Row[], key: Key, down: boolean) {
  return [...rows].sort((a, b) => {
    const x = valueOf(a, key), y = valueOf(b, key)
    // Lessons without results stay at the bottom, whichever way the column is sorted.
    if (x === null || y === null) return x === y ? 0 : x === null ? 1 : -1
    const n = typeof x === 'number' ? x - (y as number) : x.localeCompare(y as string)
    return down ? -n : n
  })
}

const Bar = ({ value }: { value: number | null }) => value === null ? <span className="nx-muted">–</span> : (
  <span className="index-bar"><span aria-hidden="true"><i style={{ width: `${value}%` }} /></span><b>{value}</b></span>
)

function Trend({ values }: { values: number[] }) {
  if (values.length < 2) return <span className="nx-muted">–</span>
  const at = (v: number, i: number) => [4 + (i * 88) / (values.length - 1), 26 - v * 0.22] as const
  const [x, y] = at(values[values.length - 1], values.length - 1)
  return (
    <svg width="100" height="30" viewBox="0 0 100 30" role="img" aria-label={`Correct each study day: ${values.map((v) => `${v}%`).join(', ')}`}>
      <title>{values.map((v) => `${v}%`).join(', ')}</title>
      <polyline points={values.map((v, i) => at(v, i).join(',')).join(' ')} fill="none" stroke="var(--track)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x} cy={y} r="4" fill="var(--track)" />
    </svg>
  )
}

export function LessonIndex({ track, title, noun, groupName }: { track: Track; title: string; noun: string; groupName: string }) {
  const { data, error, reload } = useLoad<Row[]>(`/index/${track}`)
  const [search, setSearch] = useState('')
  const [pick, setPick] = useState('All')
  const [sort, setSort] = useState<{ key: Key; down: boolean } | null>(null)
  const id = useId()
  if (!data) return <Loading error={error} retry={reload} />
  const groups = [...new Set(data.map((r) => r.group))]
  const byGroup = groups.length > 1
  const choices = ['All', ...(byGroup ? groups : ['Not started', 'Started', 'Finished'])]
  const words = search.trim().toLowerCase()
  const shown = data.filter((r) => (pick === 'All' || (byGroup ? r.group : statusOf(r)) === pick) && `${r.title} ${r.group} ${r.level ?? ''}`.toLowerCase().includes(words))
  const rows = sort ? sortRows(shown, sort.key, sort.down) : shown
  const columns: [Key, string, boolean][] = [['title', noun === 'unit' ? 'Unit' : 'Lesson', false], ...(byGroup ? [['group', groupName, false] as [Key, string, boolean]] : []), ['status', 'Status', false], ['answers', 'Answers', true], ['first', 'First try (%)', true], ['now', 'Now (%)', true], ['change', 'Change', true]]
  // Text starts from A, numbers start from the highest. A third press returns to lesson order.
  const press = (key: Key, number: boolean) => setSort(sort?.key !== key ? { key, down: number } : sort.down === number ? { key, down: !number } : null)
  return (
    <section className="index" data-track={track} aria-labelledby={id}>
      <div><h2 id={id}>{title}</h2><p className="nx-small nx-muted" role="status">Showing {rows.length} of {data.length} {noun}s</p></div>
      <div className="index-tools">
        <input className="nx-input" type="search" placeholder={`Search by ${noun} name`} aria-label={`Search by ${noun} name`} value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="index-pick" role="group" aria-label={byGroup ? `Filter by ${groupName.toLowerCase()}` : 'Filter by status'}>
          {choices.map((c) => <button key={c} aria-pressed={pick === c} onClick={() => setPick(c)}>{c}</button>)}
        </div>
      </div>
      {rows.length ? (
        <div className="index-scroll" tabIndex={0} role="region" aria-labelledby={id}>
          <table>
            <thead><tr>
              {columns.map(([key, label, number]) => (
                <th key={key} className={number ? 'num' : undefined} aria-sort={sort?.key === key ? (sort.down ? 'descending' : 'ascending') : 'none'}>
                  <button onClick={() => press(key, number)}>{label} <span aria-hidden="true">{sort?.key === key ? (sort.down ? '↓' : '↑') : '↕'}</span></button>
                </th>))}
              <th>Trend</th>
            </tr></thead>
            <tbody>{rows.map((r) => {
              const change = changeOf(r)
              return (
                <tr key={r.id}>
                  <th scope="row"><Link to={`/lessons/${r.id}`}>{r.title}</Link>{r.level && <> <span className="nx-badge">{r.level}</span></>}</th>
                  {byGroup && <td>{r.group}</td>}<td>{statusOf(r)}</td>
                  <td className="num">{r.answers}</td><td className="num"><Bar value={r.first} /></td><td className="num"><Bar value={r.now} /></td>
                  <td className="num">{change === null ? <span className="nx-muted">–</span> : <b className={change > 0 ? 'up' : change < 0 ? 'down' : undefined}>{change > 0 ? `+${change}` : change < 0 ? `−${-change}` : '0'}</b>}</td>
                  <td><Trend values={r.trend} /></td>
                </tr>)
            })}</tbody>
          </table>
        </div>
      ) : <p className="nx-muted">No {noun} matches. <button className="nx-btn nx-btn--quiet" onClick={() => { setSearch(''); setPick('All') }}>Show all</button></p>}
      <p className="nx-small nx-muted">“First try” is your first answer to each question. “Now” is your latest answer. “Trend” shows your last 8 study days.</p>
    </section>
  )
}

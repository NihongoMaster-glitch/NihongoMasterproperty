import { Link } from 'react-router-dom'
import type { Activity, Assignment, ClassEvent, ModuleProgress, SkillProgress, Topic } from '../api.ts'
import { ModuleCard, SkillCard } from '../components/cards.tsx'
import { Loading, Tile } from '../components/ui.tsx'
import { dayName, formatTime, plural, startOfDay } from '../format.ts'
import { useUser } from '../session.tsx'
import { useLoad } from '../useLoad.ts'

interface Data { due: number; assignments: Assignment[]; events: ClassEvent[]; language: SkillProgress[]; modules: ModuleProgress[]; weak: Topic[]; activity: Activity[]; answered: number }

/** The one thing to do now: reviews, then assignments, then the next unit. */
function next(d: Data): [title: string, text: string, to: string, action: string] {
  if (d.due) return [`${plural(d.due, 'card')} to review`, 'Start here. Reviewing on time is how words stay with you.', '/review', 'Start my review']
  const a = d.assignments[0]
  if (a) return [a.title, `Due ${dayName(a.dueAt)}, ${formatTime(a.dueAt)}`, `/lessons/${a.lessonId}`, 'Start assignment']
  const m = d.modules.find((x) => x.units.some((u) => !u.done))
  const u = m?.units.find((x) => !x.done)
  if (m && u) return [`${u.title}: ${m.name}`, `Unit ${m.units.indexOf(u) + 1} of 6 in your SSW ${m.level} module`, `/lessons/${u.id}`, 'Start unit']
  return ['Your reviews are done', 'Choose a language lesson to add new words.', '/language/kanji', 'Study kanji']
}

export function Dashboard() {
  const user = useUser()
  const { data, error, reload } = useLoad<Data>('/dashboard')
  if (!data) return <Loading error={error} retry={reload} />
  const [title, text, to, action] = next(data)
  const upcoming = data.events.filter((e) => e.startsAt >= startOfDay(Date.now())).slice(0, 3)
  return (
    <>
      <header className="lead"><h1>Hello, {user.name.split(' ')[0]}</h1></header>
      <section className="today" aria-label="Next step">
        <div className="lead"><h2>{title}</h2><p>{text}</p></div>
        <Link className="nx-btn" to={to}>{action}</Link>
      </section>
      <div className="grid-2">
        <section className="nx-card">
          <div className="section-head"><h2>My Assignment</h2><Link to="/assignments">See all</Link></div>
          {data.assignments.length ? (
            <ul className="nx-list">
              {data.assignments.slice(0, 3).map((a) => (
                <li key={a.id}><Tile text={a.kanji} track={a.track} soft />
                  <div><strong>{a.title}</strong><span className="nx-small nx-muted">Due {dayName(a.dueAt)}, {formatTime(a.dueAt)}</span></div>
                  {a.dueAt < Date.now() ? <span className="nx-badge nx-badge--review">Late</span> : <Link to={`/lessons/${a.lessonId}`} aria-label={`Start ${a.title}`}>Start</Link>}</li>
              ))}
            </ul>
          ) : <p className="nx-muted">Nothing due. New assignments from your teacher appear here.</p>}
        </section>
        <section className="nx-card">
          <div className="section-head"><h2>My Class Schedule</h2><Link to="/schedule">See the week</Link></div>
          {upcoming.length ? (
            <ul className="nx-list">
              {upcoming.map((e) => (
                <li key={e.id}><b style={{ minWidth: 37 }}>{formatTime(e.startsAt)}</b><div><strong>{e.title}</strong><span className="nx-small nx-muted">{dayName(e.startsAt)}</span></div>
                  {e.link && <a href={e.link} target="_blank" rel="noreferrer">Join</a>}</li>
              ))}
            </ul>
          ) : <p className="nx-muted">No classes in the next seven days.</p>}
        </section>
      </div>
      <section>
        <div className="section-head"><h2>My Skills Learning</h2></div>
        {data.modules.length ? <div className="grid-2">{data.modules.map((m) => <ModuleCard key={m.id} m={m} />)}</div>
          : <p className="nx-muted">Staff have not added a skills module to your account yet.</p>}
      </section>
      <section>
        <div className="section-head"><h2>My Language Learning</h2></div>
        <div className="grid-3">{data.language.map((s) => <SkillCard key={s.id} s={s} />)}</div>
      </section>
      <div className="grid-3">
      <section className="nx-card">
        <div className="section-head"><h2>My Daily Review</h2><Link to="/review">Open</Link></div>
        <p className="nx-muted">{data.due ? `${plural(data.due, 'card')} to review now.` : 'Nothing to review now. Finished lessons add new cards.'}</p>
      </section>
      <section className="nx-card">
        <div className="section-head"><h2>My Weak Area</h2>{data.weak.length > 0 && <Link to="/weak">Practice these</Link>}</div>
        {data.weak.length ? (
          <ul className="nx-list">{data.weak.map((t) => (
            <li key={t.topic}><span className="nx-badge nx-badge--review">{t.percent}%</span><strong>{t.topic}</strong><span /></li>))}</ul>
        ) : <p className="nx-muted">{data.answered < 5 ? 'Answer a few lesson questions and your weak topics will show here.' : 'No weak topics now. Topics under 70% appear here.'}</p>}
      </section>
      <section className="nx-card">
        <div className="section-head"><h2>My Activity</h2><Link to="/activity">See all</Link></div>
        {data.activity.length ? (
          <ul className="nx-list">{data.activity.map((a) => <li key={a.id}><Tile text={a.track === 'language' ? '言' : '技'} track={a.track} soft /><div><strong>{a.title}</strong><span className="nx-small nx-muted">{dayName(a.at)}</span></div></li>)}</ul>
        ) : <p className="nx-muted">Lessons you finish appear here.</p>}
      </section>
      </div>
    </>
  )
}

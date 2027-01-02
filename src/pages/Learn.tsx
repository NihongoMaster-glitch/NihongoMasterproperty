import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api, message, type TestLevel, type ModuleProgress, type SkillProgress } from '../api.ts'
import { ModuleCard, SkillCard } from '../components/cards.tsx'
import { LessonIndex } from '../components/LessonIndex.tsx'
import { ErrorText, LevelBadge, Loading, Notice, PageHead, Progress, Tile } from '../components/ui.tsx'
import { JlptTests } from './JlptTest.tsx'
import { dayName } from '../format.ts'
import { useUser } from '../session.tsx'
import { useLoad } from '../useLoad.ts'

const COURSES = [
  ['N5', 'Ten steps with words, kanji, grammar, reading and listening for beginners.'],
  ['N4', 'Ten steps for after N5: new verb forms, longer texts and polite speech.'],
  ['N3', 'Ten steps for after N4: 365 more kanji, longer texts and natural speech.'],
  ['N2', 'Ten steps for after N3: 366 more kanji, news words and formal speech.'],
  ['N1', 'Ten steps for after N2: 984 more kanji, business words and essays.'],
]
const TESTS: TestLevel[] = ['N5', 'N4', 'N3']
const FIRST = (level: string) => `This course uses the words and grammar of the ${level} course, so finish ${level} first if you can.`
const THREE = 'at least 19 of 60 each for language, reading and listening'
const TWO = 'at least 38 of 120 for language and reading and 19 of 60 for listening'
/** Minutes for each part, two parts in N2 and N1, and three below it. From the test guide and pass marks on jlpt.jp. */
const JLPT: Record<string, { minutes: number[]; pass: number; least: string; first?: string }> = {
  n5: { minutes: [20, 40, 30], pass: 80, least: TWO },
  n4: { minutes: [25, 55, 35], pass: 90, least: TWO, first: FIRST('N5') },
  n3: { minutes: [30, 70, 40], pass: 95, least: THREE, first: FIRST('N4') },
  n2: { minutes: [105, 50], pass: 90, least: THREE, first: FIRST('N3') },
  n1: { minutes: [110, 55], pass: 100, least: THREE, first: FIRST('N2') },
}

function JlptNotice({ level }: { level: string }) {
  const { minutes, pass, least, first } = JLPT[level]
  return <Notice>{first && `${first} `}The real JLPT {level.toUpperCase()} has {minutes.length === 2 ? `two parts: vocabulary, grammar and reading together (${minutes[0]} minutes)` : `three parts: vocabulary (${minutes[0]} minutes), grammar and reading (${minutes[1]} minutes)`}, and listening ({minutes.at(-1)} minutes). You need {pass} of 180 points, with {least}. The JLPT does not publish an official word or kanji list, so this course follows what books for this level usually teach. Check <a href="https://www.jlpt.jp/e/" target="_blank" rel="noreferrer">jlpt.jp</a> for the current rules.</Notice>
}

export function LanguageIndex() {
  const { data, error, reload } = useLoad<{ language: SkillProgress[] }>('/dashboard')
  if (!data) return <Loading error={error} retry={reload} />
  return <><PageHead title="My Language Learning" />
    <div className="grid-3">{COURSES.map(([level, about]) => (
      <section key={level} className="nx-card n5-card" data-track="language"><Tile text={level} track="language" /><div><h2>JLPT {level} course</h2><p className="nx-muted">{about}</p></div><Link className="nx-btn" to={`/language/${level.toLowerCase()}`}>Open {level} course</Link></section>))}
    </div>
    <div className="grid-3">{data.language.map((s) => <SkillCard key={s.id} s={s} />)}</div><LessonIndex track="language" title="All language lessons" noun="lesson" groupName="Skill" /></>
}

export function SkillPage() {
  const { skill } = useParams()
  const { data, error, reload } = useLoad<SkillProgress & { lessons: { id: string; title: string; summary: string; done: boolean; section: string }[] }>(`/language/${skill}`)
  if (!data) return <Loading error={error} retry={reload} />
  const nextId = data.lessons.find((l) => !l.done)?.id
  const sections = [...new Set(data.lessons.map((l) => l.section))]
  return (
    <div data-track="language" className="nx-stack" style={{ gap: 23 }}>
      <div className="nx-row" style={{ flexWrap: 'nowrap', alignItems: 'start' }}><Tile text={data.kanji} track="language" /><PageHead title={data.en} ja={data.ja}>{data.about}</PageHead></div>
      <Progress done={data.lessons.filter((l) => l.done).length} total={data.lessons.length} label="Lessons finished" />
      {skill && skill in JLPT && <JlptNotice level={skill} />}
      {TESTS.filter((l) => l.toLowerCase() === skill).map((l) => <JlptTests key={l} level={l} />)}
      {sections.map((name) => {
        const rows = data.lessons.filter((l) => l.section === name)
        return (
          <section key={name} className="nx-card">
            {sections.length > 1 && <div className="section-head"><h2>{name}</h2><span className="nx-muted">{rows.filter((l) => l.done).length} of {rows.length} finished</span></div>}
            <ul className="nx-list">{rows.map((l, i) => (
              <li key={l.id}><span className="nx-muted" style={{ minWidth: 17 }}>{i + 1}</span><div><strong>{l.title}</strong><span className="nx-small nx-muted">{l.summary}</span></div>
                <div className="nx-row">{l.done && <span className="nx-badge nx-badge--correct">Done</span>}
                  <Link className={`nx-btn${l.id === nextId ? '' : ' nx-btn--outline'}`} to={`/lessons/${l.id}`} aria-label={`${l.done ? 'Study again' : 'Start'}: ${l.title}`}>{l.done ? 'Again' : 'Start'}</Link></div></li>))}
            </ul>
          </section>)
      })}
    </div>
  )
}

export function SkillsIndex() {
  const { data, error, reload } = useLoad<{ modules: ModuleProgress[] }>('/dashboard')
  if (!data) return <Loading error={error} retry={reload} />
  return (
    <>
      <PageHead title="My Skills Learning">Your Prometric Skills Review Modules. Ask staff to add another job category.</PageHead>
      {data.modules.length ? <div className="grid-2">{data.modules.map((m) => <ModuleCard key={m.id} m={m} />)}</div> : <p className="nx-muted">Staff have not added a module to your account yet.</p>}
      {data.modules.length > 0 && <LessonIndex track="skills" title="All module units" noun="unit" groupName="Module" />}
    </>
  )
}

interface ModuleData extends ModuleProgress {
  mock: { questions: number; minutes: number; source: string } | null
  mocks: { id: number; startedAt: number; submittedAt: number | null; score: number | null; open: boolean }[]
  readyToBook: boolean
  certificate: { score: number; earned: boolean; id: number | null }
}

function GetCertificate({ data }: { data: ModuleData }) {
  const user = useUser()
  const navigate = useNavigate()
  const [state, setState] = useState<{ error?: string; busy?: boolean }>({})
  const { score, earned, id } = data.certificate
  const get = async () => {
    setState({ busy: true })
    try { navigate(`/certificates/${(await api<{ id: number }>(`/modules/${data.id}/certificate`, {})).id}`) } catch (e) { setState({ error: message(e) }) }
  }
  return (
    <section className="nx-card nx-stack">
      <h2>Certificate of completion <span lang="ja">修了証</span></h2>
      {id ? <><p>You earned your certificate for this book.</p><div><Link className="nx-btn" to={`/certificates/${id}`}>See my certificate</Link></div></>
        : earned ? (
          <>
            <p>Well done. You earned your certificate. It will show this name: <b>{user.name}</b></p>
            <p className="nx-small nx-muted">Check the spelling first. You can change it in <Link to="/profile">My Profile</Link> now. After you get the certificate, only staff can correct it.</p>
            <div><button type="button" className="nx-btn" disabled={state.busy} onClick={() => void get()}>Get my certificate</button></div>
            <ErrorText>{state.error}</ErrorText>
          </>)
          : <p>Finish units 1 to 5 and score {score}% or more on a mock exam. You can then print your certificate.</p>}
    </section>
  )
}

export function ModulePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, error, reload } = useLoad<ModuleData>(`/modules/${id}`)
  const [fault, setFault] = useState('')
  if (!data) return <Loading error={error} retry={reload} />
  const unlocked = data.units.length > 0 && data.units.every((u) => u.done)
  const nextUnit = data.units.find((u) => !u.done)?.id
  const open = data.mocks.find((m) => m.open)
  const start = async () => {
    try { navigate(`/mocks/${(await api<{ id: number }>(`/modules/${id}/mock`, {})).id}`) } catch (e) { setFault(message(e)) }
  }
  return (
    <>
      <div className="nx-row" style={{ flexWrap: 'nowrap', alignItems: 'start' }}>
        <Tile text={data.kanji} large />
        <div className="lead"><div><LevelBadge level={data.level} /></div><h1>{data.name}</h1><p className="nx-muted">Prometric Skills Review Module · <span lang="ja">{data.ja}</span></p></div>
      </div>
      {!data.ready || !data.mock ? <Notice>This module is in preparation. Your teacher will tell you when it opens. You can study all nine language skills now.</Notice> : (
        <>
          <Progress done={data.finished} total={6} label="Units finished" />
          <section className="nx-card"><ul className="nx-list">
            {data.units.map((u, i) => (
              <li key={u.id}><span className="nx-muted" style={{ minWidth: 17 }}>{i + 1}</span><div><strong>{u.title}</strong><span className="nx-small nx-muted">{u.summary}</span></div>
                <div className="nx-row">{u.done && <span className="nx-badge nx-badge--correct">Done</span>}
                  <Link className={`nx-btn${u.id === nextUnit ? '' : ' nx-btn--outline'}`} to={`/lessons/${u.id}`} aria-label={`${u.done ? 'Study again' : 'Start'}: ${u.title}`}>{u.done ? 'Again' : 'Start'}</Link></div></li>))}
            <li><span className="nx-muted" style={{ minWidth: 17 }}>6</span><div><strong>Mock exam and weak areas</strong><span className="nx-small nx-muted">{data.mock.questions} questions, {data.mock.minutes} minutes{unlocked ? '' : '. Opens after units 1 to 5'}</span></div>
              <button className={`nx-btn${unlocked ? '' : ' nx-btn--outline'}`} disabled={!unlocked} onClick={() => void start()}>{open ? 'Continue' : 'Start'}</button></li>
          </ul><ErrorText>{fault}</ErrorText></section>
          <GetCertificate data={data} />
          <Notice>{data.mock.source}</Notice>
          {data.mocks.some((m) => m.submittedAt) && (
            <section className="nx-card">
              <div className="section-head"><h2>My mock exams</h2>{data.readyToBook && <span className="nx-badge nx-badge--correct">Ready to book</span>}</div>
              <ul className="nx-list">{data.mocks.filter((m) => m.submittedAt).map((m) => (
                <li key={m.id}><b className="nx-figure">{m.score}%</b><span className="nx-muted">{dayName(m.submittedAt!)}</span><Link to={`/mocks/${m.id}`}>See answers</Link></li>))}</ul>
              <p className="nx-small nx-muted" style={{ marginTop: 12 }}>School target before you book: 80% on two mock exams in a row, with no weak topic in this module. This is not an official rule.</p>
            </section>
          )}
        </>
      )}
    </>
  )
}

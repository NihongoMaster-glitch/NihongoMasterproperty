import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, message, type Block, type Question, type Track } from '../api.ts'
import { Protected } from '../components/Protected.tsx'
import { QuestionCard, Quiz } from '../components/Quiz.tsx'
import { Listen, Recorder } from '../components/speech.tsx'
import { ErrorText, Jp, Loading, Notice } from '../components/ui.tsx'
import { WritingPad } from '../components/WritingPad.tsx'
import { plural } from '../format.ts'
import { useUser } from '../session.tsx'
import { useLoad } from '../useLoad.ts'

interface LessonData {
  id: string; title: string; track: Track; group: string; label: string; level: 'N5' | 'N4' | 'N3' | null; blocks: Block[]; questions: Question[]; cards: number
  position: number; total: number; next: string | null; done: boolean; submission: { body: string; at: number; feedback: string | null } | null
}

function Words({ words }: { words: { jp: string; reading: string; en: string }[] }) {
  return (
    <ul className="words">{words.map((w) => (
      <li key={w.jp}><span className="jp" lang="ja"><Jp text={w.jp} />{w.reading !== w.jp && <small>{w.reading}</small>}</span><span>{w.en}</span>{w.jp.includes('→') ? <span /> : <Listen text={w.jp} />}</li>))}</ul>
  )
}

function Trace({ chars }: { chars: { char: string; reading: string }[] }) {
  const [at, setAt] = useState(0)
  const c = chars[at]
  return (
    <section className="nx-card nx-stack">
      <div className="trace-row" role="group" aria-label="Choose a character">
        {chars.map((x, i) => <button key={x.char} type="button" lang="ja" aria-pressed={i === at} onClick={() => setAt(i)}>{x.char}</button>)}
      </div>
      <div className="nx-row"><h2><span lang="ja">{c.char}</span> {c.reading}</h2><Listen text={c.char} /></div>
      <WritingPad key={c.char} char={c.char} />
    </section>
  )
}

function Compose({ block, lesson, reload }: { block: Extract<Block, { type: 'compose' }>; lesson: LessonData; reload: () => void }) {
  const user = useUser()
  const [body, setBody] = useState(lesson.submission?.body ?? '')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const send = async () => {
    setError('')
    try { await api(`/lessons/${lesson.id}/submission`, { body }); setSent(true); reload() } catch (e) { setError(message(e)) }
  }
  return (
    <section className="nx-card nx-stack">
      <div className="nx-field"><label htmlFor="compose">{block.prompt}</label>
        <textarea id="compose" lang="ja" className="nx-input" maxLength={2000} value={body} onChange={(e) => { setBody(e.target.value); setSent(false) }} /></div>
      <details><summary>See an example</summary><p className="nx-jp"><Jp text={block.example.jp} /></p><p className="nx-muted">{block.example.en}</p></details>
      <ErrorText>{error}</ErrorText>
      {user.role === 'student' && <div className="nx-row"><button type="button" className="nx-btn" disabled={!body.trim()} onClick={() => void send()}>{lesson.submission ? 'Send again' : 'Send to my teacher'}</button><span role="status">{sent && 'Sent to your teacher.'}</span></div>}
      {lesson.submission && <div className="lead"><h3>Teacher feedback</h3><p style={{ whiteSpace: 'pre-wrap' }}>{lesson.submission.feedback ?? <span className="nx-muted">Your teacher has not replied yet.</span>}</p></div>}
    </section>
  )
}

function BlockView({ block: b, lesson, reload }: { block: Block; lesson: LessonData; reload: () => void }) {
  switch (b.type) {
    case 'text': return <section className="lead">{b.title && <h2>{b.title}</h2>}<p>{b.body}</p></section>
    case 'notice': return <Notice><b>{b.title}</b> {b.body}</Notice>
    case 'words': return <section className="nx-card">{b.title && <h2 style={{ marginBottom: 6 }}>{b.title}</h2>}<Words words={b.words} /></section>
    case 'examples': return <section className="nx-card"><h2 style={{ marginBottom: 6 }}>{b.title ?? 'Examples'}</h2><ul className="words">{b.lines.map((l) => <li key={l.jp}><span className="nx-jp"><Jp text={l.jp} /></span><span className="nx-muted">{l.en}</span><Listen text={l.jp} /></li>)}</ul></section>
    case 'passage': return <section className="passage nx-stack">{b.jp.map((l) => <p key={l} className="nx-jp"><Jp text={l} /></p>)}<details><summary>Show English</summary><p className="nx-muted">{b.en}</p></details></section>
    case 'kanji': return (
      <section className="nx-card kanji-block">
        <WritingPad char={b.char} />
        <div className="nx-stack"><h2>{b.meaning}</h2>
          <dl className="facts"><dt>On</dt><dd lang="ja">{b.on}</dd><dt>Kun</dt><dd lang="ja">{b.kun}</dd><dt>Strokes</dt><dd>{b.strokes}</dd></dl>
          <Words words={b.words} /></div>
      </section>)
    case 'speak': return (
      <section className="nx-card nx-stack"><h2>{b.title}</h2>
        <ul className="dialog">{b.lines.map((l) => <li key={l.jp} data-you={l.who === 'You'}><b>{l.who}</b><div><p className="nx-jp"><Jp text={l.jp} /></p><p className="nx-small nx-muted">{l.en}</p></div><Listen text={l.jp} /></li>)}</ul>
        <Recorder /></section>)
    case 'trace': return <Trace chars={b.chars} />
    case 'compose': return <Compose block={b} lesson={lesson} reload={reload} />
    case 'bridge': return (
      <div className="nx-bridge">
        <section><h3>In the exam</h3><p className="nx-jp"><Jp text={b.exam.jp} /></p><p className="nx-muted">{b.exam.en}</p></section>
        <section><h3>At work</h3><p className="nx-jp"><Jp text={b.work.jp} /></p><p className="nx-muted">{b.work.en}</p></section>
      </div>)
  }
}

export function Lesson() {
  const { id } = useParams()
  return <LessonView key={id} id={id!} />
}

function LessonView({ id }: { id: string }) {
  const user = useUser()
  const { data, error, reload } = useLoad<LessonData>(`/lessons/${id}`)
  const [right, setRight] = useState<number>()
  const [round, setRound] = useState(0)
  const [finished, setFinished] = useState<{ cardsAdded: number }>()
  const [fault, setFault] = useState('')
  if (!data) return <Loading error={error} retry={reload} />
  const staff = user.role === 'staff'
  const back = staff ? '/staff/lessons' : data.track === 'skills' ? `/skills/${data.group}` : `/language/${data.group}`

  const finish = async () => {
    setFault('')
    try { setFinished(await api(`/lessons/${id}/done`, {})) } catch (e) { setFault(message(e)) }
  }
  const finishQuiz = (n: number) => { setRight(n); void finish() }
  const total = data.questions.length

  return (
    <Protected>
      <article className="lesson" data-track={data.track}>
        <header className="lead"><p className="nx-small"><Link to={back}>{staff ? 'All lessons' : data.label}</Link> · {data.track === 'skills' ? 'Unit' : 'Lesson'} {data.position} of {data.track === 'skills' ? 6 : data.total}</p><h1>{data.title}</h1></header>
        {data.blocks.map((b, i) => <BlockView key={i} block={b} lesson={data} reload={reload} />)}
        {staff && total > 0 && <section className="nx-stack"><h2>Questions students see</h2>{data.questions.map((q) => <div key={q.id} className="nx-card"><QuestionCard q={q} choice={null} /></div>)}</section>}
        {!staff && total > 0 && right === undefined && <section className="nx-stack"><h2>Check yourself</h2><Quiz key={round} questions={data.questions} onFinish={finishQuiz} /></section>}
        {!staff && total === 0 && !finished && <div><button className="nx-btn" onClick={() => void finish()}>Finish lesson</button></div>}
        <ErrorText>{fault}</ErrorText>
        {finished && (
          <section className="nx-card nx-stack" role="status">
            <h2>{right === undefined ? 'Lesson finished' : `${right} of ${total} correct`}</h2>
            <p>{finished.cardsAdded > 0 ? `${plural(finished.cardsAdded, 'card')} added to My Daily Review.` : 'Your progress is saved.'}</p>
            <div className="nx-row">
              {data.next && <Link className="nx-btn" to={`/lessons/${data.next}`}>Next {data.track === 'skills' ? 'unit' : 'lesson'}</Link>}
              {data.level && <Link className="nx-btn nx-btn--outline" to={`/language/${data.level.toLowerCase()}`}>{data.level} course</Link>}
              <Link className="nx-btn nx-btn--outline" to={back}>Back to {data.label}</Link>
              {right !== undefined && right < total && <button className="nx-btn nx-btn--quiet" onClick={() => { setRight(undefined); setFinished(undefined); setRound(round + 1) }}>Try the questions again</button>}
            </div>
          </section>
        )}
      </article>
    </Protected>
  )
}

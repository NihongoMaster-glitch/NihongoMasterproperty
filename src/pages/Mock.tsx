import { Link, useParams } from 'react-router-dom'
import { api, type ModuleInfo, type Question } from '../api.ts'
import { Protected } from '../components/Protected.tsx'
import { QuestionCard } from '../components/Quiz.tsx'
import { Timed } from '../components/Timed.tsx'
import { Loading, PageHead } from '../components/ui.tsx'
import { useLoad } from '../useLoad.ts'

interface MockData { id: number; module: ModuleInfo; remainingMs: number; finished: boolean; score: number | null; answers: Record<string, number>; questions: (Question & { answer?: number; why?: string })[] }

export function Mock() {
  const { id } = useParams()
  const { data, error, reload } = useLoad<MockData>(`/mocks/${id}`)
  if (!data) return <Loading error={error} retry={reload} />
  return <Protected>{data.finished ? <Results data={data} /> : <Exam data={data} done={reload} />}</Protected>
}

const Exam = ({ data, done }: { data: MockData; done: () => void }) => (
  <Timed title={`Mock exam: ${data.module.name}`} what="exam" questions={data.questions} remainingMs={data.remainingMs} saved={data.answers} finishLabel="Finish and see my score"
    save={(questionId, choice) => api(`/mocks/${data.id}/answer`, { questionId, choice })} submit={async () => { await api(`/mocks/${data.id}/submit`, {}); done() }} />
)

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

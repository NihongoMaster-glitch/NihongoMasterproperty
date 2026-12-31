import { useLayoutEffect } from 'react'
import { Link } from 'react-router-dom'
import { moduleId, parseModuleId, type Category } from '../../server/content/categories.ts'
import type { Book } from '../api.ts'
import { HowToPay, PAY_WITH, PayHere } from '../components/HowToPay.tsx'
import { SendReceipt } from '../components/SendReceipt.tsx'
import { Loading } from '../components/ui.tsx'
import { money, plural } from '../format.ts'
import { useSession } from '../session.tsx'
import { useLoad } from '../useLoad.ts'

const ACTIVITIES = [
  ['Quizzes with reasons', 'After each question you see the correct answer and why it is correct.'],
  ['Daily review', 'Words from finished units come back as cards until you remember them.'],
  ['Weak area practice', 'The site finds the topics you miss and gives you more questions.'],
  ['Assignments and classes', 'Your teacher’s tasks and class times are on your dashboard.'],
  ['Japanese lessons', 'Kanji, adjectives, verbs, vocabulary, grammar, reading, speaking, writing and memorizing.'],
  ['Certificate of completion', 'Finish every unit and score 80% or more on the mock exam. It is a school certificate, not an official exam result.'],
]

function Cover({ level, category }: { level: 1 | 2; category: Category }) {
  return (
    <div className="book" data-level={level}>
      <div className="book__cover">
        <img src="/logo-compact.svg" alt="" width="160" height="46" />
        <span className="book__kanji" lang="ja" aria-hidden="true">{category.kanji}</span>
        <div className="book__title"><b>SSW {level}</b><span>Prometric Skills Module</span><strong>{category.book ?? category.en}</strong><span lang="ja">{category.ja}</span></div>
      </div>
    </div>
  )
}

export function BookPage({ id }: { id: string }) {
  const { user } = useSession()
  const parsed = parseModuleId(id)
  useLayoutEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div className="land">
      <header className="book-top land__band">
        <Link to="/" className="nx-brand"><img src="/logo-compact.svg" alt="Nexora Academy first page" width="180" height="52" /></Link>
        {user ? <Link to="/">My site</Link> : <Link to="/sign-in">Sign in</Link>}
      </header>
      <main className="land__band book-page">
        {parsed ? <Details id={id} level={parsed.level} category={parsed.category} signedIn={!!user} canSend={user?.role === 'student' && !user.mustAgree && !user.mustChange} /> : <div className="nx-stack"><h1>Book not found</h1><p><Link to="/" state="jobs">See all job categories</Link></p></div>}
      </main>
    </div>
  )
}

function Details({ id, level, category, signedIn, canSend }: { id: string; level: 1 | 2; category: Category; signedIn: boolean; canSend: boolean }) {
  const { data, error, reload } = useLoad<Book>(`/books/${id}`)
  const total = data?.units.reduce((n, u) => n + u.questions, 0) ?? 0
  const words = data?.units.reduce((n, u) => n + u.words, 0) ?? 0
  return (
    <>
      {!signedIn && <p><Link to="/" state="jobs">All job categories</Link></p>}
      <section className="book-main">
        <Cover level={level} category={category} />
        <div className="nx-stack">
          <div className="lead"><h1>SSW {level} {category.book ?? category.en} <span lang="ja">{category.ja}</span></h1>
            <p className="nx-muted">Prometric Skills Module{category.book && ` for ${category.en.toLowerCase()}`}</p></div>
          {category.levels.length > 1 && (
            <nav className="nx-row" aria-label="Exam level">{category.levels.map((l) => <Link key={l} className="nx-chip book-level" to={`/books/${moduleId(l, category.slug)}`} aria-current={l === level ? 'page' : undefined}>SSW {l}</Link>)}</nav>
          )}
          {!data ? <Loading error={error} retry={reload} /> : (
            <>
              <div className="book-price">{data.price ? <><b>{money(data.price.amount, data.price.currency)}</b>{data.price.note && <span>{data.price.note}</span>}</> : <><b>Ask us for the price</b><span>Nexora Academy staff will tell you the price and how to pay.</span></>}</div>
              <dl className="book-facts">
                <div><dt>Units</dt><dd>{data.units.length} and a mock exam</dd></div>
                <div><dt>Practice questions</dt><dd>{total}</dd></div>
                <div><dt>Review words</dt><dd>{words}</dd></div>
                <div><dt>Mock exam</dt><dd>{data.mock.questions} questions, {data.mock.minutes} minutes</dd></div>
                <div><dt>How to pay</dt><dd>{PAY_WITH}</dd></div>
                <div><dt>How you study</dt><dd>Online, on a phone, tablet or computer. Printing is turned off.</dd></div>
              </dl>
              {!signedIn && <div className="nx-row"><Link className="nx-btn land__go" to={`/register?book=${id}`}>Create an account</Link><Link className="nx-btn nx-btn--outline" to="/sign-in">Sign in</Link></div>}
            </>
          )}
        </div>
      </section>
      {data && (
        <>
          <section className="book-section"><h2>Inside this book</h2>
            <ol className="book-units">
              {data.units.map((u) => <li key={u.title}><div><h3>{u.title}</h3><p>{u.summary}</p></div><span className="nx-small nx-muted">{plural(u.questions, 'question')}{u.words > 0 && `, ${plural(u.words, 'review word')}`}</span></li>)}
              <li><div><h3>Mock exam</h3><p>Opens after you finish all five units. You see your score, the answers and your weak topics.</p></div><span className="nx-small nx-muted">{data.mock.questions} questions, {data.mock.minutes} minutes</span></li>
            </ol>
          </section>
          <section className="book-section"><h2>Learning activities</h2>
            <dl className="book-activities">{ACTIVITIES.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
            <p className="nx-small nx-muted">This is a review book by Nexora Academy. It is not the official exam, and the mock exam uses the school’s own format. Lessons open after staff confirm your payment.</p>
          </section>
          <section className="book-section"><h2>How to pay</h2>{canSend ? <><PayHere price={data.price} /><SendReceipt id={id} /></> : <HowToPay price={data.price} />}</section>
        </>
      )}
    </>
  )
}

import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CATEGORIES, moduleId, type Category } from '../../server/content/categories.ts'
import { LevelBadge, Tile } from '../components/ui.tsx'

const SIGN = ['Do not enter', 'Emergency exit', 'Wash your hands']
const JAPANESE = [
  ['漢', 'Kanji'], ['形', 'Adjectives'], ['動', 'Verbs'], ['語', 'Vocabulary'], ['文', 'Grammar'],
  ['読', 'Reading'], ['話', 'Speaking'], ['書', 'Writing'], ['覚', 'Memorizing'],
]
const STEPS = [
  ['Create your account', 'Choose SSW 1 or SSW 2 and your job category.'],
  ['Pay for your book', 'Pay by GCash or bank transfer. Staff confirm it, which can take 3 to 5 minutes.'],
  ['Study a little each day', 'Your dashboard shows today’s review, assignments and classes.'],
  ['Practice your weak areas', 'The site finds the topics you miss and gives you more questions.'],
]
const QUESTIONS = [
  ['Can I study on my phone?', 'Yes. The site works on a phone, tablet or computer. You need an internet connection.'],
  ['How do I pay?', 'By GCash or bank transfer. Create your account first. The site then shows you the payment details. Each book page shows its price and the steps. After you upload your receipt, confirmation can take 3 to 5 minutes.'],
  ['Can I print the lessons?', 'No. Lessons are studied in this site only, and printing is turned off.'],
  ['Do I get a certificate?', 'Yes. Finish every unit of your book and score 80% or more on its mock exam. You can then print a Nexora Academy certificate of completion. It is a school certificate, not an official exam result.'],
  ['Is this the official exam?', 'No. Nexora Academy helps you review. The official exam organization for your job sets the real exam, its dates and its rules.'],
  ['I already have an account. Where is my progress?', 'It is saved. Sign in and continue from your dashboard.'],
]

/** The sign students meet on a real site, and the kind of question they practice here. */
function SignQuestion() {
  const [picked, setPicked] = useState(-1)
  return (
    <div className="sign">
      <div className="sign__plate" lang="ja"><span className="sign__band" aria-hidden="true" /><b>立入禁止</b></div>
      <div className="sign__ask">
        <h2 id="sign-q">You see this sign at work. What does it mean?</h2>
        <div className="nx-options" role="group" aria-labelledby="sign-q">
          {SIGN.map((text, i) => (
            <button key={text} type="button" className="nx-option" aria-pressed={picked === i} onClick={() => setPicked(i)}
              data-state={picked < 0 ? undefined : i === 0 ? 'correct' : i === picked ? 'wrong' : undefined}>
              <span className="nx-option__n">{i + 1}</span><span>{text}</span>
              <span className="nx-option__mark">{picked < 0 ? '' : i === 0 ? 'Correct' : i === picked ? 'Not this one' : ''}</span>
            </button>
          ))}
        </div>
        <p role="status" className="nx-small">{picked >= 0 && <><span lang="ja">立入禁止</span> (tachiiri kinshi) means “Do not enter”. Stay outside and ask your leader.</>}</p>
      </div>
    </div>
  )
}

const found = (c: Category, words: string[]) => {
  const all = `${c.en} ${c.book ?? ''} ${c.ja} ${c.kanji} ${c.also} ${c.levels.map((l) => `ssw${l} ssw ${l}`).join(' ')}`.toLowerCase()
  return words.every((w) => all.includes(w))
}

export function Landing() {
  const [search, setSearch] = useState('')
  const { state } = useLocation()
  useEffect(() => { if (state === 'jobs') document.getElementById('jobs')?.scrollIntoView() }, [state])
  const [level, setLevel] = useState<0 | 1 | 2>(0)
  const words = search.normalize('NFKC').toLowerCase().split(/\s+/).filter(Boolean)
  const jobs = CATEGORIES.filter((c) => (!level || c.levels.includes(level)) && found(c, words))
  return (
    <div className="land">
      <header className="land__top land__band">
        <span className="nx-brand"><img src="/logo-compact.svg" alt="Nexora Academy" width="132" height="38" /></span>
        <Link to="/sign-in">Sign in</Link>
      </header>
      <main>
        <section className="land__hero land__band">
          <div className="nx-stack">
            <h1>Get ready for your SSW exam and your job in Japan</h1>
            <p>Learn Japanese and the skills for your job category online, at your own pace.</p>
            <div className="nx-row">
              <Link className="nx-btn land__go" to="/register">Create an account</Link>
              <button type="button" className="nx-btn land__see" onClick={() => document.getElementById('jobs')?.scrollIntoView()}>See the job categories</button>
            </div>
          </div>
          <SignQuestion />
        </section>

        <section id="jobs" className="land__band land__section">
          <div className="section-head">
            <h2>Find your job category</h2>
            <div className="nx-row" role="group" aria-label="Show job categories for">
              {([[0, 'All'], [1, 'SSW 1'], [2, 'SSW 2']] as const).map(([l, label]) => (
                <button key={l} type="button" className="nx-chip" aria-pressed={level === l} onClick={() => setLevel(l)}>{label}</button>
              ))}
            </div>
          </div>
          <div className="nx-field land__search">
            <label htmlFor="job-search">Search job categories</label>
            <input id="job-search" type="search" className="nx-input" placeholder="Caregiver, hotel, 介護" autoComplete="off" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <p role="status" className={words.length ? 'nx-small nx-muted land__count' : 'nx-sr'}>{words.length > 0 && (jobs.length ? `${jobs.length} found` : 'No job category matches. Try another word, or choose All.')}</p>
          <ul className="land__jobs">
            {jobs.map((c) => (
              <li key={c.slug}>
                <Link className="land__job" to={`/books/${moduleId(level || c.levels[0], c.slug)}`}><Tile text={c.kanji} /><span><strong>{c.en}</strong><span className="nx-small nx-muted" lang="ja">{c.ja}</span></span></Link>
                <span className="land__levels">{c.levels.map((l) => <Link key={l} to={`/books/${moduleId(l, c.slug)}`} aria-label={`Open the SSW ${l} book: ${c.en}`}><LevelBadge level={l} /></Link>)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="land__study land__band land__section">
          <div className="nx-stack" data-track="language">
            <h2>Japanese for work and daily life</h2>
            <p>Start with hiragana and katakana, then build the Japanese you need at work.</p>
            <ul className="land__skills">{JAPANESE.map(([k, name]) => <li key={name}><Tile text={k} track="language" />{name}</li>)}</ul>
          </div>
          <div className="nx-stack">
            <h2>Skills for your job</h2>
            <p>Each job module has five units and a timed mock exam. You learn what to do, the Japanese words for it, and how the exam may ask about it.</p>
            <p>After every quiz you see the correct answer and the reason. The questions you miss come back in your daily review.</p>
            <p>Your dashboard also keeps your assignments, class schedule, activity and weak areas in one place.</p>
          </div>
        </section>

        <section className="land__band land__section">
          <h2>How to start</h2>
          <ol className="land__steps">{STEPS.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </section>

        <section className="land__band land__section land__faq">
          <h2>Common questions</h2>
          <dl>{QUESTIONS.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
        </section>
      </main>
      <footer className="land__foot land__band">
        <img src="/logo.svg" alt="Nexora Academy, Interactive Digital E-Learning" width="960" height="277" />
        <div className="nx-row"><Link className="nx-btn land__go" to="/register">Create an account</Link><Link to="/sign-in">Sign in</Link><Link to="/privacy">Privacy notice</Link></div>
      </footer>
    </div>
  )
}

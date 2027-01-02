import { Link, useParams } from 'react-router-dom'
import type { Certificate } from '../api.ts'
import { Loading } from '../components/ui.tsx'
import { useUser } from '../session.tsx'
import { useLoad } from '../useLoad.ts'

const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Manila' })

/** The only page that prints. It sits outside the study pages, so their print block stays as it is. */
export function CertificatePage() {
  const { id } = useParams()
  const staff = useUser().role === 'staff'
  const { data: c, error, reload } = useLoad<Certificate & { userId?: number }>(`${staff ? '/staff' : ''}/certificates/${id}`)
  const back = !c ? '/' : staff ? `/staff/students/${c.userId}` : `/skills/${c.moduleId}`
  return (
    <main className="certificate-page">
      <div className="certificate-tools">
        <Link to={back}>{staff ? 'Back to student' : 'Back to my book'}</Link>
        {c && <button type="button" className="nx-btn" onClick={() => window.print()}>Print or save as PDF</button>}
      </div>
      {c ? <Sheet c={c} /> : <Loading error={error} retry={reload} />}
      {c && <p className="certificate-tools nx-small nx-muted">To save it, choose “Save as PDF” in the print window. Use A4 paper, landscape.</p>}
    </main>
  )
}

function Sheet({ c }: { c: Certificate }) {
  return (
    <article className="certificate" aria-label="Certificate of completion">
      <div className="certificate__in">
        <header><img src="/logo.svg" alt="Nexora Academy, Interactive Digital E-Learning" /></header>
        <div className="certificate__body">
          <h1>Certificate of Completion <span lang="ja">修了証</span></h1>
          <p>This certifies that</p>
          <p className="certificate__name" data-long={c.name.length > 56 ? 'very' : c.name.length > 30 || undefined}>{c.name}</p>
          <p>has finished every unit of the Nexora Academy review book</p>
          <p className="certificate__book">SSW {c.level} {c.book} <span lang="ja">{c.ja}</span></p>
          <p>and scored <b>{c.score}%</b> on its mock exam.</p>
        </div>
        <footer>
          <dl><dt>Date</dt><dd>{date.format(c.issuedAt)}</dd></dl>
          <div className="certificate__sign"><span>For Nexora Academy</span></div>
          <dl><dt>Certificate number</dt><dd>{c.number}</dd></dl>
        </footer>
        <p className="certificate__note">This is a school certificate for a review course. It is not a Prometric or other official SSW exam result.</p>
      </div>
    </article>
  )
}

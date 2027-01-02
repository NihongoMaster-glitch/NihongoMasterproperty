import type { Category } from '../../server/content/categories.ts'
import logo from '../pictures/logo-dark.svg'

const PICTURES = import.meta.glob<string>('../pictures/job-*.webp', { eager: true, import: 'default' })

/** The picture half of a job book. A job without a picture yet shows its kanji. */
export function JobCover({ category }: { category: Category }) {
  const picture = PICTURES[`../pictures/job-${category.slug}.webp`]
  return (
    <span className="job-cover">
      {picture ? <img src={picture} alt="" width="500" height="360" loading="lazy" /> : <span className="job-cover__kanji" lang="ja" aria-hidden="true">{category.kanji}</span>}
      <img className="job-cover__logo" src={logo} alt="" width="132" height="38" />
    </span>
  )
}

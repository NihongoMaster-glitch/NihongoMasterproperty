import { Link } from 'react-router-dom'
import type { ModuleProgress, SkillProgress } from '../api.ts'
import { LevelBadge, Progress, Tile } from './ui.tsx'

export const SkillCard = ({ s }: { s: SkillProgress }) => (
  <Link className="nx-card skill-card" data-track="language" to={`/language/${s.id}`}>
    <Tile text={s.kanji} track="language" soft />
    <div className="nx-stack" style={{ gap: 4 }}><h3>{s.en}</h3><Progress done={s.done} total={s.total} label="Lessons" /></div>
  </Link>
)

export const ModuleCard = ({ m }: { m: ModuleProgress }) => (
  <Link className="nx-card nx-module" to={`/skills/${m.id}`} style={{ display: 'grid' }}>
    <div className="nx-module__head">
      <Tile text={m.kanji} large />
      <div><LevelBadge level={m.level} /><h3>{m.name}</h3><p className="nx-small nx-muted">Prometric Skills Review Module · <span lang="ja">{m.ja}</span></p></div>
    </div>
    {m.ready ? <Progress done={m.finished} total={6} label="Units finished" /> : <p className="nx-muted">In preparation. Study your Japanese while we finish it.</p>}
  </Link>
)

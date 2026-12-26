import type { Card, Lesson, Question, SkillsModule } from './types.ts'
import { LANGUAGE_LESSONS } from './language.ts'
import { ssw1Agriculture } from './modules/ssw1-agriculture.ts'
import { ssw1FoodService } from './modules/ssw1-food-service.ts'
import { ssw2Manufacturing } from './modules/ssw2-manufacturing.ts'

export const MODULES: SkillsModule[] = [ssw1Agriculture, ssw1FoodService, ssw2Manufacturing]
export const LESSONS: Lesson[] = [...LANGUAGE_LESSONS, ...MODULES.flatMap((m) => m.units)]

function index<T extends { id: string }>(items: T[], what: string) {
  const map = new Map<string, T>()
  for (const item of items) {
    if (map.has(item.id) && what !== 'card') throw new Error(`Duplicate ${what}: ${item.id}`)
    if (!map.has(item.id)) map.set(item.id, item)
  }
  return map
}

export const lessonById = index(LESSONS, 'lesson')
export const moduleById = index(MODULES, 'module')
export const cardById = index<Card>(LESSONS.flatMap((l) => l.cards), 'card')
export const questionById = index<Question>(LESSONS.flatMap((l) => l.questions), 'question')
export const lessonOfQuestion = new Map(LESSONS.flatMap((l) => l.questions.map((q) => [q.id, l] as const)))
export const lessonsOf = (group: string) => LESSONS.filter((l) => l.group === group)
export const mockPool = (m: SkillsModule) => m.units.flatMap((u) => u.questions).filter((q) => !q.generated)

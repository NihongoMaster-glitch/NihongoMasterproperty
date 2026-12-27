import type { Card, Lesson, Question, SkillsModule } from './types.ts'
import { LANGUAGE_LESSONS } from './language.ts'
import { ssw1Accommodation } from './modules/ssw1-accommodation.ts'
import { ssw1Agriculture } from './modules/ssw1-agriculture.ts'
import { ssw1AutomobileRepair } from './modules/ssw1-automobile-repair.ts'
import { ssw1AutomobileTransport } from './modules/ssw1-automobile-transport.ts'
import { ssw1Aviation } from './modules/ssw1-aviation.ts'
import { ssw1BuildingCleaning } from './modules/ssw1-building-cleaning.ts'
import { ssw1Construction } from './modules/ssw1-construction.ts'
import { ssw1Fishery } from './modules/ssw1-fishery.ts'
import { ssw1FoodManufacturing } from './modules/ssw1-food-manufacturing.ts'
import { ssw1FoodService } from './modules/ssw1-food-service.ts'
import { ssw1Forestry } from './modules/ssw1-forestry.ts'
import { ssw1LinenSupply } from './modules/ssw1-linen-supply.ts'
import { ssw1Manufacturing } from './modules/ssw1-manufacturing.ts'
import { ssw1NursingCare } from './modules/ssw1-nursing-care.ts'
import { ssw1Railway } from './modules/ssw1-railway.ts'
import { ssw1ResourceCirculation } from './modules/ssw1-resource-circulation.ts'
import { ssw1Shipbuilding } from './modules/ssw1-shipbuilding.ts'
import { ssw1Warehousing } from './modules/ssw1-warehousing.ts'
import { ssw1WoodProducts } from './modules/ssw1-wood-products.ts'
import { ssw2Accommodation } from './modules/ssw2-accommodation.ts'
import { ssw2Agriculture } from './modules/ssw2-agriculture.ts'
import { ssw2AutomobileRepair } from './modules/ssw2-automobile-repair.ts'
import { ssw2Aviation } from './modules/ssw2-aviation.ts'
import { ssw2BuildingCleaning } from './modules/ssw2-building-cleaning.ts'
import { ssw2Construction } from './modules/ssw2-construction.ts'
import { ssw2Fishery } from './modules/ssw2-fishery.ts'
import { ssw2FoodManufacturing } from './modules/ssw2-food-manufacturing.ts'
import { ssw2FoodService } from './modules/ssw2-food-service.ts'
import { ssw2Manufacturing } from './modules/ssw2-manufacturing.ts'
import { ssw2Shipbuilding } from './modules/ssw2-shipbuilding.ts'

export const MODULES: SkillsModule[] = [
  ssw1Agriculture,
  ssw1Accommodation,
  ssw1AutomobileRepair,
  ssw1AutomobileTransport,
  ssw1Aviation,
  ssw1BuildingCleaning,
  ssw1Construction,
  ssw1Fishery,
  ssw1FoodManufacturing,
  ssw1FoodService,
  ssw1Forestry,
  ssw1LinenSupply,
  ssw1Manufacturing,
  ssw1NursingCare,
  ssw1Railway,
  ssw1ResourceCirculation,
  ssw1Shipbuilding,
  ssw1Warehousing,
  ssw1WoodProducts,
  ssw2Accommodation,
  ssw2Agriculture,
  ssw2AutomobileRepair,
  ssw2Aviation,
  ssw2BuildingCleaning,
  ssw2Construction,
  ssw2Fishery,
  ssw2FoodManufacturing,
  ssw2FoodService,
  ssw2Manufacturing,
  ssw2Shipbuilding,
]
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

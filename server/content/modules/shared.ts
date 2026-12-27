import type { Block, Lesson, SkillsModule } from '../types.ts'
import { moduleId } from '../categories.ts'
import { LEADER_QUESTIONS, WORKPLACE_QUESTIONS } from './common-questions.ts'
import { makeLesson, wordCards, wordQuestions, words, type RawQuestion } from '../build.ts'

export const practiceNotice: Block = { type: 'notice', title: 'These are original practice questions, not official exam questions.', body: 'Check exam dates, fees and requirements with the official provider before you book.' }

interface UnitInput { title?: string; summary: string; blocks: Block[]; words?: string; questions?: RawQuestion[] }
const TITLES = ['Know your exam', 'Words for the job', 'Knowledge', 'Practical judgment', 'At work in Japan']

export function makeUnits(id: string, inputs: UnitInput[]): Lesson[] {
  return inputs.map((u, i) => {
    const ws = u.words ? words(u.words) : []
    return makeLesson(`${id}.${i + 1}`, 'skills', id, {
      title: u.title ?? TITLES[i], summary: u.summary, questions: u.questions,
      blocks: ws.length ? [{ type: 'words', words: ws }, ...u.blocks] : u.blocks,
      extra: wordQuestions(`${id}.${i + 1}`, 'Words for the job', ws), cards: wordCards(ws),
    })
  })
}

type Text = [title: string, body: string]
/** Exam sentence, its explanation, work sentence, its meaning. */
type Bridge = [examJp: string, examEn: string, workJp: string, workEn: string]

export interface JobModule {
  summary: string
  /** What is officially confirmed about the exam format. */
  mock?: string
  exam: Text[]
  examQuestions: RawQuestion[]
  words: string
  wordsBridge: Bridge
  knowledge: { texts: Text[]; bridge: Bridge; questions: RawQuestion[] }
  practice: { texts: Text[]; questions: RawQuestion[] }
  work: { texts: Text[]; bridge: Bridge; questions: RawQuestion[] }
}

const texts = (list: Text[]): Block[] => list.map(([title, body]) => ({ type: 'text', title, body }))
const bridge = ([examJp, examEn, workJp, workEn]: Bridge): Block =>
  ({ type: 'bridge', exam: { jp: examJp, en: examEn }, work: { jp: workJp, en: workEn } })

/** Builds the five units of a job category and adds the workplace or leadership questions every student needs. */
export function jobModule(level: 1 | 2, category: string, m: JobModule): SkillsModule {
  const id = moduleId(level, category)
  return {
    id, level, category,
    mock: { questions: 20, minutes: 30, source: m.mock ?? 'School practice format. The official question count and time are not confirmed here, so check the current notice.' },
    units: makeUnits(id, [
      { summary: m.summary, blocks: [...texts(m.exam), practiceNotice], questions: m.examQuestions },
      { summary: 'The words you will read, hear and use', words: m.words, blocks: [bridge(m.wordsBridge)] },
      { summary: 'What the exam asks you to know', blocks: [...texts(m.knowledge.texts), bridge(m.knowledge.bridge)], questions: m.knowledge.questions },
      { summary: 'Choose the safe and right action', blocks: texts(m.practice.texts), questions: m.practice.questions },
      { summary: level === 1 ? 'Reporting, teamwork and staying safe' : 'Lead, teach and report', blocks: [...texts(m.work.texts), bridge(m.work.bridge)],
        questions: [...m.work.questions, ...(level === 1 ? WORKPLACE_QUESTIONS : LEADER_QUESTIONS)] },
    ]),
  }
}

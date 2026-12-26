import type { Block, Lesson } from '../types.ts'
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

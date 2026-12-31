import { makeQuestion } from '../build.ts'
import type { Question } from '../types.ts'
import type { Q } from './grammar.ts'

/** Turns a written question into one the site can use. The right option comes first and is moved here. */
export const ask = (id: string, topic: string, [jp, en, options, why]: Q): Question =>
  makeQuestion(id, [topic, jp, en, options.split(' / ').map((o): [string, string] => { const [j, e = ''] = o.split(' = '); return [j, e] }), why])

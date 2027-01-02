import type { ServerResponse } from 'node:http'
import type { User } from './auth.ts'
import type { Db } from './db.ts'

export class HttpError extends Error {
  status: number
  constructor(status: number, message: string) { super(message); this.status = status }
}
export const fail = (status: number, message: string): never => { throw new HttpError(status, message) }

export interface Ctx { db: Db; user: User; body: Record<string, unknown>; file: Buffer; query: URLSearchParams; params: string[]; now: number; res: ServerResponse; ip: string }
/** `joining` is a student who may still be waiting for staff to confirm the payment. */
export type Access = 'public' | 'signedIn' | 'joining' | 'student' | 'staff'
/** `upload` is the largest file, in bytes, that the route accepts in place of JSON. */
export type Route = [method: string, path: RegExp, access: Access, handler: (c: Ctx) => unknown, upload?: number]

export const text = (v: unknown, label: string, max: number, min = 1) => {
  const s = typeof v === 'string' ? v.trim() : ''
  if (s.length < min) fail(400, min > 1 ? `${label} needs at least ${min} characters.` : `Enter ${label.toLowerCase()}.`)
  if (s.length > max) fail(400, `${label} is too long. Use ${max} characters or fewer.`)
  return s
}

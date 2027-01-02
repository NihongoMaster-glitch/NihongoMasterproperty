import { mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { openDb, openFiles } from './db.ts'

export const dataDir = resolve(process.env.DATA_DIR ?? 'data')

export function openDataDb() {
  mkdirSync(dataDir, { recursive: true, mode: 0o700 })
  return openDb(join(dataDir, 'nexora.db'))
}

export const openDataFiles = () => openFiles(join(dataDir, 'files.db'))

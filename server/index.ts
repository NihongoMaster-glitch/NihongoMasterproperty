import { createServer } from 'node:http'
import { resolve } from 'node:path'
import { createApp } from './app.ts'
import { openDataDb } from './config.ts'

const production = process.env.NODE_ENV === 'production'
const port = Number(process.env.PORT ?? 3000)
const db = openDataDb()
const app = createApp({ db, staticDir: resolve('dist'), secure: production, trustProxy: process.env.TRUST_PROXY === '1' })
const server = createServer((req, res) => void app(req, res))
server.listen(port, () => console.log(`Nexora Academy is running on http://localhost:${port}`))

const stop = () => server.close(() => { db.close(); process.exit(0) })
process.on('SIGTERM', stop)
process.on('SIGINT', stop)

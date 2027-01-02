import { createServer } from 'node:http'
import { join, resolve } from 'node:path'
import { createApp } from './app.ts'
import { dataDir, openDataDb, openDataFiles } from './config.ts'
import { backupDaily } from './db.ts'
import { brevoMailer } from './mail.ts'
import { createFirstStaff } from './staff.ts'

const production = process.env.NODE_ENV === 'production'
const port = Number(process.env.PORT ?? 3000)
const db = openDataDb()
const files = openDataFiles()
if (await createFirstStaff(db, process.env)) console.log('First staff account created.')

const backup = () => {
  try { if (backupDaily(db, join(dataDir, 'backups'), new Date())) console.log('Daily backup saved.') } catch (e) { console.error('Daily backup FAILED', e) }
}
backup()
const timer = setInterval(backup, 60 * 60_000)

const app = createApp({ db, files, staticDir: resolve('dist'), secure: production,
  school: { legalName: process.env.SCHOOL_LEGAL_NAME, privacyContact: process.env.PRIVACY_CONTACT },
  sendMail: brevoMailer(process.env.BREVO_API_KEY, process.env.ALERT_FROM), siteUrl: process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL,
  ipHeader: process.env.CLIENT_IP_HEADER?.toLowerCase() })
const server = createServer((req, res) => void app(req, res))
server.listen(port, () => console.log(`Nexora Academy is running on port ${port}`))

const stop = () => {
  clearInterval(timer)
  server.close(() => { db.close(); files.close(); process.exit(0) })
  setTimeout(() => server.closeAllConnections(), 5000).unref()
}
process.on('SIGTERM', stop)
process.on('SIGINT', stop)

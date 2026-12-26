import { parseArgs } from 'node:util'
import { hashPassword, temporaryPassword } from './auth.ts'
import { openDataDb } from './config.ts'

const { values } = parseArgs({ options: { name: { type: 'string' }, email: { type: 'string' } } })
if (!values.name || !values.email?.includes('@')) {
  console.error('Usage: npm run staff:create -- --name "Full name" --email name@example.com')
  process.exit(1)
}
const db = openDataDb()
const email = values.email.trim().toLowerCase()
if (db.prepare('SELECT 1 FROM users WHERE email = ?').get(email)) {
  console.error('This email already has an account.')
  process.exit(1)
}
const password = temporaryPassword()
db.prepare("INSERT INTO users (name, email, password, role, status, must_change, created_at) VALUES (?, ?, ?, 'staff', 'active', 1, ?)")
  .run(values.name, email, await hashPassword(password), Date.now())
console.log(`Staff account created for ${email}\nTemporary password: ${password}\nIt must be changed at the first sign-in.`)

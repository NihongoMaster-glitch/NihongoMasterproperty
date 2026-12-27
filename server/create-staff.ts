import { parseArgs } from 'node:util'
import { temporaryPassword } from './auth.ts'
import { openDataDb } from './config.ts'
import { createStaff } from './staff.ts'

const { values } = parseArgs({ options: { name: { type: 'string' }, email: { type: 'string' } } })
if (!values.name || !values.email) {
  console.error('Usage: npm run staff:create -- --name "Full name" --email name@example.com')
  process.exit(1)
}
const password = temporaryPassword()
try {
  const email = await createStaff(openDataDb(), values.name, values.email, password)
  console.log(`Staff account created for ${email}\nTemporary password: ${password}\nIt must be changed at the first sign-in.`)
} catch (e) {
  console.error((e as Error).message)
  process.exitCode = 1
}

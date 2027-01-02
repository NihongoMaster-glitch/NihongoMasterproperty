const DAY = 86_400_000
const date = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' })

export const startOfDay = (t: number) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime() }
/** Monday of the week, moved by a number of weeks. */
export function weekStart(t: number, offset = 0) {
  const d = new Date(startOfDay(t))
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offset * 7)
  return d
}
export const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x }
export const formatDate = (t: number) => date.format(t)
export const formatTime = (t: number) => clock.format(t)
export function dayName(t: number) {
  const days = Math.round((startOfDay(t) - startOfDay(Date.now())) / DAY)
  return days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : days === -1 ? 'Yesterday' : date.format(t)
}
/** Keeps the order in which groups first appear. Map.groupBy is missing on older phones. */
export function groupBy<T, K>(items: T[], key: (item: T) => K): [K, T[]][] {
  const map = new Map<K, T[]>()
  for (const item of items) map.set(key(item), [...(map.get(key(item)) ?? []), item])
  return [...map]
}
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`
const longDay = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
/** For dates without a time, like 2027-01-15. */
export const formatDay = (day: string) => longDay.format(new Date(`${day}T00:00:00Z`))
/** Today in the student's own time zone, like 2027-01-15. */
export const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-') }
export const money = (amount: number, currency: string) => new Intl.NumberFormat('en', { style: 'currency', currency, currencyDisplay: 'code', minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2 }).format(amount)
export const fileSize = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`)

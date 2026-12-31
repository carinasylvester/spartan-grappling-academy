import { business, sessions, suspendedDates, type Session } from './data.ts'

const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: business.timezone,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
})
// A UTC calendar surrogate lets us do calendar-day arithmetic across offset changes.
export function wallTime(instant: Date) {
  const parts = Object.fromEntries(
    clock.formatToParts(instant).map((p) => [p.type, Number(p.value)]),
  )
  return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second)
}
const dayMs = 86400000
export function occurrence(s: Session, now: Date) {
  const wall = wallTime(now)
  const delta = (s.day - new Date(wall).getUTCDay() + 7) % 7
  const midnight = Math.floor(wall / dayMs) * dayMs + delta * dayMs
  const minutes = (v: string) => Number(v.slice(0, 2)) * 60 + Number(v.slice(3))
  const localStart = midnight + minutes(s.start) * 60000
  let base = localStart <= wall ? midnight + 7 * dayMs : midnight
  while (suspendedDates.includes(new Date(base).toISOString().slice(0, 10))) base += 7 * dayMs
  const target = base + minutes(s.start) * 60000
  let guess = target
  for (let j = 0; j < 2; j++) guess += target - wallTime(new Date(guess))
  return { session: s, start: new Date(guess) }
}
export const upcoming = (now: Date, items = sessions) =>
  items.map((s) => occurrence(s, now)).sort((a, b) => +a.start - +b.start)
export const nextPublic = (now: Date) => upcoming(now)[0]
export const centralDate = (d: Date) =>
  d.toLocaleDateString('en-US', { timeZone: business.timezone, month: 'short', day: 'numeric' })
export function time(t: string) {
  const h = Number(t.slice(0, 2))
  return (h % 12 || 12) + t.slice(2) + (h >= 12 ? ' PM' : ' AM')
}
export const details = (s: Session) => [s.style, s.audience].filter(Boolean).join(' · ')

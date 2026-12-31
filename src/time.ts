import { business, address, sessions, suspendedDates, type Session } from './data.ts'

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
  function toUtc(value: string) {
    const target = base + minutes(value) * 60000
    let guess = target
    for (let j = 0; j < 2; j++) guess += target - wallTime(new Date(guess))
    return new Date(guess)
  }
  return { session: s, start: toUtc(s.start), end: toUtc(s.end) }
}
export const upcoming = (now: Date, items = sessions) =>
  items.map((s) => occurrence(s, now)).sort((a, b) => +a.start - +b.start)
export const nextPublic = (now: Date) =>
  upcoming(
    now,
    sessions.filter((s) => s.program !== 'private'),
  )[0]
export const centralDate = (d: Date) =>
  d.toLocaleDateString('en-US', { timeZone: business.timezone, month: 'short', day: 'numeric' })
export function time(t: string, period = true) {
  const h = Number(t.slice(0, 2))
  return (h % 12 || 12) + t.slice(2) + (period ? (h >= 12 ? ' PM' : ' AM') : '')
}
export const range = (s: Session) =>
  time(s.start, +s.start.slice(0, 2) < 12 !== +s.end.slice(0, 2) < 12) + '–' + time(s.end)
export const title = (s: Session) =>
  s.name + (s.ages ? ' (ages ' + s.ages + ')' : '') + ' · ' + s.style
const stamp = (d: Date) =>
  d
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '')
const escapeText = (s: string) => s.replace(/[\\,;]/g, '\\$&').replace(/\n/g, '\\n')
export function calendar(item: ReturnType<typeof occurrence>, now: Date) {
  const { session: s, start, end } = item
  if (s.program === 'private') throw Error('Private session')
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Spartan Grappling Academy//Training//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:' + s.program + '-' + stamp(start) + '@spartanspringtown.com',
    'DTSTAMP:' + stamp(now),
    'DTSTART:' + stamp(start),
    'DTEND:' + stamp(end),
    'SUMMARY:' + escapeText(title(s)),
    'LOCATION:' + escapeText(address),
    'DESCRIPTION:' + escapeText(business.name + ' | ' + business.phone),
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n')
}

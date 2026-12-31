import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calendar, nextPublic, wallTime, occurrence } from '../src/time.ts'
import { sessions, programs } from '../src/data.ts'

test('Springtown local dates work across UTC midnight and week boundaries', () => {
  assert.equal(
    new Date(wallTime(new Date('2027-02-02T01:15Z'))).toISOString(),
    '2027-02-01T19:15:00.000Z',
  )
  const cases = [
    ['2027-02-01T23:14:59Z', 'Kids Jiu-Jitsu', '2027-02-01T23:15Z'],
    ['2027-02-01T23:15:00Z', 'MMA & Kickboxing', '2027-02-02T00:00Z'],
    ['2027-02-02T00:23Z', 'No-Gi Jiu-Jitsu', '2027-02-02T01:00Z'],
    ['2027-02-02T01:01Z', 'Kids Jiu-Jitsu', '2027-02-02T23:15Z'],
    ['2027-02-05T00:30Z', 'Gi Jiu-Jitsu', '2027-02-05T01:00Z'],
    ['2027-02-05T01:00Z', 'Wrestling', '2027-02-06T00:00Z'],
    ['2027-02-06T00:00Z', 'Competition Class', '2027-02-06T01:00Z'],
    ['2027-02-06T01:05Z', 'Kids Jiu-Jitsu', '2027-02-08T23:15Z'],
    ['2027-02-07T18:00Z', 'Kids Jiu-Jitsu', '2027-02-08T23:15Z'],
    ['2026-12-31T15:00Z', 'Kids Jiu-Jitsu', '2027-01-04T23:15Z'],
    ['2027-03-13T04:00Z', 'Kids Jiu-Jitsu', '2027-03-15T22:15Z'],
    ['2027-11-06T05:00Z', 'Kids Jiu-Jitsu', '2027-11-08T23:15Z'],
  ]
  for (const [from, name, start] of cases) {
    const next = nextPublic(new Date(from))
    assert.equal(+next.start, Date.parse(start), from)
    assert.equal(next.session.name, name)
  }
})
test('the weekly calendar has all 14 classes, with matching styles and audiences', () => {
  assert.equal(sessions.length, 14)
  assert.deepEqual(
    new Set(sessions.map((s) => s.program)),
    new Set(programs.map((p) => p.id).filter((id) => id !== 'private')),
  )
  for (const day of [1, 2, 3, 4, 5]) {
    const style = [1, 3].includes(day) ? 'No-Gi' : 'Gi'
    const expected = day === 5
      ? [
          ['18:00', 'wrestling', 'All ages', undefined],
          ['19:00', 'competition', 'Adults', undefined],
        ]
      : [
          ['17:15', 'kids', 'Ages 4+', style],
          ['18:00', 'mma', 'Adults', undefined],
          ['19:00', style === 'Gi' ? 'gi' : 'nogi', 'Adults', undefined],
        ]
    const items = sessions.filter((s) => s.day === day)
    assert.deepEqual(items.map((s) => [s.start, s.program, s.audience, s.style]), expected)
  }
})

test('calendar files preserve local start times without inventing class durations', () => {
  for (const date of ['2027-02-02', '2027-07-20']) {
    const now = new Date(date)
    for (const s of sessions) {
      const item = occurrence(s, now)
      assert.equal(new Date(wallTime(item.start)).getUTCDay(), s.day)
      assert.equal(new Date(wallTime(item.start)).toISOString().slice(11, 16), s.start)
      assert(item.start > now)
      const file = calendar(item, now)
      assert.match(file, /^BEGIN:VCALENDAR\r\n/)
      assert.match(file, /END:VEVENT\r\nEND:VCALENDAR\r\n$/)
      assert.match(file, /DTSTART:\d{8}T\d{6}Z\r\n/)
      assert.doesNotMatch(file, /DTEND:|DURATION:/)
      assert(file.includes(s.audience))
      if (s.style) assert(file.includes(s.style))
      assert(file.includes(s.name))
      for (const line of file.split('\r\n')) assert(Buffer.byteLength(line) <= 75)
    }
  }
})

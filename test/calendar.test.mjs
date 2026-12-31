import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calendar, nextPublic, wallTime, occurrence } from '../src/time.ts'
import { sessions } from '../src/data.ts'

test('Springtown local dates work across UTC midnight and week boundaries', () => {
  assert.equal(
    new Date(wallTime(new Date('2027-02-02T01:15Z'))).toISOString(),
    '2027-02-01T19:15:00.000Z',
  )
  const cases = [
    ['2027-02-01T22:14:59Z', 'Pregogee', '2027-02-01T22:15Z'],
    ['2027-02-01T22:15:00Z', 'Agogee', '2027-02-01T23:15Z'],
    ['2027-02-02T00:23Z', 'Adult', '2027-02-02T01:00Z'],
    ['2027-02-02T01:01Z', 'Pregogee', '2027-02-02T22:15Z'],
    ['2027-02-05T00:30Z', 'Women’s Only', '2027-02-06T00:00Z'],
    ['2027-02-06T01:05Z', 'Pregogee', '2027-02-08T22:15Z'],
    ['2027-02-07T18:00Z', 'Pregogee', '2027-02-08T22:15Z'],
    ['2026-12-31T15:00Z', 'Pregogee', '2027-01-04T22:15Z'],
    ['2027-03-13T04:00Z', 'Pregogee', '2027-03-15T21:15Z'],
    ['2027-11-06T05:00Z', 'Pregogee', '2027-11-08T22:15Z'],
  ]
  for (const [from, name, start] of cases) {
    const next = nextPublic(new Date(from))
    assert.equal(+next.start, Date.parse(start), from)
    assert.equal(next.session.name, name)
  }
})
test('all weekly events round trip in winter and summer, skipping private bookings', () => {
  for (const date of ['2027-02-02', '2027-07-20']) {
    const now = new Date(date)
    for (const s of sessions) {
      const item = occurrence(s, now)
      assert.equal(new Date(wallTime(item.start)).getUTCDay(), s.day)
      assert.equal(new Date(wallTime(item.start)).toISOString().slice(11, 16), s.start)
      assert.equal(new Date(wallTime(item.end)).toISOString().slice(11, 16), s.end)
      assert(item.end > item.start && item.start > now)
      if (s.program === 'private') {
        assert.throws(() => calendar(item, now))
        continue
      }
      const file = calendar(item, now)
      assert.match(file, /^BEGIN:VCALENDAR\r\n/)
      assert.match(file, /END:VEVENT\r\nEND:VCALENDAR\r\n$/)
      assert.match(file, /DTSTART:\d{8}T\d{6}Z\r\nDTEND:\d{8}T\d{6}Z/)
      assert(file.includes(s.name))
      for (const line of file.split('\r\n')) assert(Buffer.byteLength(line) <= 75)
    }
  }
})

import { useRef, useState, useEffect } from 'react'
import { ArrowUpRight, ArrowRight, Clock3, LockKeyhole, Printer } from 'lucide-react'
import {
  programs,
  business,
  suspendedDates,
  sessions,
  weekdays,
  type Session,
  type Program,
} from './data.ts'
import { time, details, wallTime, upcoming, centralDate } from './time.ts'
import { Photo } from './ui'

export type Filter = Session['program'] | 'all'
function Times({ id }: { id: Program }) {
  const grouped = new Map<string, Session[]>()
  for (const s of sessions.filter((s) => s.program === id)) {
    const key = details(s) + s.start
    grouped.set(key, [...(grouped.get(key) || []), s])
  }
  return (
    <ul className="times">
      {[...grouped.values()].map((group) => {
        const s = group[0]
        return (
          <li key={details(s) + s.start}>
            <strong>{details(s)}</strong>
            <span>
              {group.map((v) => weekdays[v.day - 1].slice(0, 3)).join(' / ')} &nbsp;·&nbsp;{' '}
              {time(s.start)}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
export function Programs({ choose }: { choose: (id: Filter) => void }) {
  const [index, set] = useState(0)
  const section = useRef<HTMLElement>(null)
  const [preload, setPreload] = useState(false)

  useEffect(() => {
    // Warm only the responsive variants for this screen as the visitor approaches.
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (connection?.saveData || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setPreload(true)
        observer.disconnect()
      },
      { rootMargin: '700px 0px' },
    )
    observer.observe(section.current!)
    return () => observer.disconnect()
  }, [])
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const select = (i: number) => {
    set(i)
    requestAnimationFrame(() => {
      const button = buttons.current[i]!
      button.focus({ preventScroll: true })
      if (matchMedia('(max-width: 780px)').matches) button.scrollIntoView({ block: 'start' })
    })
  }
  return (
    <section ref={section} className="dark pad" id="programs">
      <div className="wrap">
        <span className="eyebrow">Programs</span>
        <h2>
          Find your class<span>.</span>
        </h2>
        <div className="programs">
          {programs.map(({ id, title: label, photo, text }, i) => (
            <div key={id} className="entry">
              <button
                className="pick"
                ref={(el) => {
                  buttons.current[i] = el
                }}
                id={'choose-' + id}
                aria-expanded={index === i}
                aria-controls={'panel-' + id}
                onClick={() => select(i)}
                onKeyDown={(e) => {
                  const j = (
                    {
                      ArrowDown: (i + 1) % programs.length,
                      ArrowUp: (i + programs.length - 1) % programs.length,
                      Home: 0,
                      End: programs.length - 1,
                    } as Record<string, number>
                  )[e.key]
                  if (j !== undefined) {
                    e.preventDefault()
                    select(j)
                  }
                }}
              >
                <small>0{i + 1}</small>
                {label}
                <ArrowRight />
              </button>
              <div
                role="region"
                aria-labelledby={'choose-' + id}
                id={'panel-' + id}
                className="program-info"
                hidden={index !== i}
              >
                {(preload || index === i) && (
                  <div className="program-image" data-photo={photo}>
                    <Photo name={photo} eager={preload || index !== 0} background={index !== i} />
                  </div>
                )}
                {index === i && (
                  <>
                    <p>{text}</p>
                    {id !== 'private' && <Times id={id} />}
                    <div className="program-actions">
                      {id !== 'private' && (
                        <a className="link" href="#schedule" onClick={() => choose(id)}>
                          View Schedule <ArrowRight />
                        </a>
                      )}
                      <a className="link" href="#contact">
                        Ask about training <ArrowUpRight />
                      </a>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
const filters: [Filter, string][] = [
  ['all', 'All Classes'],
  ['kids', 'Kids'],
  ['mma', 'MMA & Kickboxing'],
  ['gi', 'Adult Gi'],
  ['nogi', 'Adult No-Gi'],
  ['wrestling', 'Wrestling'],
  ['competition', 'Competition'],
]

export function Schedule({
  filter,
  choose,
  now,
}: {
  filter: Filter
  choose: (v: Filter) => void
  now: Date
}) {
  const today = new Date(wallTime(now)).getUTCDay()
  const holiday = suspendedDates.includes(new Date(wallTime(now)).toISOString().slice(0, 10))
  const items = sessions.filter((s) => filter === 'all' || s.program === filter)
  const slots = [...new Set(items.map((s) => s.start))].sort()
  const days = weekdays.map((_, i) => i + 1).filter((d) => items.some((s) => s.day === d))
  const { session: next, start } = upcoming(now, items)[0]
  const preferred = next.day
  const [selectedDay, setDay] = useState(preferred)
  const day = days.includes(selectedDay) ? selectedDay : preferred
  useEffect(() => {
    setDay(preferred)
  }, [filter, preferred])
  return (
    <section id="schedule" className="pad">
      <div className="wrap">
        <div className="schedule-heading">
          <span className="eyebrow">Weekly schedule</span>
          <button className="link print-button" onClick={() => window.print()}>
            <Printer aria-hidden="true" /> Print schedule
          </button>
        </div>
        <div className="between">
          <h2>
            Training times<span>.</span>
          </h2>
          <span className="zone">
            <Clock3 /> Springtown, TX &nbsp; / &nbsp; Central Time
          </span>
        </div>
        <p className="notice">
          {holiday && 'Holiday break today. '}
          <a href={business.facebook} target="_blank" rel="noreferrer">
            Check the academy’s latest schedule
          </a>{' '}
          before visiting.
        </p>
        <div role="group" aria-label="Filter schedule" className="filters">
          {filters.map(([id, name]) => (
            <button
              key={id}
              aria-pressed={filter === id}
              onClick={() => {
                choose(id)
                if (id === filter) setDay(preferred)
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="timetable">
          <div className="day-select" role="group" aria-label="Choose training day">
            {weekdays.map((d, i) => (
              <button
                key={d}
                disabled={!days.includes(i + 1)}
                aria-pressed={day === i + 1}
                onClick={() => setDay(i + 1)}
              >
                {d.slice(0, 3)}
                <span className="sr">{d.slice(3)}</span>
                {today === i + 1 && <em />}
              </button>
            ))}
          </div>
          <div className="week" key={filter} aria-live="polite">
            {weekdays.map((d, i) => (
              <div
                key={d}
                style={{ gridRow: `span ${slots.length + 1}` }}
                className={
                  'day' + (day === i + 1 ? ' visible' : '') + (today === i + 1 ? ' today' : '')
                }
              >
                <h3>
                  {d}
                  {today === i + 1 && (
                    <small>
                      {holiday ? 'Break' : 'Today'} · {centralDate(now)}
                    </small>
                  )}
                </h3>
                {items
                  .filter((s) => s.day === i + 1)
                  .map((s) => (
                    <div
                      key={s.start}
                      style={{ gridRow: slots.indexOf(s.start) + 2 }}
                      data-later={s.start !== slots[0] || undefined}
                      className={'class' + (s === next ? ' upcoming' : '')}
                    >
                      <time className="class-time" dateTime={s.start}>
                        {time(s.start)}
                      </time>
                      <strong>{s.name}</strong>
                      <span className="details">
                        {details(s)}
                        {s === next && <b>Next · {centralDate(start)}</b>}
                      </span>
                    </div>
                  ))}
                {!days.includes(i + 1) && <div className="empty">—</div>}
              </div>
            ))}
          </div>
        </div>
        <div className="notes">
          <span>
            <LockKeyhole /> Private training by arrangement only.
          </span>
        </div>
        <p className="confirm">
          Schedules can change. <a href={'tel:' + business.tel}>Call the academy</a> to confirm
          before your first visit.
        </p>
      </div>
    </section>
  )
}

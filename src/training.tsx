import { useRef, useState, useEffect } from 'react'
import {
  ArrowUpRight,
  ArrowRight,
  CalendarPlus,
  Clock3,
  LockKeyhole,
  Phone,
  X,
  Download,
} from 'lucide-react'
import {
  programs,
  business,
  suspendedDates,
  sessions,
  weekdays,
  type Session,
  type Program,
} from './data.ts'
import {
  time,
  range,
  wallTime,
  upcoming,
  calendar,
  centralDate,
  occurrence,
  nextPublic,
} from './time.ts'
import { Photo } from './ui'

export type Filter = Program | 'all'
function Times({ id }: { id: Program }) {
  const grouped = new Map<string, Session[]>()
  for (const s of sessions.filter((s) => s.program === id)) {
    const key = s.name + s.start + s.end
    grouped.set(key, [...(grouped.get(key) || []), s])
  }
  return (
    <ul className="times">
      {[...grouped.values()].map((group) => {
        const s = group[0]
        return (
          <li key={s.name + s.start}>
            {(s.ages || id === 'private') && (
              <strong>
                {s.name}
                {s.ages ? ' · Ages ' + s.ages : ''}
              </strong>
            )}
            <span>
              {group.map((v) => weekdays[v.day - 1].slice(0, 3)).join(' / ')} &nbsp;·&nbsp;{' '}
              {range(s)}
              {group.every((v) => v.style === s.style) ? ' · ' + s.style : ''}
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
                    <Times id={id} />
                    <div className="program-actions">
                      <a className="link" href="#schedule" onClick={() => choose(id)}>
                        View Schedule <ArrowRight />
                      </a>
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
  ['teen', 'Teenish'],
  ['gi', 'Adult Gi'],
  ['nogi', 'Adult No-Gi'],
  ['women', 'Women’s Only'],
  ['fundamentals', 'Fundamentals'],
  ['private', 'Private'],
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
  const next = nextPublic(now).session
  const today = new Date(wallTime(now)).getUTCDay()
  const holiday = suspendedDates.includes(new Date(wallTime(now)).toISOString().slice(0, 10))
  const items = sessions.filter((s) => filter === 'all' || s.program === filter)
  const days = weekdays.map((_, i) => i + 1).filter((d) => items.some((s) => s.day === d))
  const preferred = filter === 'all' ? next.day : upcoming(now, items)[0].session.day
  const [day, setDay] = useState(preferred)
  useEffect(() => {
    setDay(preferred)
  }, [filter, preferred])
  const [selected, setSelected] = useState<Session>()
  const dialog = useRef<HTMLDialogElement>(null)
  const current = selected && occurrence(selected, now)
  const show = (s: Session) => {
    setSelected(s)
    dialog.current?.showModal()
  }
  return (
    <section id="schedule" className="pad">
      <div className="wrap">
        <span className="eyebrow">Weekly schedule</span>
        <div className="between">
          <h2>
            Training times<span>.</span>
          </h2>
          <span className="zone">
            <Clock3 /> Springtown, TX &nbsp; / &nbsp; Central Time
          </span>
        </div>
        <p className="notice">
          {holiday && 'Holiday break today. '}This sample schedule is part of an unofficial website concept.{' '}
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
                if (id === 'all') setDay(next.day)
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
                    <button
                      key={s.start}
                      className={'class' + (s === next ? ' upcoming' : '')}
                      onClick={() => show(s)}
                    >
                      <span className="sr">
                        {s.program === 'private' ? 'Private details for ' : 'Add to calendar, '}
                        {d}{' '}
                      </span>
                      <span className="class-time">{range(s)}</span>
                      <strong>{s.name}</strong>
                      <span className="details">
                        {s.style}
                        {s.ages ? ' · Ages ' + s.ages : ''}
                        {s === next && <b>Next</b>}
                      </span>
                      {s.program === 'private' ? <LockKeyhole /> : <CalendarPlus />}
                    </button>
                  ))}
                {!days.includes(i + 1) && <div className="empty">—</div>}
              </div>
            ))}
          </div>
        </div>
        <div className="notes">
          <span>
            <CalendarPlus /> Select a class to add its next session to your calendar.
          </span>
          <span>
            <LockKeyhole /> Private sessions by arrangement only.
          </span>
        </div>
        <p className="confirm">
          Schedules can change. <a href={'tel:' + business.tel}>Call the academy</a> to confirm
          before your first visit.
        </p>
        <dialog ref={dialog} aria-label="Session details" className="session-dialog">
          <button className="x" aria-label="Close session" onClick={() => dialog.current?.close()}>
            <X />
          </button>
          {selected && current && (
            <>
              <span className="eyebrow">
                {selected.program === 'private' ? 'By arrangement' : 'Next session'}
              </span>
              <h3>
                {selected.name} {selected.ages && <small>Ages {selected.ages}</small>}
              </h3>
              <p>
                {weekdays[selected.day - 1]}
                {selected.program !== 'private' ? ', ' + centralDate(current.start) : ''} ·{' '}
                {selected.style}
                <br />
                {time(selected.start, false)}–{time(selected.end)} Central Time
              </p>
              {selected.program === 'private' ? (
                <>
                  <p>Contact the academy to arrange private instruction.</p>
                  <a className="btn" href={'tel:' + business.tel}>
                    <Phone />
                    {business.phone}
                  </a>
                </>
              ) : (
                <>
                  <p>
                    This saves one class to your calendar. Call to confirm availability before
                    visiting.
                  </p>
                  <a
                    className="btn"
                    href={
                      'data:text/calendar;charset=utf-8,' +
                      encodeURIComponent(calendar(current, now))
                    }
                    download={'spartan-' + selected.program + '.ics'}
                  >
                    <Download />
                    Add to Calendar
                  </a>
                </>
              )}
            </>
          )}
        </dialog>
      </div>
    </section>
  )
}

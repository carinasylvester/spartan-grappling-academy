import { business, sessions, weekdays } from './data.ts'
import { time } from './time.ts'
import mark from './mark-ink.svg?inline'
import './print.css'

// All classes belong on the handout, regardless of the active filter or day on screen.
const slots = [...new Set(sessions.map((session) => session.start))].sort()

export function PrintSchedule() {
  return (
    <section className="print-sheet" aria-label="Weekly training schedule">
      <div className="sheet-top">
        <div className="sheet-brand">
          <img src={mark} alt="" />
          <div>
            Spartan<small>Grappling Academy</small>
          </div>
        </div>
        <div className="sheet-place">
          {business.city}, {business.state}
        </div>
      </div>
      <h2>
        Weekly schedule<span>.</span>
      </h2>
      <table aria-label="Weekly class start times in Central Time">
        <thead>
          <tr>
            <th scope="col">Central time</th>
            {slots.map((slot) => (
              <th key={slot} scope="col">
                {time(slot)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weekdays.map((day, i) => (
            <tr key={day}>
              <th scope="row">{day}</th>
              {slots.map((slot) => {
                const session = sessions.find((s) => s.day === i + 1 && s.start === slot)
                return (
                  <td key={slot}>
                    {session ? (
                      <>
                        <strong>{session.name}</strong>
                        {session.style && <b>{session.style}</b>}
                        {session.audience}
                      </>
                    ) : (
                      <span aria-label="No class">—</span>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="sheet-contact">
        <div>
          {business.street} · {business.city}, {business.state} {business.zip}
        </div>
        <strong>{business.phone}</strong>
      </div>
    </section>
  )
}

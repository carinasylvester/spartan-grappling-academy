import { useState, useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const ranks = [
  [
    'White',
    'The first escape',
    'Every time you roll with the same black belt, you get stuck under side control. Tonight, you slip a knee inside and get your guard back. You replay those three seconds the whole drive home.',
  ],
  [
    'Blue',
    'Word gets around',
    'You overhear a teammate warn someone about your scissor sweep. You didn’t know you had a reputation. Now you’ve got a whole room full of people helping you sharpen it.',
  ],
  [
    'Purple',
    'Right on cue',
    'You go for the sweep. Your partner plants a hand on the mat to stay upright. A year ago, that would’ve stopped you. Tonight, it’s exactly how you set up the triangle.',
  ],
  [
    'Brown',
    'Two grips earlier',
    'A teammate asks how you passed their guard. You reset with your knee halfway across their thigh, then stop. “Hang on. Go back two grips.”',
  ],
  [
    'Black',
    'The other side of the round',
    'That white belt who just escaped your side control? You taught them how to do it. And for the record, you were trying to hold them there.',
  ],
]
export function BeltJourney() {
  const [rank, setRank] = useState(0)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const point = useRef(0)
  const turn = (direction: number) => setRank((rank + direction + ranks.length) % ranks.length)
  return (
    <section className="dark pad" id="belts">
      <div className="wrap">
        <span className="eyebrow">The belt system</span>
        <h2>
          Earned, one roll at a time<span>.</span>
        </h2>
        <div
          className="journey"
          onTouchStart={(e) => (point.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - point.current
            if (Math.abs(dx) > 55) turn(dx < 0 ? 1 : -1)
          }}
        >
          <div className="belts" role="group" aria-label="Adult belt progression">
            {ranks.map(([name], i) => (
              <button
                key={name}
                className={name}
                aria-label={name + ' belt'}
                aria-pressed={i === rank}
                ref={(el) => {
                  buttons.current[i] = el
                }}
                onClick={() => setRank(i)}
                onKeyDown={(e) => {
                  const j = (
                    {
                      ArrowLeft: (i + 4) % 5,
                      ArrowUp: (i + 4) % 5,
                      ArrowDown: (i + 1) % 5,
                      ArrowRight: (i + 1) % 5,
                    } as Record<string, number>
                  )[e.key]
                  if (j !== undefined) {
                    e.preventDefault()
                    setRank(j)
                    buttons.current[j]?.focus({ preventScroll: true })
                  }
                }}
              >
                <span className="fabric">
                  <i />
                </span>
              </button>
            ))}
          </div>
          <div className="rank-info">
            <div className="between">
              <span className="micro">Adult progression &nbsp; / &nbsp; 0{rank + 1} of 05</span>
              <div className="gallery">
                <button aria-label="Previous belt" onClick={() => turn(-1)}>
                  <ArrowLeft />
                </button>
                <button aria-label="Next belt" onClick={() => turn(1)}>
                  <ArrowRight />
                </button>
              </div>
            </div>
            <div aria-live="polite" key={rank} className="reflection">
              <h3>{ranks[rank][0]} belt</h3>
              <h4>{ranks[rank][1]}</h4>
              <p>{ranks[rank][2]}</p>
            </div>
            <p className="fine">
              These are the adult ranks through black belt. Kids follow a different belt system.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

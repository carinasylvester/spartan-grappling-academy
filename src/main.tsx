import { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Copy,
  Check,
  Phone,
  Plus,
  Navigation,
} from 'lucide-react'
import { MapArtwork } from './MapArtwork'
import { Crew } from './community'
import { Header, Brand, nav, Photo, Patch, Social, Hero } from './ui'
import { Programs, Schedule, type Filter } from './training'
import { BeltJourney } from './BeltJourney'
import { business, locality, address, sessions } from './data.ts'
import { wallTime } from './time.ts'
import './style.css'

function Academy() {
  return (
    <section id="academy" className="pad">
      <div className="wrap academy">
        <div className="collage">
          <div className="room-image">
            <Photo name="room" />
          </div>
          <div className="grip-image">
            <Photo name="grip" />
          </div>
          <Patch />
        </div>
        <div className="story">
          <span className="eyebrow">The Academy</span>
          <h2>
            Everyone starts
            <br />
            somewhere<span>.</span>
          </h2>
          <p>
            Maybe it’s your four-year-old’s first time on the mat. Maybe it’s yours. At Spartan
            Grappling Academy in Springtown, we all learn the same way, with a partner.
          </p>
          <p>
            In Brazilian Jiu-Jitsu, a small change in how you hold a sleeve or move your hips can
            turn a tough spot into an escape. You try it, switch places and give your partner the
            chance to figure it out, too.
          </p>
          <a className="link" href="#programs">
            Explore programs <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  )
}
const children = sessions.filter((s) => s.day === 1 && s.program === 'kids')
const faq = [
  [
    'Do I need any martial arts experience?',
    'You can start from scratch. Tell us a little about yourself when you call and we’ll help you pick a class to try first.',
  ],
  [
    'Do I need to be in shape first?',
    'There’s no need to hit a fitness goal before asking about training. Start at a pace you can manage and talk to your instructor about any limitations.',
  ],
  [
    'What’s the difference between Gi and No-Gi?',
    'In Gi, you can grip the cotton jacket and pants. In No-Gi, you typically wear a rash guard and shorts and use grips on the body instead of the clothing.',
  ],
  [
    'What should I wear to my first class?',
    'Fitted athletic clothing without zippers or hard fasteners is a common choice for No-Gi. Call ahead to check what to bring for your specific session, especially if you need a Gi.',
  ],
  [
    'What age can children start?',
    children.map((s) => s.name + ' is for ages ' + s.ages + '.').join(' ') +
      ' If your child is six, ask us which group would suit them best.',
  ],
  [
    'Are there classes specifically for women?',
    'Yes. The Women’s Only program offers both Gi and No-Gi training. You can filter the schedule to see those sessions together.',
  ],
  [
    'Can I arrange private instruction?',
    'Yes. Contact the academy about individual lessons, kids’ private classes, MMA private instruction or workshops. Please arrange these sessions in advance.',
  ],
  [
    'How much does membership cost?',
    'Call the academy for current rates and membership options. Let us know who wants to train and how often you plan to come.',
  ],
]
function FirstClass() {
  const [active, set] = useState(-1)
  return (
    <section className="pad" id="faq">
      <div className="wrap first">
        <div>
          <span className="eyebrow">Getting started</span>
          <h2>
            Your first day
            <br />
            on the mat<span>.</span>
          </h2>
          <ol>
            <li>
              <a href="#programs">
                Find the right class <ArrowUpRight />
              </a>
            </li>
            <li>
              <a href="#contact">
                Contact the academy <ArrowUpRight />
              </a>
            </li>
            <li>Step onto the red mat.</li>
          </ol>
          <div className="still">
            <Photo name="belt" />
          </div>
        </div>
        <div className="faq">
          <h3>Frequently asked questions</h3>
          {faq.map(([question, answer], i) => (
            <div key={question}>
              <h4>
                <button
                  aria-expanded={active === i}
                  aria-controls={'answer' + i}
                  onClick={() => set(active === i ? -1 : i)}
                >
                  {question} <Plus />
                </button>
              </h4>
              <div id={'answer' + i} className="answer" aria-hidden={active !== i}>
                <div>
                  <p>{answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
const maps = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(address)
function Contact() {
  const [status, setStatus] = useState('')
  const location = useRef<HTMLSpanElement>(null)
  async function copy() {
    try {
      await navigator.clipboard.writeText(address)
      setStatus('Copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(location.current!)
      window.getSelection()?.removeAllRanges()
      window.getSelection()?.addRange(range)
      setStatus(document.execCommand('copy') ? 'Copied' : 'Select and copy address')
    }
    setTimeout(() => setStatus(''), 3500)
  }
  return (
    <section id="contact" className="dark">
      <div className="wrap visit">
        <div className="visit-text">
          <span className="eyebrow">Visit the academy</span>
          <h2>
            See you in
            <br />
            Springtown<span>.</span>
          </h2>
          <p>
            Give us a call. We’ll help you choose a class and answer your questions before you step
            on the mat.
          </p>
          <div className="address">
            <span ref={location}>
              {business.street}
              <br />
              {locality}
            </span>
            <button aria-label={status || 'Copy address'} onClick={copy}>
              {status === 'Copied' ? <Check /> : <Copy />}
              <small aria-live="polite">{status}</small>
            </button>
          </div>
          <div className="actions">
            <a className="btn" href={'tel:' + business.tel}>
              <Phone />
              {business.phone}
            </a>
            <a className="btn outline" href={maps} target="_blank" rel="noreferrer">
              <Navigation /> Directions
            </a>
          </div>
          <Social />
        </div>
        <div className="map">
          <a
            href={maps}
            target="_blank"
            rel="noreferrer"
            aria-label="Get directions on Google Maps"
          >
            <MapArtwork />
            <span className="map-open">
              Google Maps <ArrowUpRight />
            </span>
          </a>
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noreferrer"
            className="credit"
          >
            © OpenStreetMap contributors
          </a>
        </div>
      </div>
    </section>
  )
}
function Footer({ now }: { now: Date }) {
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="footer-row">
          <Brand />
          <nav aria-label="Footer">
            {nav.map(([id, label]) => (
              <a key={id} href={'#' + id}>
                {label}
              </a>
            ))}
          </nav>
          <Social />
        </div>
        <div className="footer-base">
          <span>
            Independent website concept · {new Date(wallTime(now)).getUTCFullYear()}
          </span>
          <a href={maps} target="_blank" rel="noreferrer">
            {address}
          </a>
          <a href={'tel:' + business.tel}>{business.phone}</a>
          <a className="back" href="#top">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
      <div className="stitch" />
    </footer>
  )
}
function App() {
  const [now, update] = useState(() => new Date())
  const [filter, choose] = useState<Filter>('all')
  const [version, bump] = useState(0)
  useEffect(() => {
    const tick = () => update(new Date())
    const timer = setInterval(tick, 10000)
    document.addEventListener('visibilitychange', tick)
    if (location.hash)
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }),
      )
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [])
  function select(v: Filter) {
    choose(v)
    bump((n) => n + 1)
  }
  return (
    <>
      <Header />
      <main id="main">
        <Hero now={now} reset={() => select('all')} />
        <Academy />
        <Programs choose={select} />
        <Schedule key={version} now={now} filter={filter} choose={choose} />
        <BeltJourney />
        <Crew />
        <FirstClass />
        <Contact />
      </main>
      <Footer now={now} />
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)

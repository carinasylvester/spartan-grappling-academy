import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  CalendarDays,
  Menu,
  X,
  Instagram,
  Facebook,
} from 'lucide-react'
import { business, weekdays } from './data.ts'
import { nextPublic, time } from './time.ts'

export const nav = [
  ['academy', 'The Academy'],
  ['programs', 'Programs'],
  ['schedule', 'Schedule'],
  ['belts', 'Belt System'],
  ['faq', 'FAQ'],
  ['contact', 'Contact'],
]
export function Brand() {
  return (
    <a className="brand" href="#top">
      <img src="./mark.svg" width="58" height="52" alt="" />
      <span>
        Spartan <small>Grappling Academy</small>
      </span>
    </a>
  )
}
export function Social() {
  return (
    <div className="social">
      <a href={business.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
        <Instagram />
      </a>
      <a href={business.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
        <Facebook />
      </a>
    </div>
  )
}
export function Header() {
  const [compact, setCompact] = useState(false)
  const [active, setActive] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const sections = nav.map(([id]) => document.getElementById(id)!)
    function update() {
      setCompact(scrollY > 32)
      const index = sections.findLastIndex(
        (el) => el.getBoundingClientRect().top < innerHeight * 0.34,
      )
      setActive(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 3
          ? 'contact'
          : sections[index]?.id || '',
      )
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const desktop = matchMedia('(min-width: 981px)')
    const close = () => dialog.current?.close()
    desktop.addEventListener('change', close)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
      desktop.removeEventListener('change', close)
    }
  }, [])
  const links = nav.map(([id, label]) => (
    <a key={id} aria-current={active === id ? 'location' : undefined} href={'#' + id}>
      {label}
    </a>
  ))
  return (
    <>
      <a className="skip" href="#main">
        Skip navigation
      </a>
      <header className={compact ? 'compact' : ''}>
        <div className="bar wrap">
          <Brand />
          <nav aria-label="Primary">{links}</nav>
          <a href="#faq" className="btn start">
            Start Training <ArrowUpRight />
          </a>
          <button
            className="toggle"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            <Menu />
          </button>
        </div>
      </header>
      <dialog
        ref={dialog}
        aria-label="Site navigation"
        className="drawer"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) dialog.current?.close()
        }}
      >
        <div className="wrap">
          <div className="bar">
            <Brand />
            <button
              aria-label="Close menu"
              className="toggle"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <nav aria-label="Mobile">{links}</nav>
          <a href="#faq" className="btn">
            Start Training <ArrowUpRight />
          </a>
          <Social />
        </div>
      </dialog>
    </>
  )
}
const alts: Record<string, string> = {
  hero: 'A grappler in a black Gi works a lapel grip on a partner in white on the red mat.',
  kids: 'Two young students in blue and white Gis listening to their instructor.',
  youth: 'Two teenage training partners bump fists on the mat.',
  women: 'Two women drilling collar and sleeve grips.',
  nogi: 'No-Gi partners in wrestling stances preparing to engage.',
  room: 'Students in white, blue and black Gis watching a demonstration from the red mat.',
  'white-belt': 'A white belt tied over a black Jiu-Jitsu gi.',
  belt: 'A worn black belt with a red rank bar resting on a folded Gi.',
  group:
    'Spartan Grappling Academy students and instructors throwing their belts into the air in Springtown.',
}
export function Photo({
  name,
  hero = false,
  eager = false,
  background = false,
}: {
  name: string
  hero?: boolean
  eager?: boolean
  background?: boolean
}) {
  const path = './photos/' + name
  return (
    <img
      src={path + '.webp'}
      className={'photo ' + name}
      srcSet={
        name === 'hero'
          ? undefined
          : path +
            '-sm.webp 800w, ' +
            path +
            '.webp ' +
            (name === 'group' ? 2048 : name === 'room' ? 1672 : 1536) +
            'w'
      }
      sizes={hero || name === 'group' ? '100vw' : '(max-width:780px) 100vw, 52vw'}
      loading={hero || eager ? 'eager' : 'lazy'}
      fetchPriority={hero ? 'high' : background ? 'low' : 'auto'}
      onLoad={background ? (e) => void e.currentTarget.decode().catch(() => {}) : undefined}
      decoding="async"
      alt={alts[name]}
    />
  )
}
export function Hero({ now, reset }: { now: Date; reset: () => void }) {
  const [slide, change] = useState(0)
  const photos = ['hero', 'women', 'nogi']
  const [loaded, setLoaded] = useState([0])
  function show(n: number) {
    if (!loaded.includes(n)) setLoaded([...loaded, n])
    change(n)
  }
  const { session: s } = nextPublic(now)
  return (
    <section id="top" aria-labelledby="heading">
      {loaded.map((n) => (
        <div aria-hidden={slide !== n} key={n} className={'hero-frame frame' + n}>
          <Photo name={photos[n]} hero />
        </div>
      ))}
      <div className="wrap hero-content">
        <div className="intro">
          <span className="eyebrow">Springtown, Texas</span>
          <h1 id="heading">
            Your Place
            <br />
            On the Mat<span>.</span>
          </h1>
          <p>
            Brazilian Jiu-Jitsu for kids and adults
            <br className="wide" /> in Springtown, Texas.
          </p>
          <div className="actions">
            <a className="btn" href="#programs">
              Find Your Class <ArrowRight />
            </a>
            <a className="btn outline" href="#schedule" onClick={reset}>
              <CalendarDays />
              View Schedule
            </a>
          </div>
        </div>
        <div className="hero-foot">
          <a className="next" href="#schedule" onClick={reset}>
            <span className="live">Next on the mat</span>
            <span className="session">
              {s.style ? 'Kids ' + s.style : s.name}
              <i />
              {weekdays[s.day - 1]}
              <i />
              {time(s.start)}
            </span>
            <ArrowUpRight />
          </a>
          <div className="gallery" role="group" aria-label="Training photographs">
            <span aria-live="polite" className="counter">
              0{slide + 1}
              <b>
                <i style={{ transform: 'translateX(' + slide * 100 + '%)' }} />
              </b>
              <em>03</em>
            </span>
            <button aria-label="Previous photograph" onClick={() => show((slide + 2) % 3)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next photograph" onClick={() => show((slide + 1) % 3)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
export function Patch() {
  return (
    <svg viewBox="0 0 120 120" className="patch" aria-hidden="true">
      <defs>
        <path id="arc" d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
      </defs>
      <circle cx="60" cy="60" r="59" fill="#191919" />
      <circle cx="60" cy="60" r="55" fill="none" stroke="#b5a99b" strokeDasharray="2 2" />
      <circle cx="60" cy="60" r="35" fill="none" stroke="#878480" />
      <text fill="#f1ebe1" fontSize="10" letterSpacing="1.35">
        <textPath href="#arc" textLength="262">
          SPARTAN GRAPPLING ACADEMY • SPRINGTOWN TX •{' '}
        </textPath>
      </text>
      <image href="./mark.svg" width="53" height="48" x="33.5" y="41" />
    </svg>
  )
}

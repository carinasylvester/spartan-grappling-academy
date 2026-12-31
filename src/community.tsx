import { Social, Photo } from './ui'
export function Crew() {
  return (
    <section id="community" className="community pad">
      <div className="wrap">
        <span className="eyebrow">Our community</span>
        <div className="between">
          <h2>
            Better together<span>.</span>
          </h2>
          <Social />
        </div>
        <figure>
          <div className="group-frame">
            <Photo name="group" />
          </div>
          <figcaption>
            <span>Belts up at Spartan Grappling Academy</span>
            <span>Springtown, TX</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

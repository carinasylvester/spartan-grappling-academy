// Matches the geographic viewBox of public/springtown.svg. The academy is at (550,390).
export function MapArtwork() {
  return (
    <>
      <div className="map-art" aria-hidden="true">
        <img loading="lazy" alt="" src="./springtown.svg" />
        <svg className="map-type" viewBox="0 0 1100 780" preserveAspectRatio="xMidYMid slice">
          <g className="street-names">
            <text transform="translate(354 258)">Goshen Rd</text>
            <text transform="translate(756 531) rotate(-57)">S Main St</text>
            <text className="destination" transform="translate(648 446)">
              J E Woody Rd
            </text>
            <text className="town" x="591" y="112">
              Springtown
            </text>
          </g>
          <g className="road-number" transform="translate(378 145)">
            <rect x="-34" y="-22" width="68" height="44" rx="6" />
            <text y="11">199</text>
          </g>
          <g className="road-number" transform="translate(653 625)">
            <rect x="-28" y="-22" width="56" height="44" rx="6" />
            <text y="11">51</text>
          </g>
          <circle cx="791" cy="401" r="9" fill="#faf6ee" stroke="#ce2629" strokeWidth="5" />
        </svg>
      </div>
      <span className="map-marker" aria-hidden="true">
        <svg viewBox="0 0 64 79">
          <path
            fill="#d2282b"
            stroke="#fa534e"
            strokeWidth="1.3"
            d="M32 77C27 70 2 50 2 31a30 30 0 0 1 60 0C62 50 37 70 32 77Z"
          />
          <g transform="translate(12 16) scale(.43)" fill="#fffaf1">
            <path d="M0 2h50L39 21l-4-7H20l15 26h22L42 66l-7-12 3-5h-9Z" />
            <path d="M55 2h39L83 21H70l5-8H49Z" />
            <path d="M39 25h42L48 83l-7-11 21-36H33Z" />
          </g>
        </svg>
      </span>
      <span className="north" aria-hidden="true">
        N
        <svg viewBox="0 0 20 26">
          <path fill="currentColor" d="M10 0 1 25l9-6z" />
          <path fill="#908f8b" d="M10 0 19 25l-9-6z" />
        </svg>
      </span>
    </>
  )
}

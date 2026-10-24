import { TEAM } from '../../data/team.ts'

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function Tile({ name, variant }: { name: string; variant: number }) {
  return (
    <svg className={`tile tile-${variant}`} viewBox="0 0 400 400" aria-hidden="true">
      <rect className="tile-bg" width="400" height="400" />
      <circle className="tile-sun" cx="270" cy="150" r="56" />
      <text className="tile-initials" x="270" y="150" textAnchor="middle" dominantBaseline="central">
        {initials(name)}
      </text>
      <path className="tile-hill" d="M0 320 L90 250 L170 305 L260 235 L400 320 V400 H0Z" />
      <path className="tile-ground" d="M0 360 C120 335 260 370 400 345 V400 H0Z" />
    </svg>
  )
}

export default function About() {
  return (
    <section id="about">
      <div className="band statement">
        <div>
          <p className="eyebrow">About</p>
          <h2>Everyone has a story.</h2>
        </div>
        <p className="lead">
          Sonderly bridges the gap between cultures through stories. Drift into someone else's galaxy and experience their memories. Record your own and watch each story grow into a star that shines brighter the more you share.
        </p>
      </div>

      <div className="band team">
        <h2>Meet the team</h2>
        <ul className="team-grid">
          {TEAM.map((member, i) => (
            <li key={member.name} className="team-card">
              {member.photo ? (
                <img src={member.photo} alt={member.name} className="tile" />
              ) : (
                <Tile name={member.name} variant={i % 4} />
              )}
              <h3>{member.name}</h3>
              <span>{member.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

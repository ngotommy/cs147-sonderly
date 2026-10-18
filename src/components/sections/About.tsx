import { TEAM } from '../../data/team.ts'

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

// Placeholder tile for members without a photo: a mini landscape with their
// initials in the sun. Colors cycle through the .tile-N variants in CSS.
function Tile({ name, variant }: { name: string; variant: number }) {
  return (
    <svg className={`tile tile-${variant}`} viewBox="0 0 400 260" aria-hidden="true">
      <rect className="tile-bg" width="400" height="260" />
      <circle className="tile-sun" cx="290" cy="95" r="48" />
      <text className="tile-initials" x="290" y="95" textAnchor="middle" dominantBaseline="central">
        {initials(name)}
      </text>
      <path className="tile-hill" d="M0 200 L90 140 L170 190 L260 130 L400 205 V260 H0Z" />
      <path className="tile-ground" d="M0 235 C120 215 260 245 400 225 V260 H0Z" />
    </svg>
  )
}

export default function About() {
  return (
    <section id="about">
      <div className="band statement">
        <div>
          <p className="eyebrow">About</p>
          <h2>Everyone you pass has a story.</h2>
        </div>
        <p className="lead">
          [Describe the problem space, your users, and the vision behind Sonderly.]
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

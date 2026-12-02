import { TEAM } from '../../data/team.ts'
import StarIcon from '../StarIcon.tsx'

// Where each sparkle flies to on hover (px from the photo's centre), how big
// it is, and when it leaves, so the burst doesn't look mechanical.
const SPARKLES = [
  { x: -84, y: -44, size: 12, delay: 0 },
  { x: -20, y: -86, size: 10, delay: 150 },
  { x: 46, y: -74, size: 14, delay: 80 },
  { x: 88, y: 20, size: 10, delay: 220 },
  { x: -72, y: 46, size: 9, delay: 300 },
]

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function Team() {
  return (
    <section id="team" className="band team" data-scene="team">
      <h2 data-reveal>Meet the team</h2>
      <ul className="team-grid">
        {TEAM.map((member, i) => (
          <li
            key={member.name}
            className="card team-card"
            data-reveal
            style={{ '--reveal-delay': `${i * 100}ms` } as React.CSSProperties}
          >
            <div className="avatar-wrap">
              <span className="sparkles" aria-hidden="true">
                {SPARKLES.map((p, j) => (
                  <span
                    key={j}
                    className="sparkle"
                    style={
                      {
                        '--x': `${p.x}px`,
                        '--y': `${p.y}px`,
                        '--size': `${p.size}px`,
                        '--delay': `${p.delay}ms`,
                      } as React.CSSProperties
                    }
                  >
                    <StarIcon />
                  </span>
                ))}
              </span>
              {member.photo ? (
                <img src={member.photo} alt="" className="avatar" />
              ) : (
                <span className="avatar avatar-initials" aria-hidden="true">
                  {initials(member.name)}
                </span>
              )}
            </div>
            <h3>{member.name}</h3>
            <p className="caption">{member.role}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

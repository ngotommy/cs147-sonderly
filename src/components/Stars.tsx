// Sparse starfield for the night-sky bands. Positions are percentages so the
// stars spread with the band without stretching; a fixed seed keeps the layout
// identical between renders.

function random(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

const rand = random(147)

const STARS = Array.from({ length: 36 }, () => ({
  x: rand() * 100,
  y: rand() * 70,
  r: rand() < 0.15 ? 1.6 : 0.6 + rand() * 0.6,
  delay: rand() * 6,
}))

export default function Stars() {
  return (
    <svg className="stars" aria-hidden="true">
      {STARS.map((s, i) => (
        <circle
          key={i}
          cx={`${s.x}%`}
          cy={`${s.y}%`}
          r={s.r}
          className={i % 3 === 0 ? 'twinkle' : undefined}
          style={{ animationDelay: `${s.delay}s` }}
        />
      ))}
    </svg>
  )
}

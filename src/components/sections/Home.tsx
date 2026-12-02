import { Play } from 'lucide-react'
import logo from '../../assets/sonderly-logo.png'
import StarIcon from '../StarIcon.tsx'
import { useOpenStory } from '../Story.tsx'

// A little sky of stories beside the hero text, like your sky in the app:
// stories on the same topic are joined into a constellation that draws in.
// Positions are percentages of the sky box.
const MAIN = { x: 52, y: 46 }
const SMALL = [
  { x: 16, y: 20, label: 'Food · Oct 2', phase: 1 },
  { x: 24, y: 78, label: 'Food · Oct 28', phase: 2 },
  { x: 86, y: 16, label: 'Music · Nov 3', phase: 2 },
  { x: 82, y: 72, label: 'Music · Nov 9', phase: 0 },
]
const LINES = [
  [SMALL[0], MAIN],
  [MAIN, SMALL[1]],
  [SMALL[2], SMALL[3]],
]

function HeroSky() {
  const openStory = useOpenStory()

  return (
    <div className="hero-sky">
      <svg className="constellation-lines" aria-hidden="true">
        {LINES.map(([a, b], i) => (
          <line
            key={i}
            x1={`${a.x}%`}
            y1={`${a.y}%`}
            x2={`${b.x}%`}
            y2={`${b.y}%`}
            pathLength={1}
            style={{ animationDelay: `${0.5 + i * 0.3}s` }}
          />
        ))}
      </svg>

      {SMALL.map((s) => (
        <div key={s.label} className="sky-story" style={{ left: `${s.x}%`, top: `${s.y}%` }} aria-hidden="true">
          <StarIcon glow className={`breathe breathe-${s.phase}`} />
          <span className="star-label">{s.label}</span>
        </div>
      ))}

      <button
        type="button"
        className="sky-story main"
        style={{ left: `${MAIN.x}%`, top: `${MAIN.y}%` }}
        onClick={openStory}
        aria-label="Open an example story about food"
      >
        <StarIcon glow className="breathe breathe-0" />
        <span className="star-label">Food · Tap to listen</span>
      </button>
    </div>
  )
}

export default function Home() {
  const openStory = useOpenStory()

  return (
    <section id="home" className="band hero" data-scene="home">
      <div className="hero-text">
        <img src={logo} alt="" className="hero-logo" />
        <p className="caption">CS147 · Stanford</p>
        <h1>Sonderly</h1>
        <p className="hero-tagline">Wander into other people’s stories.</p>
        <div className="actions">
          <button type="button" className="button button-blush" onClick={openStory}>
            <Play size={18} fill="currentColor" /> Hear a story
          </button>
          <a href="#about" className="button button-card">
            How it works
          </a>
        </div>
      </div>
      <HeroSky />
    </section>
  )
}

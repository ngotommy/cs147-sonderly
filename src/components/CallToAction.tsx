import { ArrowUp, Play } from 'lucide-react'
import StarIcon from './StarIcon.tsx'
import { useOpenStory } from './Story.tsx'

export default function CallToAction() {
  const openStory = useOpenStory()

  return (
    <section className="band cta" data-scene="cta">
      <StarIcon glow className="cta-star breathe breathe-2" />
      <h2 data-reveal>Notice the stories around you.</h2>
      <p className="lead muted" data-reveal style={{ '--reveal-delay': '120ms' } as React.CSSProperties}>
        Everyone has one. Start by listening.
      </p>
      <div className="actions" data-reveal style={{ '--reveal-delay': '240ms' } as React.CSSProperties}>
        <button type="button" className="button button-blush" onClick={openStory}>
          <Play size={18} fill="currentColor" /> Hear a story
        </button>
        <a href="#home" className="button button-card">
          <ArrowUp size={18} /> Back to top
        </a>
      </div>
    </section>
  )
}

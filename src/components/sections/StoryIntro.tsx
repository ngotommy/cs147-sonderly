import { useEffect, useRef, useState, type ReactNode } from 'react'
import galaxy from '../../assets/galaxy.png'
import StarIcon from '../StarIcon.tsx'

// "Every star is a story": the star, the title, then a paragraph about what
// Sonderly does. When the section comes into view, the sentences fade in one
// after another, a little like the app's transcript, and the galaxy appears
// beside the paragraph as the sentence that mentions it arrives.

const SENTENCES: ReactNode[] = [
  'Sonderly bridges the gap between cultures through stories.',
  'Drift into someone else’s galaxy and hear their memories in their own voice.',
  'Record your own, and watch each one become a star in your sky.',
]
const GALAXY_SENTENCE = 1

// Timing, in ms after the section comes into view.
const STAR_AT = 0
const TITLE_AT = 350
const FIRST_SENTENCE_AT = 800
const SENTENCE_GAP = 550
const at = (i: number) => FIRST_SENTENCE_AT + i * SENTENCE_GAP
const SONDER_AT = at(SENTENCES.length)

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as React.CSSProperties

export default function StoryIntro() {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -30% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={shown ? 'band intro shown' : 'band intro'} data-scene="about">
      <div className="intro-text">
        <div className="intro-heading">
          <div className="intro-in intro-star" style={delay(STAR_AT)}>
            <StarIcon glow className="breathe" />
          </div>
          <h2 className="intro-in" style={delay(TITLE_AT)}>
            Every star is a story
          </h2>
        </div>
        <p className="lead intro-paragraph">
          {SENTENCES.map((sentence, i) => (
            <span key={i} className="intro-in intro-sentence" style={delay(at(i))}>
              {sentence}{' '}
            </span>
          ))}
        </p>
        <p className="muted intro-in" style={delay(SONDER_AT)}>
          <em>Sonder</em> is the feeling of realizing that every stranger has a life as full as your own.
        </p>
      </div>
      <div className="intro-in intro-galaxy" style={delay(at(GALAXY_SENTENCE) + 200)} aria-hidden="true">
        <div className="galaxy-frame">
          <img src={galaxy} alt="" className="galaxy-img" />
        </div>
      </div>
    </div>
  )
}

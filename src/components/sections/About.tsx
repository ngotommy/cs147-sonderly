import { useState } from 'react'
import { ChevronRight, Compass, Mic, Play, Plus } from 'lucide-react'
import { TOPICS } from '../../data/topics.ts'
import StoryIntro from './StoryIntro.tsx'

const reveal = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as React.CSSProperties

const STEPS = [
  {
    icon: Plus,
    title: 'Share',
    body: 'Pick a topic and get a prompt, or write your own. Answer it in your own voice, add photos if you like, and it becomes a star in your sky.',
  },
  {
    icon: Compass,
    title: 'Explore',
    body: 'Drift through a space full of galaxies. Each galaxy is a person, and their stories live inside. Filter by topic or search for @username.',
  },
  {
    icon: Play,
    title: 'Listen',
    body: 'Tap a star and hit Play to hear their story in their own voice. Read along, reply, save it, or answer the same prompt yourself.',
  },
]

// Pick a topic to see one of its prompts; tap it again for a different one,
// the way Share works in the app.
function TopicPicker() {
  const [topic, setTopic] = useState(0)
  const [turn, setTurn] = useState(0)
  const prompts = TOPICS[topic].prompts
  const prompt = prompts[turn % prompts.length]

  function pick(i: number) {
    if (i === topic) setTurn((t) => t + 1)
    else {
      setTopic(i)
      setTurn(0)
    }
  }

  return (
    <div className="topics" data-reveal>
      <div className="chips" role="group" aria-label="Topics">
        {TOPICS.map((t, i) => (
          <button
            key={t.label}
            type="button"
            className={i === topic ? 'chip selected' : 'chip'}
            onClick={() => pick(i)}
            aria-pressed={i === topic}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="card prompt-card">
        <p className="caption">Your prompt is:</p>
        <p key={`${topic}-${turn}`} className="prompt-text fade-in" aria-live="polite">
          {prompt}
        </p>
        <button type="button" className="text-link" onClick={() => pick(topic)}>
          Different prompt <ChevronRight size={16} />
        </button>
      </div>
      <p className="caption topics-hint">
        <Mic size={16} /> In the app, you’d tap the pink button and answer out loud.
      </p>
    </div>
  )
}

export default function About() {
  return (
    <section id="about">
      <StoryIntro />

      <div className="band how" id="how" data-scene="how">
        <h2 data-reveal>How it works</h2>
        <ol className="how-steps">
          {STEPS.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="card how-step" data-reveal style={reveal(i * 120)}>
              {/* A step number and a plain line icon, so it reads as a
                  sequence rather than a row of buttons. */}
              <div className="how-step-top" aria-hidden="true">
                <span className="how-step-number">{String(i + 1).padStart(2, '0')}</span>
                <span className="how-step-rule" />
                <Icon size={22} strokeWidth={1.75} className="how-step-icon" />
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="band topics-band" id="topics" data-scene="topics">
        <h2 data-reveal>Pick a topic</h2>
        <p className="lead muted" data-reveal style={reveal(120)}>
          Every story starts with a prompt. Try one.
        </p>
        <TopicPicker />
      </div>
    </section>
  )
}

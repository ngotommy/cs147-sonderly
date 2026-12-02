import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  FileText,
  MessageSquare,
  Mic,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
} from 'lucide-react'
import storyAudio from '../assets/story/bun-bo-hue.m4a'
import StarIcon from './StarIcon.tsx'

// An example story, laid out and behaving like the app's story screen:
// header and breadcrumbs, the prompt card, the star (or the transcript or
// comments in its place), the action row, the scrub bar, and ±10s / Play.
// The audio is a real recording (src/assets/story/); the transcript follows it.

const STORY = {
  username: 'tommy',
  topic: 'Food',
  prompt: 'What dish reminds you of home, and who taught you to make it?',
  // One sentence per line, like the app's timed transcript segments.
  lines: [
    'One dish that reminds me of home is bún bò Huế.',
    'It’s like this spicy beef noodle dish that my dad makes every other weekend.',
    'It originated from my dad’s hometown, Huế, Vietnam.',
    'And I love it because it just, I really like extreme flavors and the soup is so spicy.',
    'It’s so good.',
    'I love adding a lot of lime to mine because I like my soups pretty sour.',
    'While I was born in America, Vietnamese culture is such an integral part of my identity since my parents are immigrants.',
    'Bún bò Huế is always that one comforting dish that I can always count on my parents making for me.',
    'It was a dish that I didn’t realize I took for granted once I moved away for college.',
    'I always ask my dad to make it whenever I go back home or when he comes to California.',
    'I always wanted to learn how to make it, but it’s such a time-consuming process.',
    'My dad typically starts making the dish at around 10 p.m. the previous night and then finishes midday the very next day.',
    'While I’m pretty lazy and haven’t learned how to cook it, I want to document how to make the dish so the recipe isn’t lost.',
    'Also one thing that’s kind of interesting is that while I love bún bò Huế, I refuse to eat any that isn’t made by my dad.',
    'I tried it once at a restaurant here in California and I thought it was so bland.',
    'I just couldn’t eat it.',
    'My dad says the secret ingredient is adding a whole pineapple to the soup, which adds another dimension to the flavor profile.',
  ],
  comments: [
    { username: 'mina', text: 'A whole pineapple?! I never would have guessed. Please write that recipe down before it’s lost.' },
    { username: 'kenji', text: 'Same with my mom’s phở. I’ve never found a restaurant that comes close.' },
  ],
}

// Until the recording's length loads, assume this (seconds).
const FALLBACK_DURATION = 78.3
const SKIP = 10
const DIM_LINE_OPACITY = 0.45 // as in the app's Transcript
const ACTIVE_LINE_POSITION = 0.3 // the line being said sits 30% down the box
const HIGHLIGHT_LEAD = 0.15 // light a line up just before it starts

// When each line starts, in seconds. Without real timestamps, spread the
// lines across the recording in proportion to their length.
const TOTAL = STORY.lines.reduce((n, l) => n + l.length, 0)
function lineStarts(duration: number) {
  let before = 0
  return STORY.lines.map((l) => {
    const t = (before / TOTAL) * duration
    before += l.length
    return t
  })
}

function time(t: number) {
  const s = Math.floor(t)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

type Panel = 'star' | 'transcript' | 'comments'

// React 18 has no typed `inert` prop; pass it as a plain attribute.
const inert = (on: boolean): Record<string, string> => (on ? { inert: '' } : {})

const StoryContext = createContext<() => void>(() => {})

/** Opens the example story. */
export function useOpenStory() {
  return useContext(StoryContext)
}

function Skip({ forward, onClick }: { forward?: boolean; onClick: () => void }) {
  const Icon = forward ? RotateCw : RotateCcw
  return (
    <button
      type="button"
      className="skip-button"
      onClick={onClick}
      aria-label={forward ? 'Forward 10 seconds' : 'Back 10 seconds'}
    >
      <Icon size={36} strokeWidth={1.75} />
      <span aria-hidden="true">10</span>
    </button>
  )
}

export function StoryProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const transcriptRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const [duration, setDuration] = useState(FALLBACK_DURATION)
  const [closing, setClosing] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [saved, setSaved] = useState(false)
  const [panel, setPanel] = useState<Panel>('star')

  // Follow the audio smoothly while it plays.
  useEffect(() => {
    if (!playing) return
    let frame = 0
    const tick = () => {
      const audio = audioRef.current
      if (audio) setElapsed(audio.currentTime)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing])

  const STARTS = lineStarts(duration)
  let active = 0
  STARTS.forEach((start, i) => {
    if (elapsed + HIGHLIGHT_LEAD >= start) active = i
  })

  // Follow along: keep the line being said 30% down the transcript.
  useEffect(() => {
    const box = transcriptRef.current
    const line = box?.children[active] as HTMLElement | undefined
    if (!box || !line || panel !== 'transcript') return
    box.scrollTo({
      top: Math.max(0, line.offsetTop - box.clientHeight * ACTIVE_LINE_POSITION),
      behavior: reducedMotion() ? 'auto' : 'smooth',
    })
  }, [active, panel])

  // Opens like the app: at the start, paused, showing the star.
  function open() {
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.currentTime = 0
    }
    setElapsed(0)
    setPlaying(false)
    setPanel('star')
    setClosing(false)
    transcriptRef.current?.scrollTo({ top: 0 })
    dialogRef.current?.showModal()
  }

  function close() {
    if (closing) return
    audioRef.current?.pause()
    if (reducedMotion()) {
      dialogRef.current?.close()
      return
    }
    setClosing(true)
    window.setTimeout(() => {
      dialogRef.current?.close()
      setClosing(false)
    }, 200)
  }

  function seek(t: number) {
    const next = Math.min(duration, Math.max(0, t))
    if (audioRef.current) audioRef.current.currentTime = next
    setElapsed(next)
  }

  function togglePlay() {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      if (audio.ended) audio.currentTime = 0
      void audio.play()
    } else {
      audio.pause()
    }
  }

  // Transcript and comments take the star's place; tapping again brings it back.
  function toggle(p: Panel) {
    setPanel((cur) => (cur === p ? 'star' : p))
  }

  function answerPrompt() {
    close()
    window.setTimeout(() => document.getElementById('topics')?.scrollIntoView(), 200)
  }

  const progress = (elapsed / duration) * 100

  return (
    <StoryContext.Provider value={open}>
      {children}

      <dialog
        ref={dialogRef}
        className={closing ? 'story closing' : 'story'}
        aria-labelledby="story-title"
        onCancel={(e) => {
          e.preventDefault()
          close()
        }}
        onClick={(e) => {
          // A click on the backdrop lands on the dialog element itself.
          if (e.target === e.currentTarget) close()
        }}
      >
        <audio
          ref={audioRef}
          src={storyAudio}
          preload="metadata"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration
            if (Number.isFinite(d) && d > 0) setDuration(d)
          }}
          onPlay={() => setPlaying(true)}
          onPause={(e) => {
            setPlaying(false)
            setElapsed(e.currentTarget.currentTime)
          }}
          onEnded={(e) => {
            setPlaying(false)
            setElapsed(e.currentTarget.duration)
          }}
        />
        <div className="story-screen">
          <header className="story-header">
            <button type="button" className="back-button" onClick={close} aria-label="Back">
              <ChevronLeft size={32} />
            </button>
            <h2 id="story-title">@{STORY.username}</h2>
          </header>

          <p className="crumbs">
            Explore <ChevronRight size={14} /> @{STORY.username} <ChevronRight size={14} />
            <span>{STORY.topic} story</span>
          </p>

          <div className="card prompt-card">
            <p className="prompt-text">{STORY.prompt}</p>
            <button type="button" className="text-link answer-link" onClick={answerPrompt}>
              <Mic size={16} /> Answer this prompt
            </button>
          </div>

          <div className="story-stage">
            <div className={`stage-panel stage-star${panel === 'star' ? ' shown' : ''}`} {...inert(panel !== 'star')}>
              <StarIcon glow className={playing ? 'breathe' : undefined} />
            </div>

            <div
              className={`stage-panel transcript${panel === 'transcript' ? ' shown' : ''}`}
              ref={transcriptRef}
              {...inert(panel !== 'transcript')}
              aria-label="Transcript"
            >
              {STORY.lines.map((line, i) => (
                <button
                  type="button"
                  key={i}
                  className="transcript-line"
                  onClick={() => seek(STARTS[i])}
                  style={{ opacity: i === active ? 1 : DIM_LINE_OPACITY }}
                >
                  {line}
                </button>
              ))}
            </div>

            <div
              className={`stage-panel comments${panel === 'comments' ? ' shown' : ''}`}
              {...inert(panel !== 'comments')}
              aria-label="Comments"
            >
              {STORY.comments.map((c) => (
                <div key={c.username} className="comment">
                  <span className="comment-avatar" aria-hidden="true">
                    {c.username[0].toUpperCase()}
                  </span>
                  <div>
                    <p className="comment-name">@{c.username}</p>
                    <p>{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="story-actions">
            <button
              type="button"
              className={panel === 'comments' ? 'icon-button selected' : 'icon-button'}
              onClick={() => toggle('comments')}
              aria-pressed={panel === 'comments'}
              aria-label="Comments"
            >
              <MessageSquare size={22} />
            </button>
            <button
              type="button"
              className={panel === 'transcript' ? 'pill-action selected' : 'pill-action'}
              onClick={() => toggle('transcript')}
              aria-pressed={panel === 'transcript'}
            >
              <FileText size={22} /> Transcript
            </button>
            <button
              type="button"
              className={saved ? 'icon-button saved' : 'icon-button'}
              onClick={() => setSaved((s) => !s)}
              aria-pressed={saved}
              aria-label={saved ? 'Saved' : 'Save story'}
            >
              <Bookmark size={22} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="scrub">
            <input
              type="range"
              min={0}
              max={duration}
              step={0.1}
              value={elapsed}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="Story position"
              aria-valuetext={`${time(elapsed)} of ${time(duration)}`}
              style={{ '--progress': `${progress}%` } as React.CSSProperties}
            />
            <div className="scrub-times caption">
              <span>{time(elapsed)}</span>
              <span>-{time(Math.max(0, duration - elapsed))}</span>
            </div>
          </div>

          <div className="controls">
            <Skip onClick={() => seek(elapsed - SKIP)} />
            <button type="button" className="main-action" onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>
              {playing ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" />}
            </button>
            <Skip forward onClick={() => seek(elapsed + SKIP)} />
          </div>
        </div>

      </dialog>
    </StoryContext.Provider>
  )
}

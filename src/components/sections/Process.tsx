import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Download, ExternalLink, Play } from 'lucide-react'
import StarIcon from '../StarIcon.tsx'

// Deliverables live in src/assets/process/, named after each step's slug,
// e.g. needfinding.pdf, needfinding.pptx and needfinding-cover.jpg.
// Missing files show as disabled buttons / a placeholder cover.
const DIR = '../../assets/process/'
const FILES = import.meta.glob<string>('../../assets/process/*.{pdf,pptx,xlsx,docx,mp4,jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

function fileUrl(name: string) {
  return FILES[DIR + name]
}

function coverUrl(slug: string) {
  for (const ext of ['jpg', 'jpeg', 'png', 'webp']) {
    const url = fileUrl(`${slug}-cover.${ext}`)
    if (url) return url
  }
}

type Ext = 'pdf' | 'pptx' | 'xlsx' | 'docx' | 'video' | 'mp4' | 'readme' | 'prototype' | 'poster' | 'slide' | 'slidePptx' | 'pitch'

interface Step {
  number: string // CS147 assignment number, e.g. 'A1'
  slug: string
  title: string
  blurb: string // a sentence or two about the assignment, shown under the title
  // External links (e.g. Google Drive) take priority over local files.
  links?: Partial<Record<Ext, string>>
  hasVideo?: boolean // show a VIDEO button alongside PDF / PPTX
  hasMp4?: boolean // show an MP4 download button (local file: <slug>.mp4)
  hasReadme?: boolean // show a README button (local file: <slug>-readme.pdf)
  hasPrototype?: boolean // show a PROTOTYPE button (e.g. a Figma link)
  youtubeId?: string // play this YouTube video in place of the cover image
  formats?: Ext[] // replaces the default PDF / PPTX buttons, e.g. ['pdf', 'xlsx']
  // Show the whole cover instead of cropping it to the frame, on this
  // background colour (match the image's edges), e.g. for wide screenshots
  // whose text would otherwise be cut off.
  coverFit?: { background: string }
}

function stepExts(step: Step): Ext[] {
  return [
    ...(step.formats ?? (['pdf', 'pptx'] as const)),
    ...(step.hasVideo ? (['video'] as const) : []),
    ...(step.hasMp4 ? (['mp4'] as const) : []),
    ...(step.hasReadme ? (['readme'] as const) : []),
    ...(step.hasPrototype ? (['prototype'] as const) : []),
  ]
}

// Button labels, in the app's sentence-case voice.
const LABELS: Record<Ext, string> = {
  pdf: 'PDF',
  pptx: 'Slides',
  xlsx: 'Spreadsheet',
  docx: 'Word',
  video: 'Video',
  mp4: 'MP4',
  readme: 'Readme',
  prototype: 'Prototype',
  poster: 'Poster',
  slide: 'Slide',
  slidePptx: 'Slide PPTX',
  pitch: 'Pitch',
}

function localFile(step: Step, ext: Ext) {
  if (ext === 'slidePptx') return fileUrl(`${step.slug}-slide.pptx`)
  // Readme, poster, slide and pitch are PDFs named <slug>-<kind>.pdf.
  if (ext === 'readme' || ext === 'poster' || ext === 'slide' || ext === 'pitch')
    return fileUrl(`${step.slug}-${ext}.pdf`)
  return fileUrl(`${step.slug}.${ext}`)
}

const STEPS: Step[] = [
  {
    number: 'A1',
    slug: 'needfinding',
    title: 'Needfinding',
    blurb:
      'We talked with people about their cultures and identities to learn when they share them, how, and what gets in the way.',
    links: {
      pdf: 'https://drive.google.com/file/d/1w6O2-AFpEEhyLy_lYJBX-VJ_wIv5-Fo7/view?usp=drive_link',
      pptx: 'https://docs.google.com/presentation/d/1HMZNlDV_bwvOYnI-KjteO9YkmkTLSino/edit?usp=drive_link&ouid=102753325920111179025&rtpof=true&sd=true',
    },
  },
  {
    number: 'A2',
    slug: 'pov',
    title: 'POVs & Experience Prototypes',
    blurb:
      'We turned what we heard into points of view, then ran quick experience prototypes to test our riskiest assumptions.',
    links: {
      pptx: 'https://docs.google.com/presentation/d/1FBfma_4FQz5zdJOtVMU514Jhi0imPPFJ/edit?usp=drive_link&ouid=102753325920111179025&rtpof=true&sd=true',
    },
  },
  {
    number: 'A4',
    slug: 'concept-video',
    title: 'Concept Video',
    blurb:
      'A short film showing the idea behind Sonderly in a real moment, before there were any screens.',
    hasVideo: true,
    hasMp4: true,
    youtubeId: 'ULYpR_qTOI4',
    links: {
      pdf: 'https://drive.google.com/file/d/1NRV31dbu1S6lrZcvU4ioXbPdfFfD6GR6/view?usp=drive_link',
      pptx: 'https://docs.google.com/presentation/d/1qjAKO2XMDRVCW67hTXb8kTa-0_GyPBPD/edit?usp=drive_link&ouid=102753325920111179025&rtpof=true&sd=true',
      video: 'https://www.youtube.com/watch?v=ULYpR_qTOI4',
    },
  },
  {
    number: 'A5',
    slug: 'lofi-prototype',
    title: 'Low-fi Prototype & Usability Test',
    blurb:
      'Paper prototypes of the core flows, tested with real people to see where they got stuck.',
    links: {
      pdf: 'https://drive.google.com/file/d/1V2Ir5flFIPuenz2pjsOi-XeNy196eEly/view?usp=drive_link',
      pptx: 'https://docs.google.com/presentation/d/1iz7KMZouKDLM_d9W9BECPXqFyESEVrX_/edit?usp=drive_link&ouid=102753325920111179025&rtpof=true&sd=true',
    },
  },
  {
    number: 'A6',
    slug: 'medfi-prototype',
    title: 'Medium-fi Prototype',
    blurb:
      'Our first clickable prototype in Figma, with the sky, the stars and the story flows in place.',
    hasReadme: true,
    hasPrototype: true,
    coverFit: { background: '#ffffff' },
    links: {
      prototype:'https://www.figma.com/design/JIE7hMaGvJvHqJe1VoXkyy/CS147-Medium-Fi-Prototype?node-id=0-1&t=cnF7jqM5Grl4dScI-1',
    },
  },
  {
    number: 'A7',
    slug: 'heuristic-evaluation',
    title: 'Heuristic Evaluation',
    blurb:
      'Another team checked our prototype against usability heuristics, and we sorted what they found by severity.',
    formats: ['pdf', 'xlsx'],
  },
  {
    number: 'A8',
    slug: 'hifi-prototype',
    title: 'High-fi Prototype',
    blurb:
      'The working app, built with Expo, reworked using what the heuristic evaluation turned up.',
    hasReadme: true,
    hasPrototype: true,
    coverFit: { background: '#000000' },
    links: {
      // The app's code. After the teaching team's Monday check, this can point
      // to the preview build page on expo.dev instead.
      prototype: 'https://github.com/cs147L-26au/sonderly',
    },
  },
  {
    number: 'A10',
    slug: 'poster-pitch-demo',
    title: 'Poster, Pitch, & Demo',
    blurb:
      'Our poster, pitch and live demo for the CS147 showcase.',
    formats: ['poster', 'slide', 'slidePptx', 'pitch'],
    hasVideo: true,
    hasMp4: true, // the demo video: poster-pitch-demo.mp4
    youtubeId: '9m3-b4rAr8Y', // the slide (poster-pitch-demo-cover.jpg) is its thumbnail
    links: {
      video: 'https://www.youtube.com/shorts/9m3-b4rAr8Y',
    },
  },
  {
    number: 'A11',
    slug: 'final-report',
    title: 'Final Report',
    formats: ['pdf', 'docx'],
    blurb:
      'The full write-up of our process, from the first interviews to the final app.',
  },
]

// The closing view: zoom out and the nine assignments are Leo. Its classic
// figure has exactly nine stars and traces as one path (the sickle, then the
// body, closing back at Algieba), so the line draws through the assignments
// in order. Positions are percent of the box, from the stars' real positions.
const LEO = [
  { x: 92, y: 23 }, // Ras Elased
  { x: 86, y: 10 }, // Rasalas
  { x: 72, y: 25 }, // Adhafera
  { x: 68, y: 45 }, // Algieba
  { x: 78, y: 62 }, // Eta Leonis
  { x: 76, y: 90 }, // Regulus
  { x: 32, y: 70 }, // Chertan
  { x: 8, y: 75 }, // Denebola
  { x: 31, y: 41 }, // Zosma
]
// The path in assignment order, then the line that closes the body.
const LEO_LINES = [...LEO.slice(1).map((_, i) => [i, i + 1]), [8, 3]]
// The view starts zoomed in on the last assignment and pulls back.
const ZOOM_FROM = LEO[LEO.length - 1]

// A seeded starfield for the zoom, in two depths: near stars rush outward
// faster than far ones as the view pulls back.
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}
const rand = seeded(9)
const FIELD = Array.from({ length: 90 }, (_, i) => ({
  x: rand() * 100,
  y: rand() * 100,
  r: 0.5 + rand() * 1.1,
  o: 0.3 + rand() * 0.6,
  near: i % 3 === 0,
}))

function goToStep(slug: string) {
  const el = document.getElementById(slug)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
  el.setAttribute('data-focus', '')
  window.setTimeout(() => el.removeAttribute('data-focus'), 3200)
}

function Leo() {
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
      { rootMargin: '0px 0px -50% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      className={shown ? 'leo shown' : 'leo'}
      ref={ref}
      style={{ '--zoom-x': `${ZOOM_FROM.x}%`, '--zoom-y': `${ZOOM_FROM.y}%` } as React.CSSProperties}
    >
      <div className="leo-field" aria-hidden="true">
        {[false, true].map((near) => (
          <svg key={String(near)} className={near ? 'leo-layer near' : 'leo-layer far'}>
            {FIELD.filter((f) => f.near === near).map((f, i) => (
              <circle key={i} cx={`${f.x}%`} cy={`${f.y}%`} r={f.r} opacity={f.o} />
            ))}
          </svg>
        ))}
      </div>

      <div className="leo-text">
        <h3>Zoom out, and it’s Leo</h3>
        <p className="muted">Nine assignments, one constellation. Tap a star to go back to that step.</p>
      </div>

      <div className="leo-sky">
        <svg className="leo-lines" aria-hidden="true">
          {LEO_LINES.map(([a, b], i) => (
            <line
              key={i}
              x1={`${LEO[a].x}%`}
              y1={`${LEO[a].y}%`}
              x2={`${LEO[b].x}%`}
              y2={`${LEO[b].y}%`}
              pathLength={1}
              style={{ '--delay': `${2.6 + i * 0.35}s` } as React.CSSProperties}
            />
          ))}
        </svg>
        {STEPS.map((step, i) => {
          const pos = LEO[i]
          if (!pos) return null
          return (
            <button
              key={step.slug}
              type="button"
              className="leo-star"
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              onClick={() => goToStep(step.slug)}
              aria-label={`${step.number}: ${step.title}. Go to this step`}
            >
              <StarIcon glow className={`breathe breathe-${i % 3}`} />
              <span className="star-label">{step.number}</span>
              <span className="leo-tip" aria-hidden="true">
                {step.title}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

// Where each step's star sits across the channel between cover and text
// (0 = left edge, 1 = right edge). Varying it makes the connecting line zig-zag
// like a constellation instead of running straight down.
const STAR_X = [0.3, 0.75, 0.2, 0.65, 0.4, 0.85, 0.25, 0.7, 0.5]

// Shows the cover with a play button; the YouTube player only loads once
// someone clicks, so the page stays fast and nothing autoplays.
function VideoCover({ id, cover, title }: { id: string; cover?: string; title: string }) {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    return (
      <iframe
        className="step-cover step-video"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    )
  }

  return (
    <button
      type="button"
      className="step-cover step-video"
      style={cover ? { backgroundImage: `url(${cover})` } : undefined}
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title}`}
    >
      <span className="main-action" aria-hidden="true">
        <Play size={28} fill="currentColor" />
      </span>
    </button>
  )
}

type Point = { x: number; y: number }

// Measures the centre of every star relative to the list, re-measuring whenever
// the layout changes size (window resize, images loading, breakpoints).
function useStarPoints() {
  const listRef = useRef<HTMLDivElement>(null)
  const starRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [points, setPoints] = useState<Point[]>([])

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const measure = () => {
      const box = list.getBoundingClientRect()
      setPoints(
        starRefs.current.flatMap((star) => {
          if (!star) return []
          const r = star.getBoundingClientRect()
          return [{ x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top }]
        }),
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [])

  return { listRef, starRefs, points }
}

// Draws the constellation line down to wherever the reader has scrolled and
// lights each star as the line reaches it.
function useConstellationProgress(
  listRef: React.RefObject<HTMLDivElement>,
  lineRef: React.RefObject<SVGPolylineElement>,
  starRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>,
  points: Point[],
) {
  useEffect(() => {
    const list = listRef.current
    const line = lineRef.current
    if (!list || !line || points.length < 2) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Cumulative length of the line at each star, to know when it is reached.
    const atStar = points.map((_, i) =>
      points.slice(1, i + 1).reduce((d, p, j) => d + Math.hypot(p.x - points[j].x, p.y - points[j].y), 0),
    )
    const total = atStar[atStar.length - 1]
    line.style.strokeDasharray = `${total}`

    let frame = 0
    const update = () => {
      frame = 0
      // The line's tip follows a point 60% of the way down the viewport.
      const tip = reduce ? Infinity : window.innerHeight * 0.6 - list.getBoundingClientRect().top
      let drawn = 0
      for (let i = 0; i < points.length; i++) {
        const lit = points[i].y <= tip
        starRefs.current[i]?.classList.toggle('lit', lit)
        if (lit) {
          drawn = atStar[i]
          const next = points[i + 1]
          if (next && tip < next.y) {
            const t = (tip - points[i].y) / (next.y - points[i].y)
            drawn += t * (atStar[i + 1] - atStar[i])
          }
        }
      }
      line.style.strokeDashoffset = `${total - Math.min(drawn, total)}`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [listRef, lineRef, starRefs, points])
}

export default function Process() {
  const { listRef, starRefs, points } = useStarPoints()
  const lineRef = useRef<SVGPolylineElement>(null)
  useConstellationProgress(listRef, lineRef, starRefs, points)

  return (
    <section id="process" className="band process" data-scene="process">
      <h2 data-reveal>Our process</h2>
      <p className="lead muted" data-reveal>How we went from an idea to Sonderly, one star at a time.</p>
      <div className="steps-wrap" ref={listRef}>
        <svg className="constellation" aria-hidden="true">
          <polyline ref={lineRef} points={points.map((p) => `${p.x},${p.y}`).join(' ')} />
        </svg>
        <ol className="steps">
          {STEPS.map((step, i) => (
            <li
              key={step.slug}
              id={step.slug}
              className={i % 2 ? 'step flip' : 'step'}
              data-reveal
              style={{ '--star-x': STAR_X[i % STAR_X.length] } as React.CSSProperties}
            >
              <div className="step-channel" aria-hidden="true">
                <span className="step-star" ref={(el) => void (starRefs.current[i] = el)}>
                  <StarIcon glow className={`breathe breathe-${i % 3}`} />
                </span>
              </div>
              {step.youtubeId ? (
                <VideoCover id={step.youtubeId} cover={coverUrl(step.slug)} title={step.title} />
              ) : coverUrl(step.slug) ? (
                <img
                  src={coverUrl(step.slug)}
                  alt=""
                  className={step.coverFit ? 'step-cover contain' : 'step-cover'}
                  style={step.coverFit}
                />
              ) : (
                <div className="step-cover placeholder" aria-hidden="true">
                  {step.number}
                </div>
              )}
              <div className="step-body">
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p className="step-blurb">{step.blurb}</p>
                <div className="step-files">
                  {stepExts(step).map((ext) => {
                    const link = step.links?.[ext]
                    const url = link ?? localFile(step, ext)
                    return url ? (
                      <a
                        key={ext}
                        href={url}
                        className="file-button"
                        target="_blank"
                        rel="noreferrer"
                        // Save videos, spreadsheets, Word docs and slide decks instead of opening them in a new tab.
                        download={
                          link
                            ? undefined
                            : ext === 'slidePptx'
                              ? `Sonderly ${step.title} Slide.pptx`
                              : ext === 'mp4' || ext === 'xlsx' || ext === 'docx'
                                ? `Sonderly ${step.title}.${ext}`
                                : undefined
                        }
                      >
                        {LABELS[ext]}
                        {link ? <ExternalLink size={16} /> : <Download size={16} />}
                      </a>
                    ) : (
                      <span key={ext} className="file-button disabled" title="Coming soon">
                        {LABELS[ext]}
                      </span>
                    )
                  })}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <Leo />
    </section>
  )
}

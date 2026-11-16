import { useLayoutEffect, useRef, useState } from 'react'

// Deliverables live in src/assets/process/, named after each step's slug,
// e.g. needfinding.pdf, needfinding.pptx and needfinding-cover.jpg.
// Missing files show as disabled buttons / a placeholder cover.
const DIR = '../../assets/process/'
const FILES = import.meta.glob<string>('../../assets/process/*.{pdf,pptx,xlsx,mp4,jpg,jpeg,png,webp}', {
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

type Ext = 'pdf' | 'pptx' | 'xlsx' | 'video' | 'mp4' | 'readme' | 'prototype'

interface Step {
  number: string // CS147 assignment number, e.g. 'A1'
  slug: string
  title: string
  // External links (e.g. Google Drive) take priority over local files.
  links?: Partial<Record<Ext, string>>
  hasVideo?: boolean // show a VIDEO button alongside PDF / PPTX
  hasMp4?: boolean // show an MP4 download button (local file: <slug>.mp4)
  hasReadme?: boolean // show a README button (local file: <slug>-readme.pdf)
  hasPrototype?: boolean // show a PROTOTYPE button (e.g. a Figma link)
  youtubeId?: string // play this YouTube video in place of the cover image
  formats?: Ext[] // replaces the default PDF / PPTX buttons, e.g. ['pdf', 'xlsx']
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

function localFile(step: Step, ext: Ext) {
  if (ext === 'readme') return fileUrl(`${step.slug}-readme.pdf`)
  return fileUrl(`${step.slug}.${ext}`)
}

const STEPS: Step[] = [
  {
    number: 'A1',
    slug: 'needfinding',
    title: 'Needfinding',
    links: {
      pdf: 'https://drive.google.com/file/d/1w6O2-AFpEEhyLy_lYJBX-VJ_wIv5-Fo7/view?usp=drive_link',
      pptx: 'https://docs.google.com/presentation/d/1HMZNlDV_bwvOYnI-KjteO9YkmkTLSino/edit?usp=drive_link&ouid=102753325920111179025&rtpof=true&sd=true',
    },
  },
  {
    number: 'A2',
    slug: 'pov',
    title: 'POVs & Experience Prototypes',
    links: {
      pdf: 'https://drive.google.com/file/d/1GbBR3A6fzEj5cM9_y4UnO_1dpp6q5vcy/view?usp=drive_link',
      pptx: 'https://docs.google.com/presentation/d/1FBfma_4FQz5zdJOtVMU514Jhi0imPPFJ/edit?usp=drive_link&ouid=102753325920111179025&rtpof=true&sd=true',
    },
  },
  {
    number: 'A4',
    slug: 'concept-video',
    title: 'Concept Video',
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
    links: {
      pdf: 'https://drive.google.com/file/d/1V2Ir5flFIPuenz2pjsOi-XeNy196eEly/view?usp=drive_link',
      pptx: 'https://docs.google.com/presentation/d/1iz7KMZouKDLM_d9W9BECPXqFyESEVrX_/edit?usp=drive_link&ouid=102753325920111179025&rtpof=true&sd=true',
    },
  },
  {
    number: 'A6',
    slug: 'medfi-prototype',
    title: 'Medium-fi Prototype',
    hasReadme: true,
    hasPrototype: true,
    links: {
      prototype:'https://www.figma.com/design/JIE7hMaGvJvHqJe1VoXkyy/CS147-Medium-Fi-Prototype?node-id=0-1&t=cnF7jqM5Grl4dScI-1',
    },
  },
  { number: 'A8', slug: 'hifi-prototype', title: 'High-fi Prototype' },
  {
    number: 'A9',
    slug: 'heuristic-evaluation',
    title: 'Heuristic Evaluation',
    formats: ['pdf', 'xlsx'],
  },
  { number: 'A10', slug: 'poster-pitch-demo', title: 'Poster, Pitch, & Demo', hasVideo: true },
  { number: 'A11', slug: 'final-report', title: 'Final Report' },
]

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
      <span className="play-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M8 5.5v13l10.5-6.5z" />
        </svg>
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

export default function Process() {
  const { listRef, starRefs, points } = useStarPoints()

  return (
    <section id="process" className="band process">
      <h2>Our process</h2>
      <p className="lead">How we went from an idea to Sonderly.</p>
      <div className="steps-wrap" ref={listRef}>
        <svg className="constellation" aria-hidden="true">
          <polyline points={points.map((p) => `${p.x},${p.y}`).join(' ')} />
        </svg>
        <ol className="steps">
          {STEPS.map((step, i) => (
            <li
              key={step.slug}
              id={step.slug}
              className={i % 2 ? 'step flip' : 'step'}
              style={{ '--star-x': STAR_X[i % STAR_X.length] } as React.CSSProperties}
            >
              <div className="step-channel" aria-hidden="true">
                <span className="step-star" ref={(el) => void (starRefs.current[i] = el)}>
                  <svg viewBox="-12 -12 24 24">
                    <path d="M0-12C1 -3 3 -1 12 0C3 1 1 3 0 12C-1 3 -3 1 -12 0C-3 -1 -1 -3 0 -12Z" />
                  </svg>
                </span>
              </div>
              {step.youtubeId ? (
                <VideoCover id={step.youtubeId} cover={coverUrl(step.slug)} title={step.title} />
              ) : coverUrl(step.slug) ? (
                <img src={coverUrl(step.slug)} alt="" className="step-cover" />
              ) : (
                <div className="step-cover placeholder" aria-hidden="true">
                  {step.number}
                </div>
              )}
              <div className="step-body">
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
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
                        // Save videos and spreadsheets instead of opening them in a new tab.
                        download={
                          (ext === 'mp4' || ext === 'xlsx') && !link
                            ? `Sonderly ${step.title}.${ext}`
                            : undefined
                        }
                      >
                        {ext.toUpperCase()} {link ? '↗' : '↓'}
                      </a>
                    ) : (
                      <span key={ext} className="file-button disabled" title="Coming soon">
                        {ext.toUpperCase()}
                      </span>
                    )
                  })}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

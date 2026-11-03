// Deliverables live in src/assets/process/, named after each step's slug,
// e.g. needfinding.pdf, needfinding.pptx and needfinding-cover.jpg.
// Missing files show as disabled buttons / a placeholder cover.
const DIR = '../../assets/process/'
const FILES = import.meta.glob<string>('../../assets/process/*.{pdf,pptx,jpg,jpeg,png,webp}', {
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

type Ext = 'pdf' | 'pptx' | 'video' | 'readme' | 'prototype'

interface Step {
  number: string // CS147 assignment number, e.g. 'A1'
  slug: string
  title: string
  // External links (e.g. Google Drive) take priority over local files.
  links?: Partial<Record<Ext, string>>
  hasVideo?: boolean // show a VIDEO button alongside PDF / PPTX
  hasReadme?: boolean // show a README button (local file: <slug>-readme.pdf)
  hasPrototype?: boolean // show a PROTOTYPE button (e.g. a Figma link)
}

function stepExts(step: Step): Ext[] {
  return [
    'pdf',
    'pptx',
    ...(step.hasVideo ? (['video'] as const) : []),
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
  { number: 'A9', slug: 'heuristic-evaluation', title: 'Heuristic Evaluation' },
  { number: 'A10', slug: 'poster-pitch-demo', title: 'Poster, Pitch, & Demo', hasVideo: true },
  { number: 'A11', slug: 'final-report', title: 'Final Report' },
]

export default function Process() {
  return (
    <section id="process" className="band process">
      <h2>Our process</h2>
      <p className="lead">How we went from an idea to Sonderly.</p>
      <ol className="steps">
        {STEPS.map((step) => (
          <li key={step.slug} id={step.slug} className="step">
            {coverUrl(step.slug) ? (
              <img src={coverUrl(step.slug)} alt="" className="step-cover" />
            ) : (
              <div className="step-cover placeholder" aria-hidden="true">
                {step.number}
              </div>
            )}
            <span className="step-number">{step.number}</span>
            <h3>{step.title}</h3>
            <div className="step-files">
              {stepExts(step).map((ext) => {
                const link = step.links?.[ext]
                const url = link ?? localFile(step, ext)
                return url ? (
                  <a key={ext} href={url} className="file-button" target="_blank" rel="noreferrer">
                    {ext.toUpperCase()} {link ? '↗' : '↓'}
                  </a>
                ) : (
                  <span key={ext} className="file-button disabled" title="Coming soon">
                    {ext.toUpperCase()}
                  </span>
                )
              })}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

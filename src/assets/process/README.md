# Process deliverables

Drop each deliverable here as `<slug>.pdf` and/or `<slug>.pptx`, plus an
optional cover image `<slug>-cover.jpg` (or .jpeg/.png/.webp, ideally 16:10).
The PDF/PPTX buttons and cover light up automatically for files that exist.

| Section                           | Slug                         |
| --------------------------------- | ---------------------------- |
| Needfinding                       | `needfinding`                |
| POVs & Experience Prototypes      | `pov`                        |
| Concept Video                     | `concept-video`              |
| Low-fi Prototype & Usability Test | `lofi-prototype`             |
| Medium-fi Prototype               | `medfi-prototype`            |
| Heuristic Evaluation              | `heuristic-evaluation`       |
| High-fi Prototype                 | `hifi-prototype`             |
| Poster, Pitch, & Demo             | `poster-pitch-demo`          |
| Final Report                      | `final-report`               |

Example: `src/assets/process/needfinding.pdf`, `src/assets/process/needfinding-cover.jpg`

Other kinds of file, for steps that list them in `formats` or set the matching
flag in `Process.tsx`:

- `<slug>.mp4`: MP4 download (`hasMp4`)
- `<slug>.docx`: Word download (list `docx` in `formats`; A11 uses it)
- `<slug>-readme.pdf`: Readme (`hasReadme`)
- `<slug>-poster.pdf`, `<slug>-slide.pdf`, `<slug>-pitch.pdf`: Poster, Slide and
  Pitch (A10 uses all three; `poster-pitch-demo-pitch.docx` is the pitch's
  Word source, kept here but not shown on the site)
- `<slug>-slide.pptx`: the slide's PowerPoint, as a "Slide PPTX" download
  (list `slidePptx` in `formats`; A10 uses it)

Hosting a file elsewhere (e.g. Google Drive)? Add it to that step's `links` in
`src/components/sections/Process.tsx` instead; links take priority over files here.

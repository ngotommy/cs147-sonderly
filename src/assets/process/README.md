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

Hosting a file elsewhere (e.g. Google Drive)? Add it to that step's `links` in
`src/components/sections/Process.tsx` instead; links take priority over files here.

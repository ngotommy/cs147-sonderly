# cs147-sonderly
Website for CS147 project: Sonderly

## Getting started

```bash
npm install
npm run dev      # local dev server at http://localhost:5173
npm run build    # production build into dist/
```

## Project structure

```
src/
  assets/
    sonderly-logo.png  # site logo (navbar, hero, source for favicon)
    team/          # team headshots
  components/
    Navbar.tsx     # fixed nav; links jump to sections on the page
    sections/      # Home, About, Process
  data/
    sections.ts    # nav links / section ids
    team.ts        # team member names, roles, photos
  App.tsx
  index.css
```

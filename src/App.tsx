import Navbar from './components/Navbar.tsx'
import Sky from './components/Sky.tsx'
import { StoryProvider } from './components/Story.tsx'
import Home from './components/sections/Home.tsx'
import About from './components/sections/About.tsx'
import Process from './components/sections/Process.tsx'
import Team from './components/sections/Team.tsx'
import CallToAction from './components/CallToAction.tsx'
import useReveal from './components/useReveal.ts'

export default function App() {
  useReveal()

  return (
    <StoryProvider>
      <Sky />
      <Navbar />
      <main>
        <Home />
        <About />
        <Process />
        <Team />
        <CallToAction />
      </main>
      <footer className="footer caption">© {new Date().getFullYear()} Sonderly · CS147</footer>
    </StoryProvider>
  )
}

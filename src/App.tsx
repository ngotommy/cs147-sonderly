import Navbar from './components/Navbar.tsx'
import Home from './components/sections/Home.tsx'
import About from './components/sections/About.tsx'
import Process from './components/sections/Process.tsx'
import CallToAction from './components/CallToAction.tsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Process />
        <CallToAction />
      </main>
      <footer className="footer">© {new Date().getFullYear()} Sonderly · CS147</footer>
    </>
  )
}

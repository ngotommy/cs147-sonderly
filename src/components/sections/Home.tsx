import logo from '../../assets/sonderly-logo.png'
import Landscape from '../Landscape.tsx'

export default function Home() {
  return (
    <section id="home" className="band hero">
      <img src={logo} alt="" className="hero-logo" />
      <div className="hero-text">
        <p className="eyebrow">CS147 · Stanford</p>
        <h1>Sonderly.</h1>
        <p className="tagline">Wander beyond what you know.</p>
        <div className="actions">
          <a href="#about" className="button">Learn more</a>
          <a href="#process" className="button button-outline">Our process</a>
        </div>
      </div>
      <Landscape trees />
    </section>
  )
}

import { useEffect, useState } from 'react'
import logo from '../assets/sonderly-logo.png'
import { SECTIONS, type SectionId } from '../data/sections.ts'

export default function Navbar() {
  const [active, setActive] = useState<SectionId>('home')

  // Highlight the link for whichever section is currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId)
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const { id } of SECTIONS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <header className="navbar">
      <a href="#home" className="brand">
        <img src={logo} alt="" width={32} height={32} />
        {/* The wordmark, underlined in blush. */}
        <span className="brand-word">Sonderly</span>
      </a>
      <nav>
        {SECTIONS.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : undefined}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}

import { useEffect, useRef, useState } from 'react'

// The app's sky background (SkyBackground.tsx): plum with four soft glows,
// plus a starfield, fixed behind the whole page. Each section marked
// `data-scene` gets its own glow arrangement (see index.css); whichever one is
// in the middle of the screen sets the scene, and the glows glide over.

function random(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

const rand = random(147)

// As in the app, one in three background stars twinkles (on one of three
// rhythms); the rest hold still at mixed opacities.
const STARS = Array.from({ length: 70 }, (_, i) => ({
  x: rand() * 100,
  y: rand() * 100,
  r: 0.5 + rand() * 1,
  opacity: 0.35 + rand() * 0.55,
  twinkle: i % 3 === 0 ? (i / 3) % 3 : -1,
  delay: rand() * 4,
}))

function useScene() {
  const [scene, setScene] = useState('home')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setScene((entry.target as HTMLElement).dataset.scene ?? 'home')
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    document.querySelectorAll('[data-scene]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return scene
}

// How far down the page you are, 0 at the top to 1 at the bottom, as --depth.
// Written straight to the element so scrolling doesn't re-render React.
function useDepth() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      el.style.setProperty('--depth', String(max > 0 ? Math.min(1, window.scrollY / max) : 0))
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
  }, [])
  return ref
}

export default function Sky() {
  const scene = useScene()
  const ref = useDepth()

  return (
    <div className="sky" data-scene={scene} ref={ref} aria-hidden="true">
      <div className="glow glow-navy-a" />
      <div className="glow glow-navy-b" />
      <div className="glow glow-dusk" />
      <div className="glow glow-blush" />
      <div className="sky-dark" />
      <svg className="sky-stars">
        {STARS.map((s, i) => (
          <circle
            key={i}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.r}
            className={s.twinkle >= 0 ? `twinkle twinkle-${s.twinkle}` : undefined}
            style={{ opacity: s.twinkle >= 0 ? undefined : s.opacity, animationDelay: `${-s.delay}s` }}
          />
        ))}
      </svg>
    </div>
  )
}

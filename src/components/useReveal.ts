import { useEffect } from 'react'

// Fades in every element marked `data-reveal` the first time it scrolls into
// view, by setting `data-revealed` on it. Add
// `style={{ '--reveal-delay': '120ms' }}` to stagger siblings.
//
// It's an attribute rather than a class so React re-renders (which rewrite
// `className`) can't wipe it, and a MutationObserver picks up elements that
// appear later (e.g. after hot reload), so nothing is left invisible.
export default function useReveal() {
  useEffect(() => {
    const reveal = (el: Element) => el.setAttribute('data-revealed', '')

    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('[data-reveal]').forEach(reveal)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target)
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )

    const watch = (root: ParentNode) => {
      root.querySelectorAll('[data-reveal]:not([data-revealed])').forEach((el) => io.observe(el))
    }
    watch(document)

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return
          if (node.matches('[data-reveal]:not([data-revealed])')) io.observe(node)
          watch(node)
        })
      }
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}

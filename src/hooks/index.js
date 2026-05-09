import { useEffect, useRef, useState } from 'react'

/**
 * useReveal — fires 'visible' when element enters viewport.
 * threshold: how much of the element must be visible
 * rootMargin: push the trigger point up
 */
export function useReveal(threshold = 0.1, rootMargin = '0px 0px -60px 0px') {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return [ref, visible]
}

/**
 * useCursor — tracks mouse position and manages hover states.
 */
export function useCursor() {
  useEffect(() => {
    const dot = document.getElementById('cursor-dot')
    const ring = document.getElementById('cursor-ring')
    if (!dot || !ring) return

    let mx = 0, my = 0, tx = 0, ty = 0
    let raf

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      dot.style.left = mx + 'px'
      dot.style.top = my + 'px'
    }

    const animate = () => {
      tx += (mx - tx) * 0.13
      ty += (my - ty) * 0.13
      ring.style.left = tx + 'px'
      ring.style.top = ty + 'px'
      raf = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(animate)

    // Hover detection — add your interactive selectors here
    const hoverEls = document.querySelectorAll(
      'a, button, .skill-card, .project-card, .lead-card, .social-card, [data-tip], .btn-red, .btn-ghost'
    )
    const enter = () => document.body.classList.add('cursor-hover')
    const leave = () => document.body.classList.remove('cursor-hover')
    hoverEls.forEach(el => { el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave) })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])
}

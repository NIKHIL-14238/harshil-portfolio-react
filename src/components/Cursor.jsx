import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mx = 0, my = 0, tx = 0, ty = 0, raf

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY
      dot.style.left = mx + 'px'
      dot.style.top  = my + 'px'
    }

    const animate = () => {
      tx += (mx - tx) * 0.13
      ty += (my - ty) * 0.13
      ring.style.left = tx + 'px'
      ring.style.top  = ty + 'px'
      raf = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(animate)

    // Attach hover class to interactive elements
    const sel = 'a, button, [data-tip], .btn-red, .btn-ghost'
    const addHover = () => document.body.classList.add('cursor-hover')
    const delHover = () => document.body.classList.remove('cursor-hover')

    // Re-query on interval so dynamically rendered elements are included
    let els = []
    const attach = () => {
      els.forEach(el => { el.removeEventListener('mouseenter', addHover); el.removeEventListener('mouseleave', delHover) })
      els = [...document.querySelectorAll(sel)]
      els.forEach(el => { el.addEventListener('mouseenter', addHover); el.addEventListener('mouseleave', delHover) })
    }
    attach()
    const iv = setInterval(attach, 2000)

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      clearInterval(iv)
    }
  }, [])

  return (
    <>
      <div id="cursor-dot"  ref={dotRef}  className="cursor-dot" />
      <div id="cursor-ring" ref={ringRef} className="cursor-ring" />
    </>
  )
}

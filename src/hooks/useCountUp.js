import { useRef, useEffect } from 'react'
import { useInView } from 'framer-motion'

/**
 * useCountUp
 * Animates a numeric counter from 0 to `target` when the returned ref
 * enters the viewport (via Framer Motion's useInView).
 *
 * @param {number}  target     - The final number to count up to
 * @param {number}  duration   - Animation duration in ms (default 1800)
 * @param {number}  startDelay - Delay before counting starts in ms (default 300)
 * @returns {React.RefObject}  - Attach to the DOM element that should display the count
 */
export function useCountUp(target, duration = 1800, startDelay = 300) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let startTs = null
    let raf

    const step = (ts) => {
      if (!startTs) startTs = ts + startDelay
      const elapsed = ts - startTs
      if (elapsed < 0) { raf = requestAnimationFrame(step); return }
      const progress = Math.min(elapsed / duration, 1)
      const ease     = 1 - Math.pow(1 - progress, 3) // easeOutCubic
      if (ref.current) {
        ref.current.textContent = Math.round(ease * target).toLocaleString('tr-TR')
      }
      if (progress < 1) raf = requestAnimationFrame(step)
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration, startDelay])

  return ref
}

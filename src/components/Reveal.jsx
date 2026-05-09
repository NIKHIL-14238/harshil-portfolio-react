import { motion } from 'framer-motion'
import { useReveal } from '../hooks'

const variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
}

/**
 * Reveal — wraps children in a scroll-triggered fade+slide animation.
 * delay: number in seconds (0, 0.1, 0.22, 0.36, 0.52...)
 */
export default function Reveal({ children, delay = 0, className = '', style = {} }) {
  const [ref, visible] = useReveal()

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={visible ? 'visible' : 'hidden'}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

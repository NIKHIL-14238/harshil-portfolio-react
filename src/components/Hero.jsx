import { motion, useScroll, useTransform } from 'framer-motion'
import { heroStats, personalInfo } from '../data/portfolioData'
import styles from './Hero.module.css'

const ease = [0.16, 1, 0.3, 1]

export default function Hero() {
  const { scrollY } = useScroll()
  const y  = useTransform(scrollY, [0, 500], [0, -90])
  const op = useTransform(scrollY, [0, 380], [1, 0])

  return (
    <section className={styles.hero} id="hero">
      {/* Layered backgrounds */}
      <div className={styles.bg} />
      <div className={styles.checkGrid} />
      <div className={styles.checkFine} />

      {/* Ambient red glow that follows center */}
      <div className={styles.glow} />

      {/* Main content — parallaxes up on scroll */}
      <motion.div className={styles.content} style={{ y, opacity: op }}>
        <motion.div
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {personalInfo.location} · Est. 2004
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.3, delay: 0.2, ease }}
        >
          <div className={styles.name1}>HARSHIL</div>
          <div className={styles.name2}>Srivastav.</div>
        </motion.div>

        <motion.p
          className={styles.tagline}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease }}
        >
          {personalInfo.tagline}
        </motion.p>

        <motion.div
          className={styles.buttons}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease }}
        >
          <a href="#experience" className="btn-red"><span>View Work</span></a>
          <a href="#contact"    className="btn-ghost">Say Hello</a>
        </motion.div>
      </motion.div>

      {/* Floating stats — right side */}
      <motion.div
        className={styles.stats}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 1.1 }}
      >
        {heroStats.map(({ number, sup, label, tip }) => (
          <div key={label} className={styles.stat} data-tip={tip}>
            <div className={styles.statNum}>
              {number}<sup>{sup}</sup>
            </div>
            <div className={styles.statLabel}>{label}</div>
          </div>
        ))}
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className={styles.scrollHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
      >
        <div className={styles.scrollLine} />
        <div className={styles.scrollText}>Scroll</div>
      </motion.div>
    </section>
  )
}

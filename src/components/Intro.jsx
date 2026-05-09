import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personalInfo } from '../data/portfolioData'
import styles from './Intro.module.css'

export default function Intro({ onDone }) {
  const [stage, setStage] = useState('gate') // 'gate' | 'show'
  const [phase, setPhase] = useState(0)
  const audioRef          = useRef(null)
  const timerRef          = useRef(null)

  const handleDone = useCallback(() => {
    clearTimeout(timerRef.current)
    const el = audioRef.current
    if (el && !el.paused) {
      let v = el.volume
      const fade = setInterval(() => {
        v = Math.max(0, v - 0.05)
        el.volume = v
        if (v <= 0) { clearInterval(fade); el.pause() }
      }, 70)
    }
    onDone()
  }, [onDone])

  // Called when user clicks Enter — browser now allows audio
  const handleEnter = useCallback(() => {
    setStage('show')
    const el = audioRef.current
    if (el) {
      el.volume = 0
      el.play()
        .then(() => {
          let v = 0
          const fi = setInterval(() => {
            v = Math.min(0.4, v + 0.02)
            el.volume = v
            if (v >= 0.4) clearInterval(fi)
          }, 60)
        })
        .catch(err => console.warn('Audio blocked:', err))
    }
    setTimeout(() => setPhase(1), 80)
    timerRef.current = setTimeout(handleDone, 5500)
  }, [handleDone])

  useEffect(() => () => clearTimeout(timerRef.current), [])

  return (
    <motion.div
      className={styles.intro}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
    >
      <audio ref={audioRef} src={personalInfo.audioSrc} loop preload="auto" />

      {/* ── GATE SCREEN ── */}
      <AnimatePresence>
        {stage === 'gate' && (
          <motion.div
            key="gate"
            className={styles.gate}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.gateCheck} />
            <div className={styles.vignette} />

            <motion.div
              className={styles.gateName}
              initial={{ opacity: 0, y: 32, filter: 'blur(14px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              H<span className={styles.micA}>A</span>RSHIL
            </motion.div>

            <motion.button
              className={styles.enterBtn}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              onClick={handleEnter}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className={styles.enterText}>Enter</span>
              <span className={styles.enterArrow}>→</span>
            </motion.button>

            <motion.div
              className={styles.gateHint}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.7 }}
            >
              🔊 Sound on for the full experience
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── CINEMATIC INTRO ── */}
      <AnimatePresence>
        {stage === 'show' && (
          <motion.div
            key="show"
            className={styles.show}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className={styles.checkBg}
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 1 ? 1 : 0 }}
              transition={{ duration: 1.2, delay: 0.2 }}
            />
            <div className={styles.vignette} />

            <motion.div
              className={styles.eyebrow}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: phase >= 1 ? 1 : 0, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
            >
              Founder · Builder · Performer
            </motion.div>

            <div className={styles.logoWrap}>
              <motion.div
                className={styles.logoText}
                initial={{ opacity: 0, y: 45, scale: 0.93, filter: 'blur(16px)' }}
                animate={{ opacity: phase >= 1 ? 1 : 0, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                H<span className={styles.micA}>A</span>RSHIL
              </motion.div>

              <motion.div
                className={styles.bar}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: phase >= 1 ? 1 : 0 }}
                transition={{ duration: 1.3, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                style={{ originX: 0.5 }}
              />
            </div>

            <motion.div
              className={styles.subtitle}
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 1 ? 1 : 0 }}
              transition={{ duration: 0.9, delay: 1.6 }}
            >
              product manager · developer relations · genesis founder
            </motion.div>

            <motion.button
              className={styles.skip}
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 1 ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 2.2 }}
              onClick={handleDone}
            >
              Skip intro ›
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

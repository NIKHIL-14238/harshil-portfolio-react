import Reveal from './Reveal'
import { personalInfo } from '../data/portfolioData'
import styles from './About.module.css'

export default function About() {
  return (
    <section className={`section ${styles.about}`} id="about">
      <div className="maxw">
        <div className={styles.grid}>

          {/* ── IMAGE SIDE ── */}
          <Reveal className={styles.imgWrap}>
            <div className={styles.imgFrame}>
              <img
                src={personalInfo.photoSrc}
                alt="Harshil Srivastav"
                className={styles.img}
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.parentElement.classList.add(styles.imgPlaceholder)
                }}
              />
              {/* Check-pattern overlay — shirt DNA on the photo */}
              <div className={styles.imgCheck} />
              {/* Cinematic gradient */}
              <div className={styles.imgGrad} />
              {/* Corner accent */}
              <div className={styles.corner} />
            </div>
            <div className={styles.caption}>
              SRM-IST Delhi NCR<br />Ghaziabad, UP
            </div>
          </Reveal>

          {/* ── TEXT SIDE ── */}
          <div>
            <Reveal><div className="s-label">01 — About</div></Reveal>
            <Reveal delay={0.12}>
              <h2 className="s-title">The Person<br />Behind the<br />Product.</h2>
            </Reveal>

            <Reveal delay={0.22}>
              <p className={styles.para}>
                Harshil is a <strong>Product Manager, Developer Relations lead, and Founder</strong> based
                out of Ghaziabad — currently pursuing B.Sc. in Computer Science at SRM-IST Delhi NCR (2023–2027).
              </p>
            </Reveal>

            <Reveal delay={0.32}>
              <p className={styles.para}>
                He founded <strong>Genesis Delhi NCR</strong>, a tech ecosystem that has driven{' '}
                <strong>50,000+ registrations</strong> across 45+ AI and Web3 events — coordinating a
                55-member core team, securing partnerships with Google, Microsoft, Stellar, and more.
              </p>
            </Reveal>

            <Reveal delay={0.38}>
              <p className={styles.para}>
                At <strong>Akai Space (IIT Bombay AI Startup)</strong>, he worked on NLP and LLM pipelines —
                improving model accuracy by 12%. He thinks in systems. He executes with calm.
              </p>
            </Reveal>

            <Reveal delay={0.48}>
              <blockquote className={styles.quote}>
                "The kind of professional who can lead a 1,200-person hackathon by day and bring
                down the house by night — sometimes the same day."
              </blockquote>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  )
}

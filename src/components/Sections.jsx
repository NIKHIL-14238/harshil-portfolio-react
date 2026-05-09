import Reveal from './Reveal'
import { skills, experience, projects, leadership, achievements, socials } from '../data/portfolioData'
import styles from './Sections.module.css'

/* ══════════════════════════════════
   SKILLS
══════════════════════════════════ */
export function Skills() {
  return (
    <section className={`section ${styles.skills}`} id="skills">
      <div className="maxw">
        <Reveal><div className="s-label">02 — Skills</div></Reveal>
        <Reveal delay={0.12}><h2 className="s-title">What's in the Toolkit.</h2></Reveal>
        <Reveal delay={0.22}><p className="s-subtitle">Technical depth. Product instinct. A dangerous combination.</p></Reveal>

        <Reveal delay={0.32}>
          <div className={styles.skillGrid}>
            {skills.map((sk) => (
              <div className={styles.skillCard} key={sk.category}>
                <div className={styles.skillCat}>{sk.category}</div>
                <div className={styles.skillTags}>
                  {sk.tags.map((t) => (
                    <div className={styles.skillTag} key={t.label} data-tip={t.tip || null}>
                      {t.label}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ══════════════════════════════════
   EXPERIENCE
══════════════════════════════════ */
export function Experience() {
  return (
    <section className={`section ${styles.experience}`} id="experience">
      <div className="maxw">
        <Reveal><div className="s-label">03 — Experience</div></Reveal>
        <Reveal delay={0.12}><h2 className="s-title">Where It's Been Done.</h2></Reveal>
        <Reveal delay={0.22}><p className="s-subtitle">A track record that speaks before he walks in the room.</p></Reveal>

        {experience.map((exp, i) => (
          <Reveal key={exp.role} delay={i * 0.12 + 0.25}>
            <div className={styles.expItem}>
              <div className={styles.expMeta}>
                <div className={styles.expPeriod}>{exp.period}</div>
                <div className={styles.expLoc}>{exp.location}</div>
              </div>
              <div className={styles.expContent}>
                <div className={styles.expRole}>{exp.role}</div>
                <div className={styles.expCompany}>{exp.company}</div>
                <ul className={styles.expBullets}>
                  {exp.bullets.map((b, j) => (
                    <li key={j} dangerouslySetInnerHTML={{ __html: b }} />
                  ))}
                </ul>
                <span className={styles.expTag}>{exp.tag}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ══════════════════════════════════
   PROJECTS
══════════════════════════════════ */
export function Projects() {
  return (
    <section className={`section ${styles.projects}`} id="projects">
      <div className="maxw">
        <Reveal><div className="s-label">04 — Projects</div></Reveal>
        <Reveal delay={0.12}><h2 className="s-title">Things That Actually Ship.</h2></Reveal>
        <Reveal delay={0.22}><p className="s-subtitle">Not side projects. Real users. Real impact.</p></Reveal>

        <Reveal delay={0.32}>
          <div className={styles.projGrid}>
            {projects.map((p) => (
              <div className={styles.projCard} key={p.number}>
                <div className={styles.projNum}>{p.number}</div>
                <div className={styles.projTitle}>{p.title}</div>
                <div className={styles.projDesc}>{p.description}</div>
                <div className={styles.projStack}>
                  {p.stack.map((s) => <span className={styles.projTag} key={s}>{s}</span>)}
                </div>
                <div className={styles.projMetrics}>
                  {p.metrics.map((m) => (
                    <div key={m.label}>
                      <div className={styles.metVal}>{m.value}</div>
                      <div className={styles.metLbl}>{m.label}</div>
                    </div>
                  ))}
                </div>
                <a href={p.link.url} target="_blank" rel="noreferrer" className={styles.projLink}>
                  {p.link.label}
                </a>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ══════════════════════════════════
   LEADERSHIP
══════════════════════════════════ */
export function Leadership() {
  return (
    <section className={`section ${styles.leadership}`} id="leadership">
      <div className="maxw">
        <Reveal><div className="s-label">05 — Leadership</div></Reveal>
        <Reveal delay={0.12}><h2 className="s-title">Rooms He's Run.</h2></Reveal>
        <Reveal delay={0.22}><p className="s-subtitle">Leadership isn't a title. It's showing up, again and again.</p></Reveal>

        <div className={styles.leadGrid}>
          {leadership.map((l, i) => (
            <Reveal key={l.role} delay={[0.1, 0.22, 0.34, 0.46][i] || 0.1}>
              <div className={styles.leadCard} data-tip={l.tip || null}>
                <div className={styles.leadIcon}>{l.icon}</div>
                <div className={styles.leadRole}>{l.role}</div>
                <div className={styles.leadOrg}>{l.org}</div>
                <div className={styles.leadPeriod}>{l.period}</div>
                <div className={styles.leadDesc}>{l.description}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════
   ACHIEVEMENTS
══════════════════════════════════ */
export function Achievements() {
  return (
    <section className={`section ${styles.achievements}`} id="achievements">
      <div className="maxw">
        <Reveal><div className="s-label">06 — Achievements</div></Reveal>
        <Reveal delay={0.12}><h2 className="s-title">The Numbers Don't Lie.</h2></Reveal>
        <Reveal delay={0.22}>
          <div className={styles.achGrid}>
            {achievements.map((a) => (
              <div className={styles.achItem} key={a.title} data-n={a.dataNum}>
                <div className={styles.achIcon}>{a.icon}</div>
                <div className={styles.achTitle}>{a.title}</div>
                <div className={styles.achDesc}>{a.description}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ══════════════════════════════════
   QUOTE INTERLUDE
══════════════════════════════════ */
export function QuoteInterlude() {
  return (
    <div className={styles.quoteSection}>
      <div className={styles.quoteCheck} />
      <div className={styles.quoteVign} />
      <div className={styles.quoteInner}>
        <Reveal>
          <blockquote className={styles.quoteText}>"This too shall pass."</blockquote>
          <div className={styles.quoteAttr}>— A reminder. Not a retreat.</div>
        </Reveal>
      </div>
    </div>
  )
}

/* ══════════════════════════════════
   SOCIAL
══════════════════════════════════ */
export function Social() {
  return (
    <section className={`section ${styles.social}`} id="social">
      <div className="maxw">
        <Reveal><div className="s-label">07 — Find Him</div></Reveal>
        <Reveal delay={0.12}><h2 className="s-title">On the Internet.</h2></Reveal>
        <Reveal delay={0.22}>
          <div className={styles.socGrid}>
            {socials.map((s) => (
              <a href={s.url} target="_blank" rel="noreferrer" className={styles.socCard} key={s.platform}>
                <div className={styles.socPlatform}>{s.platform}</div>
                <div className={styles.socHandle}>{s.handle}</div>
                <div className={styles.socArrow}>↗</div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ══════════════════════════════════
   CONTACT
══════════════════════════════════ */
export function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <div className={styles.contactGlow} />
      <div className={styles.contactInner}>
        <Reveal><div className={styles.contactPre}>Let's Build Something</div></Reveal>
        <Reveal delay={0.12}>
          <h2 className={styles.contactHeading}>
            Start a <em>Conversation.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.22}>
          <p className={styles.contactSub}>
            Whether it's a product idea, an event collab, or just a good conversation —
            Harshil's the kind of person who actually replies.
          </p>
        </Reveal>
        <Reveal delay={0.34}>
          <a href="tel:+917043388006" className={styles.contactPhone}>+91 70433 88006</a>
          <div className={styles.contactBtns}>
            <a href="tel:+917043388006" className="btn-red"><span>Call Directly</span></a>
            <a href="https://linkedin.com/in/harshil-srivastav" target="_blank" rel="noreferrer" className="btn-ghost">LinkedIn</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ══════════════════════════════════
   FOOTER
══════════════════════════════════ */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerLogo}>H<span>·</span>S</div>
      <div className={styles.footerCenter}>
        © 2025 Harshil Srivastav · Built with intention, not just code.
      </div>
      <div className={styles.footerEaster} data-tip="That makes two of us.">
        "Still figuring it out."
      </div>
    </footer>
  )
}

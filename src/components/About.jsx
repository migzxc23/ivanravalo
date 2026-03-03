import { motion } from 'framer-motion'

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-grid">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeIn}
          >
            <h2 className="about-heading">
              About
              <br />
              <span className="text-stroke">Me</span>
            </h2>
            <p className="about-text">
              I'm a professional video editor and post-production artist with credits
              on multiple Netflix series. I combine technical expertise in industry-standard
              tools with a sharp creative eye to deliver content that resonates with audiences
              at scale.
            </p>
            <p className="about-text">
              From long-form narrative editing for streaming platforms to punchy social
              media content that drives millions of views, I bring the same level of
              precision and storytelling instinct to every project.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeIn}
          >
            <div className="about-stats">
              <div>
                <div className="stat-number">Netflix</div>
                <div className="stat-label">Series Credits</div>
              </div>
              <div>
                <div className="stat-number">8M+</div>
                <div className="stat-label">Social Media Views</div>
              </div>
              <div>
                <div className="stat-number">3+</div>
                <div className="stat-label">Industry Software</div>
              </div>
              <div>
                <div className="stat-number">∞</div>
                <div className="stat-label">Creative Solutions</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

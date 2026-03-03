import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <motion.p
          className="hero-label"
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          Video Editor & Post-Production Artist
        </motion.p>

        <motion.h1
          className="hero-name"
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          Mark Ivan
          <br />
          Ravalo
        </motion.h1>

        <motion.p
          className="hero-title text-stroke"
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          Netflix • Social Media • Brand Content
        </motion.p>

        <motion.p
          className="hero-tags"
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          After Effects / Premiere Pro / Photoshop
        </motion.p>

        <motion.div
          className="hero-cta"
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <a href="#work" className="btn btn-filled">View Work</a>
          <a
            href="https://www.imdb.com/name/nm17190342/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            IMDB Profile →
          </a>
        </motion.div>
      </div>

      <motion.p
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        Scroll Down
      </motion.p>
    </section>
  )
}

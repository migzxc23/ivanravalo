import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

const netflixSeries = [
  { title: 'Incognito', url: 'https://www.imdb.com/title/tt32401874/' },
]

const netflixMovies = [
  { title: 'Hello, Love, Again', url: 'https://www.imdb.com/title/tt32401874/' },
  { title: 'My Love Will Make You Disappear', url: 'https://www.imdb.com/title/tt33092501/' },
  { title: 'Meet, Greet & Bye', url: 'https://www.imdb.com/title/tt35929110/' },
]

export default function Work() {
  return (
    <section className="work section" id="work">
      <div className="container">
        <motion.h2
          className="work-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          Selected
          <br />
          <span className="text-stroke">Work</span>
        </motion.h2>

        <motion.p
          className="work-sub text-stroke"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Featured Projects
        </motion.p>

        {/* === HOLCIM HERO CARD (Full Width Centerpiece) === */}
        <motion.div
          className="work-card work-card-hero"
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeUp}
        >
          <div className="work-hero-content">
            <div className="work-hero-text">
              <span className="work-badge viral">8M+ Views</span>
              <h3 className="work-card-title work-hero-title">Holcim Philippines</h3>
              <p className="work-card-desc">
                Produced social media video content for Holcim Philippines that
                achieved over 8 million views — demonstrating the ability to create
                scroll-stopping brand content that drives massive organic reach.
              </p>
              <p className="work-card-meta">Social Media • Brand Content • Viral</p>
              <a
                href="https://www.facebook.com/reel/935552202338772"
                target="_blank"
                rel="noopener noreferrer"
                className="work-card-link"
              >
                Watch Reel →
              </a>
            </div>
            <div className="work-hero-image">
              <img src="/images/holcim.png" alt="Holcim Philippines — 8M+ views social media content" />
            </div>
          </div>
        </motion.div>

        {/* === 3-COLUMN GRID BELOW === */}
        <div className="work-grid-three">
          {/* Netflix Series */}
          <motion.div
            className="work-card"
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={fadeUp}
          >
            <span className="work-badge netflix">Netflix Series</span>
            <h3 className="work-card-title">Netflix Series</h3>
            <p className="work-card-desc">
              Post-production on Netflix original series — editorial assembly
              to final delivery for a global streaming audience.
            </p>
            <ul className="work-credit-list">
              {netflixSeries.map((item) => (
                <li key={item.title}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
            <p className="work-card-meta">Post-Production • Editorial • Streaming</p>
          </motion.div>

          {/* Netflix Movies */}
          <motion.div
            className="work-card"
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={fadeUp}
          >
            <span className="work-badge netflix">Netflix Film</span>
            <h3 className="work-card-title">Netflix Movies</h3>
            <p className="work-card-desc">
              Editing credits on Netflix original films — cinema-grade quality
              for the world's largest streaming platform.
            </p>
            <ul className="work-credit-list">
              {netflixMovies.map((item) => (
                <li key={item.title}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
            <p className="work-card-meta">Film • Post-Production • Streaming</p>
            <a
              href="https://www.imdb.com/name/nm17190342/"
              target="_blank"
              rel="noopener noreferrer"
              className="work-card-link"
            >
              View All IMDB Credits →
            </a>
          </motion.div>

          {/* Brand & Social Content */}
          <motion.div
            className="work-card"
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={fadeUp}
          >
            <span className="work-badge">Brand</span>
            <h3 className="work-card-title">Brand & Social Content</h3>
            <p className="work-card-desc">
              End-to-end social media video production — from concept and
              storyboard through editing, motion graphics, and platform-optimized
              delivery.
            </p>
            <p className="work-card-meta">Motion Graphics • Ads • Engagement</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

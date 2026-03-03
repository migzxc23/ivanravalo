import { motion } from 'framer-motion'

const software = [
  { name: 'After Effects', logo: '/images/After-Effects-Symbol.png' },
  { name: 'Premiere Pro', logo: '/images/premiere-cc-logo-black-and-white.png' },
  { name: 'Photoshop', logo: '/images/photoshop.png' },
]

const skills = [
  'Video Editing & Post-Production',
  'Motion Graphics & Visual Effects',
  'Color Grading & Correction',
  'Social Media Content Strategy',
  'Brand Visual Identity',
  'Thumbnail & Graphic Design',
  'Content Marketing & Ad Creatives',
  'Virtual Assistant Media Support',
]

const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="skills-header">
          <motion.h2
            className="skills-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            Skills &
            <br />
            <span className="text-stroke">Expertise</span>
          </motion.h2>
        </div>

        <motion.h3
          className="skills-sub"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Software
        </motion.h3>

        <div className="software-grid">
          {software.map((sw, i) => (
            <motion.div
              key={sw.name}
              className="software-card"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariant}
            >
              <img className="software-logo" src={sw.logo} alt={sw.name} />
              <div className="software-name">{sw.name}</div>
            </motion.div>
          ))}
        </div>

        <motion.h3
          className="skills-sub"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          What I Do
        </motion.h3>

        <div className="skills-grid">
          {skills.map((skill, i) => (
            <motion.div
              key={skill}
              className="skill-card"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariant}
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

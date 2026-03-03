import { motion } from 'framer-motion'

const contactInfo = [
  {
    label: 'Email',
    value: 'markivanravalo08@gmail.com',
    href: 'mailto:markivanravalo08@gmail.com',
  },
  {
    label: 'WhatsApp / Viber',
    value: '+63 956 443 2041',
    href: 'https://wa.me/639564432041',
  },
  {
    label: 'Facebook',
    value: 'markivan.ravalo',
    href: 'https://www.facebook.com/markivan.ravalo',
  },
  {
    label: 'IMDB',
    value: 'Mark Ivan Ravalo',
    href: 'https://www.imdb.com/name/nm17190342/',
  },
]

export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <motion.h2
          className="contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          Let's Work
          <br />
          <span className="text-stroke">Together</span>
        </motion.h2>

        <motion.p
          className="contact-sub text-stroke"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Available for Freelance & Full-Time
        </motion.p>

        <motion.p
          className="contact-text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Whether you need a Netflix-quality editor, a social media content machine,
          or a reliable post-production partner — I'm ready to bring your vision to life.
        </motion.p>

        <motion.div
          className="contact-details"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {contactInfo.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <span className="contact-item-label">{item.label}</span>
              <span className="contact-item-value">{item.value}</span>
            </a>
          ))}
        </motion.div>

        <motion.div
          className="contact-links"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <a href="mailto:markivanravalo08@gmail.com" className="btn btn-filled">
            Get In Touch
          </a>
          <a
            href="https://wa.me/639564432041"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import ContactForm from '@/components/ContactForm'

const socials = [
  { name: 'GitHub', href: 'https://github.com/Shantanubodkhe' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/shantanu-bodkhe-7331a6258/' },
  { name: 'Email', href: 'mailto:shantanubodkhe1234@gmail.com' },
]

export default function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Info */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 flex flex-col justify-between"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-light">
              GET IN TOUCH
            </span>
            <h2
              className="mt-3 font-serif text-3xl font-bold tracking-tight text-cloud-white sm:text-5xl"
              style={{ textShadow: '0 2px 16px rgba(8, 35, 62, 0.45)' }}
            >
              Let&apos;s Build <span className="text-sky-light">Together</span>.
            </h2>
            <p
              className="mt-4 text-[18px] leading-[1.6] text-cloud-white/90"
              style={{ textShadow: '0 1px 8px rgba(8, 35, 62, 0.5)' }}
            >
              Have a high-impact product, AI workflow, or full-stack system in mind? Drop a message
              and let&apos;s ship something extraordinary.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target={social.name === 'Email' ? undefined : '_blank'}
                rel={social.name === 'Email' ? undefined : 'noopener noreferrer'}
                className="glass-surface rounded-full px-4 py-2 font-mono text-xs text-cloud-white transition-all hover:bg-white/20 hover:border-white/45"
              >
                {social.name} ↗
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
        >
          <ContactForm />
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-8 text-center sm:flex-row sm:text-left">
        <p className="font-mono text-xs text-cloud-muted">
          © {new Date().getFullYear()} Shantanu Atul Bodkhe. Built with React, Vite &amp; Framer Motion.
        </p>
        <p className="font-mono text-xs text-cloud-muted">
          Full-Stack Developer · AI-Native Product Engineer
        </p>
      </footer>
    </section>
  )
}

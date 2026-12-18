import { motion } from 'framer-motion'

const noteworthyProjects = [
  {
    number: '01',
    title: 'AIforBusiness',
    description:
      'A platform where small businesses can use AI to automate their tasks and improve their productivity.',
    tags: ['Next.js', 'AI Agents', 'Automation'],
  },
  {
    number: '02',
    title: 'Dental-Clinic',
    description:
      'A comprehensive management platform for dental practices to streamline appointments and patient data.',
    tags: ['PostgreSQL', 'Auth', 'Dashboard'],
  },
  {
    number: '03',
    title: 'Vishvakosha',
    description:
      'Strategic landing pages and conversion funnels for global logistics and manufacturing firms.',
    tags: ['Conversion', 'UI/UX', 'Performance'],
  },
]

export default function Projects() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
      {/* Heading with thin horizontal line */}
      <div className="mb-12 flex items-center gap-6">
        <h2
          className="font-serif text-2xl font-bold tracking-tight text-cloud-white sm:text-3xl whitespace-nowrap"
          style={{ textShadow: '0 2px 16px rgba(8, 35, 62, 0.45)' }}
        >
          Other Noteworthy <span className="text-sky-light">Projects</span>
        </h2>
        <div className="h-px flex-1 bg-white/25" />
      </div>

      {/* 3-Column Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {noteworthyProjects.map((project, index) => (
          <motion.article
            key={project.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card rounded-2xl p-7 flex flex-col justify-between"
          >
            <div>
              <span className="font-mono text-xs font-semibold tracking-widest text-sky-light">
                {project.number}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold text-cloud-white">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cloud-muted">
                {project.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/20">
              {project.tags.map((tag) => (
                <span key={tag} className="font-mono text-[11px] text-cloud-muted">
                  #{tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

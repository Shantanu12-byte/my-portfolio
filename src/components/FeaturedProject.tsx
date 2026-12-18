import { motion } from 'framer-motion'

const techChips = ['React Native', 'Supabase', 'Node.js', 'PostgreSQL']

const metrics = [
  { value: '10x', label: 'Development Speed' },
  { value: '< 100ms', label: 'Latency' },
  { value: '99.9%', label: 'Uptime' },
]

export default function FeaturedProject() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="mb-14 max-w-3xl"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-light">
          MAJOR WORKS
        </span>
        <h2
          className="mt-3 font-serif text-3xl font-bold tracking-tight text-cloud-white sm:text-5xl"
          style={{ textShadow: '0 2px 16px rgba(8, 35, 62, 0.45)' }}
        >
          Featured <span className="text-sky-light">Showcase</span>
        </h2>
        <p
          className="mt-4 text-[18px] leading-[1.6] text-cloud-white/90"
          style={{ textShadow: '0 1px 8px rgba(8, 35, 62, 0.5)' }}
        >
          A deep dive into high-impact products engineered for scale, performance, and user delight.
        </p>
      </motion.div>

      {/* Large Two-Column Card */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="glass-card rounded-2xl p-6 sm:p-10 lg:p-12"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="glass-surface inline-block rounded-full px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-sky-light">
              MAJOR PROJECT
            </span>

            <h3 className="font-serif text-3xl font-bold text-cloud-white sm:text-4xl">CodeNid</h3>

            <p className="text-sm sm:text-base leading-relaxed text-cloud-muted">
              A high-performance developer social ecosystem. Featuring real-time &apos;Campus&apos; hubs,
              AI-driven news aggregation, and automated project indexing.
            </p>

            {/* Tech Chips */}
            <div className="flex flex-wrap gap-2">
              {techChips.map((chip) => (
                <span
                  key={chip}
                  className="glass-surface rounded-full px-3 py-1 font-mono text-xs text-cloud-white"
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-3 gap-4 border-y border-white/20 py-5">
              {metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="font-serif text-2xl font-bold text-sky-light sm:text-3xl">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs text-cloud-muted">{metric.label}</div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="https://codenid.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-sky-deep transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(8,35,62,0.3)]"
              >
                View Live Project <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Right Column: Tilted Floating Mockup */}
          <div className="relative lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-md">
              <motion.div
                whileHover={{ rotate: 0, y: -4 }}
                transition={{ duration: 0.4 }}
                className="relative overflow-hidden rounded-2xl border border-white/25 bg-sky-deep/60 shadow-2xl lg:-rotate-2"
              >
                <img
                  src="/assets/codenid-mockup.png"
                  alt="CodeNid app mockup"
                  className="aspect-[16/10] w-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget
                    target.style.display = 'none'
                    const fallback = target.nextElementSibling as HTMLElement | null
                    if (fallback) fallback.style.display = 'flex'
                  }}
                />
                <div
                  style={{ display: 'none' }}
                  className="aspect-[16/10] w-full flex-col justify-between bg-sky-deep/70 p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-sky-light">codenid.app</span>
                    <span className="h-2 w-2 rounded-full bg-sky-light" />
                  </div>
                  <div>
                    <div className="font-serif text-2xl font-bold text-cloud-white">CodeNid Hub</div>
                    <p className="mt-1 font-mono text-xs text-cloud-muted">
                      Campus Sync · AI Feed · Project Index
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge */}
              <div className="glass-surface absolute -bottom-4 left-4 right-4 sm:left-auto sm:right-4 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] text-cloud-white shadow-lg">
                <span className="h-2 w-2 rounded-full bg-sky-light animate-pulse" />
                <span>REAL-TIME SYNC · Active Connections: 1.2k</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: '4+', label: 'Projects Shipped in Record Time' },
  { value: '10x', label: 'Development Speed via Vibe Coding' },
  { value: '100%', label: 'Full-Stack Ownership (Auth to Deployment)' },
]

const promptText =
  'prompt: Build a modern, high-performance Auth flow with Bcrypt, connect to a PostgreSQL DB, and deploy a dashboard in dark mode.'

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const [typedPrompt, setTypedPrompt] = useState('')
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setTypedPrompt(promptText)
      setStep(3)
      return
    }

    let index = 0
    const interval = setInterval(() => {
      index += 2
      if (index >= promptText.length) {
        setTypedPrompt(promptText)
        clearInterval(interval)
        setTimeout(() => setStep(1), 300)
        setTimeout(() => setStep(2), 900)
        setTimeout(() => setStep(3), 1500)
      } else {
        setTypedPrompt(promptText.slice(0, index))
      }
    }, 18)

    return () => clearInterval(interval)
  }, [isInView])

  return (
    <section ref={sectionRef} className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="mb-14 max-w-3xl"
      >
        <h2
          className="font-serif text-3xl font-bold tracking-tight text-cloud-white sm:text-5xl"
          style={{ textShadow: '0 2px 16px rgba(8, 35, 62, 0.45)' }}
        >
          The AI-Native <span className="text-sky-light">Product Engineer</span>.
        </h2>
        <p
          className="mt-4 text-[18px] leading-[1.6] text-cloud-white/90"
          style={{ textShadow: '0 1px 8px rgba(8, 35, 62, 0.5)' }}
        >
          I don&apos;t just code; I ship. While others spend weeks on a single feature, I spend hours.
        </p>
      </motion.div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Card: The 10x Edge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card rounded-2xl p-8 lg:col-span-5 flex flex-col justify-between"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-light">
              The 10x Edge
            </span>
            <div className="mt-8 space-y-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-b border-white/20 pb-6 last:border-none last:pb-0"
                >
                  <div className="font-serif text-4xl font-bold text-sky-light sm:text-5xl">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-sm text-cloud-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Card: macOS Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-2xl overflow-hidden lg:col-span-7 flex flex-col"
        >
          {/* Terminal Header */}
          <div className="flex items-center justify-between border-b border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
              <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
              <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
            </div>
            <span className="font-mono text-xs text-cloud-muted">vibe-coding-session.sh</span>
            <div className="w-10" />
          </div>

          {/* Terminal Body */}
          <div
            className="flex-1 p-6 font-mono text-xs sm:text-sm leading-relaxed space-y-4"
            style={{ backgroundColor: 'rgba(8, 35, 62, 0.45)' }}
          >
            <div className="text-cloud-white">
              <span className="text-sky-light">$ </span>
              {typedPrompt}
              {step === 0 && (
                <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-white align-middle" />
              )}
            </div>

            {step >= 1 && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-sky-light"
              >
                ✓ Generating schema models...
              </motion.div>
            )}

            {step >= 2 && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-cloud-muted"
              >
                Weaving business logic...
              </motion.div>
            )}

            {step >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-xl border border-sky-light/40 bg-sky-blue/20 p-4 text-cloud-white"
              >
                <span className="font-semibold text-sky-light">Deployment Live: </span>
                <a
                  href="https://dental-clinic-app.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-sky-light/60 underline-offset-4 hover:text-sky-light transition-colors break-all"
                >
                  https://dental-clinic-app.vercel.app
                </a>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

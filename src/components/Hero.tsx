import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const branches = [
  {
    id: 'about',
    label: 'About',
    to: '/about',
    external: false,
    // Curved arrow from left-upper head going up-left
    path: 'M 330 220 C 315 165, 265 140, 200 140',
    arrowHead: 'M 212 132 L 198 140 L 212 149',
    labelStyle: { left: '16%', top: '12%' },
    delay: 0,
  },
  {
    id: 'contact',
    label: 'Contact',
    to: '/contact',
    external: false,
    // Curved arrow from left head going left-up
    path: 'M 305 275 C 255 278, 222 252, 198 220',
    arrowHead: 'M 196 234 L 197 218 L 212 225',
    labelStyle: { left: '4%', top: '26%' },
    delay: 0.08,
  },
  {
    id: 'projects',
    label: 'Projects',
    to: '/projects',
    external: false,
    // Curved arrow from right-upper head going up-right
    path: 'M 470 220 C 485 165, 535 140, 600 140',
    arrowHead: 'M 588 132 L 602 140 L 588 149',
    labelStyle: { right: '11%', top: '12%' },
    delay: 0.04,
  },
  {
    id: 'socials',
    label: 'Socials',
    to: 'https://github.com/Shantanu12-byte',
    external: true,
    // Curved arrow from right head going right-up
    path: 'M 495 275 C 545 278, 578 252, 602 220',
    arrowHead: 'M 588 225 L 603 218 L 604 234',
    labelStyle: { right: '6%', top: '26%' },
    delay: 0.12,
  },
]

export default function Hero() {
  const [showBranches, setShowBranches] = useState(false)

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-2 sm:px-6"
    >
      {/* Huge translucent name spanning behind the character */}
      <h1
        aria-label="Shantanu"
        className="pointer-events-none select-none text-center font-sans font-black uppercase leading-none tracking-[-0.04em] whitespace-nowrap"
        style={{
          fontSize: 'clamp(4rem, 18.5vw, 17rem)',
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.3) 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          filter: 'drop-shadow(0 8px 32px rgba(5, 11, 43, 0.35))',
        }}
      >
        SHANTANU
      </h1>

      {/* Interactive Character + Curved Branching Links (hover-only) */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 inline-flex items-end justify-center"
        onMouseEnter={() => setShowBranches(true)}
        onMouseLeave={() => setShowBranches(false)}
      >
        {/* Curved Branching Arrows SVG */}
        <AnimatePresence>
          {showBranches && (
            <div
              className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 z-30"
              style={{ width: 'min(96vw, 800px)', height: '78vh' }}
            >
              <svg
                viewBox="0 0 800 600"
                className="h-full w-full overflow-visible"
                fill="none"
              >
                {branches.map((b) => (
                  <g key={b.id}>
                    {/* Outer blue glow stroke */}
                    <motion.path
                      d={b.path}
                      stroke="rgba(30, 100, 220, 0.85)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      exit={{ pathLength: 0, opacity: 0 }}
                      transition={{ duration: 0.45, delay: b.delay, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <motion.path
                      d={b.arrowHead}
                      stroke="rgba(30, 100, 220, 0.85)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.25, delay: b.delay + 0.28 }}
                    />
                    {/* Inner crisp white stroke */}
                    <motion.path
                      d={b.path}
                      stroke="#FFFFFF"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      exit={{ pathLength: 0, opacity: 0 }}
                      transition={{ duration: 0.45, delay: b.delay, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <motion.path
                      d={b.arrowHead}
                      stroke="#FFFFFF"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.25, delay: b.delay + 0.28 }}
                    />
                  </g>
                ))}
              </svg>

              {/* Handwritten Branch Labels (clickable) */}
              {branches.map((b) => (
                <motion.div
                  key={b.id}
                  className="pointer-events-auto absolute"
                  style={b.labelStyle}
                  initial={{ opacity: 0, y: 8, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.92 }}
                  transition={{ duration: 0.3, delay: b.delay + 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {b.external ? (
                    <a
                      href={b.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-3xl sm:text-4xl md:text-5xl font-bold text-white transition-transform hover:scale-110"
                      style={{
                        fontFamily: "'Caveat', cursive",
                        textShadow: '0 2px 14px rgba(5, 11, 43, 0.75)',
                      }}
                    >
                      {b.label}
                    </a>
                  ) : (
                    <Link
                      to={b.to}
                      className="block text-3xl sm:text-4xl md:text-5xl font-bold text-white transition-transform hover:scale-110"
                      style={{
                        fontFamily: "'Caveat', cursive",
                        textShadow: '0 2px 14px rgba(5, 11, 43, 0.75)',
                      }}
                    >
                      {b.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Centered Character Cutout */}
        <motion.img
          src="/assets/hero-character.png?v=2"
          alt="Shantanu"
          className="select-none h-[58vh] sm:h-[68vh] md:h-[74vh] w-auto max-w-[92vw] object-contain object-bottom cursor-pointer drop-shadow-[0_12px_36px_rgba(5,11,43,0.55)]"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </section>
  )
}

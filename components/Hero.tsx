'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import AnimatedBackground from './AnimatedBackground'

const fadeUp = {
    hidden: { opacity: 0, y: 48 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
    }),
}

/* ─── Typewriter ─── */
const roles = ['Full-Stack Developer', 'UI/UX Enthusiast', 'Open Source Contributor', 'Problem Solver']

function Typewriter({ active }: { active: boolean }) {
    const [index, setIndex] = useState(0)
    const [displayed, setDisplayed] = useState('')
    const [deleting, setDeleting] = useState(false)

    useEffect(() => {
        if (!active) return
        const current = roles[index % roles.length]
        let timeout: ReturnType<typeof setTimeout>
        if (!deleting && displayed.length < current.length) {
            timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60)
        } else if (!deleting && displayed.length === current.length) {
            timeout = setTimeout(() => setDeleting(true), 1800)
        } else if (deleting && displayed.length > 0) {
            timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 35)
        } else {
            setDeleting(false); setIndex(i => i + 1)
        }
        return () => clearTimeout(timeout)
    }, [displayed, deleting, index, active])

    return (
        <span className="text-blue-400 font-mono">
            {displayed}
            <span className="cursor-blink text-blue-300">|</span>
        </span>
    )
}

/* ─── Main Hero ─── */
export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
        >
            <div className="absolute inset-0 z-0"><AnimatedBackground /></div>
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#060610]/40 via-transparent to-[#060610]/95 pointer-events-none" />
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#060610]/40 via-transparent to-[#060610]/40 pointer-events-none" />

            {/* Hero Content */}
            <div className="relative z-20 w-full max-w-5xl mx-auto px-6 flex flex-col items-center text-center gap-6 pt-16">

                {/* Status pill */}
                <motion.div
                    variants={fadeUp} initial="hidden" animate="visible" custom={0.1}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-v2 text-[10px] sm:text-xs text-blue-400/80 tracking-[0.2em] uppercase mb-4"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    Available for high-impact projects
                </motion.div>

                {/* Headline — animated on scroll/mount */}
                <motion.div
                    variants={fadeUp} initial="hidden" animate="visible" custom={0.2}
                    className="flex flex-col items-center gap-3 w-full"
                >
                    {/* Terminal greeting */}
                    <div className="font-mono text-xs sm:text-sm text-blue-400/50 tracking-widest mb-2 flex items-center gap-2">
                        <span className="text-emerald-400/50">guest@portfolio</span>
                        <span className="text-white/20">:</span>
                        <span className="text-purple-400/60">~/welcome</span>
                        <span className="text-white/30 animate-pulse">$</span>
                        <span className="text-white/80">cat intro.md</span>
                    </div>

                    {/* Main headline with warm glow */}
                    <h1 className="text-5xl sm:text-7xl lg:text-9xl font-bold tracking-tighter leading-[0.9] mb-4"
                        style={{
                            textShadow: '0 0 40px rgba(96,165,250,0.15), 0 0 100px rgba(139,92,246,0.1)',
                        }}
                    >
                        <span className="gradient-text uppercase">Building the</span>
                        <br />
                        <span className="text-white/95">Next Digital.</span>
                    </h1>

                    {/* Typewriter */}
                    <div className="text-xl sm:text-2xl text-white/60 font-medium mb-6">
                        I am an <Typewriter active={true} />
                    </div>

                    {/* Subtitle */}
                    <p className="max-w-2xl text-sm sm:text-lg text-white/40 leading-relaxed font-light mb-8">
                        Specializing in high-performance web products where <span className="text-white/70">advanced code meets intuitive design</span>. 
                        Engineering scalable systems with 10x velocity.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                        <motion.a
                            href="#projects"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-10 py-4 rounded-full bg-white text-black text-sm font-bold tracking-wider hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300"
                        >
                            EXPLORE WORK →
                        </motion.a>
                        <Link
                            href="/contact"
                            className="px-10 py-4 rounded-full glass-v2 text-sm font-semibold text-white/80 hover:text-white hover:bg-white/5 transition-all duration-300"
                        >
                            GET IN TOUCH
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8 sm:gap-20 pt-16 mt-8 border-t border-white/5">
                        {[
                            { val: '10x', label: 'Dev Speed', color: 'from-emerald-400 to-cyan-400' },
                            { val: '20+', label: 'Products', color: 'from-blue-400 to-purple-400' },
                            { val: '100%', label: 'Ownership', color: 'from-pink-400 to-orange-400' },
                        ].map(s => (
                            <div key={s.label} className="text-center group">
                                <div className={`text-2xl sm:text-4xl font-black bg-gradient-to-r ${s.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500`}>{s.val}</div>
                                <div className="text-[10px] sm:text-xs text-white/30 tracking-[0.2em] uppercase mt-2 font-mono">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
            >
                <span className="text-xs text-white/25 tracking-widest uppercase font-mono">scroll</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                    className="w-px h-10 bg-gradient-to-b from-blue-400/40 to-transparent"
                />
            </motion.div>
        </section>
    )
}

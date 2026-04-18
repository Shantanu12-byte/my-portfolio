'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const skills = [
    {
        name: 'JavaScript',
        level: 92,
        color: 'from-yellow-400 to-yellow-600',
        glow: 'rgba(234,179,8,0.4)',
        icon: (
            <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
                <rect width="32" height="32" rx="4" fill="#F7DF1E" />
                <path d="M9.5 24.5L11.8 23.1C12.2 23.9 12.6 24.5 13.6 24.5C14.6 24.5 15.1 24.1 15.1 22.7V13.5H17.9V22.8C17.9 25.7 16.2 27 13.8 27C11.6 27 10.3 25.8 9.5 24.5Z" fill="#323330" />
                <path d="M19.3 24.2L21.6 22.9C22.2 23.9 23 24.6 24.4 24.6C25.6 24.6 26.4 24 26.4 23.1C26.4 22.1 25.6 21.7 24.3 21.1L23.6 20.8C21.6 19.9 20.2 18.8 20.2 16.6C20.2 14.6 21.7 13 24.1 13C25.9 13 27.1 13.6 28 15.2L25.8 16.6C25.3 15.7 24.8 15.3 24.1 15.3C23.3 15.3 22.8 15.8 22.8 16.6C22.8 17.6 23.3 18 24.5 18.5L25.2 18.8C27.6 19.9 29 20.9 29 23.2C29 25.6 27.1 27.1 24.5 27.1C22 27.1 20.3 25.9 19.3 24.2Z" fill="#323330" />
            </svg>
        ),
    },
    {
        name: 'TypeScript',
        level: 85,
        color: 'from-blue-500 to-blue-700',
        glow: 'rgba(59,130,246,0.4)',
        icon: (
            <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
                <rect width="32" height="32" rx="4" fill="#3178C6" />
                <path d="M18.5 21.5V24.2C18.9 24.4 19.4 24.6 20 24.7C20.6 24.8 21.2 24.9 21.9 24.9C22.5 24.9 23.1 24.8 23.7 24.6C24.3 24.4 24.8 24.2 25.2 23.8C25.7 23.5 26 23.1 26.3 22.6C26.6 22.1 26.7 21.5 26.7 20.8C26.7 20.3 26.6 19.9 26.5 19.5C26.4 19.1 26.1 18.8 25.9 18.5C25.6 18.2 25.3 17.9 24.9 17.7C24.5 17.5 24.1 17.2 23.6 17C23.2 16.8 22.9 16.7 22.6 16.5C22.4 16.4 22.1 16.2 21.9 16.1C21.7 16 21.6 15.8 21.5 15.7C21.4 15.5 21.3 15.4 21.3 15.2C21.3 15 21.4 14.9 21.5 14.7C21.6 14.6 21.8 14.5 21.9 14.4C22.1 14.3 22.3 14.3 22.6 14.2C22.8 14.2 23.1 14.2 23.3 14.2C23.5 14.2 23.8 14.2 24.1 14.3C24.4 14.4 24.6 14.4 24.9 14.5C25.1 14.6 25.4 14.7 25.6 14.8C25.8 14.9 26 15.1 26.1 15.2V12.7C25.7 12.5 25.3 12.4 24.8 12.3C24.3 12.2 23.8 12.1 23.1 12.1C22.5 12.1 21.9 12.2 21.3 12.4C20.7 12.6 20.2 12.8 19.8 13.2C19.4 13.5 19 14 18.8 14.5C18.5 15 18.4 15.6 18.4 16.3C18.4 17.2 18.6 17.9 19.1 18.5C19.6 19.1 20.3 19.6 21.3 20C21.7 20.2 22.1 20.4 22.4 20.5C22.7 20.7 23 20.8 23.2 21C23.4 21.2 23.6 21.3 23.7 21.5C23.8 21.7 23.9 21.9 23.9 22.1C23.9 22.3 23.8 22.5 23.7 22.6C23.6 22.7 23.5 22.9 23.3 23C23.1 23.1 22.9 23.1 22.7 23.2C22.4 23.2 22.2 23.3 21.9 23.3C21.2 23.3 20.6 23.1 20 22.9C19.4 22.7 18.9 22.1 18.5 21.5ZM15 12.5H18.7V10H8V12.5H11.7V25H15V12.5Z" fill="white" />
            </svg>
        ),
    },
    {
        name: 'Python',
        level: 88,
        color: 'from-blue-400 to-yellow-400',
        glow: 'rgba(96,165,250,0.4)',
        icon: (
            <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
                <defs>
                    <linearGradient id="py1" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#387EB8" />
                        <stop offset="100%" stopColor="#366994" />
                    </linearGradient>
                    <linearGradient id="py2" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#FFE052" />
                        <stop offset="100%" stopColor="#FFC331" />
                    </linearGradient>
                </defs>
                <path d="M15.9 3C11.5 3 11.8 4.9 11.8 4.9V7H16V7.5H9.5C9.5 7.5 7 7.2 7 11.6C7 16 9.1 15.9 9.1 15.9H10.5V13.3C10.5 13.3 10.4 11.1 12.8 11.1H19.9C19.9 11.1 22.1 11.1 22.1 9C22.1 6.9 21.9 5.1 21.9 5.1C21.9 5.1 21.7 3 16.9 3H15.9Z" fill="url(#py1)" />
                <path d="M16.1 29C20.5 29 20.2 27.1 20.2 27.1V24.5H16V24H22.5C22.5 24 25 24.3 25 19.9C25 15.5 22.9 15.6 22.9 15.6H21.5V18.2C21.5 18.2 21.6 20.4 19.2 20.4H12.1C12.1 20.4 9.9 20.4 9.9 22.5V26.5C9.9 26.5 10.1 29 15 29H16.1Z" fill="url(#py2)" />
                <circle cx="13" cy="5.5" r="1" fill="white" />
                <circle cx="19" cy="26.5" r="1" fill="white" />
            </svg>
        ),
    },
    {
        name: 'Node.js',
        level: 82,
        color: 'from-green-400 to-green-700',
        glow: 'rgba(34,197,94,0.4)',
        icon: (
            <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
                <path d="M16 3L4 9.5V22.5L16 29L28 22.5V9.5L16 3Z" fill="#339933" />
                <path d="M16 7.5L8 12V20L16 24.5L24 20V12L16 7.5Z" fill="#339933" />
                <path d="M14.5 19.5V14L11 11.5V18L14.5 19.5Z" fill="white" opacity="0.9" />
                <path d="M17.5 19.5V14L21 11.5V18L17.5 19.5Z" fill="white" opacity="0.7" />
                <path d="M16 13L12.5 11L16 9L19.5 11L16 13Z" fill="white" />
            </svg>
        ),
    },
    {
        name: 'React',
        level: 90,
        color: 'from-cyan-400 to-blue-500',
        glow: 'rgba(6,182,212,0.4)',
        icon: (
            <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
                <circle cx="16" cy="16" r="3" fill="#61DAFB" />
                <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.5" fill="none" />
                <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.5" fill="none" transform="rotate(60 16 16)" />
                <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" strokeWidth="1.5" fill="none" transform="rotate(120 16 16)" />
            </svg>
        ),
    },
    {
        name: 'Next.js',
        level: 87,
        color: 'from-gray-300 to-white',
        glow: 'rgba(255,255,255,0.2)',
        icon: (
            <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
                <circle cx="16" cy="16" r="14" fill="black" />
                <path d="M10 22V10L24 22V10" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        name: 'PostgreSQL',
        level: 75,
        color: 'from-blue-300 to-blue-600',
        glow: 'rgba(147,197,253,0.3)',
        icon: (
            <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
                <ellipse cx="16" cy="9" rx="9" ry="4.5" fill="#336791" />
                <path d="M7 9V23C7 25.5 11 27.5 16 27.5C21 27.5 25 25.5 25 23V9" fill="#336791" stroke="#336791" />
                <path d="M25 9C25 11.5 21 13.5 16 13.5C11 13.5 7 11.5 7 9" stroke="white" strokeWidth="1.5" fill="none" />
                <path d="M25 16C25 18.5 21 20.5 16 20.5C11 20.5 7 18.5 7 16" stroke="white" strokeWidth="1" fill="none" strokeOpacity="0.5" />
            </svg>
        ),
    },
    {
        name: 'Docker',
        level: 70,
        color: 'from-sky-400 to-blue-500',
        glow: 'rgba(14,165,233,0.3)',
        icon: (
            <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
                <rect x="3" y="14" width="4" height="3" rx="0.5" fill="#2496ED" />
                <rect x="8.5" y="14" width="4" height="3" rx="0.5" fill="#2496ED" />
                <rect x="14" y="14" width="4" height="3" rx="0.5" fill="#2496ED" />
                <rect x="14" y="9" width="4" height="3" rx="0.5" fill="#2496ED" />
                <rect x="19.5" y="14" width="4" height="3" rx="0.5" fill="#2496ED" />
                <rect x="8.5" y="9" width="4" height="3" rx="0.5" fill="#2496ED" />
                <path d="M28 16.5C27.2 15.8 25.8 15.6 24.9 15.7C24.7 14.3 23.7 13.1 22.5 12.5L21.7 12L21.2 12.9C20.8 13.7 20.6 14.6 20.7 15.5C20.8 16 21 16.5 21.3 16.9C20.7 17.2 19.8 17.4 19 17.4H4.1C3.8 19 4.3 20.8 5.4 22C6.6 23.3 8.4 24 10.9 24C16.8 24 21.2 21.3 23.3 16.5C24.3 16.5 26.5 16.5 27.7 14.4L28 13.8L27.4 13.5C27.4 13.5 26.3 14 28 16.5Z" fill="#2496ED" />
            </svg>
        ),
    },
    {
        name: 'Git',
        level: 88,
        color: 'from-orange-400 to-red-500',
        glow: 'rgba(249,115,22,0.3)',
        icon: (
            <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
                <path d="M29.5 14.8L17.2 2.5C16.5 1.8 15.4 1.8 14.8 2.5L12.2 5.1L15.4 8.3C16.1 8.1 16.9 8.3 17.4 8.8C17.9 9.4 18.1 10.1 17.9 10.8L21 13.9C21.7 13.7 22.4 13.9 22.9 14.4C23.7 15.2 23.7 16.5 22.9 17.3C22.1 18.1 20.8 18.1 20 17.3C19.5 16.8 19.3 16 19.5 15.3L16.6 12.4V20.3C16.8 20.4 17 20.5 17.2 20.7C18 21.5 18 22.8 17.2 23.6C16.4 24.4 15.1 24.4 14.3 23.6C13.5 22.8 13.5 21.5 14.3 20.7C14.6 20.4 14.9 20.2 15.2 20.2V12.2C14.9 12.1 14.6 11.9 14.3 11.6C13.8 11.1 13.6 10.3 13.8 9.6L10.7 6.5L2.5 14.7C1.8 15.4 1.8 16.5 2.5 17.1L14.8 29.4C15.5 30.1 16.6 30.1 17.2 29.4L29.5 17.1C30.2 16.5 30.2 15.4 29.5 14.8Z" fill="#F05033" />
            </svg>
        ),
    },
]

const categories = [
    {
        label: 'Languages',
        items: ['JavaScript', 'TypeScript', 'Python'],
    },
    {
        label: 'Frameworks',
        items: ['React', 'Next.js', 'Node.js'],
    },
    {
        label: 'Tools & Infra',
        items: ['PostgreSQL', 'Docker', 'Git'],
    },
]

function SkillBar({ skill, index }: { skill: typeof skills[0]; index: number }) {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="group flex items-center gap-4 p-4 rounded-xl border-gradient glass hover:bg-white/[0.04] transition-all duration-300"
            style={{
                boxShadow: inView ? `0 0 0 0 ${skill.glow}` : 'none',
            }}
            whileHover={{ boxShadow: `0 4px 30px ${skill.glow}` }}
        >
            {/* Icon */}
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-white/5">
                {skill.icon}
            </div>

            {/* Label + bar */}
            <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm font-medium text-white/80">{skill.name}</span>
                    <span className="text-xs text-white/30 font-mono">{skill.level}%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1.1, delay: index * 0.07 + 0.2, ease: [0.22, 1, 0.36, 1] }}
                        style={{ boxShadow: `0 0 10px ${skill.glow}` }}
                    />
                </div>
            </div>
        </motion.div>
    )
}

export default function Skills() {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section id="skills" className="relative py-32 px-6 overflow-hidden">
            {/* Ambient background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-6xl mx-auto" ref={ref}>
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-20"
                >
                    <p className="text-xs tracking-[0.4em] text-blue-400 font-mono uppercase mb-4">
                        Capabilities
                    </p>
                    <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6">
                        Technical <span className="gradient-text">Ecosystem</span>
                    </h2>
                    <p className="text-white/40 max-w-md text-lg leading-relaxed font-light">
                        Engineering scalable systems with a modern stack optimized for 
                        performance, reliability, and speed.
                    </p>
                </motion.div>

                {/* Bento Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[160px] sm:auto-rows-[180px]">
                    
                    {/* Primary Stack: Large Bento Box */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="md:col-span-8 md:row-span-2 bento-card glass-v2 p-8 flex flex-col justify-between group"
                    >
                        <div className="flex justify-between items-start">
                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">Core Frameworks</h3>
                                <p className="text-sm text-white/30 max-w-[200px]">Building the foundation of modern web apps.</p>
                            </div>
                            <div className="flex -space-x-3">
                                {[skills[4], skills[5], skills[3]].map((s, i) => (
                                    <div key={i} className="w-12 h-12 rounded-xl glass-v2 flex items-center justify-center p-2.5 bg-white/5 border border-white/10 shadow-xl" title={s.name}>
                                        {s.icon}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5">
                            {['Next.js 15', 'React 19', 'Node.js 22', 'TypeScript', 'Tailwind CSS', 'Framer Motion'].map((tech) => (
                                <div key={tech} className="flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors cursor-default">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                                    {tech}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Backend Box */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="md:col-span-4 md:row-span-2 bento-card glass-v2 p-8 flex flex-col justify-between group"
                    >
                        <div className="space-y-4">
                            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-all">
                                <svg className="w-6 h-6 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M20 7L12 3L4 7M20 7L12 11M20 7V17L12 21M12 11L4 7M12 11V21M4 7V17L12 21" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white">Backend & Data</h3>
                            <p className="text-sm text-white/30 leading-relaxed">
                                Scalable Postgres systems, Supabase real-time, and high-performance APIs.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-4">
                            {['Supabase', 'PostgreSQL', 'Prisma', 'Redis'].map(tag => (
                                <span key={tag} className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-300 font-mono">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Infrastructure Box */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="md:col-span-5 md:row-span-1 bento-card glass-v2 p-6 flex items-center gap-6 group"
                    >
                        <div className="w-12 h-12 flex-shrink-0 rounded-xl glass-v2 border border-white/5 flex items-center justify-center">
                            {skills[7].icon}
                        </div>
                        <div>
                            <h4 className="font-bold text-white mb-1">Infrastructure</h4>
                            <p className="text-xs text-white/30">Docker, CI/CD pipelines, and AWS deployment.</p>
                        </div>
                    </motion.div>

                    {/* Creative Box */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="md:col-span-7 md:row-span-1 bento-card glass-v2 p-6 flex flex-row items-center justify-between group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                </svg>
                            </div>
                            <h4 className="font-bold text-white">Creative & Motion</h4>
                        </div>
                        <div className="flex gap-2">
                            {['Framer Motion', 'Figma', 'WebGL'].map(tag => (
                                <span key={tag} className="text-[10px] text-white/20 uppercase tracking-[0.2em] font-mono">{tag}</span>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Tags scrolling feed or cloud logic could go here, but bento is cleaner for 'best' portfolio */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="mt-20 flex flex-wrap justify-center gap-3 opacity-30 hover:opacity-100 transition-opacity duration-700"
                >
                    {['REST APIs', 'GraphQL', 'Redis', 'Python', 'Go', 'Linux', 'CI/CD', 'AWS', 'Vercel', 'WebSockets', 'TRPC', 'Vitest'].map(tag => (
                        <span key={tag} className="text-xs text-white/40 px-3 py-1 font-mono hover:text-blue-400 transition-colors cursor-default">
                            {tag}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

'use client'

import { motion } from 'framer-motion'

interface ProjectCardProps {
    title: string
    description: string
    tags: string[]
    href?: string
    index: number
}

export default function ProjectCard({ title, description, tags, href = '#', index }: ProjectCardProps) {
    return (
        <motion.a
            href={href}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="group block rounded-3xl border border-white/5 bg-white/[0.02] p-8
                 glass-v2 hover:border-white/20 transition-all duration-500 ease-in-out
                 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]
                 cursor-pointer relative overflow-hidden h-full"
        >
            {/* Subtle gradient on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700
                       bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none rounded-3xl" />

            {/* Top row: number & arrow */}
            <div className="flex items-start justify-between mb-8">
                <span className="text-xs font-mono text-white/10 tracking-widest tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                </span>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors duration-500">
                    <motion.span
                        className="text-white/30 group-hover:text-white/80 transition-all duration-300 text-sm"
                        whileHover={{ x: 2, y: -2 }}
                    >
                        ↗
                    </motion.span>
                </div>
            </div>

            {/* Content Container */}
            <div className="flex flex-col h-full justify-between">
                <div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-500">
                        {title}
                    </h3>

                    <p className="text-sm text-white/40 leading-relaxed mb-8 group-hover:text-white/60 transition-colors duration-500 font-light">
                        {description}
                    </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-3 py-1 text-[10px] font-mono tracking-widest uppercase rounded-md bg-white/[0.03] border border-white/5 text-white/30
                           group-hover:border-white/10 group-hover:text-white/60 transition-all duration-500"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </motion.a>
    )
}

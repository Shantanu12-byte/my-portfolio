'use client'

import { motion } from 'framer-motion'
import FeaturedProject from './FeaturedProject'
import ProjectCard from './ProjectCard'

const projects = [
    {
        title: 'AIforBusiness',
        description:
            'A platform where small businesses can use AI to automate their tasks and improve their productivity.',
        tags: ['React Native', 'LLMs', 'Automation'],
    },
    {
        title: 'Dental-clinic',
        description:
            'A comprehensive management platform for dental practices to streamline appointments and patient data.',
        tags: ['Next.js', 'Supabase', 'Scheduling'],
    },
    {
        title: 'Vishvakosha',
        description:
            'Strategic landing pages and conversion tunnels for global logistics and manufacturing firms.',
        tags: ['Tailwind', 'Conversion', 'Modern UI'],
    },
]

export default function Projects() {
    return (
        <section id="projects" className="relative py-32 px-6">
            {/* Ambient glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/[0.03] blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/[0.02] blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-6xl mx-auto">
                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-24 text-center sm:text-left"
                >
                    <p className="text-xs tracking-[0.3em] text-blue-400 font-mono uppercase mb-4">
                        Major Works
                    </p>
                    <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6">
                        Featured <span className="gradient-text">Showcase</span>
                    </h2>
                    <p className="text-white/40 max-w-xl text-lg leading-relaxed font-light">
                        A deep dive into high-impact products engineered for scale, 
                        performance, and user delight.
                    </p>
                </motion.div>

                {/* Major Showcase: CodeNid */}
                <FeaturedProject />

                {/* Secondary Projects Section */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-32 mb-16"
                >
                    <div className="flex items-center gap-6 mb-12 text-center sm:text-left">
                        <h2 className="text-3xl font-bold text-white">Other Noteworthy Projects</h2>
                        <div className="h-px flex-1 bg-white/5 hidden sm:block" />
                    </div>

                    {/* Projects grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project, i) => (
                            <ProjectCard key={project.title} {...project} index={i} />
                        ))}
                    </div>
                </motion.div>

                {/* View more CTA placeholder */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="flex justify-center mt-20"
                >
                    <motion.a
                        href="#"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-3 text-sm font-medium text-white/30 hover:text-white/80 transition-all duration-300 group"
                    >
                        Browse Archive
                        <span className="w-8 h-px bg-white/20 group-hover:w-12 group-hover:bg-blue-400/50 transition-all duration-500" />
                    </motion.a>
                </motion.div>
            </div>
        </section>
    )
}

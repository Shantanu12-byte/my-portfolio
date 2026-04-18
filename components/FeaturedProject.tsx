'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const metrics = [
    { label: 'Development Speed', val: '10x', detail: 'Rapid prototyping to prod' },
    { label: 'Latency', val: '< 100ms', detail: 'Real-time sync engine' },
    { label: 'Uptime', val: '99.9%', detail: 'Scalable cloud infra' },
]

export default function FeaturedProject() {
    return (
        <div className="w-full mb-32">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative group"
            >
                {/* Glow backdrop */}
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-[32px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                <div className="relative glass-v2 rounded-[32px] overflow-hidden border border-white/10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                        
                        {/* Left Content: Info & Stats */}
                        <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between bg-white/[0.01]">
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-mono text-blue-400 uppercase tracking-widest">
                                        Major Project
                                    </span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                </div>
                                <h3 className="text-4xl sm:text-5xl font-bold text-white mb-6 tracking-tight">
                                    CodeNid
                                </h3>
                                <p className="text-white/50 text-base sm:text-lg leading-relaxed mb-8 font-light">
                                    A high-performance developer social ecosystem. 
                                    Featuring real-time <span className="text-white/80 font-medium">"Campus" hubs</span>, 
                                    AI-driven news aggregation, and automated project indexing.
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-12">
                                    {['React Native', 'Supabase', 'Node.js', 'Postgres'].map(tag => (
                                        <span key={tag} className="px-3 py-1 rounded-md bg-white/5 border border-white/5 text-xs text-white/40 font-mono">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Metrics Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 pt-8 border-t border-white/5">
                                {metrics.map((m, i) => (
                                    <div key={i} className="flex lg:items-center gap-4 group/metric">
                                        <div className="text-2xl font-bold gradient-text">{m.val}</div>
                                        <div>
                                            <div className="text-[10px] text-white/30 uppercase tracking-widest font-mono">{m.label}</div>
                                            <div className="text-xs text-white/20 group-hover/metric:text-white/40 transition-colors">{m.detail}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Content: Visual Showcase */}
                        <div className="lg:col-span-7 relative min-h-[400px] lg:min-h-[600px] bg-black/20 group-hover:bg-black/10 transition-colors duration-700 overflow-hidden border-l border-white/5">
                            {/* Browser Mockup wrapper */}
                            <div className="absolute inset-0 p-8 sm:p-12 pl-0 flex items-center justify-end">
                                <motion.div 
                                    className="w-full h-full relative"
                                    initial={{ x: 60, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    {/* Mockup Frame */}
                                    <div className="absolute inset-0 glass-v2 rounded-2xl shadow-2xl border border-white/10 overflow-hidden translate-x-12 translate-y-8 rotate-[-2deg] group-hover:rotate-0 group-hover:translate-x-4 transition-all duration-1000">
                                        {/* Browser Header */}
                                        <div className="h-8 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
                                            <div className="flex gap-1">
                                                <div className="w-2 h-2 rounded-full bg-white/10" />
                                                <div className="w-2 h-2 rounded-full bg-white/10" />
                                                <div className="w-2 h-2 rounded-full bg-white/10" />
                                            </div>
                                            <div className="text-[10px] text-white/20 font-mono text-center flex-1">codenid.vercel.app</div>
                                        </div>
                                        {/* Image Content */}
                                        <div className="relative w-full h-full">
                                            <img
                                                src="/codenid_featured.png"
                                                alt="CodeNid Dashboard"
                                                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700"
                                            />
                                            {/* Overlay Gradient */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                                        </div>
                                    </div>

                                    {/* Secondary floating element */}
                                    <motion.div 
                                        className="absolute -left-12 bottom-12 p-4 glass rounded-xl border border-white/20 shadow-2xl z-20 hidden sm:block"
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                                                <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="text-[10px] text-white/40 uppercase font-mono">Real-time Sync</div>
                                                <div className="text-xs font-bold text-white/80">Active Connections: 1.2k</div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Background decorative elements */}
                <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />
                <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-purple-600/10 blur-[100px] rounded-full pointer-events-none" />
            </motion.div>

            {/* CTA Button */}
            <div className="flex justify-center mt-12">
                <motion.a
                    href="https://codenid.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative px-8 py-3 glass-v2 rounded-full text-sm font-semibold text-white/80 tracking-wide hover:text-white transition-all overflow-hidden"
                >
                    <span className="relative z-10 flex items-center gap-2">
                        View Live Project
                        <span className="text-white/40 group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
            </div>
        </div>
    )
}

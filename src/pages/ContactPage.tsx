'use client'

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import AnimatedBackground from '@/components/AnimatedBackground'
import ContactForm from '@/components/ContactForm'

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
    }),
}

export default function ContactPage() {
    return (
        <main className="relative min-h-screen w-full flex flex-col items-center overflow-hidden">
            <div className="absolute inset-0 z-0"><AnimatedBackground /></div>
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#060610]/40 via-transparent to-[#060610]/95 pointer-events-none" />

            <div className="relative z-20 w-full max-w-6xl mx-auto px-6 py-24 flex flex-col items-center">
                {/* Header Section */}
                <motion.div
                    variants={fadeUp} initial="hidden" animate="visible"
                    className="flex flex-col items-center text-center gap-6 mb-16"
                >
                    <Link to="/" className="px-4 py-1.5 rounded-full glass text-[10px] text-white/40 tracking-widest uppercase hover:text-white transition-all">
                        ← Back to Home
                    </Link>
                    <h1 className="text-5xl sm:text-7xl font-bold tracking-tight">
                        <span className="gradient-text">Let&apos;s Start</span>
                        <br />
                        <span className="text-white/95">A Conversation.</span>
                    </h1>
                    <p className="max-w-xl text-white/40 leading-relaxed">
                        Got a project in mind? Want to collaborate or just say hello?
                        Fill out the form below or reach out through my socials.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16 w-full max-w-5xl mt-8">
                    {/* Contact Info */}
                    <motion.div
                        variants={fadeUp} initial="hidden" animate="visible" custom={0.2}
                        className="flex flex-col gap-10"
                    >
                        <div className="flex flex-col gap-6">
                            <h3 className="text-xl font-semibold text-white/90">Contact Details</h3>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-blue-400">
                                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-white/30 uppercase tracking-widest mb-1">Email</p>
                                        <p className="text-white/80 font-medium">shantanubodkhe123@gmail.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-purple-400">
                                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-white/30 uppercase tracking-widest mb-1">Based In</p>
                                        <p className="text-white/80 font-medium">Maharashtara,amravati(Remote Friendly)</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-emerald-400">
                                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-white/30 uppercase tracking-widest mb-1">Timezone</p>
                                        <p className="text-white/80 font-medium">UTC-7 (Pacific Standard Time)</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-6">
                            <h3 className="text-xl font-semibold text-white/90">Social Channels</h3>
                            <div className="flex gap-4">
                                {['Github', 'Twitter', 'LinkedIn'].map((platform) => (
                                    <motion.a
                                        key={platform}
                                        href="#"
                                        whileHover={{ y: -5, scale: 1.05 }}
                                        className="px-6 py-2.5 rounded-xl glass text-sm text-white/60 hover:text-white hover:border-white/20 transition-all font-medium"
                                    >
                                        {platform}
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        variants={fadeUp} initial="hidden" animate="visible" custom={0.4}
                        className="relative p-8 rounded-3xl glass border border-white/5 shadow-2xl overflow-hidden"
                    >
                        <ContactForm />
                    </motion.div>
                </div>
            </div>
        </main>
    )
}

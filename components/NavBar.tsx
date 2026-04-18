'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Contact', href: '/contact' },
]

export default function NavBar() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? 'backdrop-blur-xl bg-white/[0.04] border-b border-white/[0.08] shadow-lg shadow-black/20'
                : 'backdrop-blur-md bg-white/[0.02] border-b border-white/[0.04]'
                }`}
        >
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                >
                    <Link
                        href="/"
                        className="text-lg font-semibold tracking-tight gradient-text select-none"
                    >
                        {"<Dev />"}
                    </Link>
                </motion.div>

                {/* Nav Links */}
                <ul className="hidden sm:flex items-center gap-8">
                    {navLinks.map((link, i) => (
                        <motion.li
                            key={link.label}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 + i * 0.08 }}
                        >
                            <Link
                                href={link.href}
                                className="text-sm text-white/60 hover:text-white transition-colors duration-300 relative group"
                            >
                                {link.label}
                                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white/60 group-hover:w-full transition-all duration-300" />
                            </Link>
                        </motion.li>
                    ))}
                </ul>

                {/* CTA Button */}
                <motion.a
                    href="/contact"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full glass glow-btn text-white/80 hover:text-white transition-all duration-300"
                >
                    Let&apos;s Talk
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </motion.a>
            </div>
        </motion.nav>
    )
}

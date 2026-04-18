'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Typewriter = ({ text, delay = 0 }: { text: string; delay?: number }) => {
    const [currentText, setCurrentText] = useState('');

    useEffect(() => {
        let timeout: NodeJS.Timeout;
        if (delay) {
            timeout = setTimeout(() => startTyping(), delay);
        } else {
            startTyping();
        }

        function startTyping() {
            let i = 0;
            const interval = setInterval(() => {
                setCurrentText(text.slice(0, i + 1));
                i++;
                if (i >= text.length) clearInterval(interval);
            }, 50);
        }
        return () => clearTimeout(timeout);
    }, [text, delay]);

    return <span>{currentText}</span>;
};

const About = () => {
    return (
        <section id="about" className="py-24 relative overflow-hidden bg-black text-white selection:bg-emerald-500/30">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                        The AI-Native <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Product Engineer</span>.
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl font-light">
                        I don't just code; <span className="text-white font-medium">I ship.</span> While others spend weeks on a single feature, I spend hours.
                    </p>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">

                    {/* Stats Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="md:col-span-1 rounded-3xl bg-white/[0.03] border border-white/10 p-8 backdrop-blur-xl hover:border-emerald-500/30 transition-colors flex flex-col justify-center"
                    >
                        <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> The 10x Edge
                        </h3>
                        <div className="space-y-6">
                            <div>
                                <div className="text-3xl font-bold text-emerald-400 mb-1">4+</div>
                                <div className="text-sm text-gray-400">Projects Shipped Record Time</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-cyan-400 mb-1">10x</div>
                                <div className="text-sm text-gray-400">Development Speed via Vibe Coding</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-blue-400 mb-1">100%</div>
                                <div className="text-sm text-gray-400">Full-Stack Ownership (Auth to Vercel)</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Terminal / Code Editor Mock */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="md:col-span-2 rounded-3xl bg-[#0d1117] border border-white/10 overflow-hidden flex flex-col group"
                    >
                        {/* Terminal Header */}
                        <div className="h-12 bg-white/[0.02] border-b border-white/5 flex items-center px-4 gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                            </div>
                            <div className="ml-4 text-xs text-gray-500 font-mono">vibe-coding-session.sh</div>
                        </div>
                        {/* Terminal Body */}
                        <div className="p-6 font-mono text-sm sm:text-base flex-1 flex flex-col relative">
                            <div className="text-emerald-400 mb-2">➜  ~ <span className="text-white">prompt:</span></div>
                            <div className="text-gray-300 mb-4 pl-4 border-l-2 border-emerald-500/30">
                                <Typewriter text='"Build a modern, high-performance Auth flow with Bcrypt, connect to a Postgres DB, and deploy a dashboard in dark mode."' delay={500} />
                            </div>

                            <div className="space-y-2 text-gray-500 mt-4 opacity-0 animate-[fadeIn_0.5s_ease-out_4.5s_forwards]">
                                <div className="flex items-center gap-2">
                                    <span className="text-cyan-400">✓</span> Generating schema models...
                                </div>
                                <div className="flex items-center gap-2 text-gray-400">
                                    <span className="text-emerald-400 animate-pulse">⠋</span> Weaving business logic...
                                </div>
                                <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-transparent border border-emerald-500/20 text-emerald-300">
                                    ⚡ Deployment Live: <a href="#" className="underline hover:text-white transition-colors">https://dental-clinic-app.vercel.app</a>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Proof of Work */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                >
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-2xl font-bold">Proof of Work</h3>
                        <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent ml-8" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { title: "Full-Stack Dental Clinic", desc: "Bcrypt Auth, Admin Panel, Booking functionality built from scratch.", color: "from-emerald-500/20 to-emerald-500/5", border: "hover:border-emerald-500/50" },
                            { title: "Business AI Integration", desc: "Complex logic workflows mapped to LLM tool calls for enterprise use.", color: "from-cyan-500/20 to-cyan-500/5", border: "hover:border-cyan-500/50" },
                            { title: "Vishvakosha Trading", desc: "High-performance landing pages driving global logistics conversion.", color: "from-blue-500/20 to-blue-500/5", border: "hover:border-blue-500/50" },
                            { title: "Interactive Portfolio", desc: "Dark mode SaaS aesthetic built with raw styling and strict architecture.", color: "from-purple-500/20 to-purple-500/5", border: "hover:border-purple-500/50" },
                        ].map((card, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 + (i * 0.1) }}
                                className={`group relative p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm transition-all duration-300 overflow-hidden ${card.border}`}
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                <div className="relative z-10">
                                    <h4 className="font-semibold text-lg mb-2 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">{card.title}</h4>
                                    <p className="text-sm text-gray-400 leading-relaxed">{card.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
        </section>
    );
};

export default About;

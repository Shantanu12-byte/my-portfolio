'use client'

import { useState, useRef, FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import toast, { Toaster } from 'react-hot-toast'

export default function ContactForm() {
    const formRef = useRef<HTMLFormElement>(null)
    const [formState, setFormState] = useState({ user_name: '', user_email: '', subject: '', message: '' })
    const [isSubmitting, setIsSubmitting] = useState(false)

    const validateEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()

        if (!validateEmail(formState.user_email)) {
            toast.error('Please enter a valid email address.')
            return
        }

        if (!formState.message.trim()) {
            toast.error('Message cannot be empty.')
            return
        }

        setIsSubmitting(true)

        try {
            await emailjs.sendForm(
                process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
                process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
                formRef.current!,
                process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
            )

            toast.success('Message sent successfully!')
            setFormState({ user_name: '', user_email: '', subject: '', message: '' })
        } catch (error) {
            console.error('EmailJS error:', error)
            toast.error('Failed to send message. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    return (
        <>
            <Toaster position="bottom-center" toastOptions={{
                style: {
                    background: '#18181b', // zinc-900
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.1)',
                },
                success: {
                    iconTheme: { primary: '#10b981', secondary: '#fff' }
                }
            }} />
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
                <div className="grid sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-[10px] text-white/30 uppercase tracking-wider ml-1">Full Name</label>
                        <input
                            required
                            name="user_name"
                            type="text"
                            placeholder="John Doe"
                            className="w-full px-5 py-3.5 rounded-2xl bg-white/[0.03] border border-white/5 focus:border-emerald-500/50 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)] outline-none text-white/80 placeholder:text-white/10 transition-all"
                            value={formState.user_name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-[10px] text-white/30 uppercase tracking-wider ml-1">Email Address</label>
                        <input
                            required
                            name="user_email"
                            type="email"
                            placeholder="john@example.com"
                            className="w-full px-5 py-3.5 rounded-2xl bg-white/[0.03] border border-white/5 focus:border-emerald-500/50 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)] outline-none text-white/80 placeholder:text-white/10 transition-all"
                            value={formState.user_email}
                            onChange={handleChange}
                        />
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-[10px] text-white/30 uppercase tracking-wider ml-1">Subject</label>
                    <input
                        required
                        name="subject"
                        type="text"
                        placeholder="How can I help you?"
                        className="w-full px-5 py-3.5 rounded-2xl bg-white/[0.03] border border-white/5 focus:border-emerald-500/50 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)] outline-none text-white/80 placeholder:text-white/10 transition-all"
                        value={formState.subject}
                        onChange={handleChange}
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-[10px] text-white/30 uppercase tracking-wider ml-1">Message</label>
                    <textarea
                        required
                        name="message"
                        rows={5}
                        placeholder="Tell me about your project..."
                        className="w-full px-5 py-3.5 rounded-2xl bg-white/[0.03] border border-white/5 focus:border-emerald-500/50 focus:shadow-[0_0_15px_rgba(16,185,129,0.15)] outline-none text-white/80 placeholder:text-white/10 transition-all resize-none"
                        value={formState.message}
                        onChange={handleChange}
                    />
                </div>
                <button
                    disabled={isSubmitting}
                    type="submit"
                    className="mt-4 w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold tracking-wide hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] disabled:opacity-50 disabled:shadow-none transition-all duration-300 flex items-center justify-center gap-2"
                >
                    {isSubmitting ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                        </>
                    ) : 'Send Message'}
                </button>
            </form>
        </>
    )
}

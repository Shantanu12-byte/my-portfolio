import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import NavBar from '@/components/NavBar'

// Initialize the Geist Sans font with Next.js font optimization
const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
})

// Initialize the Geist Mono font for code blocks / monospaced text
const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
})

// Define the global metadata for the application (used for SEO and browser tabs)
export const metadata: Metadata = {
    title: 'Portfolio — Creative Developer',
    description: 'A premium personal portfolio showcasing creative development work.',
}

// The RootLayout wraps all pages in the app directory.
// It must contain the <html> and <body> tags.
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode // The current page being rendered will be passed as 'children'
}>) {
    return (
        // 'dark' class enables Tailwind's dark mode by default
        <html lang="en" className="dark" data-scroll-behavior="smooth">
            {/* Apply the custom fonts and basic styling configuration to the entire app */}
            <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-background text-white`}>
                {/* The Navigation bar appears on every page */}
                <NavBar />
                {/* Render the actual page content */}
                {children}
            </body>
        </html>
    )
}

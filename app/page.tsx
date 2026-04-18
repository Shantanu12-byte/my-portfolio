// Import section: Importing all regular and animated components used on the main landing page
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import ScrollReveal from '@/components/ScrollReveal'

// Main Home component representing the index route ("/")
export default function Home() {
    return (
        // The main container wrapper. "overflow-x-hidden" prevents horizontal scrolling.
        <main className="overflow-x-hidden">
            {/* The Hero section is the top-most part of the page (usually your introduction) */}
            <Hero />
            
            {/* The ScrollReveal wrapper animates the children as they scroll into view */}
            <ScrollReveal><About /></ScrollReveal>
            <ScrollReveal><Skills /></ScrollReveal>
            <ScrollReveal><Projects /></ScrollReveal>
            <ScrollReveal><Contact /></ScrollReveal>
        </main>
    )
}

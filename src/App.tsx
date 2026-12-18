import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { Route, Routes, useLocation } from 'react-router-dom'
import BackgroundScene from '@/components/BackgroundScene'
import NavBar from '@/components/NavBar'
import ThemeSwitch from '@/components/ThemeSwitch'
import HamsterLoader from '@/components/HamsterLoader'
import Hero from '@/components/Hero'
import About from '@/components/About'
import FeaturedProject from '@/components/FeaturedProject'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'

function AboutView() {
  return (
    <div className="pt-20">
      <About />
    </div>
  )
}

function ProjectsView() {
  return (
    <div className="pt-20">
      <FeaturedProject />
      <Projects />
    </div>
  )
}

function ContactView() {
  return (
    <div className="pt-20">
      <Contact />
    </div>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const [isEvening, setIsEvening] = useState(pathname === '/evening')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (pathname === '/evening') {
      setIsEvening(true)
    }
  }, [pathname])

  const toggleEvening = () => setIsEvening((prev) => !prev)

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#F5F5F7]">
        <AnimatePresence>
          {loading && (
            <motion.div
              key="splash-loader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050B2B]"
            >
              <HamsterLoader />
            </motion.div>
          )}
        </AnimatePresence>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#0D0F17',
              color: '#F5F5F7',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            },
          }}
        />
        <BackgroundScene isEvening={isEvening} onToggleEvening={toggleEvening} />
        <NavBar />
        <ThemeSwitch isEvening={isEvening} onToggle={toggleEvening} />
        <main>
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/evening" element={<Hero />} />
            <Route path="/about" element={<AboutView />} />
            <Route path="/projects" element={<ProjectsView />} />
            <Route path="/contact" element={<ContactView />} />
          </Routes>
        </main>
      </div>
    </MotionConfig>
  )
}

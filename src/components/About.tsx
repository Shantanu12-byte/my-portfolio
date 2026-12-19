import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  IconArrowUpRight,
  IconBrandCss3,
  IconBrandGithub,
  IconBrandGolang,
  IconBrandHtml5,
  IconBrandJavascript,
  IconBrandLinkedin,
  IconBrandMongodb,
  IconBrandMysql,
  IconBrandPython,
  IconBrandTypescript,
  IconDatabase,
} from '@tabler/icons-react'
import {
  contactData,
  educationData,
  heroData,
  projectsData,
  skillsData,
  timelineData,
} from '@/data/aboutData'

interface ProjectItem {
  index: string
  title: string
  description: string
  bullets: string[]
  tech: string[]
  link: string
}

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`about-reveal ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  )
}

export function AboutHero() {
  return (
    <Reveal>
      <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-center md:gap-12 md:text-left">
        <img
          src={heroData.avatar}
          alt={heroData.name}
          className="h-[150px] w-[150px] shrink-0 rounded-full border-[3px] border-white object-cover md:h-[180px] md:w-[180px]"
          style={{ boxShadow: '0 10px 30px rgba(5, 11, 43, 0.5)' }}
        />

        <div className="flex-1">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#9FD4FF]">
            {heroData.label}
          </p>

          <h1
            className="mt-2 font-extrabold tracking-tight text-white"
            style={{
              fontFamily: 'Manrope, Inter, sans-serif',
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              lineHeight: 1.1,
              textShadow: '0 2px 16px rgba(5, 11, 43, 0.55)',
            }}
          >
            {heroData.name}
          </h1>

          <p className="mt-3 font-mono text-sm text-white sm:text-base">
            {heroData.rolePrefix}
            <span className="text-[#9FD4FF]">{heroData.roleHighlight}</span>
          </p>

          <p
            className="mt-5 max-w-2xl text-[18px] leading-[1.6]"
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              color: 'rgba(255, 255, 255, 0.9)',
              textShadow: '0 1px 10px rgba(5, 11, 43, 0.55)',
            }}
          >
            {heroData.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <a
              href={heroData.resumeUrl}
              download
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#08233E] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(5,11,43,0.35)]"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="glass-surface inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold text-white transition-all hover:border-white/45 hover:bg-white/20"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export function EducationCard() {
  return (
    <Reveal>
      <div className="glass-card rounded-2xl p-7 sm:p-9">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#9FD4FF]">
          {educationData.label}
        </p>
        <h2
          className="mt-3 text-xl font-bold text-white sm:text-2xl"
          style={{ fontFamily: 'Manrope, Inter, sans-serif' }}
        >
          {educationData.degree}
        </h2>
        <p className="mt-2 text-base text-cloud-muted">{educationData.year}</p>
        <p className="mt-1 text-base text-cloud-muted">{educationData.college}</p>
      </div>
    </Reveal>
  )
}

const languageIcons: Record<string, ReactNode> = {
  JavaScript: <IconBrandJavascript size={18} stroke={1.8} className="text-[#F7DF1E]" />,
  TypeScript: <IconBrandTypescript size={18} stroke={1.8} className="text-[#3178C6]" />,
  Python: <IconBrandPython size={18} stroke={1.8} className="text-[#3776AB]" />,
  Go: <IconBrandGolang size={18} stroke={1.8} className="text-[#00ADD8]" />,
  HTML5: <IconBrandHtml5 size={18} stroke={1.8} className="text-[#E34F26]" />,
  CSS3: <IconBrandCss3 size={18} stroke={1.8} className="text-[#1572B6]" />,
  PostgreSQL: <IconDatabase size={18} stroke={1.8} className="text-[#60A5FA]" />,
  MySQL: <IconBrandMysql size={18} stroke={1.8} className="text-[#4479A1]" />,
  SQL: <IconDatabase size={18} stroke={1.8} className="text-[#9FD4FF]" />,
  MongoDB: <IconBrandMongodb size={18} stroke={1.8} className="text-[#47A248]" />,
}

export function SkillsGrid() {
  return (
    <Reveal>
      <div className="glass-card rounded-2xl p-7 sm:p-9">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#9FD4FF]">
          SKILLS
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillsData.map((group) => (
            <div key={group.category}>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-cloud-muted">
                {group.category}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[14px] text-white"
                    style={{
                      fontFamily: 'Inter, system-ui, sans-serif',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                    }}
                  >
                    {languageIcons[item]}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="glass-card flex h-full flex-col justify-between rounded-2xl p-7">
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#9FD4FF]">
            {project.index}
          </span>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className="text-white/80 transition-colors hover:text-[#9FD4FF]"
          >
            <IconArrowUpRight size={20} stroke={1.8} />
          </a>
        </div>

        <h3
          className="mt-4 text-xl font-bold text-white"
          style={{ fontFamily: 'Manrope, Inter, sans-serif' }}
        >
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-[#9FD4FF]">{project.description}</p>

        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-white/90">
          {project.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FD4FF]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-t border-white/15 pt-4">
        {project.tech.map((chip) => (
          <span
            key={chip}
            className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs text-white"
            style={{ border: '1px solid rgba(255, 255, 255, 0.2)' }}
          >
            {chip}
          </span>
        ))}
      </div>
    </article>
  )
}

export function Timeline() {
  return (
    <Reveal>
      <div className="glass-card rounded-2xl p-7 sm:p-9">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#9FD4FF]">
          LEADERSHIP &amp; ACTIVITIES
        </p>

        <div className="relative mt-7 pl-7">
          <div
            className="absolute bottom-2 left-[7px] top-2 w-[2px] rounded-full"
            style={{
              background: 'linear-gradient(180deg, #60A5FA 0%, #9FD4FF 100%)',
            }}
          />

          <ul className="space-y-6">
            {timelineData.map((entry) => (
              <li key={entry.title} className="relative">
                <span
                  className="absolute -left-7 top-1.5 h-4 w-4 rounded-full bg-white/20 backdrop-blur-md"
                  style={{ border: '1px solid rgba(255, 255, 255, 0.45)' }}
                />
                <h3
                  className="text-base font-bold text-white sm:text-lg"
                  style={{ fontFamily: 'Manrope, Inter, sans-serif' }}
                >
                  {entry.title}
                </h3>
                {entry.detail && (
                  <p className="mt-1.5 text-sm leading-relaxed text-cloud-muted">{entry.detail}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  )
}

export function FreelanceBlock() {
  const { freelance } = contactData
  return (
    <div className="mb-9 border-b border-white/15 pb-9">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#9FD4FF]">
        {freelance.label}
      </p>

      <h3
        className="mt-2 font-extrabold tracking-tight text-white"
        style={{
          fontFamily: 'Manrope, Inter, sans-serif',
          fontSize: 'clamp(1.25rem, 2.5vw, 1.5rem)',
        }}
      >
        {freelance.heading}
      </h3>

      <p
        className="mx-auto mt-3 max-w-xl text-[16px] leading-relaxed"
        style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          color: 'rgba(255, 255, 255, 0.9)',
        }}
      >
        {freelance.description}
      </p>

      <div className="mt-5 flex justify-center">
        <span className="glass-surface inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-white">
          <span className="relative flex h-2.5 w-2.5">
            <span className="freelance-dot-pulse absolute inline-flex h-full w-full rounded-full bg-[#4ADE80]" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4ADE80]" />
          </span>
          {freelance.status}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        {freelance.services.map((service) => (
          <span
            key={service}
            className="rounded-full bg-white/10 px-3.5 py-1.5 text-[14px] text-white"
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            {service}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <a
          href={freelance.hireHref}
          className="inline-flex w-full items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#08233E] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(5,11,43,0.35)] sm:w-auto"
        >
          Hire Me
        </a>
        <a
          href={freelance.whatsappHref}
          target="_blank"
          rel="noopener"
          className="glass-surface inline-flex w-full items-center justify-center rounded-full px-7 py-3 text-sm font-semibold text-white transition-all hover:border-white/45 hover:bg-white/20 sm:w-auto"
        >
          WhatsApp
        </a>
      </div>
    </div>
  )
}

export function ContactCard() {
  return (
    <Reveal>
      <div id="contact" className="glass-card scroll-mt-28 rounded-2xl p-8 text-center sm:p-12">
        <FreelanceBlock />

        <h2
          className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          style={{ fontFamily: 'Manrope, Inter, sans-serif' }}
        >
          {contactData.heading}
        </h2>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 text-base sm:flex-row sm:gap-8">
          <a
            href={`mailto:${contactData.email}`}
            className="font-mono text-sm text-white transition-colors hover:text-[#9FD4FF] sm:text-base"
          >
            {contactData.email}
          </a>
          <a
            href={contactData.phoneHref}
            className="font-mono text-sm text-cloud-muted transition-colors hover:text-white sm:text-base"
          >
            {contactData.phone}
          </a>
        </div>

        <div className="mt-7 flex items-center justify-center gap-4">
          <a
            href={contactData.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="glass-surface inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-all hover:border-white/45 hover:bg-white/20"
          >
            <IconBrandGithub size={20} stroke={1.8} />
          </a>
          <a
            href={contactData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="glass-surface inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-all hover:border-white/45 hover:bg-white/20"
          >
            <IconBrandLinkedin size={20} stroke={1.8} />
          </a>
        </div>
      </div>
    </Reveal>
  )
}

export default function About() {
  return (
    <div className="relative min-h-screen">
      {/* Subtle lower-opacity scrim for long-form readability */}
      <div className="pointer-events-none fixed inset-0 -z-[5] bg-[#050B2B]/35" />

      <div className="mx-auto max-w-[1100px] space-y-12 px-4 pb-24 pt-12 sm:px-6 lg:px-8">
        <AboutHero />
        <SkillsGrid />
        <Timeline />
        <ContactCard />
      </div>
    </div>
  )
}

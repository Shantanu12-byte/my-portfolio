const techStack = [
  'REST APIs',
  'GraphQL',
  'Redis',
  'Python',
  'Go',
  'Linux',
  'CI/CD',
  'AWS',
  'Vercel',
  'WebSockets',
  'tRPC',
  'Vitest',
  'HTML',
  'CSS',
  'JavaScript',
  'Databases',
  'AI/ML',
]

export default function Skills() {
  return (
    <section className="glass-surface relative overflow-hidden border-x-0 py-5">
      <div className="marquee-track flex w-max animate-marquee items-center gap-10">
        {[...techStack, ...techStack].map((tech, index) => (
          <span
            key={`${tech}-${index}`}
            className="font-mono text-xs sm:text-sm tracking-wider text-cloud-white whitespace-nowrap"
          >
            <span className="mr-2 text-sky-light">#</span>
            {tech}
          </span>
        ))}
      </div>
    </section>
  )
}

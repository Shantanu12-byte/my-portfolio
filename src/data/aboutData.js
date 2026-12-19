export const heroData = {
  label: 'ABOUT',
  name: 'Shantanu Atul Bodkhe',
  rolePrefix: 'B.Tech Computer Science, ',
  roleHighlight: '3rd Year',
  summary:
    'Full-stack web developer and AI engineer. I build web applications with React, Next.js, and Node.js, connect them to databases and authentication, and integrate AI-driven workflows. I focus on reliable, user-centred software and working well within engineering teams.',
  avatar: '/assets/avatar.png',
  resumeUrl: '/assets/Shantanu_Bodkhe_Resume.pdf',
}

export const educationData = {
  label: 'EDUCATION',
  degree: 'B.Tech, Computer Science and Engineering',
  year: 'Third Year',
  college: 'Prof. Ram Meghe College of Technology, Badnera, Amravati',
}

export const skillsData = [
  {
    category: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'Go', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['React', 'Next.js', 'Node.js', 'Vite', 'Tailwind CSS'],
  },
  {
    category: 'Storage & Databases',
    items: ['PostgreSQL', 'MySQL', 'SQL', 'MongoDB'],
  },
  {
    category: 'AI',
    items: ['LLM integration (local models via LM Studio)', 'AI-powered chat applications'],
  },
  {
    category: 'Tools & Deployment',
    items: ['Git', 'GitHub', 'CI/CD', 'VS Code', 'Vercel'],
  },
  {
    category: 'Security',
    items: ['Cybersecurity fundamentals (self-learned)'],
  },
]

export const projectsData = [
  {
    index: '01',
    title: 'Codenid',
    description: 'Developer networking platform.',
    bullets: [
      'Connects LinkedIn-style networking with GitHub developer profiles so users can view and connect in one place.',
      'Added a DSA practice section and a developer news feed.',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Supabase'],
    link: 'https://github.com/Shantanu12-byte',
  },
  {
    index: '02',
    title: 'AI for Business',
    description: 'AI chat application.',
    bullets: [
      'Connected to a locally hosted LLM (LM Studio) with an English/Marathi language toggle and a business insights sidebar.',
      'Built user authentication with per-user chat history and options to save or delete business ideas.',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'LM Studio'],
    link: 'https://github.com/Shantanu12-byte',
  },
  {
    index: '03',
    title: 'RealityProof',
    description: 'AI-powered task verification platform.',
    bullets: [
      'Businesses assign field tasks and verify completion using geotagged photos analysed by AI vision models (Groq, Gemini).',
      'Separate admin and mobile worker portals with task management, evidence review, GPS tracking, and payment escrow.',
    ],
    tech: ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'JWT', 'PayPal REST API'],
    link: 'https://github.com/Shantanu12-byte',
  },
]

export const timelineData = [
  {
    title: 'Member, Google Developer Groups (GDG), Web Development',
    detail: '',
  },
  {
    title: 'Co-Founder, Glosscut (salon booking and management startup)',
    detail:
      'Led sales and marketing, ran market research with salon owners, and turned customer feedback into feature improvements.',
  },
  {
    title: 'Coordinator, Entrepreneurship Cell (E-Cell)',
    detail: 'Coordinated club activities and events.',
  },
  {
    title: 'Self-taught cybersecurity fundamentals through online tutorials.',
    detail: '',
  },
]

export const freelanceData = {
  label: 'FREELANCE',
  heading: 'Available for freelance work',
  description:
    'I build websites, web apps, and AI-powered tools for clients. Share your idea and I will get back to you.',
  status: 'Open for new projects',
  services: ['Web Development', 'Web Apps', 'AI Integration', 'Landing Pages', 'Bug Fixes'],
  hireHref: 'mailto:shantanubodkhe123@gmail.com?subject=Freelance%20Project%20Inquiry',
  whatsappHref: 'https://wa.me/918767832846',
}

export const contactData = {
  heading: "Let's work together",
  email: 'shantanubodkhe123@gmail.com',
  phone: '+91 8767832846',
  phoneHref: 'tel:+918767832846',
  github: 'https://github.com/Shantanu12-byte',
  linkedin: 'https://www.linkedin.com/in/shantanu-bodkhe-024a92303/',
  freelance: freelanceData,
}

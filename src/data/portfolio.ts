/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT
 *  Edit everything about yourself here — name, links, projects,
 *  skills… the whole site renders from this single file.
 *
 *  Real data imported from github.com/zerooneK/personal-wesite
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Nonthakan Senisrisakun',
  firstName: 'Nonthakan',
  initials: 'NS',
  role: 'Backend Developer',
  tagline: 'Building scalable backend systems and exploring AI.',
  location: 'Bangkok, Thailand',
  availability: 'Open to opportunities',
  email: 'ig.karn21@gmail.com',
  avatar: '/avatar.jpg',
  resumeUrl: '#',
  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/zerooneK' },
  ],
  stats: [
    { value: 1, suffix: '+', label: 'Years of experience' },
  ],
  /** About-section paragraphs — each string is one paragraph. */
  bio: [
    "I'm Nonthakan Senisrisakun — a Backend Developer based in Bangkok, Thailand. I focus on building reliable, well-structured systems: designing APIs that scale, writing clean code, and keeping things simple under the hood.",
    'Beyond day-to-day backend work, I like exploring AI and applying it to real-world problems — from multi-agent workflows to practical proofs-of-concept.',
  ],
  /** Checklist shown in the About section. */
  highlights: [
    'Go & TypeScript backends',
    'APIs that scale',
    'Exploring AI & agent workflows',
    'Reliable, well-structured systems',
  ],
}

export const skills = {
  marquee: [
    'Go',
    'TypeScript',
    'JavaScript',
    'Python',
    'React',
    'PostgreSQL',
    'Docker',
    'Redis',
    'gRPC',
    'Node.js',
  ],
  categories: [
    {
      title: 'Backend & APIs',
      icon: '🗄️',
      blurb: 'Reliable services and well-structured APIs built to scale quietly behind the scenes.',
      items: ['Go', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'gRPC', 'REST APIs'],
    },
    {
      title: 'Frontend',
      icon: '⚛️',
      blurb: 'Clean, fast interfaces that talk to the backend without getting in the way.',
      items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Tailwind CSS', 'Vite'],
    },
    {
      title: 'AI & Automation',
      icon: '🤖',
      blurb: 'Applying AI to real problems — agents, chatbots and practical prototypes.',
      items: ['Python', 'Multi-agent systems', 'LLM integration', 'Chatbots', 'AI prototyping'],
    },
    {
      title: 'Tooling & DevOps',
      icon: '🛠️',
      blurb: 'Shipping with confidence through automation and quality gates.',
      items: ['Docker', 'GitHub Actions', 'Testing', 'CI/CD', 'Git', 'Linux'],
    },
  ],
}

export type Project = {
  title: string
  description: string
  tags: string[]
  gradient: string
  emoji: string
  year: string
  liveUrl: string
  codeUrl: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: 'Book Store (Go + React)',
    description:
      'A full-stack book store application built with a Go backend and a React frontend, featuring product browsing and cart management.',
    tags: ['Go', 'React', 'JavaScript'],
    gradient: 'from-amber-500 via-orange-500 to-rose-500',
    emoji: '📚',
    year: '2026',
    liveUrl: '#',
    codeUrl: 'https://github.com/zerooneK/book-store-with-go-react',
    featured: true,
  },
  {
    title: 'Resume Craft — AI Resume Builder',
    description:
      'A real-time resume builder with split-screen live preview, drag-and-drop reordering, multiple templates, PDF export and auto-save — powered by an AI workflow.',
    tags: ['Next.js', 'TypeScript', 'AI', 'Tailwind'],
    gradient: 'from-rose-500 via-pink-500 to-purple-500',
    emoji: '📄',
    year: '2026',
    liveUrl: '#',
    codeUrl: 'https://github.com/zerooneK/resume-builder',
  },
  {
    title: 'Account Book',
    description:
      'A full-stack income & expense tracker with authentication, role-based admin panel, multi-account money transfers, ACID-safe transactions and a financial dashboard.',
    tags: ['Next.js', 'Drizzle ORM', 'SQLite', 'Auth'],
    gradient: 'from-teal-600 via-emerald-500 to-lime-400',
    emoji: '💰',
    year: '2026',
    liveUrl: '#',
    codeUrl: 'https://github.com/zerooneK/account_book',
  },
  {
    title: 'Multi AI Agent',
    description:
      'An experiment with multi-agent AI workflows in Python, exploring how agents can collaborate on tasks.',
    tags: ['Python', 'AI Agents'],
    gradient: 'from-violet-600 via-purple-500 to-fuchsia-500',
    emoji: '🤖',
    year: '2026',
    liveUrl: '#',
    codeUrl: 'https://github.com/zerooneK/multi-ai-agent',
  },
  {
    title: 'AI Proof of Concept',
    description: 'A proof-of-concept project exploring practical applications of AI.',
    tags: ['Python', 'AI'],
    gradient: 'from-indigo-600 via-blue-500 to-cyan-400',
    emoji: '🧪',
    year: '2026',
    liveUrl: '#',
    codeUrl: 'https://github.com/zerooneK/ai-poc',
  },
  {
    title: 'Fitness Booking System',
    description:
      'An internal booking system for employees to reserve fitness sessions, built with Go.',
    tags: ['Go', 'Booking'],
    gradient: 'from-emerald-600 via-teal-500 to-cyan-400',
    emoji: '🏋️',
    year: '2026',
    liveUrl: '#',
    codeUrl: 'https://github.com/zerooneK/fitness-booking',
  },
  {
    title: 'OpenCode (Fork)',
    description:
      'A fork of an open-source coding agent, used for learning and experimentation.',
    tags: ['TypeScript', 'Open Source'],
    gradient: 'from-slate-700 via-zinc-600 to-zinc-400',
    emoji: '⌨️',
    year: '2026',
    liveUrl: '#',
    codeUrl: 'https://github.com/zerooneK/opencode',
  },
]

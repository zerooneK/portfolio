/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT
 *  Edit everything about yourself here — name, links, projects,
 *  skills… the whole site renders from this single file.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Nonthakan Senisrisakun',
  firstName: 'Nonthakan',
  initials: 'NS',
  role: 'AI Developer',
  tagline:
    'I design, build and ship AI-powered products — turning large language models, agentic workflows and messy data into polished, human-friendly experiences people actually use.',
  location: 'Bangkok, Thailand',
  availability: 'Available for AI projects',
  email: 'hello@nonthakan.dev',
  avatar: '/avatar.svg',
  resumeUrl: '#',
  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com' },
    { id: 'x', label: 'X / Twitter', url: 'https://x.com' },
    { id: 'dribbble', label: 'Dribbble', url: 'https://dribbble.com' },
    { id: 'email', label: 'Email', url: 'mailto:hello@nonthakan.dev' },
  ],
  stats: [
    { value: 6, suffix: '+', label: 'Years of experience' },
    { value: 42, suffix: '+', label: 'Projects shipped' },
    { value: 25, suffix: '+', label: 'Happy clients' },
    { value: 9, suffix: '', label: 'Countries worked in' },
  ],
  /** About-section paragraphs — each string is one paragraph. */
  bio: [
    "I'm Nonthakan Senisrisakun — an AI Developer based in Bangkok, Thailand. I specialise in building production-grade AI systems: integrating large language models into real products, designing agentic workflows, and engineering reliable pipelines for retrieval-augmented generation.",
    'Beyond the model layer, I care deeply about the surface people touch. I prototype in the browser, craft clean interfaces with React and TypeScript, and obsess over evaluation, observability and prompt quality until an AI feature feels less like a demo — and more like a product.',
    "Whether it's a customer-facing copilot, an internal automation suite, or a proof-of-concept that needs to scale, I take it from 'works on my machine' to something you can trust in production.",
  ],
  /** Checklist shown in the About section. */
  highlights: [
    'LLM integration & agentic workflows',
    'RAG & vector search pipelines',
    'Prompt engineering & evals',
    'Production AI systems',
  ],
}

export const skills = {
  marquee: [
    'LLMs',
    'LangChain',
    'Python',
    'RAG',
    'Vector DBs',
    'OpenAI',
    'React',
    'TypeScript',
    'FastAPI',
    'Prompt Engineering',
    'Docker',
    'GitHub Actions',
  ],
  categories: [
    {
      title: 'AI & LLMs',
      icon: '🤖',
      blurb: 'Shipping AI features that are reliable, observable and genuinely useful — not just demos.',
      items: ['OpenAI', 'Claude', 'LangChain', 'LlamaIndex', 'RAG', 'Fine-tuning'],
    },
    {
      title: 'Backend & APIs',
      icon: '🗄️',
      blurb: 'Robust services and APIs that scale quietly behind the scenes.',
      items: ['Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    },
    {
      title: 'Frontend & Tools',
      icon: '⚛️',
      blurb: 'Clean interfaces for AI products — chat UIs, dashboards and tooling.',
      items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vite', 'Motion'],
    },
    {
      title: 'ML Ops & Quality',
      icon: '🔬',
      blurb: 'Making sure the system works today, and keeps working tomorrow.',
      items: ['Prompt evals', 'LangSmith', 'Observability', 'GitHub Actions', 'Testing', 'CI/CD'],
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
    title: 'Nebula Analytics',
    description:
      'A realtime analytics dashboard with WebGL visualizations, streaming updates and buttery-smooth 60fps charts.',
    tags: ['React', 'TypeScript', 'WebGL', 'Node.js'],
    gradient: 'from-violet-600 via-purple-500 to-fuchsia-500',
    emoji: '📊',
    year: '2025',
    liveUrl: '#',
    codeUrl: 'https://github.com',
    featured: true,
  },
  {
    title: 'Pulse Commerce',
    description:
      'Headless storefront rebuilt for speed — 99 Lighthouse score, one-tap checkout and motion-driven product storytelling.',
    tags: ['Next.js', 'Stripe', 'Tailwind', 'GraphQL'],
    gradient: 'from-indigo-600 via-blue-500 to-cyan-400',
    emoji: '🛍️',
    year: '2025',
    liveUrl: '#',
    codeUrl: 'https://github.com',
  },
  {
    title: 'Orbit Design System',
    description:
      'A token-driven component library powering 12 products — documented, themed and tested end to end.',
    tags: ['React', 'Storybook', 'Design Tokens', 'Playwright'],
    gradient: 'from-fuchsia-600 via-pink-500 to-rose-400',
    emoji: '🎨',
    year: '2024',
    liveUrl: '#',
    codeUrl: 'https://github.com',
  },
  {
    title: 'Drift Music',
    description:
      'Immersive audio player with a 3D visualizer, spatial UI and offline-first playback engine.',
    tags: ['React', 'Three.js', 'Web Audio', 'PWA'],
    gradient: 'from-emerald-600 via-teal-500 to-cyan-400',
    emoji: '🎧',
    year: '2024',
    liveUrl: '#',
    codeUrl: 'https://github.com',
  },
  {
    title: 'Atlas Travel',
    description:
      'Plan trips with AI-powered itineraries, interactive 3D maps and collaborative trip boards.',
    tags: ['Next.js', 'AI', 'Mapbox', 'tRPC'],
    gradient: 'from-amber-500 via-orange-500 to-rose-500',
    emoji: '🗺️',
    year: '2023',
    liveUrl: '#',
    codeUrl: 'https://github.com',
  },
  {
    title: 'Cipher CLI',
    description:
      'An open-source developer toolkit with 40k+ downloads — batteries included, zero config.',
    tags: ['Node.js', 'CLI', 'Open Source', 'Vitest'],
    gradient: 'from-slate-700 via-zinc-600 to-zinc-400',
    emoji: '⌨️',
    year: '2023',
    liveUrl: '#',
    codeUrl: 'https://github.com',
  },
]

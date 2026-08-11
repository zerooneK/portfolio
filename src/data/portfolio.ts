/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT
 *  Edit everything about yourself here — name, links, projects,
 *  skills… the whole site renders from this single file.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Alex Carter',
  firstName: 'Alex',
  initials: 'AC',
  role: 'Creative Frontend Engineer',
  tagline:
    "I design and build immersive web experiences — where thoughtful motion, bold typography and clean code come together to make brands unforgettable.",
  location: 'Berlin, Germany',
  availability: 'Available for freelance work',
  email: 'hello@alexcarter.dev',
  avatar: '/avatar.svg',
  resumeUrl: '#',
  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com' },
    { id: 'x', label: 'X / Twitter', url: 'https://x.com' },
    { id: 'dribbble', label: 'Dribbble', url: 'https://dribbble.com' },
    { id: 'email', label: 'Email', url: 'mailto:hello@alexcarter.dev' },
  ],
  stats: [
    { value: 6, suffix: '+', label: 'Years of experience' },
    { value: 42, suffix: '+', label: 'Projects shipped' },
    { value: 25, suffix: '+', label: 'Happy clients' },
    { value: 9, suffix: '', label: 'Countries worked in' },
  ],
}

export const skills = {
  marquee: [
    'React',
    'TypeScript',
    'Next.js',
    'Tailwind CSS',
    'Motion',
    'Node.js',
    'GraphQL',
    'Three.js',
    'Figma',
    'Vite',
    'Playwright',
    'Storybook',
  ],
  categories: [
    {
      title: 'Frontend',
      icon: '⚛️',
      blurb: 'Interfaces that feel alive — accessible, performant and obsessively detailed.',
      items: ['React', 'TypeScript', 'Next.js', 'Vite', 'Tailwind CSS', 'Motion', 'Zustand'],
    },
    {
      title: 'Backend & APIs',
      icon: '🗄️',
      blurb: 'Robust services and APIs that scale quietly behind the scenes.',
      items: ['Node.js', 'Express', 'GraphQL', 'PostgreSQL', 'Redis', 'tRPC', 'Prisma'],
    },
    {
      title: 'Design & Motion',
      icon: '✨',
      blurb: 'Prototypes, design systems and micro-interactions with a premium feel.',
      items: ['Figma', 'Design Systems', 'GSAP', 'Three.js', 'WebGL', 'Lottie'],
    },
    {
      title: 'Tooling & Testing',
      icon: '🛠️',
      blurb: 'Shipping with confidence through automation and quality gates.',
      items: ['Vitest', 'Playwright', 'Storybook', 'Docker', 'GitHub Actions', 'Vercel'],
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

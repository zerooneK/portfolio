import SpotlightCard from '../react-bits/SpotlightCard'
import { projects, type Project } from '../../data/portfolio'
import SectionHeading from './SectionHeading'

function ProjectCard({ project }: { project: Project }) {
  return (
    <SpotlightCard
      className={`group border-zinc-200/80 bg-white/70 backdrop-blur-sm transition-colors duration-300 dark:border-white/[0.08] dark:bg-white/[0.03] ${project.featured ? 'md:col-span-2' : ''}`}
      spotlightColor="rgba(139, 92, 246, 0.14)"
    >
      {/* Cover */}
      <div className="relative m-4 overflow-hidden rounded-2xl">
        <div
          className={`relative flex aspect-[16/8] items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient} transition-transform duration-500`}
        >
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgb(255 255 255 / 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.14) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <span className="relative text-6xl drop-shadow-2xl transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-6">
            {project.emoji}
          </span>
          <span className="absolute right-3 top-3 rounded-full bg-black/30 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
            {project.year}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="px-6 pb-7 pt-2">
        <div className="flex flex-wrap items-center gap-2">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="rounded-full bg-violet-100/80 px-2.5 py-0.5 text-xs font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-zinc-900 transition-colors group-hover:text-violet-600 dark:text-white dark:group-hover:text-violet-400">
          {project.title}
        </h3>
        <p className="mt-2 leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.description}
        </p>

        <div className="mt-5 flex items-center gap-4 text-sm font-semibold">
          <a
            href={project.liveUrl}
            className="inline-flex items-center gap-1.5 text-zinc-800 transition-colors hover:text-violet-600 dark:text-zinc-100 dark:hover:text-violet-400"
          >
            Live demo
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
          <a
            href={project.codeUrl}
            className="inline-flex items-center gap-1.5 text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.13-.02-2.05-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.04.77 2.1 0 1.52-.01 2.74-.01 3.11 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            Code
          </a>
        </div>
      </div>
    </SpotlightCard>
  )
}

export default function Projects() {
  return (
    <section id="work" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Work"
          title="Selected"
          accent="projects"
          description="A few things I've designed, built and shipped recently — each one a different flavor of challenge."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map(project => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

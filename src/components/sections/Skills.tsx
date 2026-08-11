import SpotlightCard from '../react-bits/SpotlightCard'
import { skills } from '../../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-24 sm:py-32">
      {/* soft radial glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-[46rem] -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-600/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Stack"
          title="A toolkit built for"
          accent="craft & scale"
          description="Everything I reach for to ship polished products — from the first pixel to production."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skills.categories.map(category => (
            <SpotlightCard
              key={category.title}
              className="group border-zinc-200/80 bg-white/70 backdrop-blur-sm transition-colors duration-300 dark:border-white/[0.08] dark:bg-white/[0.03]"
              spotlightColor="rgba(139, 92, 246, 0.15)"
            >
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-600/15 via-purple-500/15 to-fuchsia-500/15 text-2xl ring-1 ring-violet-500/20 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  {category.icon}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {category.blurb}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {category.items.map(item => (
                  <span
                    key={item}
                    className="cursor-default rounded-full border border-zinc-300/70 bg-zinc-50 px-3.5 py-1.5 text-sm font-medium text-zinc-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700 hover:shadow-md hover:shadow-violet-500/10 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-violet-400/60 dark:hover:bg-violet-500/10 dark:hover:text-violet-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}

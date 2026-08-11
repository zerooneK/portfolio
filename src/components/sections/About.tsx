import CountUp from '../react-bits/CountUp'
import ScrollReveal from '../react-bits/ScrollReveal'
import TiltedCard from '../react-bits/TiltedCard'
import { profile } from '../../data/portfolio'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="Turning ideas into"
          accent="delightful products"
        />

        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
          {/* Copy */}
          <div>
            <ScrollReveal
              containerClassName="!my-0"
              textClassName="!font-display !text-[clamp(1.7rem,3.4vw,2.7rem)] !leading-snug !font-bold !text-zinc-900 dark:!text-white"
              baseRotation={2}
            >
              I craft interfaces that feel less like software — and more like a story worth
              clicking through.
            </ScrollReveal>

            {profile.bio.map((paragraph, index) => (
              <p
                key={index}
                className={`text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 ${index === 0 ? 'mt-8' : 'mt-5'}`}
              >
                {paragraph}
              </p>
            ))}

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {profile.highlights.map(item => (
                <li key={item} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-[11px] font-bold text-white shadow-md shadow-violet-500/30">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-violet-500/30 transition-all duration-300 hover:shadow-violet-500/50 hover:brightness-110 active:scale-95"
              >
                Work with me
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a
                href={profile.resumeUrl}
                className="inline-flex items-center gap-2 font-semibold text-zinc-700 underline decoration-zinc-400 decoration-2 underline-offset-8 transition-colors hover:text-violet-600 hover:decoration-violet-400 dark:text-zinc-300"
              >
                Download résumé
              </a>
            </div>
          </div>

          {/* Tilted avatar card */}
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div
              className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-violet-600/20 via-fuchsia-500/10 to-indigo-500/20 blur-2xl"
              aria-hidden="true"
            />
            <TiltedCard
              imageSrc={profile.avatar}
              altText={`Portrait of ${profile.name}`}
              captionText={`${profile.name} · ${profile.location.split(',')[0]}`}
              containerHeight="480px"
              imageHeight="440px"
              imageWidth="min(360px, 82vw)"
              rotateAmplitude={12}
              scaleOnHover={1.05}
              showMobileWarning={false}
              displayOverlayContent
              overlayContent={
                <div className="glass m-4 rounded-2xl px-4 py-3 text-left shadow-2xl">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                      Open to work · Remote
                    </p>
                  </div>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    Currently shipping with React, TypeScript & Tailwind
                  </p>
                </div>
              }
            />
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-4 dark:border-white/10 dark:bg-white/10">
          {profile.stats.map(stat => (
            <div
              key={stat.label}
              className="group bg-white p-8 text-center transition-colors duration-300 hover:bg-violet-50/60 dark:bg-[#0c0b16] dark:hover:bg-violet-950/30"
            >
              <div className="font-display text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
                <CountUp to={stat.value} duration={2.2} />
                <span className="text-gradient">{stat.suffix}</span>
              </div>
              <p className="mt-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
